"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { CollectionItem } from "@/lib/collections";
import { useLanguage } from "@/components/LanguageContext";
import { SPRING_SNAPPY, STORE_EASE } from "@/components/ui/MotionPrimitives";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "@/components/ui/Icons";

interface ImageLightboxProps {
  item: CollectionItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function ImageLightbox({
  item,
  onClose,
  onPrev,
  onNext,
}: ImageLightboxProps) {
  const { t } = useLanguage();
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [zoomedItemId, setZoomedItemId] = useState<string | null>(null);
  const zoomed = item !== null && zoomedItemId === item.id;

  useEffect(() => {
    if (!item) return;
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKeyDown);
    const timer = window.setTimeout(() => closeRef.current?.focus(), 60);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      openerRef.current?.focus();
    };
  }, [item, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t(item.titleKey)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            overscrollBehavior: "contain",
            background: "rgba(24, 6, 16, 0.92)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.86, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={SPRING_SNAPPY}
            onClick={(e) => e.stopPropagation()}
            className="lightbox-dialog-card"
          >
            <div
              className="lightbox-media"
              role="button"
              tabIndex={0}
              aria-label={zoomed ? "Zoom out garment preview" : "Zoom in on fabric detail"}
              aria-pressed={zoomed}
              onClick={() => setZoomedItemId((prev) => (prev === item.id ? null : item.id))}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setZoomedItemId((prev) => (prev === item.id ? null : item.id));
                }
              }}
              style={{ overflow: "hidden", cursor: zoomed ? "zoom-out" : "zoom-in" }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0.4, scale: 1.08 }}
                  animate={{ opacity: 1, scale: zoomed ? 1.45 : 1 }}
                  exit={{ opacity: 0.4, scale: 0.95 }}
                  transition={{ duration: 0.28, ease: STORE_EASE }}
                  style={{ position: "absolute", inset: 0 }}
                >
                  <Image
                    src={item.img}
                    alt={t(item.titleKey)}
                    fill
                    sizes="(max-width: 768px) 92vw, 440px"
                    style={{ objectFit: "cover", objectPosition: "top center" }}
                  />
                </motion.div>
              </AnimatePresence>
              <span
                style={{
                  position: "absolute",
                  bottom: 10,
                  right: 10,
                  padding: "4px 9px",
                  borderRadius: 999,
                  background: "rgba(36, 8, 23, 0.8)",
                  color: "#fff9f0",
                  fontSize: "0.68rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  pointerEvents: "none",
                }}
              >
                {zoomed ? "1.45× Detail" : "Tap to Zoom"}
              </span>
            </div>

            <div
              style={{
                padding: "clamp(20px, 3.5vw, 32px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 14,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="mono-meta" style={{ color: "var(--secondary)" }}>
                  {t("cat_ref_label")} {item.num}
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--border)",
                    background: "var(--background)",
                    color: "var(--primary)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <CloseIcon size={16} />
                </button>
              </div>

              <h3 className="h2-section" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>
                {t(item.titleKey)}
              </h3>
              <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.65 }}>
                {t(item.descKey)}
              </p>

              <dl
                style={{
                  display: "grid",
                  gap: 8,
                  paddingTop: 12,
                  borderTop: "1px solid var(--border)",
                  fontSize: "0.84rem",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <dt style={{ color: "var(--muted)" }}>{t("cat_moq_label")}</dt>
                  <dd style={{ fontWeight: 600, color: "var(--primary)" }}>{t(item.moqKey)}</dd>
                </div>
                {item.fabricKey && (
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                    <dt style={{ color: "var(--muted)" }}>{t("cat_fabric_label")}</dt>
                    <dd style={{ fontWeight: 600, color: "var(--primary)", textAlign: "right" }}>
                      {t(item.fabricKey)}
                    </dd>
                  </div>
                )}
                {item.coloursKey && (
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                    <dt style={{ color: "var(--muted)" }}>{t("cat_colours_label")}</dt>
                    <dd style={{ fontWeight: 600, color: "var(--primary)" }}>{t(item.coloursKey)}</dd>
                  </div>
                )}
              </dl>

              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label={t("cat_prev_slide")}
                  className="btn-editorial btn-subtle btn-sm"
                >
                  <ArrowLeftIcon size={15} />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label={t("cat_next_slide")}
                  className="btn-editorial btn-subtle btn-sm"
                >
                  <ArrowRightIcon size={15} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
