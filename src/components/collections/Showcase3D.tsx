"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { CollectionItem } from "@/lib/collections";
import { t } from "@/lib/i18n";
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
  const [viewport, setViewport] = useState({ perspective: 1100, stepX: 220 });

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 600) setViewport({ perspective: 720, stepX: 132 });
      else if (w < 1024) setViewport({ perspective: 920, stepX: 184 });
      else setViewport({ perspective: 1100, stepX: 230 });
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
          height: "clamp(360px, 78vw, 440px)",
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
            width: "min(252px, 58vw)",
            aspectRatio: "3 / 4",
            transformStyle: "preserve-3d",
          }}
        >
          {items.map((item, i) => {
            let offset = i - activeIndex;
            const half = Math.floor(items.length / 2);
            if (offset > half) offset -= items.length;
            if (offset < -half) offset += items.length;

            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 2;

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
                  x: offset * viewport.stepX,
                  z: isCenter ? 36 : -110,
                  rotateY: offset * 28,
                  scale: isCenter ? 1 : 0.84,
                  opacity: isCenter ? 1 : isVisible ? 0.56 : 0,
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: "absolute",
                  inset: 0,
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
                    background: "#f2eee4",
                  }}
                >
                  <Image
                    src={item.img}
                    alt={t(item.titleKey)}
                    fill
                    sizes="260px"
                    style={{ objectFit: "contain", padding: "8px 8px 48px" }}
                  />
                  {isCenter && (
                    <button
                      type="button"
                      className="zoom-trigger"
                      style={{ bottom: 56 }}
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
                      padding: "10px 14px",
                      background: "var(--primary-deep)",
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
                    <p style={{ fontFamily: "var(--display-font)", fontSize: "1.28rem", fontWeight: 600 }}>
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
            transition={{ duration: 0.2 }}
            className="surface-card"
            style={{
              maxWidth: 860,
              margin: "0 auto",
              padding: "clamp(22px, 3.5vw, 34px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))",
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
                  href={buildWhatsAppUrl(buildCategoryEnquiryMessage(title, activeItem.num))}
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
