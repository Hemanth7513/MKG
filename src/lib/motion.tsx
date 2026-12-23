"use client";

import React, { useRef } from "react";
import {
  gsap,
  useGSAP,
  SplitText,
  ScrollTrigger,
  SILK_EASE,
  containsIndicScript,
  prefersReducedMotion,
} from "@/lib/gsap";
import { useSplash } from "@/components/SplashContext";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface MaskedRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
  immediate?: boolean;
  waitForSplash?: boolean;
  splitBy?: "chars" | "words" | "lines";
  deps?: unknown[];
}

/**
 * GSAP SplitText editorial reveal.
 * Uses masked character/word/line choreography with automatic Indic script safety
 * (never breaks Telugu or Devanagari conjuncts) and autoSplit font/resize handling.
 */
export function MaskedReveal({
  children,
  delay = 0,
  duration = 0.85,
  className,
  style,
  immediate = false,
  waitForSplash = false,
  splitBy = "words",
  deps = [],
}: MaskedRevealProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const { splashDone } = useSplash();
  const ready = !waitForSplash || splashDone;

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el || !ready) return;

      if (prefersReducedMotion()) {
        gsap.set(el, { opacity: 1, clearProps: "transform" });
        return;
      }

      const rawText = el.textContent || "";
      const isIndic = containsIndicScript(rawText);
      const effectiveMode = isIndic ? "lines" : splitBy;

      const splitType =
        effectiveMode === "chars"
          ? "lines,words,chars"
          : effectiveMode === "words"
          ? "lines,words"
          : "lines";

      let tween: gsap.core.Animation | null = null;

      const split = SplitText.create(el, {
        type: splitType,
        tag: "span",
        mask: effectiveMode,
        linesClass: "gsap-split-line",
        wordsClass: "gsap-split-word",
        charsClass: "gsap-split-char",
        autoSplit: true,
        onSplit(self) {
          const targets =
            effectiveMode === "chars"
              ? self.chars
              : effectiveMode === "words"
              ? self.words
              : self.lines;

          if (!targets.length) return;

          const staggerVal =
            effectiveMode === "chars" ? 0.018 : effectiveMode === "words" ? 0.045 : 0.09;

          tween?.kill();
          tween = gsap.from(targets, {
            yPercent: 115,
            opacity: 0.01,
            rotateX: effectiveMode === "chars" ? -18 : 0,
            duration,
            delay,
            stagger: staggerVal,
            ease: SILK_EASE,
            clearProps: "transform",
            ...(immediate
              ? {}
              : {
                  scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    once: true,
                  },
                }),
          });
          return tween;
        },
      });

      return () => {
        tween?.kill();
        split.revert();
      };
    },
    { scope: containerRef, dependencies: [ready, immediate, splitBy, ...deps], revertOnUpdate: true }
  );

  return (
    <span
      ref={containerRef}
      className={className}
      style={{
        display: "block",
        opacity: waitForSplash && !splashDone ? 0 : 1,
        ...style,
      }}
    >
      {children}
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
  immediate?: boolean;
  waitForSplash?: boolean;
  variant?: "lift" | "curtain";
}

/**
 * GSAP ScrollTrigger block reveal supporting tactile lift or silk-curtain clipPath unveil.
 */
export function EditorialReveal({
  children,
  delay = 0,
  duration = 0.8,
  y = 28,
  className,
  style,
  immediate = false,
  waitForSplash = false,
  variant = "lift",
}: EditorialRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { splashDone } = useSplash();
  const ready = !waitForSplash || splashDone;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !ready) return;

      if (prefersReducedMotion()) {
        gsap.set(el, { opacity: 1, clearProps: "transform,clipPath" });
        return;
      }

      if (variant === "curtain") {
        gsap.fromTo(
          el,
          { clipPath: "inset(14% 0% 0% 0% round 18px)", opacity: 0.05, y: 18 },
          {
            clipPath: "inset(0% 0% 0% 0% round 18px)",
            opacity: 1,
            y: 0,
            duration: duration + 0.15,
            delay,
            ease: SILK_EASE,
            clearProps: "clipPath,transform",
            ...(immediate
              ? {}
              : {
                  scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    once: true,
                  },
                }),
          }
        );
        return;
      }

      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease: SILK_EASE,
          clearProps: "transform",
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: "top 89%",
                  once: true,
                },
              }),
        }
      );
    },
    { scope: ref, dependencies: [ready, immediate, variant], revertOnUpdate: true }
  );

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: waitForSplash && !splashDone ? 0 : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Helper hook for staggered ScrollTrigger.batch card grids.
 */
export function useBatchReveal(
  containerRef: React.RefObject<HTMLElement | null>,
  selector: string,
  deps: unknown[] = []
) {
  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const items = gsap.utils.toArray<HTMLElement>(selector, container);
      if (!items.length) return;

      if (prefersReducedMotion()) {
        gsap.set(items, { opacity: 1, y: 0, scale: 1 });
        return;
      }

      gsap.set(items, { opacity: 0, y: 34, scale: 0.97 });

      const triggers = ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            stagger: 0.08,
            ease: SILK_EASE,
            clearProps: "transform",
          });
        },
      });

      return () => {
        triggers.forEach((tr) => tr.kill());
      };
    },
    { scope: containerRef, dependencies: deps, revertOnUpdate: true }
  );
}
