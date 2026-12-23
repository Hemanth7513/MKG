"use client";

import { useRef } from "react";
import { gsap, useGSAP, SILK_EASE, ZARI_EASE, prefersReducedMotion } from "@/lib/gsap";

interface StitchDividerProps {
  label?: string;
  color?: string;
}

export default function StitchDivider({
  label,
  color = "var(--secondary)",
}: StitchDividerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftLineRef = useRef<SVGLineElement>(null);
  const rightLineRef = useRef<SVGLineElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      if (prefersReducedMotion()) {
        if (leftLineRef.current) gsap.set(leftLineRef.current, { drawSVG: "0% 100%", opacity: 0.45 });
        if (rightLineRef.current) gsap.set(rightLineRef.current, { drawSVG: "0% 100%", opacity: 0.45 });
        if (centerRef.current) gsap.set(centerRef.current, { scale: 1, opacity: 1 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });

      if (centerRef.current) {
        tl.fromTo(
          centerRef.current,
          { scale: 0.35, opacity: 0, rotate: -45 },
          { scale: 1, opacity: 1, rotate: 0, duration: 0.6, ease: ZARI_EASE },
          0
        );
      }

      if (leftLineRef.current) {
        gsap.set(leftLineRef.current, { drawSVG: "100% 100%", opacity: 0 });
        tl.to(
          leftLineRef.current,
          { drawSVG: "0% 100%", opacity: 0.45, duration: 1.15, ease: SILK_EASE },
          0.12
        );
      }

      if (rightLineRef.current) {
        gsap.set(rightLineRef.current, { drawSVG: "0% 0%", opacity: 0 });
        tl.to(
          rightLineRef.current,
          { drawSVG: "0% 100%", opacity: 0.45, duration: 1.15, ease: SILK_EASE },
          0.12
        );
      }

      return () => {
        tl.kill();
      };
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "28px 0",
      }}
    >
      <svg height="4" style={{ flex: 1, overflow: "visible" }}>
        <line
          ref={leftLineRef}
          x1="0"
          y1="2"
          x2="100%"
          y2="2"
          stroke={color}
          strokeWidth="1.5"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
      </svg>

      <div
        ref={centerRef}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          flexShrink: 0,
        }}
      >
        <svg viewBox="0 0 28 28" width="22" height="22" style={{ color, opacity: 0.85 }}>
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
              letterSpacing: "0.34em",
              textTransform: "uppercase",
              color,
              opacity: 0.82,
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </span>
        )}
      </div>

      <svg height="4" style={{ flex: 1, overflow: "visible" }}>
        <line
          ref={rightLineRef}
          x1="0"
          y1="2"
          x2="100%"
          y2="2"
          stroke={color}
          strokeWidth="1.5"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
