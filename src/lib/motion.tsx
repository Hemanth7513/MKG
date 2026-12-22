"use client";

import React from "react";
import { motion } from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some" as const,
};

interface MaskedRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
  immediate?: boolean;
}

/**
 * Current editorial baseline-mask text reveal.
 * Slides content cleanly upward from inside an overflow-hidden frame.
 */
export function MaskedReveal({
  children,
  delay = 0,
  duration = 0.72,
  className,
  style,
  immediate = false,
}: MaskedRevealProps) {
  return (
    <span
      className={className}
      style={{
        display: "block",
        overflow: "hidden",
        paddingBottom: "0.08em",
        marginBottom: "-0.08em",
        ...style,
      }}
    >
      <motion.span
        style={{ display: "block" }}
        initial={{ y: "105%", opacity: 0.001 }}
        {...(immediate
          ? { animate: { y: "0%", opacity: 1 } }
          : { whileInView: { y: "0%", opacity: 1 }, viewport: VIEWPORT_ONCE })}
        transition={{ duration, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Smooth, weighted scroll-in block reveal using GPU-composited properties only.
 */
export function EditorialReveal({
  children,
  delay = 0,
  duration = 0.65,
  y = 20,
  className,
  style,
}: EditorialRevealProps) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
