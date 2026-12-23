"use client";

import { useState, useEffect, useRef } from "react";
import { gsap, useGSAP, SILK_EASE, prefersReducedMotion } from "@/lib/gsap";

const messages = [
  { text: "WHOLESALE LADIES WEAR", lang: "en" },
  { text: "హోల్ సేల్ లేడీస్ వేర్", lang: "te" },
  { text: "थोक महिला वस्त्र", lang: "hi" },
  { text: "QUALITY IN EVERY THREAD", lang: "en" },
  { text: "విజయవాడ హోల్ సేల్ సెంటర్", lang: "te" },
  { text: "हर धागे में गुणवत्ता", lang: "hi" },
];

export default function LanguageTicker({ light = false }: { light?: boolean }) {
  const [index, setIndex] = useState(0);
  const textRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (prefersReducedMotion() || !textRef.current) {
        setIndex((prev) => (prev + 1) % messages.length);
        return;
      }

      gsap.to(textRef.current, {
        y: -14,
        opacity: 0,
        duration: 0.28,
        ease: "power2.in",
        onComplete: () => {
          setIndex((prev) => (prev + 1) % messages.length);
        },
      });
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  useGSAP(
    () => {
      if (!textRef.current || prefersReducedMotion()) return;
      gsap.fromTo(
        textRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.48, ease: SILK_EASE }
      );
      if (dotRef.current) {
        gsap.fromTo(
          dotRef.current,
          { scale: 1.5 },
          { scale: 1, duration: 0.5, ease: "power2.out" }
        );
      }
    },
    { dependencies: [index] }
  );

  const current = messages[index];
  const isLatin = current.lang === "en";

  return (
    <div style={{ height: 34, overflow: "hidden", display: "flex", alignItems: "center", gap: 12 }}>
      <div
        ref={dotRef}
        style={{
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: light ? "var(--secondary-light)" : "var(--secondary)",
          boxShadow: light ? "0 0 12px rgba(231, 198, 107, 0.7)" : "none",
          flexShrink: 0,
        }}
      />
      <span
        ref={textRef}
        style={{
          display: "inline-block",
          fontSize: "0.72rem",
          fontWeight: 700,
          color: light ? "var(--secondary-light)" : "var(--secondary)",
          letterSpacing: isLatin ? "3.4px" : "0.5px",
          textTransform: isLatin ? "uppercase" : "none",
          fontFamily: isLatin
            ? "var(--sans-font)"
            : current.lang === "te"
            ? "var(--telugu-font)"
            : "var(--devanagari-font)",
          lineHeight: 1.2,
        }}
      >
        {current.text}
      </span>
    </div>
  );
}
