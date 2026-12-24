"use client";

import { motion } from "framer-motion";
import { HERITAGE_EASE } from "@/lib/framer";

interface StitchDividerProps {
  label?: string;
  color?: string;
}

export default function StitchDivider({
  label,
  color = "var(--secondary)",
}: StitchDividerProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "28px 0",
      }}
    >
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 0.55 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: HERITAGE_EASE }}
        style={{
          flex: 1,
          height: 0,
          borderTop: `1.5px dashed ${color}`,
          transformOrigin: "right center",
        }}
      />

      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: HERITAGE_EASE }}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          flexShrink: 0,
        }}
      >
        <svg viewBox="0 0 28 28" width="20" height="20" style={{ color, opacity: 0.85 }} aria-hidden="true">
          <path
            d="M14 2 L24 14 L14 26 L4 14 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <circle cx="14" cy="14" r="2.2" fill="currentColor" />
        </svg>
        {label && (
          <span
            style={{
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color,
              opacity: 0.88,
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </span>
        )}
      </motion.div>

      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 0.55 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: HERITAGE_EASE }}
        style={{
          flex: 1,
          height: 0,
          borderTop: `1.5px dashed ${color}`,
          transformOrigin: "left center",
        }}
      />
    </div>
  );
}
