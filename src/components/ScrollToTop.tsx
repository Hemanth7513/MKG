"use client";

import React, { useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger, ScrollSmoother, prefersReducedMotion } from "@/lib/gsap";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const ringRef = useRef<SVGPathElement>(null);

  useGSAP(() => {
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const scrollTop = self.scroll();
        const shouldShow = scrollTop > 280;
        setVisible((prev) => (prev !== shouldShow ? shouldShow : prev));

        if (ringRef.current) {
          const pct = Math.min(100, Math.max(0, self.progress * 100));
          gsap.set(ringRef.current, { drawSVG: `0% ${pct}%` });
        }
      },
    });

    return () => {
      trigger.kill();
    };
  });

  useGSAP(
    () => {
      const btn = btnRef.current;
      if (!btn) return;
      if (prefersReducedMotion()) {
        gsap.set(btn, {
          opacity: visible ? 1 : 0,
          scale: 1,
          y: 0,
          pointerEvents: visible ? "auto" : "none",
        });
        return;
      }

      gsap.to(btn, {
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.72,
        y: visible ? 0 : 18,
        duration: 0.35,
        ease: "power3.out",
        pointerEvents: visible ? "auto" : "none",
      });
    },
    { dependencies: [visible] }
  );

  const scrollToTop = () => {
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo(0, true);
    } else {
      gsap.to(window, {
        scrollTo: { y: 0, autoKill: true },
        duration: 0.9,
        ease: "power3.inOut",
      });
    }
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      style={{
        position: "fixed",
        bottom: "32px",
        left: "32px",
        zIndex: 999,
        width: "48px",
        height: "48px",
        borderRadius: "50%",
        background: "rgba(93, 23, 16, 0.94)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(228, 193, 112, 0.45)",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 10px 28px rgba(42, 28, 22, 0.25)",
        padding: 0,
        opacity: 0,
        pointerEvents: "none",
      }}
    >
      <svg
        viewBox="0 0 36 36"
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          transform: "rotate(-90deg)",
        }}
      >
        <path
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="rgba(216, 180, 84, 0.18)"
          strokeWidth="2.2"
        />
        <path
          ref={ringRef}
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="#e7c66b"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#e7c66b"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: 17, height: 17, position: "relative", zIndex: 2 }}
      >
        <line x1="12" y1="19" x2="12" y2="5" />
        <polyline points="5 12 12 5 19 12" />
      </svg>
    </button>
  );
}
