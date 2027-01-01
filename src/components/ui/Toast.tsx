"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SPRING_SNAPPY } from "@/components/ui/MotionPrimitives";
import { CheckIcon, CloseIcon } from "@/components/ui/Icons";

export type ToastTone = "success" | "info" | "error";

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastOptions {
  message: string;
  tone?: ToastTone;
  durationMs?: number;
  action?: ToastAction;
}

interface ToastItem extends ToastOptions {
  id: number;
  tone: ToastTone;
}

interface ToastContextValue {
  showToast: (opts: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

/** Global toast provider styled to match the royal plum & gold couture palette. */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const seqRef = useRef(1);
  const timersRef = useRef<Map<number, number>>(new Map());

  const dismiss = useCallback((id: number) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    ({ message, tone = "success", durationMs, action }: ToastOptions) => {
      const id = seqRef.current++;
      const ttl = durationMs ?? (action ? 4800 : 2800);
      setToasts((prev) => [...prev.slice(-2), { id, message, tone, action }]);
      const timer = window.setTimeout(() => dismiss(id), ttl);
      timersRef.current.set(id, timer);
    },
    [dismiss]
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        style={{
          position: "fixed",
          top: "max(84px, calc(env(safe-area-inset-top) + 16px))",
          left: 0,
          right: 0,
          zIndex: 9800,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          paddingInline: 14,
          pointerEvents: "none",
        }}
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => {
            const isError = toast.tone === "error";
            const accent = isError ? "#f6b4b4" : "var(--secondary-light)";
            return (
              <motion.div
                key={toast.id}
                role="status"
                initial={{ opacity: 0, y: -12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.96 }}
                transition={SPRING_SNAPPY}
                style={{
                  pointerEvents: "auto",
                  width: "min(440px, 100%)",
                  background: isError ? "#4d1414" : "var(--primary-deep)",
                  color: "#fff9f0",
                  border: `1px solid ${isError ? "rgba(246,180,180,0.45)" : "rgba(236,197,114,0.45)"}`,
                  borderRadius: "var(--radius-md)",
                  boxShadow: "0 14px 34px rgba(36, 8, 23, 0.36)",
                  padding: "10px 14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  fontSize: "0.84rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 9, minWidth: 0 }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: isError
                        ? "rgba(246,180,180,0.16)"
                        : "rgba(236,197,114,0.18)",
                      color: accent,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {isError ? (
                      <span style={{ fontWeight: 700, fontSize: "0.75rem" }}>!</span>
                    ) : (
                      <CheckIcon size={13} />
                    )}
                  </span>
                  <span style={{ fontWeight: 500, lineHeight: 1.4 }}>{toast.message}</span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
                  {toast.action && (
                    <button
                      type="button"
                      onClick={() => {
                        toast.action?.onClick();
                        dismiss(toast.id);
                      }}
                      style={{
                        background: "transparent",
                        border: `1px solid ${accent}`,
                        color: accent,
                        borderRadius: "var(--radius-sm)",
                        padding: "4px 10px",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        cursor: "pointer",
                      }}
                    >
                      {toast.action.label}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => dismiss(toast.id)}
                    aria-label="Dismiss notification"
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "rgba(255,249,240,0.72)",
                      width: 28,
                      height: 28,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <CloseIcon size={14} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
