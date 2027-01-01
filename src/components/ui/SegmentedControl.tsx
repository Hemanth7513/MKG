"use client";

import React from "react";
import { motion } from "framer-motion";
import { SPRING_SNAPPY } from "@/lib/motion";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  layoutId: string;
}

/** Animated pill segmented control using Framer Motion layoutId shape morphing. */
export default function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  layoutId,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      style={{
        display: "inline-flex",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-sm)",
        padding: 3,
        background: "var(--surface)",
      }}
    >
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            style={{
              position: "relative",
              border: "none",
              borderRadius: 2,
              padding: "9px 16px",
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: "pointer",
              background: "transparent",
              color: active ? "#fdfcf7" : "var(--primary)",
              zIndex: 1,
              transition: "color 0.2s ease",
            }}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={SPRING_SNAPPY}
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 2,
                  background: "var(--primary)",
                  zIndex: -1,
                }}
              />
            )}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
