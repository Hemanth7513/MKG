"use client";

import React, { useCallback, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import {
  COLLECTIONS,
  getCollectionById,
  getCollectionIndex,
  type CollectionItem,
} from "@/lib/collections";
import ImageLightbox from "./ImageLightbox";
import type { Showcase3DHandle } from "./Showcase3D";

const Showcase3D = dynamic(() => import("./Showcase3D"), {
  ssr: false,
  loading: () => (
    <div style={{ padding: "120px 20px", textAlign: "center", color: "var(--muted)" }}>
      Loading 3D showcase…
    </div>
  ),
});

export default function CollectionsClient() {
  const { t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const initialCategory = getCollectionById(categoryParam) ? categoryParam : null;

  const showcaseRef = useRef<Showcase3DHandle>(null);
  const [activeIndex, setActiveIndex] = useState<number>(() =>
    getCollectionIndex(initialCategory)
  );
  const [syncedFilter, setSyncedFilter] = useState<string | null>(initialCategory);
  const [lightboxItem, setLightboxItem] = useState<CollectionItem | null>(null);

  // Sync external URL category changes into local state + scroll position
  const [prevParam, setPrevParam] = useState<string | null>(initialCategory);
  if (initialCategory !== prevParam) {
    setPrevParam(initialCategory);
    setSyncedFilter(initialCategory);
    if (initialCategory) {
      setActiveIndex(getCollectionIndex(initialCategory));
    }
  }

  const handleTabSelect = useCallback(
    (id: string | null) => {
      const nextIndex = id ? getCollectionIndex(id) : 0;
      setSyncedFilter(id);
      setActiveIndex(nextIndex);

      const nextUrl = id ? `/collections?category=${encodeURIComponent(id)}` : "/collections";
      router.replace(nextUrl, { scroll: false });
      window.dispatchEvent(new CustomEvent("mkg-category-change", { detail: id }));
      showcaseRef.current?.scrollToIndex(nextIndex);
    },
    [router]
  );

  const handleScrollIndexChange = useCallback((idx: number) => {
    const target = COLLECTIONS[idx];
    if (!target) return;
    setActiveIndex(idx);
    setSyncedFilter(target.id);
    window.dispatchEvent(new CustomEvent("mkg-category-change", { detail: target.id }));
  }, []);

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
        overflow: "clip",
      }}
    >
      {/* Cream Editorial Header Strip above the Full-Bleed Jewel 3D Stage */}
      <section
        style={{
          position: "relative",
          zIndex: 2,
          paddingTop: "clamp(34px, 4.5vw, 52px)",
          paddingBottom: "clamp(22px, 3vw, 32px)",
          background: "var(--background)",
        }}
      >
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
              marginTop: 24,
              paddingTop: 18,
              borderTop: "1px solid var(--border)",
            }}
          >
            {tabs.map((tab) => {
              const active =
                tab.id === null
                  ? syncedFilter === null
                  : syncedFilter === tab.id ||
                    (syncedFilter === null && activeIndex === getCollectionIndex(tab.id));
              return (
                <button
                  key={tab.id ?? "all"}
                  type="button"
                  onClick={() => handleTabSelect(tab.id)}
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

      {/* Scroll-Driven Full-Bleed 3D Orbital Showcase */}
      <section style={{ position: "relative", zIndex: 1 }}>
        <Showcase3D
          ref={showcaseRef}
          items={COLLECTIONS}
          activeIndex={activeIndex}
          initialIndex={getCollectionIndex(initialCategory)}
          onSelectIndex={handleScrollIndexChange}
          onEnlarge={setLightboxItem}
        />
      </section>

      {/* Disclaimer Footer Strip */}
      <section
        style={{
          position: "relative",
          zIndex: 2,
          paddingBlock: "clamp(28px, 4vw, 44px)",
          background: "var(--background)",
          borderTop: "1px solid var(--border-subtle)",
        }}
      >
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
        onPrev={() => {
          const prevIdx = (lightboxIndex - 1 + COLLECTIONS.length) % COLLECTIONS.length;
          setLightboxItem(COLLECTIONS[prevIdx]);
          showcaseRef.current?.scrollToIndex(prevIdx);
        }}
        onNext={() => {
          const nextIdx = (lightboxIndex + 1) % COLLECTIONS.length;
          setLightboxItem(COLLECTIONS[nextIdx]);
          showcaseRef.current?.scrollToIndex(nextIdx);
        }}
      />
    </main>
  );
}
