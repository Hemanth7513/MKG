"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  gsap,
  useGSAP,
  Draggable,
  ROYAL_EASE,
  ZARI_EASE,
  prefersReducedMotion,
} from "@/lib/gsap";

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

  const active = controlledIndex !== undefined ? controlledIndex : internalIndex;

  const setActive = useCallback(
    (updater: number | ((prev: number) => number)) => {
      const next =
        typeof updater === "function" ? updater(active) : updater;
      if (controlledIndex === undefined) {
        setInternalIndex(next);
      }
      onActiveChange?.(next);
    },
    [active, controlledIndex, onActiveChange]
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const dragSurfaceRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleResize = () => {
      setPerspective(window.innerWidth < 768 ? 820 : 1200);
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
      if (e.key === "ArrowLeft") prevSlide();
      else if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  useGSAP(
    () => {
      const total = items.length;
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        let offset = i - active;
        const half = Math.floor(total / 2);
        if (offset > half) offset -= total;
        if (offset < -half) offset += total;

        const isCenter = offset === 0;
        const isVisible = Math.abs(offset) <= 2;

        gsap.to(card, {
          x: offset * 240,
          z: isCenter ? 60 : -110,
          rotateY: offset * -26,
          scale: isCenter ? 1 : 0.84,
          opacity: isCenter ? 1 : isVisible ? 0.65 : 0,
          zIndex: total - Math.abs(offset),
          duration: prefersReducedMotion() ? 0.01 : 0.7,
          ease: ROYAL_EASE,
        });
        card.style.pointerEvents = isVisible ? "auto" : "none";
      });
    },
    { scope: stageRef, dependencies: [active, items.length] }
  );

  useGSAP(
    () => {
      const dragSurface = dragSurfaceRef.current;
      if (!dragSurface) return;

      const draggables = Draggable.create(dragSurface, {
        type: "x",
        trigger: dragSurface,
        dragClickables: false,
        edgeResistance: 0.75,
        inertia: true,
        bounds: { minX: -140, maxX: 140 },
        onDragEnd() {
          const dx = this.x;
          gsap.to(dragSurface, { x: 0, duration: 0.45, ease: ZARI_EASE });
          if (dx < -40) nextSlide();
          else if (dx > 40) prevSlide();
        },
      });

      return () => {
        draggables.forEach((d) => d.kill());
      };
    },
    { scope: stageRef, dependencies: [nextSlide, prevSlide] }
  );

  return (
    <div ref={stageRef} style={{ overflow: "hidden" }}>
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
        <div
          ref={dragSurfaceRef}
          style={{
            position: "relative",
            width: "276px",
            height: "368px",
            transformStyle: "preserve-3d",
            cursor: "grab",
          }}
        >
          {items.map((cat, i) => {
            const isCenter = i === active;
            const inner = (
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  borderRadius: 16,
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
                    padding: "28px 18px 16px",
                    background:
                      "linear-gradient(to top, rgba(42, 14, 11, 0.9) 0%, rgba(42, 14, 11, 0.3) 62%, transparent 100%)",
                    color: "#fcf8ef",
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
                      fontSize: "1.48rem",
                      fontWeight: 600,
                      lineHeight: 1.1,
                    }}
                  >
                    {t(cat.titleKey)}
                  </p>
                </div>
              </div>
            );

            return (
              <div
                key={cat.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                onClick={() => {
                  if (i !== active) setActive(i);
                }}
                style={{
                  position: "absolute",
                  inset: 0,
                  cursor: isCenter ? "grab" : "pointer",
                  transformStyle: "preserve-3d",
                }}
              >
                {linkCardsToCollections && isCenter ? (
                  <Link
                    href={`/collections?category=${cat.id}`}
                    style={{ display: "block", width: "100%", height: "100%", textDecoration: "none" }}
                    aria-label={`Explore ${t(cat.titleKey)}`}
                  >
                    {inner}
                  </Link>
                ) : (
                  inner
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel Controls */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 20,
          marginTop: 10,
        }}
      >
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous category"
          className="btn-primary btn-ghost"
          style={{ width: 42, height: 42, padding: 0, borderRadius: "50%" }}
        >
          ←
        </button>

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
                background: i === active ? "var(--primary)" : "rgba(125, 31, 22, 0.2)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.25s ease",
                padding: 0,
              }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next category"
          className="btn-primary btn-ghost"
          style={{ width: 42, height: 42, padding: 0, borderRadius: "50%" }}
        >
          →
        </button>
      </div>
    </div>
  );
}
