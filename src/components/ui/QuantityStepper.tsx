"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SPRING_SNAPPY } from "@/components/ui/MotionPrimitives";

interface QuantityStepperProps {
  value: number;
  onDecrement: () => void;
  onIncrement: () => void;
  unitSingular: string;
  unitPlural: string;
  decreaseLabel: string;
  increaseLabel: string;
  onToggleWheel?: () => void;
  wheelOpen?: boolean;
}

/** Tactile +/- stepper with animated count readout and optional wheel picker trigger. */
export default function QuantityStepper({
  value,
  onDecrement,
  onIncrement,
  unitSingular,
  unitPlural,
  decreaseLabel,
  increaseLabel,
  onToggleWheel,
  wheelOpen = false,
}: QuantityStepperProps) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
      <motion.button
        type="button"
        aria-label={decreaseLabel}
        onClick={onDecrement}
        whileTap={{ scale: 0.9 }}
        disabled={value <= 1}
        style={{
          width: 30,
          height: 30,
          borderRadius: "var(--radius-sm)",
          border: "1px solid rgba(255,255,255,0.3)",
          background: "transparent",
          color: value <= 1 ? "rgba(255,249,240,0.35)" : "#fff9f0",
          cursor: value <= 1 ? "not-allowed" : "pointer",
        }}
      >
        −
      </motion.button>

      <button
        type="button"
        onClick={onToggleWheel}
        aria-expanded={onToggleWheel ? wheelOpen : undefined}
        title={onToggleWheel ? "Select sets with wheel picker" : undefined}
        className="tabular-nums"
        style={{
          minWidth: 64,
          height: 30,
          paddingInline: 8,
          borderRadius: "var(--radius-sm)",
          border: wheelOpen
            ? "1px solid var(--secondary-light)"
            : "1px solid rgba(255,255,255,0.16)",
          background: wheelOpen ? "rgba(236,197,114,0.14)" : "rgba(255,255,255,0.05)",
          color: wheelOpen ? "var(--secondary-light)" : "#fff9f0",
          fontSize: "0.82rem",
          fontWeight: 600,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: onToggleWheel ? "pointer" : "default",
          overflow: "hidden",
        }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={SPRING_SNAPPY}
          >
            {value} {value === 1 ? unitSingular : unitPlural}
          </motion.span>
        </AnimatePresence>
      </button>

      <motion.button
        type="button"
        aria-label={increaseLabel}
        onClick={onIncrement}
        whileTap={{ scale: 0.9 }}
        style={{
          width: 30,
          height: 30,
          borderRadius: "var(--radius-sm)",
          border: "1px solid rgba(255,255,255,0.3)",
          background: "transparent",
          color: "#fff9f0",
          cursor: "pointer",
        }}
      >
        +
      </motion.button>
    </div>
  );
}
