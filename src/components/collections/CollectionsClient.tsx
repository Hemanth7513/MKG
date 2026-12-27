"use client";

import React, { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import {
  COLLECTIONS,
  getCollectionById,
  getCollectionIndex,
  type CollectionItem,
} from "@/lib/collections";
import ImageLightbox from "./ImageLightbox";

const Showcase3D = dynamic(() => import("./Showcase3D"), {
  ssr: false,
  loading: () => (
    <div style={{ padding: "80px 20px", textAlign: "center", color: "var(--muted)" }}>
      Loading 3D showcase…
    </div>
  ),
});

const PAGE_LIQUID_WASHES: Record<string, [string, string]> = {
  "3piece": ["rgba(202, 128, 36, 0.16)", "rgba(15, 94, 99, 0.10)"],
  lehangas: ["rgba(218, 114, 124, 0.16)", "rgba(92, 152, 146, 0.14)"],
  nightwear: ["rgba(74, 86, 102, 0.14)", "rgba(182, 152, 124, 0.14)"],
  leggings: ["rgba(142, 27, 53, 0.15)", "rgba(15, 94, 99, 0.14)"],
  fancy: ["rgba(208, 110, 88, 0.16)", "rgba(181, 129, 36, 0.12)"],
  coord: ["rgba(142, 107, 163, 0.16)", "rgba(68, 18, 43, 0.10)"],
};

export default function CollectionsClient() {
  const { t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const selectedCategory = getCollectionById(categoryParam) ? categoryParam : null;

  const [lightboxItem, setLightboxItem] = useState<CollectionItem | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const wash1Y = useTransform(smoothScroll, [0, 1], ["-6%", "12%"]);
  const wash2Y = useTransform(smoothScroll, [0, 1], ["10%", "-10%"]);

  const selectCategory = useCallback(
    (id: string | null) => {
      const nextUrl = id ? `/collections?category=${encodeURIComponent(id)}` : "/collections";
      router.replace(nextUrl, { scroll: false });
      window.dispatchEvent(new CustomEvent("mkg-category-change", { detail: id }));
    },
    [router]
  );

  const activeIndex = getCollectionIndex(selectedCategory);
  const activeItem = COLLECTIONS[activeIndex];
  const [washA, washB] = PAGE_LIQUID_WASHES[activeItem.id] ?? [
    "rgba(181, 129, 36, 0.14)",
    "rgba(142, 27, 53, 0.10)",
  ];

  const handleSelect3DIndex = useCallback(
    (idx: number) => {
      const target = COLLECTIONS[idx];
      if (target) selectCategory(target.id);
    },
    [selectCategory]
  );

  const lightboxIndex = lightboxItem ? getCollectionIndex(lightboxItem.id) : 0;

  const tabs: { id: string | null; label: string }[] = [
    { id: null, label: `All (${COLLECTIONS.length})` },
    ...COLLECTIONS.map((item) => ({ id: item.id, label: t(item.titleKey) })),
  ];

  return (
    <main
      style={{
        position: "relative",
        minHeight: "100vh",
        paddingTop: "clamp(36px, 5vw, 56px)",
        paddingBottom: 88,
        overflow: "clip",
      }}
    >
      {/* Subtle scroll-reactive & look-reactive Liquid Silk Backdrop */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          overflow: "hidden",
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            top: "-12%",
            left: "-6%",
            width: "58vw",
            height: "58vw",
            maxWidth: 680,
            maxHeight: 680,
            borderRadius: "50%",
            y: wash1Y,
            willChange: "transform",
            background: `radial-gradient(circle, ${washA} 0%, ${washA.replace(/[\d.]+\)$/, "0.04)")} 44%, transparent 72%)`,
            transition: "background 0.8s ease",
          }}
        />
        <motion.div
          style={{
            position: "absolute",
            bottom: "-14%",
            right: "-8%",
            width: "54vw",
            height: "54vw",
            maxWidth: 640,
            maxHeight: 640,
            borderRadius: "50%",
            y: wash2Y,
            willChange: "transform",
            background: `radial-gradient(circle, ${washB} 0%, ${washB.replace(/[\d.]+\)$/, "0.04)")} 44%, transparent 72%)`,
            transition: "background 0.8s ease",
          }}
        />
      </div>

      {/* Header */}
      <section style={{ position: "relative", zIndex: 1, paddingBottom: "clamp(24px, 3.5vw, 38px)" }}>
        <div className="section-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 20,
            }}
          >
            <div>
              <p className="mono-meta" style={{ color: "var(--secondary)", marginBottom: 10 }}>
                {t("cat_eyebrow")}
              </p>
              <h1 className="h1-hero">{t("cat_title")}</h1>
              <p
                style={{
                  marginTop: 12,
                  color: "var(--muted)",
                  fontSize: "var(--p-size)",
                  maxWidth: 560,
                }}
              >
                {t("cat_subtitle")}
              </p>
            </div>

            <div
              role="group"
              aria-label={t("view_mode_aria")}
              style={{
                display: "inline-flex",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-sm)",
                padding: 3,
                background: "var(--surface)",
              }}
            >
              <button
                type="button"
                aria-pressed={true}
                style={{
                  border: "none",
                  borderRadius: 2,
                  padding: "9px 16px",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "default",
                  background: "var(--primary)",
                  color: "#fdfcf7",
                }}
              >
                {t("view_3d")}
              </button>
            </div>
          </div>

          {/* Shared-Layout Animated Category Filter Tabs */}
          <nav
            aria-label={t("cat_title")}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 6,
              marginTop: 26,
              paddingTop: 18,
              borderTop: "1px solid var(--border)",
            }}
          >
            {tabs.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id ?? "all"}
                  type="button"
                  onClick={() => selectCategory(tab.id)}
                  aria-pressed={active}
                  className="btn-editorial btn-sm"
                  style={{
                    position: "relative",
                    background: "transparent",
                    borderColor: active ? "transparent" : "var(--border)",
                    color: active ? "#fff9f0" : "var(--primary)",
                    transition: "color 0.25s ease",
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="collections-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: "var(--radius-sm)",
                        background: "var(--primary)",
                        zIndex: 0,
                      }}
                    />
                  )}
                  <span style={{ position: "relative", zIndex: 1 }}>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* 3D Showcase */}
      <section style={{ position: "relative", zIndex: 1 }}>
        <Showcase3D
          items={COLLECTIONS}
          activeIndex={activeIndex}
          onSelectIndex={handleSelect3DIndex}
          onEnlarge={setLightboxItem}
        />
      </section>

      {/* Disclaimer */}
      <section style={{ position: "relative", zIndex: 1, marginTop: 40 }}>
        <div className="section-container">
          <p
            style={{
              textAlign: "center",
              fontSize: "0.8rem",
              color: "var(--muted)",
              maxWidth: 620,
              margin: "0 auto",
            }}
          >
            {t("cat_disclaimer")}
          </p>
        </div>
      </section>

      <ImageLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onPrev={() =>
          setLightboxItem(
            COLLECTIONS[(lightboxIndex - 1 + COLLECTIONS.length) % COLLECTIONS.length]
          )
        }
        onNext={() =>
          setLightboxItem(COLLECTIONS[(lightboxIndex + 1) % COLLECTIONS.length])
        }
      />
    </main>
  );
}
