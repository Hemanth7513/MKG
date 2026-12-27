"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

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
