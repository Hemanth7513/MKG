"use client";

import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { getFormattedAddress } from "@/lib/business";
import {
  CHAT_GREETINGS,
  CHAT_LABELS,
  CHAT_QUICK_REPLIES,
  type ChatAction,
  type ChatIntentId,
  type ChatLang,
} from "@/lib/chatbot/knowledge";
import { resolveChatReply } from "@/lib/chatbot/engine";
import { TypewriterText } from "@/components/ui/MotionPrimitives";
import { useToast } from "@/components/ui/Toast";
import { CloseIcon } from "@/components/ui/Icons";

interface ChatCopyPayload {
  kind: "address" | "phone";
  value: string;
}

interface ChatMessage {
  id: string;
  from: "bot" | "user";
  text: string;
  isWelcome?: boolean;
  animateTypewriter?: boolean;
  actions?: readonly ChatAction[];
  copy?: ChatCopyPayload;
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

function getCopyPayload(intentId: ChatIntentId | "fallback"): ChatCopyPayload | undefined {
  if (intentId === "location") {
    return { kind: "address", value: getFormattedAddress() };
  }
  if (intentId === "phone" || intentId === "owners") {
    return { kind: "phone", value: "+91 94903 35556" };
  }
  return undefined;
}

export default function ChatBotPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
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
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { showToast } = useToast();

  const bottomRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const replyTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const msgSeqRef = useRef(1);

