"use client";

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { CollectionItem } from "@/lib/collections";
import { useLanguage } from "@/components/LanguageContext";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/Icons";

export interface Showcase3DHandle {
  scrollToIndex: (index: number) => void;
}

interface Showcase3DProps {
  items: readonly CollectionItem[];
  activeIndex: number;
  initialIndex?: number;
  onSelectIndex: (index: number) => void;
  onEnlarge: (item: CollectionItem) => void;
}

const STAGE_MOODS: Record<
  string,
  { bg: string; glow: string }
> = {
  "3piece": {
    bg: "linear-gradient(155deg, #631121 0%, #991f38 54%, #4f1120 100%)",
    glow: "rgba(236, 197, 114, 0.22)",
  },
  lehangas: {
    bg: "linear-gradient(155deg, #0b3c41 0%, #0f5e63 54%, #182f3c 100%)",
    glow: "rgba(236, 197, 114, 0.22)",
  },
  nightwear: {
    bg: "linear-gradient(155deg, #272e40 0%, #3d4861 54%, #1c2231 100%)",
    glow: "rgba(236, 197, 114, 0.18)",
  },
  leggings: {
    bg: "linear-gradient(155deg, #4b1130 0%, #7f1b47 54%, #2d091d 100%)",
    glow: "rgba(236, 197, 114, 0.22)",
  },
  fancy: {
    bg: "linear-gradient(155deg, #5e1d16 0%, #943426 54%, #3c1214 100%)",
    glow: "rgba(236, 197, 114, 0.24)",
  },
  coord: {
    bg: "linear-gradient(155deg, #2d0b20 0%, #4d1636 54%, #1c1934 100%)",
    glow: "rgba(236, 197, 114, 0.2)",
  },
};

