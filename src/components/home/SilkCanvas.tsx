"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Ribbon {
  y: number;
  amp: number;
  freq: number;
  speed: number;
  c1: string;
  c2: string;
}

const RIBBONS: readonly Ribbon[] = [
  {
    y: 0.72,
    amp: 54,
    freq: 0.0036,
    speed: 0.011,
    c1: "rgba(176, 28, 76, 0.56)",
    c2: "rgba(236, 197, 114, 0.10)",
  },
  {
    y: 0.58,
    amp: 62,
    freq: 0.0028,
    speed: -0.0085,
    c1: "rgba(15, 118, 122, 0.44)",
    c2: "rgba(15, 118, 122, 0.05)",
  },
  {
    y: 0.82,
    amp: 40,
    freq: 0.0048,
    speed: 0.014,
    c1: "rgba(216, 138, 30, 0.34)",
    c2: "rgba(236, 197, 114, 0.07)",
  },
  {
    y: 0.44,
    amp: 50,
    freq: 0.0024,
    speed: 0.0065,
    c1: "rgba(116, 22, 82, 0.42)",
    c2: "rgba(224, 96, 126, 0.05)",
  },
];

const MOTES = Array.from({ length: 28 }, (_, i) => ({
  x: (i * 0.037 + 0.05) % 1,
  y: (i * 0.069 + 0.1) % 1,
  r: 0.8 + (i % 3) * 0.65,
  vy: 0.00035 + (i % 4) * 0.0002,
  phase: i * 0.75,
}));

/**
 * Interactive jewel-tone silk waves edged with shimmering zari threads.
 * Pauses cleanly when hidden and renders a single calm frame under reduced-motion.
 */
export default function SilkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let t = 0;
    let rafId = 0;
    let mx = 0.55;
    let my = 0.48;
    let targetMx = 0.55;
    let targetMy = 0.48;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      if (!w || !h) return;

      mx += (targetMx - mx) * 0.055;
      my += (targetMy - my) * 0.055;

      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#1c0714");
      bg.addColorStop(0.55, "#320d23");
      bg.addColorStop(1, "#0b272a");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Soft ambient warm spotlight following pointer
      const glow = ctx.createRadialGradient(
        w * mx,
        h * my,
        10,
        w * mx,
        h * my,
        Math.max(w, h) * 0.48
      );
      glow.addColorStop(0, "rgba(236, 197, 114, 0.14)");
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      RIBBONS.forEach((r, idx) => {
        ctx.beginPath();
        const baseY = h * r.y + (my - 0.5) * 38;
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 14) {
          const dist = Math.abs(x / w - mx);
          const ripple =
            Math.max(0, 1 - dist * 2.1) * 28 * Math.sin(t * 0.05 + idx);
          const y =
            baseY +
            Math.sin(x * r.freq + t * r.speed + idx * 1.4) * r.amp +
            Math.cos(x * r.freq * 0.55 - t * r.speed * 0.8) * (r.amp * 0.45) +
            ripple;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, baseY - r.amp, 0, h);
        grad.addColorStop(0, r.c1);
        grad.addColorStop(1, r.c2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Fine zari-gold thread edge
        ctx.beginPath();
        for (let x = 0; x <= w; x += 14) {
          const dist = Math.abs(x / w - mx);
          const ripple =
            Math.max(0, 1 - dist * 2.1) * 28 * Math.sin(t * 0.05 + idx);
          const y =
            baseY +
            Math.sin(x * r.freq + t * r.speed + idx * 1.4) * r.amp +
            Math.cos(x * r.freq * 0.55 - t * r.speed * 0.8) * (r.amp * 0.45) +
            ripple;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = "rgba(236, 197, 114, 0.34)";
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Shimmering zari dust motes
      MOTES.forEach((m) => {
        if (!prefersReduced) {
          m.y -= m.vy;
          if (m.y < -0.05) m.y = 1.05;
        }
        const alpha = 0.22 + 0.28 * Math.sin(t * 0.03 + m.phase);
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(236, 197, 114, ${alpha.toFixed(2)})`;
        ctx.fill();
      });
    };

    const tick = () => {
      if (!document.hidden) {
        t += 1;
        drawFrame();
      }
      rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMx = (e.clientX - rect.left) / rect.width;
      targetMy = (e.clientY - rect.top) / rect.height;
    };

    resize();
    drawFrame();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    if (!prefersReduced) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
        pointerEvents: "none",
      }}
    />
  );
}