  const quickReplies = useMemo(() => {
    const base = [...CHAT_QUICK_REPLIES[chatLang]];
    if (pathname?.startsWith("/collections")) {
      // Prioritize wholesale policy & collections when browsing catalogues
      const ordered = [base[3], base[0], base[2], base[1], base[4]].filter(Boolean);
      return ordered;
    }
    if (pathname?.startsWith("/contact")) {
      // Prioritize showroom address & timings on contact page
      const ordered = [base[1], base[2], base[4], base[0], base[3]].filter(Boolean);
      return ordered;
    }
    return base;
  }, [chatLang, pathname]);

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
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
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
          {
            id: botId,
            from: "bot",
            text: reply.text,
            animateTypewriter: true,
            actions: reply.actions,
            copy: getCopyPayload(reply.intentId),
          },
        ]);
        setTyping(false);
        replyTimerRef.current = null;
      }, 240);
    },
    [chatLang, lastIntent, stopRecognition]
  );

  const handleCopy = async (msgId: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(msgId);
      showToast({ message: labels.copied });
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId(null);
        copyTimerRef.current = null;
      }, 1600);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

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
    setCopiedId(null);
    setMessages([
      {
        id: `welcome-${msgSeqRef.current++}`,
        from: "bot",
        text: CHAT_GREETINGS[chatLang],
        isWelcome: true,
      },
    ]);
    logRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    inputRef.current?.focus();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          id="mk-chatbot-dialog"
          role="dialog"
          aria-modal="false"
          aria-label={labels.dialogAria}
          className="chat-panel-dialog"
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.97 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Smoked Satin Header */}
          <div
            style={{
              background:
                "linear-gradient(135deg, rgba(36, 8, 23, 0.94) 0%, rgba(16, 48, 52, 0.92) 100%)",
              padding: "12px 14px",
              display: "flex",
              alignItems: "center",
              gap: 10,
              borderBottom: "1px solid rgba(236, 197, 114, 0.28)",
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
              <p
                style={{
                  color: "#fdfcf7",
                  fontWeight: 700,
                  fontSize: "0.86rem",
                  lineHeight: 1.2,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                {labels.title}
                <span
                  aria-hidden="true"
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#34d399",
                    boxShadow: "0 0 8px rgba(52, 211, 153, 0.65)",
                  }}
                />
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
                {labels.statusReady}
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
                color: "rgba(253,252,247,0.88)",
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

          {/* Translucent Glass Messages Viewport */}
          <div
            ref={logRef}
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
              gap: 11,
              background:
                "linear-gradient(180deg, rgba(250, 246, 239, 0.72) 0%, rgba(244, 236, 232, 0.6) 100%)",
            }}
          >
            {messages.map((msg) => {
              const isUser = msg.from === "user";
              const displayText = msg.isWelcome ? CHAT_GREETINGS[chatLang] : msg.text;
              const isCopied = copiedId === msg.id;

              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: isUser ? "flex-end" : "flex-start",
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      maxWidth: "89%",
                      padding: "10px 13px",
                      borderRadius: "var(--radius-md)",
                      background: isUser
                        ? "linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%)"
                        : "rgba(255, 255, 255, 0.78)",
                      color: isUser ? "#fdfcf7" : "var(--foreground)",
                      border: isUser
                        ? "1px solid var(--primary)"
                        : "1px solid rgba(68, 18, 43, 0.12)",
                      boxShadow: isUser
                        ? "0 4px 14px rgba(68, 18, 43, 0.22)"
                        : "inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 4px 14px rgba(36, 8, 23, 0.05)",
                      fontSize: "0.86rem",
                    }}
                  >
                    {!isUser && msg.animateTypewriter ? (
                      <TypewriterText
                        text={displayText}
                        onProgress={() =>
                          bottomRef.current?.scrollIntoView({ behavior: "auto", block: "end" })
                        }
                      />
                    ) : (
                      <FormattedText text={displayText} />
                    )}
                  </div>

                  {((msg.actions && msg.actions.length > 0) || msg.copy) && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, maxWidth: "94%" }}>
                      {msg.actions?.map((act) => {
                        const isInternal = act.href.startsWith("/");
                        const style: React.CSSProperties = {
                          display: "inline-flex",
                          alignItems: "center",
                          padding: "6px 11px",
                          borderRadius: "var(--radius-sm)",
                          background: "rgba(255, 255, 255, 0.84)",
                          border: "1px solid var(--border-gold)",
                          color: "var(--primary)",
                          textDecoration: "none",
                          fontSize: "0.74rem",
                          fontWeight: 600,
                          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.9)",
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

                      {msg.copy && (
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleCopy(msg.id, msg.copy!.value)}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                            padding: "6px 11px",
                            borderRadius: "var(--radius-sm)",
                            background: isCopied
                              ? "rgba(15, 94, 99, 0.14)"
                              : "rgba(15, 94, 99, 0.08)",
                            border: `1px solid ${
                              isCopied ? "rgba(15, 94, 99, 0.45)" : "rgba(15, 94, 99, 0.25)"
                            }`,
                            color: "var(--teal)",
                            fontSize: "0.74rem",
                            fontWeight: 600,
                            cursor: "pointer",
                          }}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            width="12"
                            height="12"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                          </svg>
                          {isCopied
                            ? labels.copied
                            : msg.copy.kind === "address"
                            ? labels.copyAddress
                            : labels.copyPhone}
                        </motion.button>
                      )}
                    </div>
                  )}
                </motion.div>
              );
            })}

            {typing && (
              <div
                aria-label={labels.typing}
                style={{
                  alignSelf: "flex-start",
                  padding: "10px 14px",
                  borderRadius: "var(--radius-md)",
                  background: "rgba(255, 255, 255, 0.78)",
                  border: "1px solid rgba(68, 18, 43, 0.12)",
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

          {/* Context-Aware Quick Replies */}
          <div className="chat-quick-strip">
            {quickReplies.map((qr) => (
              <motion.button
                key={qr}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => sendMessage(qr)}
                style={{
                  flexShrink: 0,
                  padding: "6px 12px",
                  borderRadius: 999,
                  border: "1px solid rgba(68, 18, 43, 0.14)",
                  background: "rgba(255, 255, 255, 0.85)",
                  color: "var(--primary)",
                  fontSize: "0.73rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.9)",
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
                fontSize: "0.74rem",
                background: isListening ? "rgba(244, 236, 232, 0.88)" : "#fdf1f1",
                color: isListening ? "var(--primary)" : "var(--danger)",
                borderTop: "1px solid var(--border-subtle)",
              }}
            >
              {micNotice}
            </div>
          )}

          {/* Frosted Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            style={{
              display: "flex",
              gap: 8,
              padding: "10px 12px",
              background: "rgba(255, 255, 255, 0.78)",
              borderTop: "1px solid rgba(68, 18, 43, 0.1)",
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
              style={{
                minHeight: 40,
                padding: "8px 11px",
                fontSize: "0.86rem",
                flex: 1,
                background: "rgba(255, 255, 255, 0.88)",
              }}
            />

            <button
              type="button"
              onClick={handleToggleMic}
              aria-label={isListening ? labels.micStop : labels.micStart}
              aria-pressed={isListening}
              className={isListening ? "chat-mic-listening" : undefined}
              style={{
                width: 40,
                height: 40,
                borderRadius: "var(--radius-sm)",
                border: `1px solid ${isListening ? "var(--danger)" : "rgba(68, 18, 43, 0.16)"}`,
                background: isListening ? "var(--danger)" : "rgba(255, 255, 255, 0.88)",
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

            <motion.button
              type="submit"
              whileTap={input.trim() ? { scale: 0.94 } : undefined}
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
            </motion.button>
          </form>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
