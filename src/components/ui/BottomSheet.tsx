"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { SPRING_SNAPPY, STORE_EASE } from "@/components/ui/MotionPrimitives";
import { CloseIcon } from "@/components/ui/Icons";

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  ariaLabel?: string;
  variant?: "dark" | "light";
  children: React.ReactNode;
  footer?: React.ReactNode;
}

/** Accessible, swipe-to-dismiss bottom sheet drawer for mobile and desktop flows. */
export default function BottomSheet({
  open,
  onClose,
  title,
  eyebrow,
  ariaLabel,
  variant = "dark",
  children,
  footer,
}: BottomSheetProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isDark = variant === "dark";

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 70);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 90 || info.velocity.y > 420) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel ?? title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: STORE_EASE }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9600,
            overscrollBehavior: "contain",
            background: "rgba(24, 6, 16, 0.74)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            paddingInline: 8,
          }}
        >
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={SPRING_SNAPPY}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.04, bottom: 0.5 }}
            onDragEnd={handleDragEnd}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(640px, 100%)",
              maxHeight: "86vh",
              display: "flex",
              flexDirection: "column",
              background: isDark ? "var(--primary-deep)" : "var(--background)",
              color: isDark ? "#fff9f0" : "var(--foreground)",
              border: `1px solid ${isDark ? "rgba(236, 197, 114, 0.42)" : "var(--border-gold)"}`,
              borderBottom: "none",
              borderTopLeftRadius: 14,
              borderTopRightRadius: 14,
              boxShadow: "0 -18px 50px rgba(24, 6, 16, 0.48)",
              overflow: "hidden",
              paddingBottom: "env(safe-area-inset-bottom)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                paddingTop: 10,
                paddingBottom: 4,
                cursor: "grab",
                flexShrink: 0,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 42,
                  height: 4,
                  borderRadius: 999,
                  background: isDark ? "rgba(255, 249, 240, 0.28)" : "rgba(68, 18, 43, 0.2)",
                }}
              />
            </div>

            <div
              style={{
                padding: "8px 18px 14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.14)" : "var(--border)"}`,
                flexShrink: 0,
              }}
            >
              <div style={{ minWidth: 0 }}>
                {eyebrow && (
                  <p
                    className="mono-meta"
                    style={{
                      fontSize: "0.64rem",
                      color: isDark ? "var(--secondary-light)" : "var(--secondary)",
                      marginBottom: 2,
                    }}
                  >
                    {eyebrow}
                  </p>
                )}
                <h2
                  className="h3-card"
                  style={{
                    color: isDark ? "#fff9f0" : "var(--primary)",
                    fontSize: "1.25rem",
                  }}
                >
                  {title}
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close sheet"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "var(--radius-sm)",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.22)" : "var(--border)"}`,
                  background: isDark ? "rgba(255,255,255,0.06)" : "var(--surface)",
                  color: isDark ? "#fff9f0" : "var(--primary)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <CloseIcon size={16} />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: "14px 18px" }}>{children}</div>

            {footer && (
              <div
                style={{
                  padding: "12px 18px 14px",
                  borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.14)" : "var(--border)"}`,
                  background: isDark ? "rgba(0,0,0,0.2)" : "var(--surface-subtle)",
                  flexShrink: 0,
                }}
              >
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
