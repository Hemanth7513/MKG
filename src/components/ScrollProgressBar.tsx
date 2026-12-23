"use client";

import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

export default function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const bar = barRef.current;
    if (!bar) return;

    const setScaleX = gsap.quickSetter(bar, "scaleX");
    setScaleX(0);

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        setScaleX(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  });

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 2.5,
        background: "linear-gradient(90deg, #7d1f16 0%, #b3822c 60%, #e4c170 100%)",
        transformOrigin: "0% 50%",
        transform: "scaleX(0)",
        zIndex: 9998,
        pointerEvents: "none",
        boxShadow: "0 0 8px rgba(179, 130, 44, 0.35)",
      }}
    />
  );
}
