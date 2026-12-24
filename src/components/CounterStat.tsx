"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";
import { HERITAGE_EASE } from "@/lib/framer";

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
  duration = 1.4,
  dark = false,
}: CounterStatProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(cardRef, { once: true, amount: 0.3 });

  useEffect(() => {
    const el = numRef.current;
    if (!inView || !el) return;

    const controls = animate(0, end, {
      duration,
      ease: HERITAGE_EASE,
      onUpdate: (latest) => {
        el.textContent = String(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [inView, end, duration]);

  return (
    <div
      ref={cardRef}
      className="stat-card"
      style={
        dark
          ? {
              background: "rgba(255, 255, 255, 0.03)",
              borderColor: "rgba(228, 193, 112, 0.22)",
            }
          : undefined
      }
    >
      <div className="stat-number" style={dark ? { color: "#f9f1e2" } : undefined}>
        {prefix}
        <span ref={numRef}>{end}</span>
        <span
          className="stat-unit"
          style={dark ? { color: "var(--secondary-light)" } : undefined}
        >
          {suffix}
        </span>
      </div>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, delay: 0.12, ease: HERITAGE_EASE }}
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
        style={dark ? { color: "rgba(249, 241, 226, 0.7)", marginTop: 10 } : { marginTop: 10 }}
      >
        {label}
      </div>
    </div>
  );
}
