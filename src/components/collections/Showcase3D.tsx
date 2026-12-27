"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { CollectionItem } from "@/lib/collections";
import { useLanguage } from "@/components/LanguageContext";
import { ArrowLeftIcon, ArrowRightIcon, ExpandIcon } from "@/components/ui/Icons";

interface Showcase3DProps {
  items: readonly CollectionItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onEnlarge: (item: CollectionItem) => void;
}

export default function Showcase3D({
  items,
  activeIndex,
  onSelectIndex,
  onEnlarge,
}: Showcase3DProps) {
  const { t } = useLanguage();
  const [viewport, setViewport] = useState({ perspective: 1320, spread: 315 });
  const [pointer, setPointer] = useState({ x: 50, y: 35, rx: 0, ry: 0, active: false });
  const wheelLockRef = useRef<number>(0);
  const didDragRef = useRef(false);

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
    setPointer({
      x: px * 100,
      y: py * 100,
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 10,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setPointer((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  const currentLabel = String(activeIndex + 1).padStart(2, "0");
  const totalLabel = String(items.length).padStart(2, "0");

  return (
    <div>
      {/* 3D Stage with soft edge fade mask */}
      <div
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
              "radial-gradient(ellipse at center, rgba(36, 8, 23, 0.24) 0%, rgba(36, 8, 23, 0.06) 52%, transparent 76%)",
            filter: "blur(6px)",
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

            const depthFilter = isCenter
              ? "none"
              : absOffset === 1
                ? "blur(0.8px) brightness(0.95)"
                : "blur(2.2px) brightness(0.88)";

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
                }}
                onDragEnd={(_, info) => {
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
                  rotateY: isCenter ? pointer.ry : offset * -22,
                  rotateX: isCenter ? pointer.rx : 0,
                  scale: isCenter ? 1 : absOffset === 1 ? 0.85 : 0.72,
                  opacity: isCenter ? 1 : absOffset === 1 ? 0.82 : isVisible ? 0.44 : 0,
                }}
                transition={
                  isCenter && pointer.active
                    ? { type: "spring", stiffness: 320, damping: 28, mass: 0.4 }
                    : { type: "spring", stiffness: 240, damping: 28, mass: 0.9 }
                }
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: items.length - absOffset,
                  cursor: isCenter ? "grab" : "pointer",
                  pointerEvents: isVisible ? "auto" : "none",
                  filter: depthFilter,
                  willChange: "transform, opacity",
                }}
              >
                <div
                  onPointerMove={isCenter ? handlePointerMove : undefined}
                  onPointerLeave={isCenter ? handlePointerLeave : undefined}
                  className={isCenter ? "luminous-frame" : undefined}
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
                    style={{
                      objectFit: "cover",
                      objectPosition: "top center",
                      transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                      transform: isCenter && pointer.active ? "scale(1.04)" : "scale(1)",
                    }}
                  />

                  {/* Pointer-tracking radial gold sheen */}
                  {isCenter && (
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        inset: 0,
                        pointerEvents: "none",
                        opacity: pointer.active ? 1 : 0,
                        transition: "opacity 0.32s ease",
                        background: `radial-gradient(260px circle at ${pointer.x}% ${pointer.y}%, rgba(215, 182, 101, 0.24), transparent 68%)`,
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
                        "linear-gradient(to top, rgba(6, 33, 28, 0.9) 0%, rgba(6, 33, 28, 0.25) 55%, transparent 100%)",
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
                </div>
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

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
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
                    background: active ? "var(--primary)" : "rgba(10, 51, 43, 0.22)",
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