const Showcase3D = forwardRef<Showcase3DHandle, Showcase3DProps>(function Showcase3D(
  { items, activeIndex, initialIndex = 0, onSelectIndex, onEnlarge },
  ref
) {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [viewport, setViewport] = useState({
    perspective: 1400,
    spread: 340,
    compact: false,
  });

  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const zariPathRef = useRef<SVGPathElement>(null);
  const echoPathRef = useRef<SVGPathElement>(null);

  const wheelLockRef = useRef<number>(0);
  const didDragRef = useRef(false);
  const programmaticScrollUntilRef = useRef<number>(0);
  const prevIndexRef = useRef(activeIndex);

  // Compositor tilt motion values (zero React re-renders on hover)
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const tiltRx = useSpring(rawRx, { stiffness: 260, damping: 26, mass: 0.4 });
  const tiltRy = useSpring(rawRy, { stiffness: 260, damping: 26, mass: 0.4 });

  // Zari pull thread physics
  const pullRef = useRef(0);
  const velRef = useRef(0);
  const phaseRef = useRef(0);
  const scrollPhaseRef = useRef(0);
  const isDraggingRef = useRef(false);
  const rafRef = useRef<number>(0);

  // Vertical scroll-driven progression across all looks
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const watermarkX = useTransform(scrollYProgress, [0, 1], ["3.5%", "-3.5%"]);

  const scrollToIndex = useCallback(
    (targetIdx: number) => {
      const clamped = ((targetIdx % items.length) + items.length) % items.length;
      const track = trackRef.current;
      onSelectIndex(clamped);

      if (!track || typeof window === "undefined") return;
      const rect = track.getBoundingClientRect();
      const trackTop = rect.top + window.scrollY;
      const navHeight = 76;
      const scrollable = Math.max(0, track.offsetHeight - (window.innerHeight - navHeight));
      const ratio = items.length > 1 ? clamped / (items.length - 1) : 0;
      const targetTop = Math.max(0, trackTop - navHeight + ratio * scrollable);

      programmaticScrollUntilRef.current = performance.now() + 720;

      if (prefersReduced) {
        window.scrollTo({ top: targetTop, behavior: "auto" });
      } else {
        window.dispatchEvent(new CustomEvent("mkg-scroll-to", { detail: { top: targetTop } }));
        // Ensure smooth scroll even if Lenis is skipped
        window.scrollTo({ top: targetTop, behavior: "smooth" });
      }
    },
    [items.length, onSelectIndex, prefersReduced]
  );

  useImperativeHandle(ref, () => ({ scrollToIndex }), [scrollToIndex]);

  // Scrub active index dynamically as the visitor scrolls vertically through the stage
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    scrollPhaseRef.current = latest * 6.5;
    if (performance.now() < programmaticScrollUntilRef.current) return;
    if (items.length <= 1) return;
    const mapped = Math.min(
      items.length - 1,
      Math.max(0, Math.round(latest * (items.length - 1)))
    );
    if (mapped !== prevIndexRef.current) {
      onSelectIndex(mapped);
    }
  });

  // On initial mount with a category param (?category=coord), position the scroll track cleanly
  useEffect(() => {
    if (initialIndex <= 0) return;
    const timer = window.setTimeout(() => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const trackTop = rect.top + window.scrollY;
      const navHeight = 76;
      const scrollable = Math.max(0, track.offsetHeight - (window.innerHeight - navHeight));
      const ratio = items.length > 1 ? initialIndex / (items.length - 1) : 0;
      const targetTop = Math.max(0, trackTop - navHeight + ratio * scrollable);
      window.scrollTo({ top: targetTop, behavior: "auto" });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [initialIndex, items.length]);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setViewport({ perspective: 860, spread: Math.round(w * 0.44), compact: true });
      } else if (w < 1024) {
        setViewport({ perspective: 1120, spread: Math.round(w * 0.3), compact: false });
      } else {
        setViewport({
          perspective: 1400,
          spread: Math.min(395, Math.round(w * 0.27)),
          compact: false,
        });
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
    if (!stage || !zariPath || !echoPath) return;

    const w = stage.clientWidth || 1100;
    const h = stage.clientHeight || 540;
    const midY = h * 0.5;
    const cx = w * 0.5;
    const clampedPull = Math.max(-140, Math.min(140, pullVal));
    const tipX = cx + clampedPull * 0.7;
    const sag = Math.abs(clampedPull) * 0.28;

    const wave1 = Math.sin(phase) * 24;
    const wave2 = Math.cos(phase * 0.76 + 1.1) * 28;

    const d = `M 0,${midY - 72 + wave1 * 0.5} C ${w * 0.24},${midY - 118 - wave2} ${w * 0.38},${midY - 28 + wave1} ${tipX},${midY - sag * 0.4 + wave2 * 0.35} S ${w * 0.8},${midY - 96 + wave2} ${w},${midY - 56 - wave1 * 0.5}`;
    const dEcho = `M 0,${midY + 94 - wave2 * 0.5} C ${w * 0.26},${midY + 136 + wave1 + sag * 0.5} ${w * 0.44},${midY + 58 - wave2} ${tipX},${midY + 84 + sag * 0.3 - wave1 * 0.3} S ${w * 0.78},${midY + 124 - wave1} ${w},${midY + 78 + wave2 * 0.4}`;

    zariPath.setAttribute("d", d);
    echoPath.setAttribute("d", dEcho);
  }, []);

  // Viewport-gated slow Zari weave loop
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    if (prefersReduced) {
      drawThread(0, 0);
      return;
    }

    let inView = true;

    const step = () => {
      if (!inView) {
        rafRef.current = 0;
        return;
      }
      if (!document.hidden) {
        phaseRef.current += 0.01;
        if (!isDraggingRef.current) {
          const force = -0.14 * pullRef.current;
          velRef.current = (velRef.current + force) * 0.78;
          pullRef.current += velRef.current;
          if (Math.abs(pullRef.current) < 0.08 && Math.abs(velRef.current) < 0.08) {
            pullRef.current = 0;
            velRef.current = 0;
          }
        }
        drawThread(pullRef.current, phaseRef.current + scrollPhaseRef.current);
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
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [drawThread, prefersReduced]);

  // Trigger a taut Zari thread impulse on active item shift
  useEffect(() => {
    const prev = prevIndexRef.current;
    if (prev !== activeIndex) {
      let diff = activeIndex - prev;
      const half = Math.floor(items.length / 2);
      if (diff > half) diff -= items.length;
      if (diff < -half) diff += items.length;
      const dir = diff >= 0 ? 1 : -1;

      if (!prefersReduced && !isDraggingRef.current) {
        pullRef.current = -dir * 96;
        velRef.current = -dir * 12;
      }
      prevIndexRef.current = activeIndex;
    }
  }, [activeIndex, items.length, prefersReduced]);

  const goPrev = () => scrollToIndex((activeIndex - 1 + items.length) % items.length);
  const goNext = () => scrollToIndex((activeIndex + 1) % items.length);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === "ArrowLeft") scrollToIndex((activeIndex - 1 + items.length) % items.length);
      else if (e.key === "ArrowRight") scrollToIndex((activeIndex + 1) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length, scrollToIndex]);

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
    rawRx.set((0.5 - py) * 7);
    rawRy.set((px - 0.5) * 8);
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
  const mood = STAGE_MOODS[activeItem.id] ?? STAGE_MOODS["3piece"];
  const currentLabel = String(activeIndex + 1).padStart(2, "0");
  const totalLabel = String(items.length).padStart(2, "0");

  return (
    <div
      ref={trackRef}
      style={{
        position: "relative",
        height: viewport.compact ? "230svh" : "290svh",
      }}
    >
      {/* Full-Bleed Sticky Zesty-Style 3D Orbital Stage */}
      <div
        ref={stageRef}
        onWheel={handleWheel}
        style={{
          position: "sticky",
          top: "var(--nav-height)",
          height: "calc(100svh - var(--nav-height))",
          minHeight: viewport.compact ? 430 : 560,
          width: "100%",
          background: mood.bg,
          transition: "background 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          paddingInline: "clamp(12px, 3vw, 40px)",
          paddingBottom: "clamp(14px, 2.5vh, 28px)",
        }}
      >
        {/* Subtle Radial Warm Crown Spotlight */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: `radial-gradient(ellipse 64% 62% at 50% 42%, ${mood.glow} 0%, transparent 72%)`,
          }}
        />

        {/* Giant Translucent Architectural Watermark Typography Behind Pieces */}
        <motion.div
          aria-hidden="true"
          style={{
            position: "absolute",
            insetInline: "-6%",
            top: "38%",
            transform: "translateY(-50%)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            pointerEvents: "none",
            userSelect: "none",
            x: prefersReduced ? 0 : watermarkX,
            willChange: "transform",
          }}
        >
          <span
            style={{
              fontFamily: "var(--sans-font)",
              fontWeight: 800,
              fontSize: viewport.compact
                ? "clamp(3.6rem, 19vw, 6.2rem)"
                : "clamp(5.2rem, 14.2vw, 12.8rem)",
              lineHeight: 0.9,
              letterSpacing: "-0.035em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              color: "rgba(255, 249, 240, 0.085)",
            }}
          >
            MOHAN KRISHNA
          </span>
        </motion.div>

        {/* Delicate Flowing Zari & Silk Weft Threads */}
        <svg
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            opacity: 0.5,
          }}
        >
          <defs>
            <linearGradient id="zari-orbital-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ecc572" stopOpacity="0.12" />
              <stop offset="50%" stopColor="#ecc572" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#ecc572" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <path ref={zariPathRef} fill="none" stroke="url(#zari-orbital-grad)" strokeWidth="1.6" />
          <path ref={echoPathRef} fill="none" stroke="rgba(255, 249, 240, 0.24)" strokeWidth="1.2" />
        </svg>

        {/* 3-Visible Spatial Orbital Arc Trio */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: viewport.compact ? 352 : 458,
            perspective: `${viewport.perspective}px`,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            paddingTop: viewport.compact ? 26 : 36,
            zIndex: 2,
          }}
        >
          <div
            style={{
              position: "relative",
              width: viewport.compact ? "min(188px, 50vw)" : "min(248px, 24vw)",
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
              const isVisible = absOffset <= 1;

              // Shallow downward orbital U-arc matching Zesty Co:
              // Flanking items sit higher & smaller; center hero drops lower & commands focus
              const yArc = viewport.compact
                ? isCenter
                  ? 10
                  : -24
                : isCenter
                  ? 14
                  : -34;
              const scaleVal = isCenter ? 1.06 : isVisible ? 0.72 : 0.48;
              const xVal = offset * viewport.spread;
              const zVal = isCenter ? 76 : isVisible ? -70 : -260;

              return (
                <motion.div
                  key={item.id}
                  onClick={() => {
                    if (didDragRef.current) {
                      didDragRef.current = false;
                      return;
                    }
                    if (isCenter) onEnlarge(item);
                    else scrollToIndex(i);
                  }}
                  drag={isCenter ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragStart={() => {
                    didDragRef.current = true;
                    isDraggingRef.current = true;
                  }}
                  onDrag={(_, info) => {
                    if (prefersReduced) return;
                    pullRef.current = info.offset.x * 0.9;
                  }}
                  onDragEnd={(_, info) => {
                    isDraggingRef.current = false;
                    const fastLeft = info.velocity.x < -360;
                    const fastRight = info.velocity.x > 360;
                    if (info.offset.x < -40 || fastLeft) goNext();
                    else if (info.offset.x > 40 || fastRight) goPrev();
                    window.setTimeout(() => {
                      didDragRef.current = false;
                    }, 80);
                  }}
                  whileHover={
                    !isCenter && isVisible ? { scale: 0.76, y: yArc - 4 } : undefined
                  }
                  animate={{
                    x: xVal,
                    y: yArc,
                    z: zVal,
                    rotateY: isCenter ? 0 : offset * -14,
                    scale: scaleVal,
                    opacity: isCenter ? 1 : isVisible ? 0.84 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 240, damping: 28, mass: 0.85 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: isCenter ? 20 : isVisible ? 10 : 1,
                    cursor: isCenter ? "pointer" : isVisible ? "pointer" : "default",
                    pointerEvents: isVisible ? "auto" : "none",
                    willChange: "transform, opacity",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  {/* Pure Portrait Frame (zero boxes/badges/text bars glued inside image) */}
                  <motion.div
                    onPointerMove={isCenter ? handlePointerMove : undefined}
                    onPointerLeave={isCenter ? handlePointerLeave : undefined}
                    className={isCenter ? "showcase-center-card" : undefined}
                    style={{
                      position: "relative",
                      width: "100%",
                      aspectRatio: "3 / 4",
                      flexShrink: 0,
                      borderRadius: "var(--radius-md)",
                      overflow: "hidden",
                      border: isCenter
                        ? "1px solid rgba(236, 197, 114, 0.55)"
                        : "1px solid rgba(255, 249, 240, 0.18)",
                      boxShadow: isCenter
                        ? "0 26px 46px -10px rgba(10, 2, 8, 0.52)"
                        : "0 16px 32px -10px rgba(10, 2, 8, 0.36)",
                      background: "rgba(24, 6, 16, 0.35)",
                      rotateX: isCenter ? tiltRx : 0,
                      rotateY: isCenter ? tiltRy : 0,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <Image
                      src={item.img}
                      alt={t(item.titleKey)}
                      fill
                      sizes="280px"
                      priority={absOffset <= 1}
                      className={isCenter ? "showcase-center-img" : undefined}
                      style={{
                        objectFit: "cover",
                        objectPosition: "top center",
                        transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />

                    {/* Subtle radial gold sheen on center piece only */}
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
                            "radial-gradient(240px circle at var(--sx, 50%) var(--sy, 35%), rgba(236, 197, 114, 0.22), transparent 68%)",
                        }}
                      />
                    )}
                  </motion.div>

                  {/* Grounded Floor Shadow + Floating Editorial Label Below Piece */}
                  <div
                    aria-hidden="true"
                    style={{
                      width: isCenter ? "72%" : "58%",
                      height: 12,
                      marginTop: 6,
                      borderRadius: "50%",
                      background:
                        "radial-gradient(ellipse at center, rgba(10, 2, 8, 0.42) 0%, transparent 74%)",
                    }}
                  />

                  {(isCenter || !viewport.compact) && (
                    <h3
                      style={{
                        marginTop: isCenter ? 10 : 8,
                        fontFamily: "var(--display-font)",
                        fontSize: isCenter
                          ? viewport.compact
                            ? "clamp(1.12rem, 4.4vw, 1.38rem)"
                            : "clamp(1.22rem, 2.05vw, 1.65rem)"
                          : "clamp(0.82rem, 1.15vw, 0.96rem)",
                        fontWeight: isCenter ? 700 : 500,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        textAlign: "center",
                        color: isCenter ? "#fff9f0" : "rgba(255, 249, 240, 0.58)",
                        whiteSpace: "nowrap",
                        transition: "color 0.35s ease, opacity 0.35s ease",
                        textShadow: isCenter ? "0 2px 14px rgba(10, 2, 8, 0.35)" : "none",
                      }}
                    >
                      {t(item.titleKey)}
                    </h3>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Minimal Transparent Bottom Index & Tactile Step Controls */}
        <div
          style={{
            position: "relative",
            zIndex: 4,
            marginTop: viewport.compact ? 18 : 24,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            paddingInline: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <motion.button
              type="button"
              whileHover={{ scale: 1.08, x: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={goPrev}
              aria-label={t("cat_prev_slide")}
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "1px solid rgba(255, 249, 240, 0.28)",
                background: "rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                color: "#fff9f0",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <ArrowLeftIcon size={15} />
            </motion.button>

            <span
              className="mono-meta tabular-nums"
              style={{
                color: "var(--secondary-light)",
                fontSize: "0.78rem",
                letterSpacing: "0.18em",
              }}
            >
              {currentLabel}{" "}
              <span style={{ color: "rgba(255, 249, 240, 0.45)" }}>/ {totalLabel}</span>
            </span>

            <motion.button
              type="button"
              whileHover={{ scale: 1.08, x: 2 }}
              whileTap={{ scale: 0.94 }}
              onClick={goNext}
              aria-label={t("cat_next_slide")}
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "1px solid rgba(255, 249, 240, 0.28)",
                background: "rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                color: "#fff9f0",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <ArrowRightIcon size={15} />
            </motion.button>
          </div>

          <p
            className="mono-meta"
            style={{
              fontSize: viewport.compact ? "0.58rem" : "0.62rem",
              color: "rgba(255, 249, 240, 0.62)",
              letterSpacing: "0.14em",
              textAlign: "center",
              lineHeight: 1.45,
              maxWidth: "92%",
            }}
          >
            {t("cat_swipe_hint")}
          </p>
        </div>
      </div>
    </div>
  );
});

export default Showcase3D;
