"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  CHAT_GREETINGS,
  CHAT_LABELS,
  CHAT_QUICK_REPLIES,
  type ChatAction,
  type ChatIntentId,
  type ChatLang,
} from "@/lib/chatbot/knowledge";
import { resolveChatReply } from "@/lib/chatbot/engine";
import { CloseIcon } from "@/components/ui/Icons";

interface ChatMessage {
  id: string;
  from: "bot" | "user";
  text: string;
  isWelcome?: boolean;
  actions?: readonly ChatAction[];
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error?: string;
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function FormattedText({ text }: { text: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {text.split("\n").map((line, i) => {
        if (!line.trim()) return <div key={i} style={{ height: 4 }} />;
        const segments = line.split(/(\*\*.*?\*\*)/g);
        return (
          <p key={i} style={{ margin: 0, lineHeight: 1.55 }}>
            {segments.map((seg, j) =>
              seg.startsWith("**") && seg.endsWith("**") ? (
                <strong key={j} style={{ fontWeight: 700 }}>
                  {seg.slice(2, -2)}
                </strong>
              ) : (
                seg
              )
            )}
          </p>
        );
      })}
    </div>
  );
}

export default function ChatBotPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [chatLang, setChatLang] = useState<ChatLang>("en");
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    { id: "welcome", from: "bot", text: CHAT_GREETINGS.en, isWelcome: true },
  ]);
  const labels = CHAT_LABELS[chatLang];
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [lastIntent, setLastIntent] = useState<ChatIntentId | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [micNotice, setMicNotice] = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const replyTimerRef = useRef<number | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const msgSeqRef = useRef(1);

  const stopRecognition = useCallback(() => {
    const rec = recognitionRef.current;
    if (!rec) return;
    try {
      rec.stop();
    } catch {
      try {
        rec.abort();
      } catch {
        // Ignore already-stopped recognition
      }
    }
    setIsListening(false);
  }, []);

  const handleClose = useCallback(() => {
    stopRecognition();
    setMicNotice(null);
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
      setTyping(false);
    }
    onClose();
  }, [onClose, stopRecognition]);

  useEffect(() => {
    if (!open) {
      const rec = recognitionRef.current;
      if (rec) {
        try {
          rec.stop();
        } catch {
          try {
            rec.abort();
          } catch {
            // Ignore already-stopped recognition
          }
        }
      }
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
        replyTimerRef.current = null;
      }
    }
  }, [open]);

  useEffect(() => {
    return () => {
      const rec = recognitionRef.current;
      if (rec) {
        try {
          rec.stop();
        } catch {
          try {
            rec.abort();
          } catch {
            // Ignore already-stopped recognition
          }
        }
      }
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 160);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, handleClose]);

  useEffect(() => {
    if (!open) return;
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typing, open]);

  const sendMessage = useCallback(
    (rawText: string) => {
      const trimmed = rawText.trim();
      if (!trimmed) return;
      stopRecognition();
      setMicNotice(null);

      const userId = `u-${msgSeqRef.current++}`;
      setMessages((prev) => [...prev, { id: userId, from: "user", text: trimmed }]);
      setInput("");
      setTyping(true);

      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }

      replyTimerRef.current = window.setTimeout(() => {
        const reply = resolveChatReply(trimmed, chatLang, lastIntent);
        if (reply.lang !== chatLang) {
          setChatLang(reply.lang);
        }
        if (reply.intentId !== "fallback") {
          setLastIntent(reply.intentId);
        }
        const botId = `b-${msgSeqRef.current++}`;
        setMessages((prev) => [
          ...prev,
          { id: botId, from: "bot", text: reply.text, actions: reply.actions },
        ]);
        setTyping(false);
        replyTimerRef.current = null;
      }, 260);
    },
    [chatLang, lastIntent, stopRecognition]
  );

  const handleToggleMic = () => {
    if (isListening) {
      stopRecognition();
      setMicNotice(null);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!Ctor) {
      setMicNotice(labels.micUnsupported);
      return;
    }

    try {
      const rec = new Ctor();
      rec.continuous = false;
      rec.interimResults = false;
      const localeMap: Record<ChatLang, string> = { en: "en-IN", hi: "hi-IN", te: "te-IN" };
      rec.lang = localeMap[chatLang];

      rec.onstart = () => {
        setIsListening(true);
        setMicNotice(labels.micListening);
      };
      rec.onend = () => {
        setIsListening(false);
        setMicNotice((prev) => (prev === labels.micListening ? null : prev));
      };
      rec.onerror = (event) => {
        setIsListening(false);
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setMicNotice(labels.micPermissionDenied);
        } else if (event.error === "aborted") {
          setMicNotice(null);
        } else {
          setMicNotice(labels.micError);
        }
      };
      rec.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript?.trim();
        if (transcript) {
          setInput(transcript);
          setMicNotice(null);
          inputRef.current?.focus();
        }
      };

      recognitionRef.current = rec;
      rec.start();
    } catch {
      setIsListening(false);
      setMicNotice(labels.micError);
    }
  };

  const resetChat = () => {
    stopRecognition();
    setMicNotice(null);
    setLastIntent(null);
    setMessages([
      { id: `welcome-${msgSeqRef.current++}`, from: "bot", text: CHAT_GREETINGS[chatLang], isWelcome: true },
    ]);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          id="mk-chatbot-dialog"
          role="dialog"
          aria-modal="false"
          aria-label={labels.dialogAria}
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "fixed",
            bottom: "max(82px, calc(env(safe-area-inset-bottom) + 74px))",
            right: "max(14px, env(safe-area-inset-right))",
            width: "min(390px, calc(100vw - 28px))",
            height: "min(540px, calc(100vh - 118px))",
            background: "rgba(255, 255, 255, 0.88)",
            backdropFilter: "blur(24px) saturate(165%)",
            WebkitBackdropFilter: "blur(24px) saturate(165%)",
            border: "1px solid var(--border-gold)",
            borderRadius: "var(--radius-md)",
            boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.65), 0 24px 56px rgba(36, 8, 23, 0.28)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 1700,
          }}
        >
          {/* Smoked Satin Header */}
          <div
            style={{
              background: "linear-gradient(135deg, rgba(36, 8, 23, 0.96) 0%, rgba(16, 48, 52, 0.94) 100%)",
              padding: "12px 14px",
              display: "flex",
              alignItems: "center",
              gap: 10,
              borderBottom: "1px solid rgba(236, 197, 114, 0.26)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                overflow: "hidden",
                border: "1px solid var(--secondary-light)",
                flexShrink: 0,
              }}
            >
              <Image
                src="/mk-avatar.png"
                alt="Mohan Krishna Assistant"
                width={36}
                height={36}
                style={{ objectFit: "cover", width: "100%", height: "100%" }}
              />
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ color: "#fdfcf7", fontWeight: 700, fontSize: "0.86rem", lineHeight: 1.2 }}>
                {labels.title}
              </p>
              <p
                style={{
                  color: "var(--secondary-light)",
                  fontSize: "0.68rem",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {labels.subtitle}
              </p>
            </div>

            <div
              role="group"
              aria-label="Chat reply language"
              style={{
                display: "flex",
                gap: 2,
                background: "rgba(255,255,255,0.1)",
                padding: 2,
                borderRadius: "var(--radius-sm)",
                flexShrink: 0,
              }}
            >
              {(["en", "te", "hi"] as ChatLang[]).map((lang) => {
                const active = chatLang === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setChatLang(lang)}
                    aria-pressed={active}
                    aria-label={`Reply in ${lang === "en" ? "English" : lang === "te" ? "Telugu" : "Hindi"}`}
                    style={{
                      position: "relative",
                      border: "none",
                      borderRadius: 2,
                      padding: "3px 7px",
                      fontSize: "0.64rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      background: "transparent",
                      color: active ? "var(--primary-deep)" : "rgba(253,252,247,0.84)",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="chat-lang-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: 2,
                          background: "var(--secondary-light)",
                          zIndex: 0,
                        }}
                      />
                    )}
                    <span style={{ position: "relative", zIndex: 1 }}>
                      {lang === "en" ? "EN" : lang === "te" ? "తె" : "हि"}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={resetChat}
              aria-label={labels.resetAria}
              style={{
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.22)",
                color: "rgba(253,252,247,0.84)",
                borderRadius: "var(--radius-sm)",
                padding: "4px 8px",
                fontSize: "0.66rem",
                fontWeight: 600,
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              {labels.reset}
            </button>

            <button
              type="button"
              onClick={handleClose}
              aria-label={labels.close}
              style={{
                background: "transparent",
                border: "none",
                color: "#fdfcf7",
                width: 30,
                height: 30,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <CloseIcon size={17} />
            </button>
          </div>

          {/* Messages */}
          <div
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            style={{
              flex: 1,
              overflowY: "auto",
              overscrollBehavior: "contain",
              padding: "14px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              background: "var(--background)",
            }}
          >
            {messages.map((msg) => {
              const isUser = msg.from === "user";
              const displayText = msg.isWelcome ? CHAT_GREETINGS[chatLang] : msg.text;
              return (
                <div
                  key={msg.id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: isUser ? "flex-end" : "flex-start",
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      maxWidth: "88%",
                      padding: "10px 13px",
                      borderRadius: "var(--radius-md)",
                      background: isUser ? "var(--primary)" : "var(--surface)",
                      color: isUser ? "#fdfcf7" : "var(--foreground)",
                      border: isUser ? "1px solid var(--primary)" : "1px solid var(--border)",
                      fontSize: "0.86rem",
                    }}
                  >
                    <FormattedText text={displayText} />
                  </div>

                  {msg.actions && msg.actions.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, maxWidth: "92%" }}>
                      {msg.actions.map((act) => {
                        const isInternal = act.href.startsWith("/");
                        const style: React.CSSProperties = {
                          display: "inline-flex",
                          alignItems: "center",
                          padding: "6px 11px",
                          borderRadius: "var(--radius-sm)",
                          background: "var(--surface)",
                          border: "1px solid var(--border-gold)",
                          color: "var(--primary)",
                          textDecoration: "none",
                          fontSize: "0.74rem",
                          fontWeight: 600,
                        };
                        return isInternal ? (
                          <Link key={act.label} href={act.href} onClick={handleClose} style={style}>
                            {act.label}
                          </Link>
                        ) : (
                          <a
                            key={act.label}
                            href={act.href}
                            target={act.href.startsWith("http") ? "_blank" : undefined}
                            rel={act.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            style={style}
                          >
                            {act.label}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {typing && (
              <div
                aria-label={labels.typing}
                style={{
                  alignSelf: "flex-start",
                  padding: "10px 14px",
                  borderRadius: "var(--radius-md)",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                {[0, 1, 2].map((n) => (
                  <motion.span
                    key={n}
                    animate={{ opacity: [0.35, 1, 0.35], y: [0, -2, 0] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay: n * 0.14 }}
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: "var(--secondary)",
                      display: "block",
                    }}
                  />
                ))}
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Quick Replies */}
          <div
            style={{
              display: "flex",
              gap: 6,
              overflowX: "auto",
              padding: "8px 12px",
              background: "var(--surface-subtle)",
              borderTop: "1px solid var(--border-subtle)",
              flexShrink: 0,
            }}
          >
            {CHAT_QUICK_REPLIES[chatLang].map((qr) => (
              <button
                key={qr}
                type="button"
                onClick={() => sendMessage(qr)}
                style={{
                  flexShrink: 0,
                  padding: "6px 11px",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--border)",
                  background: "var(--surface)",
                  color: "var(--primary)",
                  fontSize: "0.73rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {qr}
              </button>
            ))}
          </div>

          {micNotice && (
            <div
              role="status"
              style={{
                padding: "6px 12px",
                fontSize: "0.74rem",
                background: isListening ? "var(--accent)" : "#fdf1f1",
                color: isListening ? "var(--primary)" : "var(--danger)",
                borderTop: "1px solid var(--border-subtle)",
              }}
            >
              {micNotice}
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            style={{
              display: "flex",
              gap: 8,
              padding: "10px 12px",
              background: "var(--surface)",
              borderTop: "1px solid var(--border)",
              flexShrink: 0,
            }}
          >
            <input
              ref={inputRef}
              name="message"
              type="text"
              autoComplete="off"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={labels.placeholder}
              aria-label={labels.placeholder}
              className="field-input"
              style={{ minHeight: 40, padding: "8px 11px", fontSize: "0.86rem", flex: 1 }}
            />

            <button
              type="button"
              onClick={handleToggleMic}
              aria-label={isListening ? labels.micStop : labels.micStart}
              aria-pressed={isListening}
              style={{
                width: 40,
                height: 40,
                borderRadius: "var(--radius-sm)",
                border: `1px solid ${isListening ? "var(--danger)" : "var(--border)"}`,
                background: isListening ? "var(--danger)" : "var(--background)",
                color: isListening ? "#fff" : "var(--primary)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
              </svg>
            </button>

            <button
              type="submit"
              disabled={!input.trim()}
              aria-label={labels.send}
              style={{
                width: 40,
                height: 40,
                borderRadius: "var(--radius-sm)",
                border: "none",
                background: input.trim() ? "var(--primary)" : "var(--surface-tint)",
                color: input.trim() ? "#fdfcf7" : "var(--muted-light)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: input.trim() ? "pointer" : "not-allowed",
                flexShrink: 0,
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
