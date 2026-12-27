"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorMode = "default" | "pointer" | "drag" | "view";

export default function EditorialCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const enableTimer = window.setTimeout(() => setEnabled(true), 0);

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setMode("default");
        return;
      }

      const custom = target.closest("[data-cursor]")?.getAttribute("data-cursor");
      if (custom === "drag") {
        setMode("drag");
      } else if (custom === "view") {
        setMode("view");
      } else if (target.closest("a, button, [role='button'], input, textarea")) {
        setMode("pointer");
      } else {
        setMode("default");
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.clearTimeout(enableTimer);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const isPill = mode === "drag" || mode === "view";
  const ringSize = isPill ? 58 : mode === "pointer" ? 42 : 28;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9998,
        opacity: visible ? 1 : 0,
        transition: "opacity 0.2s ease",
      }}
    >
      {/* Trailing Gold Ring / Mode Pill */}
      <motion.div
        style={{
          position: "fixed",
          left: ringX,
          top: ringY,
          x: "-50%",
          y: "-50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 999,
          border: isPill
            ? "1px solid rgba(236, 197, 114, 0.9)"
            : "1px solid rgba(181, 129, 36, 0.58)",
          background: isPill
            ? "rgba(36, 8, 23, 0.86)"
            : mode === "pointer"
              ? "rgba(236, 197, 114, 0.14)"
              : "transparent",
          backdropFilter: isPill ? "blur(6px)" : undefined,
        }}
        animate={{
          width: ringSize,
          height: ringSize,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
      >
        {isPill && (
          <span
            style={{
              fontSize: "0.56rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#ecc572",
            }}
          >
            {mode === "drag" ? "Drag" : "View"}
          </span>
        )}
      </motion.div>

      {/* Crisp Center Dot */}
      {!isPill && (
        <motion.div
          style={{
            position: "fixed",
            left: rawX,
            top: rawY,
            x: "-50%",
            y: "-50%",
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: "var(--secondary-light)",
          }}
        />
      )}
    </div>
  );
}
