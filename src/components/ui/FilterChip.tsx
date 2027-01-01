"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SPRING_SNAPPY } from "@/components/ui/MotionPrimitives";
import { CheckIcon } from "@/components/ui/Icons";

interface FilterChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
  count?: number;
  showCheck?: boolean;
  layoutId?: string;
}

/** Tactile pill chip for category filtering and multi-select enquiries. */
export default function FilterChip({
  label,
  active,
  onClick,
  count,
  showCheck = false,
  layoutId,
}: FilterChipProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      whileTap={{ scale: 0.96 }}
      transition={SPRING_SNAPPY}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        minHeight: 38,
        padding: "7px 14px",
        borderRadius: 999,
        border: active ? "1px solid var(--primary)" : "1px solid var(--border)",
        background: layoutId ? "transparent" : active ? "var(--primary)" : "var(--surface)",
        color: active ? "#fff9f0" : "var(--primary)",
        fontFamily: "var(--sans-font)",
        fontSize: "0.76rem",
        fontWeight: 600,
        letterSpacing: "0.06em",
        cursor: "pointer",
        zIndex: 1,
        transition: "color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease",
      }}
    >
      {layoutId && active && (
        <motion.span
          layoutId={layoutId}
          transition={SPRING_SNAPPY}
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 999,
            background: "var(--primary)",
            zIndex: -1,
          }}
        />
      )}

      <AnimatePresence initial={false} mode="popLayout">
        {showCheck && active && (
          <motion.span
            key="chip-check"
            initial={{ opacity: 0, scale: 0.5, width: 0 }}
            animate={{ opacity: 1, scale: 1, width: "auto" }}
            exit={{ opacity: 0, scale: 0.5, width: 0 }}
            transition={SPRING_SNAPPY}
            style={{ display: "inline-flex", alignItems: "center", overflow: "hidden" }}
          >
            <CheckIcon size={13} />
          </motion.span>
        )}
      </AnimatePresence>

      <span>{label}</span>

      {typeof count === "number" && (
        <span
          className="tabular-nums"
          style={{
            fontSize: "0.68rem",
            padding: "1px 6px",
            borderRadius: 999,
            background: active ? "rgba(236, 197, 114, 0.22)" : "var(--surface-subtle)",
            color: active ? "var(--secondary-light)" : "var(--muted)",
          }}
        >
          {count}
        </span>
      )}
    </motion.button>
  );
}
