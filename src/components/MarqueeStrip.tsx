"use client";

import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, Observer, prefersReducedMotion } from "@/lib/gsap";

interface MarqueeStripProps {
  items: string[];
  direction?: "left" | "right";
  speed?: number;
  dark?: boolean;
}

export default function MarqueeStrip({
  items,
  direction = "left",
  speed = 28,
  dark = false,
}: MarqueeStripProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const repeatedItems = [...items, ...items, ...items, ...items];

  useGSAP(
    () => {
      const outer = outerRef.current;
      const track = trackRef.current;
      if (!outer || !track || prefersReducedMotion()) return;

      const dirSign = direction === "right" ? -1 : 1;
      const loop = gsap.fromTo(
        track,
        { xPercent: dirSign > 0 ? 0 : -50 },
        {
          xPercent: dirSign > 0 ? -50 : 0,
          duration: speed,
          ease: "none",
          repeat: -1,
        }
      );

      let settleTween: gsap.core.Tween | null = null;
      const setBoost = (velocity: number) => {
        const clamped = gsap.utils.clamp(-3.5, 3.5, velocity / 600);
        if (Math.abs(clamped) < 0.08) return;
        const targetScale = dirSign * (1 + Math.abs(clamped));
        const signedScale = clamped < 0 ? -Math.abs(targetScale) : Math.abs(targetScale);

        settleTween?.kill();
        loop.timeScale(signedScale);
        settleTween = gsap.to(loop, {
          timeScale: dirSign,
          duration: 0.9,
          ease: "power2.out",
        });
      };

      const st = ScrollTrigger.create({
        onUpdate: (self) => setBoost(self.getVelocity()),
      });

      const obs = Observer.create({
        target: outer,
        type: "pointer",
        onHover: () => gsap.to(loop, { timeScale: dirSign * 0.25, duration: 0.4 }),
        onHoverEnd: () => gsap.to(loop, { timeScale: dirSign, duration: 0.5 }),
      });

      return () => {
        settleTween?.kill();
        obs.kill();
        st.kill();
        loop.kill();
      };
    },
    { scope: outerRef, dependencies: [direction, speed] }
  );

  return (
    <div
      ref={outerRef}
      className="marquee-outer"
      style={{
        background: dark
          ? "linear-gradient(90deg, #001813 0%, #00241d 50%, #001813 100%)"
          : "var(--surface)",
        borderColor: dark ? "rgba(216, 180, 84, 0.26)" : "var(--border)",
      }}
    >
      <div
        ref={trackRef}
        className="marquee-track"
        style={{ animation: "none" }}
      >
        {repeatedItems.map((item, i) => (
          <span
            key={i}
            className="marquee-item"
            style={{
              color: dark ? "rgba(253, 252, 247, 0.86)" : undefined,
              opacity: dark ? 0.92 : 0.86,
            }}
          >
            <span className="marquee-dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
