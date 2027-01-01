"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, motion, MotionConfig, useInView, useReducedMotion } from "framer-motion";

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

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface MaskedRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function MaskedReveal({
  children,
  delay = 0,
  duration = 0.55,
  immediate = false,
  className,
  style,
}: MaskedRevealProps) {
  if (immediate) {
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
          initial={{ y: 14 }}
          animate={{ y: 0 }}
          transition={{ duration, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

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
        initial={{ y: "90%", opacity: 0.001 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={VIEWPORT_ONCE}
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
  immediate?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function EditorialReveal({
  children,
  delay = 0,
  duration = 0.48,
  y = 14,
  immediate = false,
  className,
  style,
}: EditorialRevealProps) {
  if (immediate) {
    return (
      <motion.div
        className={className}
        style={style}
        initial={{ y }}
        animate={{ y: 0 }}
        transition={{ duration, delay, ease: EDITORIAL_EASE }}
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
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface PopInProps {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/** Spring pop-in entrance for badges, cards, and interactive chips. */
export function PopIn({
  children,
  delay = 0,
  immediate = false,
  className,
  style,
}: PopInProps) {
  if (immediate) {
    return (
      <motion.div
        className={className}
        style={style}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ ...SPRING_SNAPPY, delay }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ ...SPRING_SNAPPY, delay }}
    >
      {children}
    </motion.div>
  );
}

interface CountUpProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

/** Animated numeric counter triggered once when scrolled into view. */
export function CountUp({
  value,
  duration = 1.05,
  prefix = "",
  suffix = "",
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState<number | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!inView || prefersReduced || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;
    const controls = animate(0, value, {
      duration,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
      onComplete: () => setDisplay(value),
    });
    return () => controls.stop();
  }, [inView, value, duration, prefersReduced]);

  const renderedValue = prefersReduced ? value : inView ? (display ?? 0) : 0;

  return (
    <span ref={ref} className={className ? `tabular-nums ${className}` : "tabular-nums"}>
      {prefix}
      {renderedValue}
      {suffix}
    </span>
  );
}

interface TypewriterTextProps {
  text: string;
  speedMs?: number;
  active?: boolean;
  onProgress?: () => void;
  onComplete?: () => void;
}

/** Fast editorial typewriter reveal that preserves **bold** markdown segments. */
export function TypewriterText({
  text,
  speedMs = 14,
  active = true,
  onProgress,
  onComplete,
}: TypewriterTextProps) {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState<{ text: string; count: number }>({
    text,
    count: 0,
  });
  const onProgressRef = useRef(onProgress);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onProgressRef.current = onProgress;
    onCompleteRef.current = onComplete;
  }, [onProgress, onComplete]);

  useEffect(() => {
    if (!active || prefersReduced) return;
    let current = 0;
    const step = Math.max(1, Math.ceil(text.length / 75));
    const timer = window.setInterval(() => {
      current = Math.min(text.length, current + step);
      setProgress({ text, count: current });
      onProgressRef.current?.();
      if (current >= text.length) {
        window.clearInterval(timer);
        onCompleteRef.current?.();
      }
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [text, speedMs, active, prefersReduced]);

  const visibleCount = progress.text === text ? progress.count : 0;
  const shown = !active || prefersReduced ? text : text.slice(0, visibleCount);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {shown.split("\n").map((line, i) => {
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

const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315] as const;

/** Subtle gold textile-diamond burst overlay triggered when burstKey increments. */
export function GoldBurst({ burstKey }: { burstKey: number }) {
  const prefersReduced = useReducedMotion();
  if (burstKey <= 0 || prefersReduced) return null;

  return (
    <span
      key={burstKey}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "visible",
      }}
    >
      {BURST_ANGLES.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const dist = idx % 2 === 0 ? 30 : 22;
        const tx = Math.round(Math.cos(rad) * dist);
        const ty = Math.round(Math.sin(rad) * dist);
        return (
          <motion.span
            key={deg}
            initial={{ opacity: 0.95, scale: 0.5, x: 0, y: 0, rotate: 45 }}
            animate={{ opacity: 0, scale: 1.15, x: tx, y: ty, rotate: 135 }}
            transition={{ duration: 0.52, ease: EDITORIAL_EASE }}
            style={{
              position: "absolute",
              width: idx % 2 === 0 ? 6 : 4,
              height: idx % 2 === 0 ? 6 : 4,
              background: idx % 2 === 0 ? "var(--secondary-light)" : "var(--secondary)",
            }}
          />
        );
      })}
    </span>
  );
}
