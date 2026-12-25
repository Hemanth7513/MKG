"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { CollectionItem } from "@/lib/collections";
import { useLanguage } from "@/components/LanguageContext";
import { buildCategoryEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, ExpandIcon, WhatsAppIcon } from "@/components/ui/Icons";

interface Showcase3DProps {
  items: readonly CollectionItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  quoteIds: ReadonlySet<string>;
  onToggleQuote: (item: CollectionItem) => void;
  onEnlarge: (item: CollectionItem) => void;
}

export default function Showcase3D({
  items,
  activeIndex,
  onSelectIndex,
  quoteIds,
  onToggleQuote,
  onEnlarge,
}: Showcase3DProps) {
  const { t } = useLanguage();
  const [viewport, setViewport] = useState({ perspective: 1200, spread: 278 });

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setViewport({ perspective: 760, spread: 175 });
      } else if (w < 1024) {
        setViewport({ perspective: 980, spread: 235 });
      } else {
        setViewport({ perspective: 1200, spread: 278 });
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

  const activeItem = items[activeIndex];
  const inQuote = quoteIds.has(activeItem.id);
  const title = t(activeItem.titleKey);

  return (
    <div>
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "clamp(380px, 52vw, 460px)",
          perspective: `${viewport.perspective}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "min(272px, 68vw)",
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

            return (
              <motion.div
                key={item.id}
                onClick={() => !isCenter && onSelectIndex(i)}
                drag={isCenter ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -45) goNext();
                  else if (info.offset.x > 45) goPrev();
                }}
                animate={{
                  x: offset * viewport.spread,
                  z: isCenter ? 60 : absOffset === 1 ? -90 : -190,
                  rotateY: offset * -20,
                  scale: isCenter ? 1 : absOffset === 1 ? 0.86 : 0.74,
                  opacity: isCenter ? 1 : absOffset === 1 ? 0.78 : isVisible ? 0.45 : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 28,
                  mass: 0.9,
                }}
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: items.length - absOffset,
                  cursor: isCenter ? "grab" : "pointer",
                  pointerEvents: isVisible ? "auto" : "none",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    borderRadius: "var(--radius-md)",
                    overflow: "hidden",
                    border: isCenter
                      ? "1.5px solid var(--secondary)"
                      : "1px solid var(--border)",
                    boxShadow: isCenter ? "var(--shadow-lg)" : "var(--shadow-xs)",
                    background: "var(--surface-subtle)",
                  }}
                >
                  <Image
                    src={item.img}
                    alt={t(item.titleKey)}
                    fill
                    sizes="280px"
                    style={{ objectFit: "cover", objectPosition: "top center" }}
                  />
                  {isCenter && (
                    <button
                      type="button"
                      className="zoom-trigger"
                      aria-label={`${t("view_enlarge")}: ${t(item.titleKey)}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEnlarge(item);
                      }}
                    >
                      <ExpandIcon size={15} />
                    </button>
                  )}
                  <div
                    style={{
                      position: "absolute",
                      insetInline: 0,
                      bottom: 0,
                      padding: "28px 14px 12px",
                      background:
                        "linear-gradient(to top, rgba(6, 33, 28, 0.88) 0%, transparent 100%)",
                      color: "#fdfcf7",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.62rem",
                        fontWeight: 600,
                        letterSpacing: "0.14em",
                        color: "var(--secondary-light)",
                        textTransform: "uppercase",
                      }}
                    >
                      {t("cat_ref_label")} {item.num}
                    </p>
                    <p style={{ fontFamily: "var(--display-font)", fontSize: "1.35rem", fontWeight: 600 }}>
                      {t(item.titleKey)}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 18,
          marginTop: 12,
        }}
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label={t("cat_prev_slide")}
          className="btn-editorial btn-subtle"
          style={{ width: 42, minHeight: 42, padding: 0 }}
        >
          <ArrowLeftIcon size={16} />
        </button>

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
                  transition: "width 0.25s ease",
                }}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label={t("cat_next_slide")}
          className="btn-editorial btn-subtle"
          style={{ width: 42, minHeight: 42, padding: 0 }}
        >
          <ArrowRightIcon size={16} />
        </button>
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

      {/* Active Category Detail */}
      <div className="section-container" style={{ marginTop: 26 }}>
        <AnimatePresence mode="wait">
          <motion.article
            key={activeItem.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="surface-card"
            style={{
              maxWidth: 860,
              margin: "0 auto",
              padding: "clamp(22px, 3.5vw, 34px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 24,
              alignItems: "center",
            }}
          >
            <div>
              <span className="eyebrow" style={{ marginBottom: 8 }}>
                {t("cat_ref_label")} {activeItem.num} • {t(activeItem.tagKey)}
              </span>
              <h2 className="h2-section" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", marginBottom: 8 }}>
                {title}
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.65 }}>
                {t(activeItem.descKey)}
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <dl style={{ display: "grid", gap: 6, fontSize: "0.84rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                  <dt style={{ color: "var(--muted)" }}>{t("cat_moq_label")}</dt>
                  <dd style={{ fontWeight: 600, color: "var(--primary)" }}>{t(activeItem.moqKey)}</dd>
                </div>
                {activeItem.fabricKey && (
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                    <dt style={{ color: "var(--muted)" }}>{t("cat_fabric_label")}</dt>
                    <dd style={{ fontWeight: 600, color: "var(--primary)", textAlign: "right" }}>
                      {t(activeItem.fabricKey)}
                    </dd>
                  </div>
                )}
                {activeItem.coloursKey && (
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                    <dt style={{ color: "var(--muted)" }}>{t("cat_colours_label")}</dt>
                    <dd style={{ fontWeight: 600, color: "var(--primary)" }}>{t(activeItem.coloursKey)}</dd>
                  </div>
                )}
              </dl>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => onToggleQuote(activeItem)}
                  className={
                    inQuote
                      ? "btn-editorial btn-primary-solid btn-sm"
                      : "btn-editorial btn-outline btn-sm"
                  }
                  style={{ flex: "1 1 130px" }}
                >
                  {inQuote && <CheckIcon size={13} />}
                  {inQuote ? t("cat_in_quote") : t("cat_add_quote")}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    buildCategoryEnquiryMessage(title, activeItem.num)
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial btn-primary-solid btn-sm"
                  style={{ flex: "1 1 150px" }}
                >
                  <WhatsAppIcon size={15} />
                  {t("cat_whatsapp_btn")}
                </a>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
