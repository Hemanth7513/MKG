"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  MotionConfig,
} from "framer-motion";
import { useSplash } from "@/components/SplashContext";

export const HERITAGE_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 260,
  damping: 26,
  mass: 0.85,
};

export const SPRING_SMOOTH = {
  type: "spring" as const,
  stiffness: 140,
  damping: 22,
  mass: 0.9,
};

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: HERITAGE_EASE, duration: 0.7 }}>
      {children}
    </MotionConfig>
  );
}

/**
 * Scroll-linked vertical parallax layer using Framer Motion useScroll + useSpring.
 * Lightweight, native-scroll friendly, silky 60fps.
 */
export function ParallaxLayer({
  children,
  offset = 42,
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

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const y = useTransform(smoothProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className} style={{ ...style, willChange: "transform" }}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Tactile 3D perspective tilt wrapper with soft warm parchment sheen on hover.
 */
export function HeritageTiltCard({
  children,
  className,
  style,
  maxTilt = 6,
  glare = true,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxTilt?: number;
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const isHovered = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [maxTilt, -maxTilt]), {
    stiffness: 240,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-maxTilt, maxTilt]), {
    stiffness: 240,
    damping: 24,
  });
  const glareOpacity = useSpring(isHovered, { stiffness: 200, damping: 24 });
  const glareX = useTransform(mouseX, [0, 1], [0, 100]);
  const glareY = useTransform(mouseY, [0, 1], [0, 100]);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 248, 228, 0.34), transparent 62%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
    isHovered.set(1);
  };

  const handleLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    isHovered.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        perspective: 1100,
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
        position: "relative",
        ...style,
      }}
    >
      {children}
      {glare && (
        <motion.div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",
            pointerEvents: "none",
            background: glareBg,
            opacity: glareOpacity,
            zIndex: 4,
          }}
        />
      )}
    </motion.div>
  );
}

/**
 * Calm editorial reveal using Framer Motion.
 */
export function FadeRise({
  children,
  delay = 0,
  duration = 0.72,
  y = 22,
  immediate = false,
  waitForSplash = false,
  className,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  immediate?: boolean;
  waitForSplash?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { splashDone } = useSplash();
  const ready = !waitForSplash || splashDone;

  if (immediate) {
    return (
      <motion.div
        className={className}
        style={style}
        initial={{ opacity: 0, y }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y }}
        transition={{ duration, delay, ease: HERITAGE_EASE }}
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
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration, delay, ease: HERITAGE_EASE }}
    >
      {children}
    </motion.div>
  );
}
