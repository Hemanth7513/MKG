"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { CollectionItem } from "@/lib/collections";
import { useLanguage } from "@/components/LanguageContext";
import { ArrowLeftIcon, ArrowRightIcon, ExpandIcon } from "@/components/ui/Icons";

interface Showcase3DProps {
  items: readonly CollectionItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onEnlarge: (item: CollectionItem) => void;
}

const LOOK_MOODS: Record<string, { primary: string; secondary: string }> = {
  "3piece": { primary: "rgba(202, 128, 36, 0.18)", secondary: "rgba(130, 68, 24, 0.12)" },
  lehangas: { primary: "rgba(218, 114, 124, 0.18)", secondary: "rgba(92, 152, 146, 0.14)" },
  nightwear: { primary: "rgba(74, 86, 102, 0.14)", secondary: "rgba(182, 152, 124, 0.14)" },
  leggings: { primary: "rgba(156, 30, 74, 0.16)", secondary: "rgba(15, 110, 116, 0.14)" },
  fancy: { primary: "rgba(208, 110, 88, 0.18)", secondary: "rgba(138, 44, 58, 0.12)" },
  coord: { primary: "rgba(152, 124, 174, 0.18)", secondary: "rgba(74, 50, 96, 0.12)" },
};

export default function Showcase3D({
  items,
  activeIndex,
  onSelectIndex,
  onEnlarge,
}: Showcase3DProps) {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [viewport, setViewport] = useState({ perspective: 1320, spread: 315 });

  const stageRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const zariPathRef = useRef<SVGPathElement>(null);
  const echoPathRef = useRef<SVGPathElement>(null);
  const thirdPathRef = useRef<SVGPathElement>(null);
  const stitchNodeRef = useRef<SVGCircleElement>(null);

  const wheelLockRef = useRef<number>(0);
  const didDragRef = useRef(false);
  const prevIndexRef = useRef(activeIndex);

  // Compositor-only tilt motion values (zero React re-renders during pointer move)
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const tiltRx = useSpring(rawRx, { stiffness: 260, damping: 26, mass: 0.4 });
  const tiltRy = useSpring(rawRy, { stiffness: 260, damping: 26, mass: 0.4 });

  // Continuous flow + spring tension refs (updated via RAF without React re-renders)
  const pullRef = useRef(0);
  const velRef = useRef(0);
  const phaseRef = useRef(0);
  const scrollTargetRef = useRef(0);
  const scrollSmoothRef = useRef(0);
  const isDraggingRef = useRef(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setViewport({ perspective: 780, spread: 185 });
      } else if (w < 1024) {
        setViewport({ perspective: 1080, spread: 260 });
      } else {
        setViewport({ perspective: 1320, spread: 315 });
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const drawThread = useCallback((pullVal: number, phase: number) => {
    const stage = stageRef.current;
    const zariPath = zariPathRef.current;
    const echoPath = echoPathRef.current;
    const thirdPath = thirdPathRef.current;
    const node = stitchNodeRef.current;
    if (!stage || !zariPath || !echoPath || !thirdPath || !node) return;

    const w = stage.clientWidth || 960;
    const h = stage.clientHeight || 460;
    const midY = h * 0.49;
    const cx = w * 0.5;
    const clampedPull = Math.max(-160, Math.min(160, pullVal));
    const tipX = cx + clampedPull * 0.72;
    const sag = Math.abs(clampedPull) * 0.3;

    const wave1 = Math.sin(phase) * 26;
    const wave2 = Math.cos(phase * 0.78 + 1.1) * 32;
    const wave3 = Math.sin(phase * 0.62 + 2.3) * 24;

    const d = `M 0,${midY - 64 + wave1 * 0.55} C ${w * 0.2},${midY - 115 - wave2} ${w * 0.36},${midY - 24 + wave1} ${tipX},${midY - sag * 0.42 + wave3 * 0.45} S ${w * 0.8},${midY - 96 + wave2} ${w},${midY - 52 - wave1 * 0.5}`;
    const dEcho = `M 0,${midY + 88 - wave2 * 0.5} C ${w * 0.24},${midY + 132 + wave1 + sag * 0.6} ${w * 0.42},${midY + 54 - wave2} ${tipX},${midY + 78 + sag * 0.35 - wave1 * 0.35} S ${w * 0.78},${midY + 128 - wave3} ${w},${midY + 74 + wave2 * 0.45}`;
    const dThird = `M 0,${midY + 148 + wave3 * 0.55} C ${w * 0.28},${midY + 108 - wave1 * 0.9} ${w * 0.46},${midY + 172 + wave2 * 0.85} ${cx},${midY + 142 - wave2 * 0.45} S ${w * 0.74},${midY + 112 + wave1 * 0.8} ${w},${midY + 154 - wave3 * 0.5}`;

    zariPath.setAttribute("d", d);
    echoPath.setAttribute("d", dEcho);
    thirdPath.setAttribute("d", dThird);
    node.setAttribute("cx", String(tipX));
    node.setAttribute("cy", String(midY - sag * 0.42 + wave3 * 0.45));
  }, []);

  // Viewport-gated slow flowing wave loop + spring tension + scroll reaction
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const onScroll = () => {
      scrollTargetRef.current = window.scrollY * 0.008;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    if (prefersReduced) {
      drawThread(0, 0);
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
    }

    let inView = true;

    const step = () => {
      if (!inView) {
        rafRef.current = 0;
        return;
      }
      if (!document.hidden) {
        phaseRef.current += 0.012;
        scrollSmoothRef.current += (scrollTargetRef.current - scrollSmoothRef.current) * 0.06;

        if (!isDraggingRef.current) {
          const force = -0.13 * pullRef.current;
          velRef.current = (velRef.current + force) * 0.78;
          pullRef.current += velRef.current;
          if (Math.abs(pullRef.current) < 0.08 && Math.abs(velRef.current) < 0.08) {
            pullRef.current = 0;
            velRef.current = 0;
          }
        }

        drawThread(pullRef.current, phaseRef.current + scrollSmoothRef.current);
      }
      rafRef.current = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView && rafRef.current === 0) {
          rafRef.current = requestAnimationFrame(step);
        } else if (!inView && rafRef.current !== 0) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = 0;
        }
      },
      { threshold: 0 }
    );
    io.observe(stageEl);

    rafRef.current = requestAnimationFrame(step);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [drawThread, prefersReduced]);

  // Trigger a taut pull impulse whenever activeIndex switches
  useEffect(() => {
    const prev = prevIndexRef.current;
    if (prev !== activeIndex) {
      let diff = activeIndex - prev;
      const half = Math.floor(items.length / 2);
      if (diff > half) diff -= items.length;
      if (diff < -half) diff += items.length;
      const dir = diff >= 0 ? 1 : -1;

      if (!prefersReduced && !isDraggingRef.current) {
        pullRef.current = -dir * 105;
        velRef.current = -dir * 14;
      }
      prevIndexRef.current = activeIndex;
    }
  }, [activeIndex, items.length, prefersReduced]);

  const goPrev = () => onSelectIndex((activeIndex - 1 + items.length) % items.length);
  const goNext = () => onSelectIndex((activeIndex + 1) % items.length);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === "ArrowLeft") onSelectIndex((activeIndex - 1 + items.length) % items.length);
      else if (e.key === "ArrowRight") onSelectIndex((activeIndex + 1) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length, onSelectIndex]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 18) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 420) return;
    wheelLockRef.current = now;
    if (e.deltaX > 0) goNext();
    else goPrev();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRx.set((0.5 - py) * 9);
    rawRy.set((px - 0.5) * 10);
    if (sheenRef.current) {
      sheenRef.current.style.setProperty("--sx", `${(px * 100).toFixed(1)}%`);
      sheenRef.current.style.setProperty("--sy", `${(py * 100).toFixed(1)}%`);
      sheenRef.current.style.opacity = "1";
    }
  };

  const handlePointerLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  const activeItem = items[activeIndex];
  const mood = LOOK_MOODS[activeItem.id] ?? {
    primary: "rgba(181, 129, 36, 0.16)",
    secondary: "rgba(68, 18, 43, 0.1)",
  };
  const currentLabel = String(activeIndex + 1).padStart(2, "0");
  const totalLabel = String(items.length).padStart(2, "0");

  return (
    <div>
      {/* 3D Stage with subtle chromatic wash, Zari Pull Thread & soft edge fade mask */}
      <div
        ref={stageRef}
        onWheel={handleWheel}
        style={{
          position: "relative",
          width: "100%",
          height: "clamp(420px, 56vw, 500px)",
          perspective: `${viewport.perspective}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        {/* Subtle per-look chromatic wash behind the carousel */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: `
              radial-gradient(ellipse 46% 62% at 44% 46%, ${mood.primary} 0%, transparent 72%),
              radial-gradient(ellipse 44% 58% at 58% 54%, ${mood.secondary} 0%, transparent 74%)
            `,
            transition: "background 0.7s ease",
          }}
        />

        {/* Golden Zari Pull Thread reacting to card drag & slide tension */}
        <svg
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
        >
          <defs>
            <linearGradient id="zari-thread-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#b58124" stopOpacity="0.22" />
              <stop offset="28%" stopColor="#c48e29" stopOpacity="0.82" />
              <stop offset="50%" stopColor="#ecc572" stopOpacity="0.96" />
              <stop offset="72%" stopColor="#c48e29" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#b58124" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <path ref={zariPathRef} fill="none" stroke="url(#zari-thread-grad)" strokeWidth="2.1" />
          <path ref={echoPathRef} fill="none" stroke="rgba(142, 27, 53, 0.56)" strokeWidth="1.65" />
          <path ref={thirdPathRef} fill="none" stroke="rgba(15, 94, 99, 0.54)" strokeWidth="1.5" />
          <circle ref={stitchNodeRef} r="3.8" fill="#ecc572" stroke="#44122b" strokeWidth="1.35" />
        </svg>

        {/* Grounded ambient floor shadow beneath active card */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: "clamp(10px, 2vw, 22px)",
            left: "50%",
            transform: "translateX(-50%)",
            width: "min(290px, 64vw)",
            height: 28,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(36, 8, 23, 0.22) 0%, rgba(36, 8, 23, 0.05) 55%, transparent 78%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "relative",
            width: "min(300px, 70vw)",
            aspectRatio: "3 / 4",
            transformStyle: "preserve-3d",
          }}
        >
          {items.map((item, i) => {
            let offset = i - activeIndex;
            const half = Math.floor(items.length / 2);
            if (offset > half) offset -= items.length;
            if (offset < -half) offset += items.length;

            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const isVisible = absOffset <= 2;
            const arcY = absOffset * absOffset * 9;

            return (
              <motion.div
                key={item.id}
                onClick={() => {
                  if (didDragRef.current) {
                    didDragRef.current = false;
                    return;
                  }
                  if (isCenter) onEnlarge(item);
                  else onSelectIndex(i);
                }}
                drag={isCenter ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragStart={() => {
                  didDragRef.current = true;
                  isDraggingRef.current = true;
                }}
                onDrag={(_, info) => {
                  if (prefersReduced) return;
                  pullRef.current = info.offset.x * 0.95;
                }}
                onDragEnd={(_, info) => {
                  isDraggingRef.current = false;
                  const fastLeft = info.velocity.x < -380;
                  const fastRight = info.velocity.x > 380;
                  if (info.offset.x < -42 || fastLeft) goNext();
                  else if (info.offset.x > 42 || fastRight) goPrev();
                  window.setTimeout(() => {
                    didDragRef.current = false;
                  }, 80);
                }}
                whileHover={
                  !isCenter && isVisible
                    ? { y: arcY - 8, scale: absOffset === 1 ? 0.88 : 0.75 }
                    : undefined
                }
                animate={{
                  x: offset * viewport.spread,
                  y: arcY,
                  z: isCenter ? 72 : absOffset === 1 ? -96 : -210,
                  rotateY: isCenter ? 0 : offset * -22,
                  scale: isCenter ? 1 : absOffset === 1 ? 0.85 : 0.72,
                  opacity: isCenter ? 1 : absOffset === 1 ? 0.82 : isVisible ? 0.44 : 0,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 28, mass: 0.85 }}
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: items.length - absOffset,
                  cursor: isCenter ? "grab" : "pointer",
                  pointerEvents: isVisible ? "auto" : "none",
                  willChange: "transform, opacity",
                }}
              >
                <motion.div
                  onPointerMove={isCenter ? handlePointerMove : undefined}
                  onPointerLeave={isCenter ? handlePointerLeave : undefined}
                  className={isCenter ? "luminous-frame showcase-center-card" : undefined}
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    borderRadius: "var(--radius-md)",
                    overflow: "hidden",
                    padding: isCenter ? 2 : 0,
                    border: isCenter
                      ? "1px solid rgba(236, 197, 114, 0.45)"
                      : "1px solid var(--border)",
                    boxShadow: isCenter ? "var(--shadow-lg)" : "var(--shadow-xs)",
                    background: "var(--surface-subtle)",
                    rotateX: isCenter ? tiltRx : 0,
                    rotateY: isCenter ? tiltRy : 0,
                    transformStyle: "preserve-3d",
                    transition: "box-shadow 0.35s ease, border-color 0.35s ease",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      height: "100%",
                      borderRadius: "calc(var(--radius-md) - 2px)",
                      overflow: "hidden",
                      zIndex: 1,
                    }}
                  >
                    <Image
                      src={item.img}
                      alt={t(item.titleKey)}
                      fill
                      sizes="320px"
                      priority={absOffset <= 1}
                      className={isCenter ? "showcase-center-img" : undefined}
                      style={{
                        objectFit: "cover",
                        objectPosition: "top center",
                        transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />

                    {/* Pointer-tracking radial gold sheen (zero React re-renders) */}
                    {isCenter && (
                      <div
                        ref={sheenRef}
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          inset: 0,
                          pointerEvents: "none",
                          opacity: 0,
                          transition: "opacity 0.32s ease",
                          background:
                            "radial-gradient(260px circle at var(--sx, 50%) var(--sy, 35%), rgba(215, 182, 101, 0.24), transparent 68%)",
                        }}
                      />
                    )}

                    {isCenter && (
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        className="zoom-trigger"
                        aria-label={`${t("view_enlarge")}: ${t(item.titleKey)}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onEnlarge(item);
                        }}
                      >
                        <ExpandIcon size={15} />
                      </motion.button>
                    )}

                    <div
                      style={{
                        position: "absolute",
                        insetInline: 0,
                        bottom: 0,
                        padding: "36px 16px 14px",
                        background:
                          "linear-gradient(to top, rgba(20, 5, 14, 0.9) 0%, rgba(20, 5, 14, 0.25) 55%, transparent 100%)",
                        color: "#fdfcf7",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "0.62rem",
                          fontWeight: 600,
                          letterSpacing: "0.16em",
                          color: "var(--secondary-light)",
                          textTransform: "uppercase",
                        }}
                      >
                        {t("cat_ref_label")} {item.num}
                      </p>
                      <p
                        style={{
                          fontFamily: "var(--display-font)",
                          fontSize: "1.48rem",
                          fontWeight: 600,
                          lineHeight: 1.15,
                        }}
                      >
                        {t(item.titleKey)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Controls + Minimal Editorial Counter */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 18,
          marginTop: 14,
        }}
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.06, x: -1 }}
          whileTap={{ scale: 0.94 }}
          onClick={goPrev}
          aria-label={t("cat_prev_slide")}
          className="btn-editorial btn-subtle"
          style={{ width: 42, minHeight: 42, padding: 0 }}
        >
          <ArrowLeftIcon size={16} />
        </motion.button>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span
            className="tabular-nums"
            style={{
              fontFamily: "var(--display-font)",
              fontSize: "0.95rem",
              fontStyle: "italic",
              color: "var(--primary)",
              letterSpacing: "0.04em",
              minWidth: 44,
              textAlign: "right",
            }}
          >
            {currentLabel} <span style={{ color: "var(--muted)" }}>/ {totalLabel}</span>
          </span>

          <div role="tablist" aria-label={t("cat_title")} style={{ display: "flex", gap: 8 }}>
            {items.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={t(item.titleKey)}
                  onClick={() => onSelectIndex(idx)}
                  style={{
                    width: active ? 26 : 8,
                    height: 8,
                    borderRadius: 2,
                    border: "none",
                    background: active ? "var(--primary)" : "rgba(68, 18, 43, 0.22)",
                    cursor: "pointer",
                    padding: 0,
                    transition: "width 0.25s ease, background-color 0.25s ease",
                  }}
                />
              );
            })}
          </div>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.06, x: 1 }}
          whileTap={{ scale: 0.94 }}
          onClick={goNext}
          aria-label={t("cat_next_slide")}
          className="btn-editorial btn-subtle"
          style={{ width: 42, minHeight: 42, padding: 0 }}
        >
          <ArrowRightIcon size={16} />
        </motion.button>
      </div>

      <p
        style={{
          textAlign: "center",
          fontSize: "0.78rem",
          color: "var(--muted)",
          marginTop: 10,
        }}
      >
        {t("cat_swipe_hint")}
      </p>
    </div>
  );
}
