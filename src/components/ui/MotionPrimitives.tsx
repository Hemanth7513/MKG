"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export const STORE_EASE = [0.22, 1, 0.36, 1] as const;

export function RevealBlock({
  children,
  delay = 0,
  duration = 0.62,
  y = 22,
  immediate = false,
  className,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  immediate?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  if (immediate) {
    return (
      <motion.div
        className={className}
        style={style}
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay, ease: STORE_EASE }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration, delay, ease: STORE_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxFrame({
  children,
  offset = 32,
  className,
  style,
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 28,
    restDelta: 0.001,
  });
  const y = useTransform(smooth, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className} style={{ ...style, willChange: "transform" }}>
      <motion.div style={{ y, height: "100%" }}>{children}</motion.div>
    </div>
  );
}

export function StoreTicker({
  items,
  speed = 32,
}: {
  items: readonly string[];
  speed?: number;
}) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      style={{
        overflow: "hidden",
        whiteSpace: "nowrap",
        background: "var(--primary-deep)",
        color: "rgba(253, 252, 247, 0.9)",
        borderTop: "1px solid rgba(215, 182, 101, 0.25)",
        borderBottom: "1px solid rgba(215, 182, 101, 0.25)",
        paddingBlock: 13,
      }}
    >
      <motion.div
        style={{ display: "inline-flex", width: "max-content", willChange: "transform" }}
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: speed, ease: "linear" }}
      >
        {repeated.map((item, idx) => (
          <span
            key={idx}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 24,
              paddingRight: 42,
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 5,
                height: 5,
                transform: "rotate(45deg)",
                background: "var(--secondary-light)",
                flexShrink: 0,
              }}
            />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
