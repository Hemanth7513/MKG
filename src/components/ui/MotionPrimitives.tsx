"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export const STORE_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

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

export function MaskedLine({
  children,
  delay = 0,
  duration = 0.72,
  immediate = false,
  className,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div style={{ overflow: "hidden" }}>
      <motion.div
        className={className}
        style={style}
        initial={{ y: "105%", opacity: 0 }}
        {...(immediate
          ? { animate: { y: "0%", opacity: 1 } }
          : {
              whileInView: { y: "0%", opacity: 1 },
              viewport: { once: true, amount: 0.3 },
            })}
        transition={{ duration, delay, ease: STORE_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function HairlineRule({
  origin = "left",
  delay = 0,
  width = "100%",
  color = "var(--secondary)",
  height = 1.5,
  style,
}: {
  origin?: "left" | "center";
  delay?: number;
  width?: string | number;
  color?: string;
  height?: number;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.65, delay, ease: STORE_EASE }}
      style={{
        width,
        height,
        background: color,
        transformOrigin: origin === "center" ? "center" : "left center",
        ...style,
      }}
    />
  );
}

export function AnimatedStat({
  value,
  duration = 900,
}: {
  value: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView || prefersReduced) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, prefersReduced, value, duration]);

  return <span ref={ref}>{display}</span>;
}

/** Spring pop-in entrance for status badges, chips, and floating accents. */
export function PopIn({
  children,
  delay = 0,
  immediate = false,
  className,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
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
      viewport={{ once: true, amount: 0.3 }}
      transition={{ ...SPRING_SNAPPY, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Fast editorial typewriter reveal preserving **bold** markdown segments. */
export function TypewriterText({
  text,
  speedMs = 13,
  active = true,
  onProgress,
  onComplete,
}: {
  text: string;
  speedMs?: number;
  active?: boolean;
  onProgress?: () => void;
  onComplete?: () => void;
}) {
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

/** Subtle gold diamond burst triggered whenever burstKey increments. */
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
            transition={{ duration: 0.5, ease: STORE_EASE }}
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

export { AnimatePresence };
