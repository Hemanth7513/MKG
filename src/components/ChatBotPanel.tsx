"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CHAT_GREETING,
  CHAT_LABELS,
  CHAT_QUICK_REPLIES,
  type ChatAction,
  type ChatIntentId,
} from "@/lib/chatbot/knowledge";
import { resolveChatReply } from "@/lib/chatbot/engine";
import { EDITORIAL_EASE, SPRING_SNAPPY, TypewriterText } from "@/lib/motion";
import { CloseIcon } from "@/components/ui/Icons";

interface ChatMessage {
  id: string;
  from: "bot" | "user";
  text: string;
  actions?: readonly ChatAction[];
  animateTypewriter?: boolean;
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
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    { id: "welcome", from: "bot", text: CHAT_GREETING },
  ]);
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
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 140);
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
        const reply = resolveChatReply(trimmed, lastIntent);
        if (reply.intentId !== "unsupported" && reply.intentId !== "fallback") {
          setLastIntent(reply.intentId);
        }
        const botId = `b-${msgSeqRef.current++}`;
        setMessages((prev) => [
          ...prev,
          {
            id: botId,
            from: "bot",
            text: reply.text,
            actions: reply.actions,
            animateTypewriter: true,
          },
        ]);
        setTyping(false);
        replyTimerRef.current = null;
      }, 280);
    },
    [lastIntent, stopRecognition]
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
      setMicNotice(CHAT_LABELS.micUnsupported);
      return;
    }

    try {
      const rec = new Ctor();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = "en-IN";

      rec.onstart = () => {
        setIsListening(true);
        setMicNotice(CHAT_LABELS.micListening);
      };
      rec.onend = () => {
        setIsListening(false);
        setMicNotice((prev) => (prev === CHAT_LABELS.micListening ? null : prev));
      };
      rec.onerror = (event) => {
        setIsListening(false);
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setMicNotice(CHAT_LABELS.micPermissionDenied);
        } else if (event.error === "aborted") {
          setMicNotice(null);
        } else {
          setMicNotice(CHAT_LABELS.micError);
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
      setMicNotice(CHAT_LABELS.micError);
    }
  };

  const resetChat = () => {
    stopRecognition();
    setMicNotice(null);
    setLastIntent(null);
    setMessages([{ id: `welcome-${msgSeqRef.current++}`, from: "bot", text: CHAT_GREETING }]);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          id="mk-chatbot-dialog"
          role="dialog"
          aria-modal="false"
          aria-label={CHAT_LABELS.dialogAria}
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
          style={{
            position: "fixed",
            bottom: "max(82px, calc(env(safe-area-inset-bottom) + 74px))",
            right: "max(14px, env(safe-area-inset-right))",
            width: "min(390px, calc(100vw - 28px))",
            height: "min(540px, calc(100vh - 118px))",
            background: "var(--surface)",
            border: "1px solid var(--border-gold)",
            borderRadius: "var(--radius-md)",
            boxShadow: "0 20px 56px rgba(6, 33, 28, 0.26)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 1700,
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "var(--primary-deep)",
              padding: "12px 14px",
              display: "flex",
              alignItems: "center",
              gap: 10,
              borderBottom: "1px solid rgba(215, 182, 101, 0.26)",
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
                {CHAT_LABELS.title}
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
                {CHAT_LABELS.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={resetChat}
              aria-label={CHAT_LABELS.resetAria}
              style={{
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.22)",
                color: "rgba(253,252,247,0.84)",
                borderRadius: "var(--radius-sm)",
                padding: "4px 8px",
                fontSize: "0.68rem",
                fontWeight: 600,
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              {CHAT_LABELS.reset}
            </button>

            <button
              type="button"
              onClick={handleClose}
              aria-label={CHAT_LABELS.close}
              style={{
                background: "transparent",
                border: "none",
                color: "#fdfcf7",
                width: 32,
                height: 32,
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
              padding: "14px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              background: "var(--background)",
            }}
          >
            {messages.map((msg) => {
              const isUser = msg.from === "user";
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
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
                      fontSize: "0.88rem",
                    }}
                  >
                    {!isUser && msg.animateTypewriter ? (
                      <TypewriterText
                        text={msg.text}
                        onProgress={() =>
                          bottomRef.current?.scrollIntoView({ behavior: "auto", block: "end" })
                        }
                      />
                    ) : (
                      <FormattedText text={msg.text} />
                    )}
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
                </motion.div>
              );
            })}

            {typing && (
              <div
                aria-label={CHAT_LABELS.typing}
                style={{
                  alignSelf: "flex-start",
                  padding: "10px 14px",
                  borderRadius: "var(--radius-md)",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                {[0, 1, 2].map((dot) => (
                  <motion.span
                    key={dot}
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 0.55,
                      repeat: Infinity,
                      delay: dot * 0.14,
                    }}
                    style={{
                      width: 6,
                      height: 6,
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
            {CHAT_QUICK_REPLIES.map((qr) => (
              <motion.button
                key={qr}
                type="button"
                onClick={() => sendMessage(qr)}
                whileTap={{ scale: 0.95 }}
                transition={SPRING_SNAPPY}
                style={{
                  flexShrink: 0,
                  padding: "6px 12px",
                  borderRadius: 999,
                  border: "1px solid var(--border)",
                  background: "var(--surface)",
                  color: "var(--primary)",
                  fontSize: "0.74rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {qr}
              </motion.button>
            ))}
          </div>

          {micNotice && (
            <div
              role="status"
              style={{
                padding: "6px 12px",
                fontSize: "0.75rem",
                background: isListening ? "var(--accent)" : "#fdf1f1",
                color: isListening ? "var(--primary)" : "var(--danger)",
                borderTop: "1px solid var(--border-subtle)",
              }}
            >
              {micNotice}
            </div>
          )}

          {/* Input Bar (16px font prevents iOS Safari zoom) */}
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
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={CHAT_LABELS.placeholder}
              aria-label={CHAT_LABELS.placeholder}
              className="field-input"
              style={{ minHeight: 42, padding: "8px 11px", fontSize: "1rem", flex: 1 }}
            />

            <button
              type="button"
              onClick={handleToggleMic}
              aria-label={isListening ? CHAT_LABELS.micStop : CHAT_LABELS.micStart}
              aria-pressed={isListening}
              style={{
                width: 42,
                height: 42,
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
              aria-label={CHAT_LABELS.send}
              style={{
                width: 42,
                height: 42,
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
