"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import {
  COLLECTIONS,
  getCollectionById,
  getCollectionIndex,
  type CollectionItem,
} from "@/lib/collections";
import { buildContactEnquiryMessage, buildWhatsAppUrl, copyToClipboard } from "@/lib/whatsapp";
import { GoldBurst } from "@/components/ui/MotionPrimitives";
import BottomSheet from "@/components/ui/BottomSheet";
import FilterChip from "@/components/ui/FilterChip";
import QuantityStepper from "@/components/ui/QuantityStepper";
import WheelPicker from "@/components/ui/WheelPicker";
import { useToast } from "@/components/ui/Toast";
import { CopyIcon, WhatsAppIcon } from "@/components/ui/Icons";
import ImageLightbox from "./ImageLightbox";
import type { Showcase3DHandle } from "./Showcase3D";

const WHEEL_SET_VALUES = Array.from({ length: 50 }, (_, i) => i + 1);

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
  const [quoteSheetOpen, setQuoteSheetOpen] = useState(false);
  const [quoteQuantities, setQuoteQuantities] = useState<Record<string, number>>(() => {
    const startItem = COLLECTIONS[getCollectionIndex(initialCategory)] ?? COLLECTIONS[0];
    return startItem ? { [startItem.id]: 2 } : {};
  });
  const [wheelTargetId, setWheelTargetId] = useState<string | null>(null);
  const [shopName, setShopName] = useState("");
  const [city, setCity] = useState("");
  const [sendBurstKey, setSendBurstKey] = useState(0);
  const { showToast } = useToast();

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

  const selectedEntries = useMemo(
    () =>
      COLLECTIONS.filter((c) => (quoteQuantities[c.id] ?? 0) > 0).map((c) => ({
        item: c,
        sets: quoteQuantities[c.id] ?? 2,
      })),
    [quoteQuantities]
  );

  const toggleQuoteCategory = (id: string) => {
    setQuoteQuantities((prev) => {
      if ((prev[id] ?? 0) > 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: 2 };
    });
  };

  const setCategorySets = (id: string, sets: number) => {
    const clamped = Math.max(1, Math.min(999, Math.round(sets)));
    setQuoteQuantities((prev) => ({ ...prev, [id]: clamped }));
  };

  const quoteSummaryText = useMemo(() => {
    const categoryLines = selectedEntries.map(
      ({ item, sets }) => `${t(item.titleKey)} (${sets} ${sets === 1 ? "set" : "sets"})`
    );
    return buildContactEnquiryMessage({
      shopName: shopName || "Retail Store",
      city: city || "Enquiry via Collections",
      categories: categoryLines,
    });
  }, [selectedEntries, shopName, city, t]);

  const handleCopyQuote = async () => {
    if (selectedEntries.length === 0) {
      showToast({ message: "Select at least one category first.", tone: "error" });
      return;
    }
    const ok = await copyToClipboard(quoteSummaryText);
    showToast({
      message: ok ? "Quote summary copied." : "Unable to copy — please copy manually.",
      tone: ok ? "success" : "error",
    });
  };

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

            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => setQuoteSheetOpen(true)}
                className="btn-editorial btn-outline btn-sm"
              >
                <WhatsAppIcon size={14} />
                Quick Quote ({selectedEntries.length})
              </button>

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
          </div>

          {/* Shared-Layout Animated Category Filter Tabs */}
          <nav
            aria-label={t("cat_title")}
            className="collections-filter-nav"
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

      <BottomSheet
        open={quoteSheetOpen}
        onClose={() => {
          setQuoteSheetOpen(false);
          setWheelTargetId(null);
        }}
        variant="dark"
        eyebrow={`${selectedEntries.length} ${selectedEntries.length === 1 ? "Category" : "Categories"}`}
        title="Wholesale Quick Quote"
        footer={
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <button
              type="button"
              onClick={handleCopyQuote}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "none",
                border: "none",
                color: "var(--secondary-light)",
                fontSize: "0.78rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <CopyIcon size={13} />
              Copy summary
            </button>

            <a
              href={buildWhatsAppUrl(quoteSummaryText)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (selectedEntries.length === 0) {
                  e.preventDefault();
                  showToast({ message: "Select at least one category first.", tone: "error" });
                  return;
                }
                setSendBurstKey((k) => k + 1);
                showToast({ message: "WhatsApp quote enquiry opened." });
              }}
              style={{ position: "relative" }}
              className="btn-editorial btn-gold-light btn-sm"
            >
              <GoldBurst burstKey={sendBurstKey} />
              <WhatsAppIcon size={15} />
              Send on WhatsApp
            </a>
          </div>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {COLLECTIONS.map((col) => (
              <FilterChip
                key={col.id}
                label={t(col.titleKey)}
                active={(quoteQuantities[col.id] ?? 0) > 0}
                showCheck
                onClick={() => toggleQuoteCategory(col.id)}
              />
            ))}
          </div>

          {selectedEntries.map(({ item, sets }) => {
            const wheelOpen = wheelTargetId === item.id;
            return (
              <div
                key={item.id}
                style={{
                  padding: "10px 12px",
                  borderRadius: "var(--radius-sm)",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ fontWeight: 600, fontSize: "0.88rem" }}>
                    {t(item.titleKey)}
                  </span>

                  <QuantityStepper
                    value={sets}
                    onDecrement={() => setCategorySets(item.id, sets - 1)}
                    onIncrement={() => setCategorySets(item.id, sets + 1)}
                    unitSingular="set"
                    unitPlural="sets"
                    decreaseLabel={`Decrease sets for ${t(item.titleKey)}`}
                    increaseLabel={`Increase sets for ${t(item.titleKey)}`}
                    wheelOpen={wheelOpen}
                    onToggleWheel={() =>
                      setWheelTargetId((prev) => (prev === item.id ? null : item.id))
                    }
                  />
                </div>

                <AnimatePresence initial={false}>
                  {wheelOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      style={{ overflow: "hidden" }}
                    >
                      <WheelPicker
                        ariaLabel={`Select sets for ${t(item.titleKey)}`}
                        values={WHEEL_SET_VALUES}
                        value={Math.min(50, Math.max(1, sets))}
                        onChange={(val) => setCategorySets(item.id, val)}
                        formatLabel={(v) => `${v} ${v === 1 ? "set" : "sets"}`}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(170px, 100%), 1fr))",
              gap: 8,
            }}
          >
            <input
              type="text"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              placeholder="Shop / Boutique Name (optional)"
              aria-label="Shop or Boutique Name"
              maxLength={80}
              style={{
                padding: "9px 11px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid rgba(255,255,255,0.24)",
                background: "rgba(255,255,255,0.08)",
                color: "#fff9f0",
                fontSize: "0.94rem",
              }}
            />
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City / Town (optional)"
              aria-label="City or Town"
              maxLength={80}
              style={{
                padding: "9px 11px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid rgba(255,255,255,0.24)",
                background: "rgba(255,255,255,0.08)",
                color: "#fff9f0",
                fontSize: "0.94rem",
              }}
            />
          </div>
        </div>
      </BottomSheet>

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
