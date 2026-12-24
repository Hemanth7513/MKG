"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState, Suspense, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import MarqueeStrip from "@/components/MarqueeStrip";
import StitchDivider from "@/components/StitchDivider";
import Catalogue3DCarousel from "@/components/Catalogue3DCarousel";
import { KalamkariDivider } from "@/components/KalamkariMotifs";
import { useLanguage } from "@/components/LanguageContext";
import { FadeRise, HeritageTiltCard, HERITAGE_EASE } from "@/lib/framer";
import { WHOLESALE_CATEGORIES, WholesaleCategory, buildWhatsAppUrl } from "@/lib/data";

type CategoryGroup = "all" | "festive" | "daily" | "essentials";

const categories: WholesaleCategory[] = WHOLESALE_CATEGORIES;

const FILTER_TABS: { key: CategoryGroup; label: string }[] = [
  { key: "all", label: "All Edits" },
  { key: "festive", label: "Festive & Ethnic" },
  { key: "daily", label: "Daily & Comfort" },
  { key: "essentials", label: "Essentials" },
];

interface QuoteItem {
  id: string;
  title: string;
  sets: number;
}

const emptySubscribe = () => () => {};

function CollectionsContent() {
  const { t } = useLanguage();
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category");
  const initialIndex = initialParam
    ? Math.max(0, categories.findIndex((c) => c.id === initialParam))
    : 0;

  const [active, setActive] = useState(initialIndex);
  const [viewMode, setViewMode] = useState<"grid" | "3d">("grid");
  const [activeFilter, setActiveFilter] = useState<CategoryGroup>("all");
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [shopName, setShopName] = useState("");
  const [city, setCity] = useState("");
  const [copiedQuote, setCopiedQuote] = useState(false);

  const visibleCategories =
    activeFilter === "all"
      ? categories
      : categories.filter((c) => c.group === activeFilter);

  const toggleQuoteItem = (cat: WholesaleCategory) => {
    setQuoteItems((prev) => {
      const exists = prev.find((item) => item.id === cat.id);
      if (exists) return prev.filter((item) => item.id !== cat.id);
      return [...prev, { id: cat.id, title: cat.title, sets: 2 }];
    });
  };

  const updateSets = (id: string, delta: number) => {
    setQuoteItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, sets: Math.max(1, item.sets + delta) } : item
      )
    );
  };

  const buildQuoteMessage = () => {
    const lines = [
      "Hello MK Garments! I would like a wholesale rate & catalogue quote for:",
      "",
      ...quoteItems.map((item, idx) => `${idx + 1}. ${item.title} — approx. ${item.sets} sets`),
    ];
    if (shopName.trim()) lines.push("", `Shop Name: ${shopName.trim()}`);
    if (city.trim()) lines.push(`City / Town: ${city.trim()}`);
    lines.push("", "Please share latest wholesale catalogue photos & pricing.");
    return lines.join("\n");
  };

  const handleCopyQuote = () => {
    navigator.clipboard.writeText(buildQuoteMessage());
    setCopiedQuote(true);
    setTimeout(() => setCopiedQuote(false), 2000);
  };

  const activeCategory = categories[active];
  const isActiveInQuote = quoteItems.some((item) => item.id === activeCategory.id);

  const quotePortal = isClient
    ? createPortal(
        <AnimatePresence>
          {quoteItems.length > 0 && (
            <motion.div
              onWheel={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              style={{
                position: "fixed",
                bottom: 88,
                left: "50%",
                x: "-50%",
                zIndex: 1500,
                width: "min(600px, calc(100vw - 24px))",
                maxHeight: "calc(100vh - 130px)",
                overflowY: "auto",
                overscrollBehavior: "contain",
                background: "#4c110b",
                color: "#f9f1e2",
                borderRadius: 10,
                border: "1px solid rgba(228, 193, 112, 0.5)",
                boxShadow: "0 20px 56px rgba(42, 14, 11, 0.36)",
                padding: "14px 18px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                <div>
                  <p style={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.18em", color: "var(--secondary-light)", textTransform: "uppercase" }}>
                    Wholesale Quote List
                  </p>
                  <p className="tabular-nums" style={{ fontSize: "0.86rem", fontWeight: 600 }}>
                    {quoteItems.length} {quoteItems.length === 1 ? "category" : "categories"} selected
                  </p>
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <button
                    type="button"
                    onClick={() => setQuoteOpen((v) => !v)}
                    style={{
                      padding: "8px 14px",
                      borderRadius: 3,
                      border: "1px solid rgba(255,255,255,0.28)",
                      background: "transparent",
                      color: "#f9f1e2",
                      fontSize: "0.66rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      cursor: "pointer",
                    }}
                  >
                    {quoteOpen ? "HIDE" : "REVIEW"}
                  </button>
                  <a
                    href={buildWhatsAppUrl(buildQuoteMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary btn-light"
                    style={{ padding: "8px 16px", fontSize: "0.84rem" }}
                  >
                    Send via WhatsApp
                  </a>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {quoteOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: HERITAGE_EASE }}
                    style={{ overflow: "hidden" }}
                  >
                    <div
                      style={{
                        marginTop: 14,
                        paddingTop: 14,
                        borderTop: "1px solid rgba(255,255,255,0.12)",
                        display: "flex",
                        flexDirection: "column",
                        gap: 10,
                      }}
                    >
                      {quoteItems.map((item) => (
                        <div
                          key={item.id}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 10,
                            fontSize: "0.84rem",
                          }}
                        >
                          <span style={{ fontWeight: 600 }}>{item.title}</span>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <button
                              type="button"
                              aria-label={`Decrease sets for ${item.title}`}
                              onClick={() => updateSets(item.id, -1)}
                              style={{
                                width: 26,
                                height: 26,
                                borderRadius: "50%",
                                border: "1px solid rgba(255,255,255,0.3)",
                                background: "transparent",
                                color: "#fff",
                                cursor: "pointer",
                              }}
                            >
                              −
                            </button>
                            <span className="tabular-nums" style={{ minWidth: 52, textAlign: "center", fontWeight: 600 }}>
                              {item.sets} sets
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase sets for ${item.title}`}
                              onClick={() => updateSets(item.id, 1)}
                              style={{
                                width: 26,
                                height: 26,
                                borderRadius: "50%",
                                border: "1px solid rgba(255,255,255,0.3)",
                                background: "transparent",
                                color: "#fff",
                                cursor: "pointer",
                              }}
                            >
                              +
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${item.title}`}
                              onClick={() => setQuoteItems((prev) => prev.filter((q) => q.id !== item.id))}
                              style={{
                                background: "transparent",
                                border: "none",
                                color: "rgba(255,255,255,0.58)",
                                cursor: "pointer",
                                padding: "0 4px",
                              }}
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      ))}

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 4 }}>
                        <input
                          type="text"
                          value={shopName}
                          onChange={(e) => setShopName(e.target.value)}
                          placeholder="Shop / Boutique Name"
                          aria-label="Shop or boutique name"
                          style={{
                            padding: "8px 12px",
                            borderRadius: 4,
                            border: "1px solid rgba(255,255,255,0.22)",
                            background: "rgba(255,255,255,0.08)",
                            color: "#fff",
                            fontSize: "0.78rem",
                            outline: "none",
                          }}
                        />
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="City / District"
                          aria-label="City or district"
                          style={{
                            padding: "8px 12px",
                            borderRadius: 4,
                            border: "1px solid rgba(255,255,255,0.22)",
                            background: "rgba(255,255,255,0.08)",
                            color: "#fff",
                            fontSize: "0.78rem",
                            outline: "none",
                          }}
                        />
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <button
                          type="button"
                          onClick={handleCopyQuote}
                          style={{
                            background: "transparent",
                            border: "none",
                            color: "var(--secondary-light)",
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            cursor: "pointer",
                            textDecoration: "underline",
                          }}
                        >
                          {copiedQuote ? "Copied Summary ✓" : "Copy Quote Summary"}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setQuoteItems([]);
                            setQuoteOpen(false);
                          }}
                          style={{
                            background: "transparent",
                            border: "none",
                            color: "rgba(255,255,255,0.58)",
                            fontSize: "0.72rem",
                            cursor: "pointer",
                          }}
                        >
                          Clear all
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )
    : null;

  return (
    <main style={{ minHeight: "100vh", paddingTop: "clamp(108px, 13vh, 136px)", paddingBottom: 88 }}>
      {/* ── HEADER & VIEW SWITCHER ── */}
      <section style={{ paddingBottom: "clamp(24px, 3vw, 38px)" }}>
        <div className="section-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 24,
            }}
          >
            <FadeRise immediate>
              <span className="eyebrow" style={{ marginBottom: 8 }}>
                Wholesale Lookbook
              </span>
              <h1 className="h1-hero" style={{ fontSize: "clamp(2.8rem, 6vw, 4.9rem)" }}>
                {t("cat_title")}
              </h1>
              <KalamkariDivider width={190} style={{ margin: "12px 0" }} />
              <p style={{ color: "var(--muted)", fontSize: "var(--p-size)", maxWidth: 520 }}>
                {t("weekly_update")} Select categories to compile a single WhatsApp wholesale quote.
              </p>
            </FadeRise>

            {/* Framer Motion Sliding Pill View Toggle */}
            <div
              role="group"
              aria-label="View mode"
              style={{
                position: "relative",
                display: "inline-flex",
                padding: 4,
                borderRadius: 4,
                background: "var(--surface-card)",
                border: "1px solid var(--border-gold)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              {(["grid", "3d"] as const).map((mode) => {
                const isSelected = viewMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setViewMode(mode)}
                    style={{
                      position: "relative",
                      border: "none",
                      background: "transparent",
                      padding: "9px 20px",
                      borderRadius: 3,
                      cursor: "pointer",
                      fontFamily: "var(--display-font)",
                      fontSize: "0.94rem",
                      fontWeight: 600,
                      color: isSelected ? "#f9f1e2" : "var(--primary)",
                      zIndex: 1,
                      transition: "color 0.2s ease",
                    }}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="collections-mode-pill"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: 3,
                          background: "var(--primary)",
                          zIndex: -1,
                        }}
                      />
                    )}
                    {mode === "grid" ? "Catalogue Grid" : "3D Runway"}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter Pills */}
          {viewMode === "grid" && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginTop: 24,
                paddingTop: 18,
                borderTop: "1px solid var(--border)",
              }}
            >
              {FILTER_TABS.map((tab) => {
                const activeTab = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    aria-pressed={activeTab}
                    onClick={() => setActiveFilter(tab.key)}
                    style={{
                      padding: "7px 18px",
                      borderRadius: 3,
                      border: `1px solid ${activeTab ? "var(--primary)" : "var(--border-gold)"}`,
                      background: activeTab ? "var(--primary)" : "var(--surface-card)",
                      color: activeTab ? "#f9f1e2" : "var(--primary)",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      transition: "all 0.22s ease",
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── VIEW CONTENT ── */}
      <AnimatePresence mode="wait">
        {viewMode === "grid" ? (
          <motion.section
            key="grid-view"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: HERITAGE_EASE }}
          >
            <div className="section-container">
              <motion.div
                layout
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                  gap: 24,
                }}
              >
                <AnimatePresence mode="popLayout">
                  {visibleCategories.map((cat) => {
                    const inQuote = quoteItems.some((q) => q.id === cat.id);
                    return (
                      <motion.div
                        key={cat.id}
                        layout
                        initial={{ opacity: 0, scale: 0.94, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.38, ease: HERITAGE_EASE }}
                        style={{ height: "100%" }}
                      >
                        <HeritageTiltCard maxTilt={3.5} style={{ height: "100%", borderRadius: "var(--radius-lg)" }}>
                          <article
                            className="lookbook-card"
                            style={{
                              height: "100%",
                              borderColor: inQuote ? "var(--secondary)" : undefined,
                            }}
                          >
                            <div className="lookbook-media">
                              <Image
                                src={cat.img}
                                alt={t(cat.titleKey)}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className="lookbook-img"
                              />
                              <span
                                style={{
                                  position: "absolute",
                                  top: 12,
                                  left: 12,
                                  padding: "4px 10px",
                                  borderRadius: 3,
                                  background: "rgba(250, 243, 228, 0.94)",
                                  border: "1px solid var(--border-gold)",
                                  color: "var(--primary)",
                                  fontSize: "0.6rem",
                                  fontWeight: 700,
                                  letterSpacing: "0.12em",
                                  textTransform: "uppercase",
                                }}
                              >
                                {cat.tag}
                              </span>
                              <span
                                className="index-num"
                                style={{
                                  position: "absolute",
                                  top: 12,
                                  right: 12,
                                  background: "rgba(76, 17, 11, 0.88)",
                                  color: "var(--secondary-light)",
                                  padding: "3px 8px",
                                  borderRadius: 3,
                                  fontSize: "0.6rem",
                                  border: "1px solid rgba(228, 193, 112, 0.38)",
                                }}
                              >
                                {cat.num}
                              </span>
                            </div>

                            <div style={{ padding: "22px", display: "flex", flexDirection: "column", flexGrow: 1, gap: 12 }}>
                              <div>
                                <h2 className="h3-card" style={{ fontSize: "1.68rem", marginBottom: 4 }}>
                                  {t(cat.titleKey)}
                                </h2>
                                <p style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--sage)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                                  {cat.moq} • {cat.origin}
                                </p>
                              </div>

                              <p style={{ fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.62, flexGrow: 1 }}>
                                {cat.desc}
                              </p>

                              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 6, paddingTop: 10, borderTop: "1px solid var(--border)" }}>
                                {cat.details.map((detail, dIdx) => (
                                  <li key={dIdx} style={{ fontSize: "0.8rem", display: "flex", alignItems: "center", gap: 8, color: "var(--foreground)", opacity: 0.85 }}>
                                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--secondary)", flexShrink: 0 }} />
                                    {detail}
                                  </li>
                                ))}
                              </ul>

                              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 4 }}>
                                <button
                                  type="button"
                                  onClick={() => toggleQuoteItem(cat)}
                                  className={inQuote ? "btn-primary btn-gold" : "btn-primary btn-ghost"}
                                  style={{ padding: "10px 12px", fontSize: "0.86rem" }}
                                >
                                  {inQuote ? "Added ✓" : "+ Quote"}
                                </button>
                                <a
                                  href={buildWhatsAppUrl(`Hi MK Garments, I'm interested in wholesale details for ${cat.title}.`)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn-primary btn-gold"
                                  style={{ padding: "10px 12px", fontSize: "0.86rem" }}
                                >
                                  WhatsApp
                                </a>
                              </div>
                            </div>
                          </article>
                        </HeritageTiltCard>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="runway-view"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: HERITAGE_EASE }}
          >
            <Catalogue3DCarousel
              items={categories}
              activeIndex={active}
              onActiveChange={setActive}
            />

            <div className="section-container" style={{ marginTop: 32 }}>
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0.3, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: HERITAGE_EASE }}
                className="surface-card"
                style={{
                  maxWidth: 880,
                  margin: "0 auto",
                  padding: "clamp(24px, 4vw, 36px)",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                  gap: 24,
                  alignItems: "center",
                }}
              >
                <div>
                  <span className="eyebrow" style={{ marginBottom: 8 }}>
                    {activeCategory.num} • {activeCategory.tag}
                  </span>
                  <h2 className="h3-card" style={{ fontSize: "2rem", marginBottom: 8 }}>
                    {t(activeCategory.titleKey)}
                  </h2>
                  <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.65, marginBottom: 12 }}>
                    {activeCategory.desc}
                  </p>
                  <p style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--primary)" }}>
                    {activeCategory.moq} • <span style={{ color: "var(--sage)" }}>{activeCategory.origin}</span>
                  </p>
                </div>
                <div>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
                    {activeCategory.details.map((d, idx) => (
                      <li key={idx} style={{ fontSize: "0.84rem", display: "flex", alignItems: "center", gap: 8, color: "var(--foreground)", opacity: 0.86 }}>
                        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--secondary)", flexShrink: 0 }} />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <button
                      type="button"
                      onClick={() => toggleQuoteItem(activeCategory)}
                      className={isActiveInQuote ? "btn-primary btn-gold" : "btn-primary btn-ghost"}
                      style={{ flex: "1 1 auto", padding: "11px 18px" }}
                    >
                      {isActiveInQuote ? "In Quote List ✓" : "+ Add to Quote"}
                    </button>
                    <a
                      href={buildWhatsAppUrl(`Hi MK Garments, please share wholesale details for ${activeCategory.title}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary btn-gold"
                      style={{ flex: "1 1 auto", padding: "11px 18px" }}
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <div style={{ marginTop: 64 }}>
        <MarqueeStrip
          items={["3 Piece Sets", "Designer Lehangas", "Pure Cotton Nightwear", "50+ Legging Shades", "Fancy Fusion", "Co-ord Sets"]}
          speed={36}
          dark
        />
      </div>

      <div className="section-container">
        <StitchDivider label="NEW ARRIVALS EVERY 10 DAYS" />
      </div>

      <section style={{ padding: "8px 0 0" }}>
        <div className="section-container" style={{ textAlign: "center" }}>
          <p style={{ color: "var(--muted)", fontSize: "0.75rem", fontStyle: "italic", maxWidth: 560, margin: "0 auto" }}>
            * Images are for representation purposes only. Actual prints, fabrics, and configurations may vary with 10-day catalogue arrivals.
          </p>
        </div>
      </section>

      <section className="section-band" style={{ paddingBottom: 0 }}>
        <div className="section-container">
          <FadeRise>
            <div
              className="surface-dark"
              style={{
                padding: "clamp(32px, 5vw, 56px)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 24,
              }}
            >
              <div>
                <span className="eyebrow eyebrow-plain" style={{ color: "var(--secondary-light)", marginBottom: 8 }}>
                  Trade Rates Only
                </span>
                <h2 className="h2-section" style={{ color: "#f9f1e2", fontSize: "clamp(1.85rem, 4vw, 2.85rem)" }}>
                  Request Wholesale Catalogue &amp; Prices
                </h2>
              </div>
              <Link href="/contact" className="btn-primary btn-light">
                Sales Enquiry
              </Link>
            </div>
          </FadeRise>
        </div>
      </section>

      {quotePortal}
    </main>
  );
}

export default function CollectionsPage() {
  return (
    <Suspense fallback={<main style={{ minHeight: "100vh", paddingTop: 140, textAlign: "center" }}>Loading collections...</main>}>
      <CollectionsContent />
    </Suspense>
  );
}
