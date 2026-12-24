"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, PanInfo } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";

export interface CarouselCategory {
  id: string;
  num: string;
  titleKey: string;
  title: string;
  img: string;
  tag: string;
  moq: string;
  origin: string;
}

interface Catalogue3DCarouselProps {
  items: CarouselCategory[];
  activeIndex?: number;
  onActiveChange?: (index: number) => void;
  linkCardsToCollections?: boolean;
}

export default function Catalogue3DCarousel({
  items,
  activeIndex: controlledIndex,
  onActiveChange,
  linkCardsToCollections = false,
}: Catalogue3DCarouselProps) {
  const { t } = useLanguage();
  const [internalIndex, setInternalIndex] = useState(0);
  const [perspective, setPerspective] = useState(1200);
  const [cardSpread, setCardSpread] = useState(248);

  const stageRef = useRef<HTMLDivElement>(null);
  const didDragRef = useRef(false);

  const active = controlledIndex !== undefined ? controlledIndex : internalIndex;

  const setActive = useCallback(
    (updater: number | ((prev: number) => number)) => {
      const next = typeof updater === "function" ? updater(active) : updater;
      if (controlledIndex === undefined) {
        setInternalIndex(next);
      }
      onActiveChange?.(next);
    },
    [active, controlledIndex, onActiveChange]
  );

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setPerspective(mobile ? 820 : 1200);
      setCardSpread(mobile ? 182 : 248);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = useCallback(() => {
    setActive((prev) => (prev + 1) % items.length);
  }, [items.length, setActive]);

  const prevSlide = useCallback(() => {
    setActive((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length, setActive]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (document.querySelector('[role="dialog"], .vc-modal-overlay')) return;
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const isVisible = rect.bottom > 80 && rect.top < window.innerHeight - 80;
      if (!isVisible) return;
      if (e.key === "ArrowLeft") prevSlide();
      else if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const handleDragStart = () => {
    didDragRef.current = true;
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -280) {
      nextSlide();
    } else if (info.offset.x > 45 || info.velocity.x > 280) {
      prevSlide();
    }
    window.setTimeout(() => {
      didDragRef.current = false;
    }, 90);
  };

  return (
    <div ref={stageRef} style={{ overflow: "hidden", paddingTop: 12, paddingBottom: 8 }}>
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "440px",
          perspective: `${perspective}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          whileTap={{ cursor: "grabbing" }}
          style={{
            position: "relative",
            width: "276px",
            height: "368px",
            transformStyle: "preserve-3d",
            cursor: "grab",
            touchAction: "pan-y",
          }}
        >
          {items.map((cat, i) => {
            let offset = i - active;
            const total = items.length;
            const half = Math.floor(total / 2);
            if (offset > half) offset -= total;
            if (offset < -half) offset += total;

            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 2;

            const inner = (
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  borderRadius: 10,
                  overflow: "hidden",
                  border: isCenter
                    ? "1.5px solid var(--border-gold)"
                    : "1px solid var(--border)",
                  boxShadow: isCenter ? "var(--shadow-lg)" : "var(--shadow-sm)",
                  background: "var(--surface-subtle)",
                }}
              >
                <Image
                  src={cat.img}
                  alt={t(cat.titleKey)}
                  fill
                  sizes="276px"
                  draggable={false}
                  style={{
                    objectFit: "cover",
                    objectPosition: "top center",
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    insetInline: 0,
                    bottom: 0,
                    padding: "32px 18px 16px",
                    background:
                      "linear-gradient(to top, rgba(46, 16, 11, 0.9) 0%, rgba(46, 16, 11, 0.32) 60%, transparent 100%)",
                    color: "#f9f1e2",
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.58rem",
                      fontWeight: 700,
                      letterSpacing: "0.18em",
                      color: "var(--secondary-light)",
                      textTransform: "uppercase",
                      marginBottom: 2,
                    }}
                  >
                    {cat.num} • {cat.tag}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--display-font)",
                      fontSize: "1.52rem",
                      fontWeight: 600,
                      lineHeight: 1.08,
                    }}
                  >
                    {t(cat.titleKey)}
                  </p>
                </div>
              </div>
            );

            return (
              <motion.div
                key={cat.id}
                onClick={() => {
                  if (!didDragRef.current && i !== active) setActive(i);
                }}
                initial={false}
                animate={{
                  x: offset * cardSpread,
                  z: isCenter ? 60 : -110,
                  rotateY: offset * -25,
                  scale: isCenter ? 1 : 0.84,
                  opacity: isCenter ? 1 : isVisible ? 0.68 : 0,
                  zIndex: total - Math.abs(offset),
                }}
                whileHover={isCenter ? { scale: 1.025, y: -4 } : undefined}
                transition={{
                  type: "spring",
                  stiffness: 185,
                  damping: 24,
                  mass: 0.9,
                }}
                style={{
                  position: "absolute",
                  inset: 0,
                  cursor: isCenter ? "grab" : "pointer",
                  transformStyle: "preserve-3d",
                  pointerEvents: isVisible ? "auto" : "none",
                }}
              >
                {linkCardsToCollections && isCenter ? (
                  <Link
                    href={`/collections?category=${cat.id}`}
                    onClick={(e) => {
                      if (didDragRef.current) e.preventDefault();
                    }}
                    draggable={false}
                    style={{ display: "block", width: "100%", height: "100%", textDecoration: "none" }}
                    aria-label={`Explore ${t(cat.titleKey)}`}
                  >
                    {inner}
                  </Link>
                ) : (
                  inner
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Carousel Controls */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 20,
          marginTop: 8,
        }}
      >
        <motion.button
          type="button"
          onClick={prevSlide}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Previous category"
          className="btn-primary btn-ghost"
          style={{ width: 42, height: 42, padding: 0, borderRadius: "50%" }}
        >
          ←
        </motion.button>

        <div style={{ display: "flex", gap: 8 }} role="tablist" aria-label="Category slides">
          {items.map((cat, i) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`View ${cat.title}`}
              onClick={() => setActive(i)}
              style={{
                width: i === active ? 28 : 8,
                height: 8,
                borderRadius: 4,
                background: i === active ? "var(--primary)" : "rgba(116, 28, 19, 0.22)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.25s ease",
                padding: 0,
              }}
            />
          ))}
        </div>

        <motion.button
          type="button"
          onClick={nextSlide}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Next category"
          className="btn-primary btn-ghost"
          style={{ width: 42, height: 42, padding: 0, borderRadius: "50%" }}
        >
          →
        </motion.button>
      </div>
    </div>
  );
}
