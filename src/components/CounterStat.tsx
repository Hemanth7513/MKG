"use client";

import { useRef } from "react";
import { gsap, useGSAP, SILK_EASE, prefersReducedMotion } from "@/lib/gsap";

interface CounterStatProps {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number;
  dark?: boolean;
}

export default function CounterStat({
  end,
  suffix = "",
  prefix = "",
  label,
  duration = 1.6,
  dark = false,
}: CounterStatProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      const numEl = numRef.current;
      if (!card || !numEl) return;

      if (prefersReducedMotion()) {
        numEl.textContent = String(end);
        if (lineRef.current) gsap.set(lineRef.current, { scaleX: 1 });
        return;
      }

      const counter = { val: 0 };
      numEl.textContent = "0";

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top 88%",
          once: true,
        },
      });

      tl.to(counter, {
        val: end,
        duration,
        ease: SILK_EASE,
        snap: { val: 1 },
        onUpdate: () => {
          numEl.textContent = String(Math.round(counter.val));
        },
      });

      if (lineRef.current) {
        tl.fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.75, ease: SILK_EASE },
          0.15
        );
      }

      return () => {
        tl.kill();
      };
    },
    { scope: cardRef, dependencies: [end, duration] }
  );

  return (
    <div
      ref={cardRef}
      className="stat-card"
      style={
        dark
          ? {
              background: "rgba(255, 255, 255, 0.03)",
              borderColor: "rgba(216, 180, 84, 0.2)",
            }
          : undefined
      }
    >
      <div
        className="stat-number"
        style={dark ? { color: "#fdfcf7" } : undefined}
      >
        {prefix}
        <span ref={numRef}>{end}</span>
        <span
          className="stat-unit"
          style={dark ? { color: "var(--secondary-light)" } : undefined}
        >
          {suffix}
        </span>
      </div>
      <div
        ref={lineRef}
        style={{
          width: 28,
          height: 1.5,
          background: dark ? "var(--secondary-light)" : "var(--secondary)",
          marginTop: 12,
          transformOrigin: "left center",
        }}
      />
      <div
        className="stat-label"
        style={
          dark
            ? { color: "rgba(253, 252, 247, 0.66)", marginTop: 10 }
            : { marginTop: 10 }
        }
      >
        {label}
      </div>
    </div>
  );
}
