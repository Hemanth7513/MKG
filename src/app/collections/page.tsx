"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState, useRef, Suspense, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "next/navigation";
import MarqueeStrip from "@/components/MarqueeStrip";
import StitchDivider from "@/components/StitchDivider";
import Magnetic from "@/components/Magnetic";
import Catalogue3DCarousel from "@/components/Catalogue3DCarousel";
import { useLanguage } from "@/components/LanguageContext";
import { MaskedReveal, EditorialReveal } from "@/lib/motion";
import {
  gsap,
  useGSAP,
  Flip,
  SILK_EASE,
  ZARI_EASE,
  prefersReducedMotion,
} from "@/lib/gsap";

type CategoryGroup = "all" | "festive" | "daily" | "essentials";

interface CategoryItem {
  id: string;
  num: string;
  group: Exclude<CategoryGroup, "all">;
  titleKey: string;
  title: string;
  img: string;
  tag: string;
  moq: string;
  origin: string;
  desc: string;
  details: string[];
}

const categories: CategoryItem[] = [
  {
    id: "3piece",
    num: "01",
    group: "festive",
    titleKey: "cat_3piece",
    title: "3 Piece Sets",
    img: "/images/three-piece.jpg",
    tag: "Bestseller",
    moq: "4–6 pcs / set",
    origin: "Surat & Ahmedabad",
    desc: "Premium three-piece ethnic suit sets featuring intricate designs, dupattas, and classic fits.",
    details: [
      "Premium Cotton, Rayon & Silk-blend fabrics",
      "Includes Top, Bottom & Matching Dupatta",
      "Ideal for daily elegant wear & semi-formal gatherings",
    ],
  },
  {
    id: "lehangas",
    num: "02",
    group: "festive",
    titleKey: "cat_lehangas",
    title: "Lehangas",
    img: "/images/lehanga.png",
    tag: "Bridal & Festive",
    moq: "Catalogue bundles",
    origin: "Surat Designer Looms",
    desc: "Bespoke designer lehangas featuring rich embroidery and opulent traditional patterns.",
    details: [
      "Rich heavy georgette, silk & velvet bases",
      "Detailed handwork, zari & sequins",
      "Perfect for weddings and festive occasions",
    ],
  },
  {
    id: "nightwear",
    num: "03",
    group: "daily",
    titleKey: "cat_nightwear",
    title: "Nightwear",
    img: "/images/nightwear.png",
    tag: "Comfort Wear",
    moq: "Assorted bundles",
    origin: "Ahmedabad Cotton Mills",
    desc: "Elite comfort cotton nightwear, nightgowns, and loungewear sets in fresh modern prints.",
    details: [
      "100% Breathable pure combed cotton",
      "Guaranteed color-fast dyes",
      "Relaxed fit designed for ultimate comfort",
    ],
  },
  {
    id: "leggings",
    num: "04",
    group: "essentials",
    titleKey: "cat_leggings",
    title: "Leggings",
    img: "/images/leggings-v2.png",
    tag: "50+ Shades",
    moq: "Color-pack wholesale",
    origin: "Direct Mill Supply",
    desc: "Ultra-stretch premium leggings crafted from cotton-lycra blend available in over 50 shades.",
    details: [
      "Super-combed 4-way stretch lycra",
      "Anti-pilling treatment for longevity",
      "Perfect matching for all ethnic kurtis",
    ],
  },
  {
    id: "fancy",
    num: "05",
    group: "festive",
    titleKey: "cat_fancy",
    title: "Fancy Wear",
    img: "/images/fancy.png",
    tag: "Fusion Edit",
    moq: "Catalogue bundles",
    origin: "Surat Fashion Houses",
    desc: "Chic fancy ethnic wear, modern crop-top skirts, and contemporary silhouette wear.",
    details: [
      "Fusion Indo-Western styles",
      "Vibrant pastels & contemporary floral prints",
      "Fashion-forward edits for young retailers",
    ],
  },
  {
    id: "coord",
    num: "06",
    group: "daily",
    titleKey: "cat_coord",
    title: "Co-ord Sets",
    img: "/images/coord-set.png",
    tag: "New Arrival",
    moq: "Full size-set bundles",
    origin: "Ahmedabad & Surat",
    desc: "Matching ethnic top and pant sets presenting an effortless, sleek statement look.",
    details: [
      "Coordinated fabrics & prints",
      "Smart casual ethnic designs",
      "Easy-wear comfort style for modern women",
    ],
  },
];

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
  const { t, language } = useLanguage();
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

  const gridRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const modeWrapRef = useRef<HTMLDivElement>(null);
  const modePillRef = useRef<HTMLSpanElement>(null);
  const modeBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const detailCardRef = useRef<HTMLDivElement>(null);
  const quoteBarRef = useRef<HTMLDivElement>(null);

  // Sliding mode pill via GSAP
  useGSAP(
    () => {
      const wrap = modeWrapRef.current;
      const pill = modePillRef.current;
      const btn = modeBtnRefs.current[viewMode];
      if (!wrap || !pill || !btn) return;

      const wRect = wrap.getBoundingClientRect();
      const bRect = btn.getBoundingClientRect();
      const left = bRect.left - wRect.left - 4;

      if (prefersReducedMotion()) {
        gsap.set(pill, { x: left, width: bRect.width });
        return;
      }

      gsap.to(pill, {
        x: left,
        width: bRect.width,
        duration: 0.45,
        ease: ZARI_EASE,
      });
    },
    { scope: modeWrapRef, dependencies: [viewMode] }
  );

  const visibleCategories =
    activeFilter === "all"
      ? categories
      : categories.filter((c) => c.group === activeFilter);

  const handleFilterChange = (group: CategoryGroup) => {
    if (group === activeFilter) return;
    if (gridRef.current && !prefersReducedMotion()) {
      flipStateRef.current = Flip.getState(".collection-flip-card", {
        props: "opacity",
      });
    }
    setActiveFilter(group);
  };

  // GSAP Flip animation on category filter change
  useGSAP(
    () => {
      const state = flipStateRef.current;
      if (!state) return;
      flipStateRef.current = null;

      Flip.from(state, {
        duration: 0.65,
        ease: SILK_EASE,
        stagger: 0.04,
        absolute: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { opacity: 0, scale: 0.9, y: 18 },
            { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: SILK_EASE }
          ),
        onLeave: (els) =>
          gsap.to(els, { opacity: 0, scale: 0.9, duration: 0.3, ease: "power2.in" }),
      });
    },
    { scope: gridRef, dependencies: [activeFilter] }
  );

  // Initial staggered reveal when switching to Grid view
  useGSAP(
    () => {
      if (viewMode !== "grid" || !gridRef.current) return;
      const cards = gsap.utils.toArray<HTMLElement>(".collection-flip-card", gridRef.current);
      if (!cards.length || prefersReducedMotion()) return;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 26, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: SILK_EASE,
          clearProps: "transform",
        }
      );
    },
    { scope: gridRef, dependencies: [viewMode] }
  );

  // Detail card smooth refresh when active 3D slide changes
  useGSAP(
    () => {
      if (viewMode !== "3d" || !detailCardRef.current || prefersReducedMotion()) return;
      gsap.fromTo(
        detailCardRef.current,
        { opacity: 0.25, y: 12 },
        { opacity: 1, y: 0, duration: 0.4, ease: SILK_EASE }
      );
    },
    { dependencies: [active, viewMode] }
  );

  // Quote bar entrance
  useGSAP(
    () => {
      if (!quoteItems.length || !quoteBarRef.current || prefersReducedMotion()) return;
      gsap.fromTo(
        quoteBarRef.current,
        { opacity: 0, y: 24, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: ZARI_EASE }
      );
    },
    { dependencies: [quoteItems.length > 0] }
  );

  const toggleQuoteItem = (cat: CategoryItem) => {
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

  const quotePortal =
    isClient && quoteItems.length > 0
      ? createPortal(
          <div
            ref={quoteBarRef}
            style={{
              position: "fixed",
              bottom: 94,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 1500,
              width: "min(620px, calc(100vw - 32px))",
              background: "#4e110b",
              color: "#fcf8ef",
              borderRadius: 18,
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
                    borderRadius: 100,
                    border: "1px solid rgba(255,255,255,0.28)",
                    background: "transparent",
                    color: "#fdfcf7",
                    fontSize: "0.66rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    cursor: "pointer",
                  }}
                >
                  {quoteOpen ? "HIDE" : "REVIEW"}
                </button>
                <a
                  href={`https://wa.me/919347982187?text=${encodeURIComponent(buildQuoteMessage())}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary btn-light"
                  style={{ padding: "9px 16px", fontSize: "0.66rem" }}
                >
                  Send via WhatsApp
                </a>
              </div>
            </div>

            {quoteOpen && (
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
                          color: "rgba(255,255,255,0.55)",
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
                      borderRadius: 10,
                      border: "1px solid rgba(255,255,255,0.2)",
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
                      borderRadius: 10,
                      border: "1px solid rgba(255,255,255,0.2)",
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
                      color: "rgba(255,255,255,0.55)",
                      fontSize: "0.72rem",
                      cursor: "pointer",
                    }}
                  >
                    Clear all
                  </button>
                </div>
              </div>
            )}
          </div>,
          document.body
        )
      : null;

  return (
    <main style={{ minHeight: "100vh", paddingTop: "clamp(112px, 14vh, 144px)", paddingBottom: 96 }}>
      {/* ── HEADER & VIEW SWITCHER ── */}
      <section style={{ paddingBottom: "clamp(24px, 3vw, 40px)" }}>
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
            <div>
              <span className="eyebrow" style={{ marginBottom: 10 }}>
                Wholesale Lookbook
              </span>
              <h1 className="h1-hero" style={{ fontSize: "clamp(2.8rem, 6vw, 5.2rem)" }}>
                <MaskedReveal immediate waitForSplash splitBy="words" deps={[language]}>
                  {t("cat_title")}
                </MaskedReveal>
              </h1>
              <p style={{ marginTop: 12, color: "var(--muted)", fontSize: "var(--p-size)", maxWidth: 520 }}>
                {t("weekly_update")} Select categories to compile a single WhatsApp wholesale quote.
              </p>
            </div>

            {/* GSAP Sliding Pill Segmented Control */}
            <div
              ref={modeWrapRef}
              role="group"
              aria-label="View mode"
              style={{
                position: "relative",
                display: "inline-flex",
                padding: 4,
                borderRadius: 100,
                background: "var(--surface)",
                border: "1px solid var(--border)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <span
                ref={modePillRef}
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 4,
                  bottom: 4,
                  left: 4,
                  width: 120,
                  borderRadius: 100,
                  background: "var(--primary)",
                  zIndex: 0,
                  pointerEvents: "none",
                }}
              />
              {(["grid", "3d"] as const).map((mode) => {
                const isSelected = viewMode === mode;
                return (
                  <button
                    key={mode}
                    ref={(el) => {
                      modeBtnRefs.current[mode] = el;
                    }}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setViewMode(mode)}
                    style={{
                      position: "relative",
                      border: "none",
                      background: "transparent",
                      padding: "10px 20px",
                      borderRadius: 100,
                      cursor: "pointer",
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: isSelected ? "#fdfcf7" : "var(--primary)",
                      zIndex: 1,
                      transition: "color 0.25s ease",
                    }}
                  >
                    {mode === "grid" ? "Catalogue Grid" : "3D Runway"}
                  </button>
                );
              })}
            </div>
          </div>

          {/* GSAP Flip Category Filter Pills (shown in Grid mode) */}
          {viewMode === "grid" && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginTop: 26,
                paddingTop: 20,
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
                    onClick={() => handleFilterChange(tab.key)}
                    style={{
                      padding: "8px 18px",
                      borderRadius: 100,
                      border: `1px solid ${activeTab ? "var(--primary)" : "var(--border)"}`,
                      background: activeTab ? "var(--primary)" : "var(--surface)",
                      color: activeTab ? "#fdfcf7" : "var(--primary)",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      transition: "all 0.25s ease",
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
      {viewMode === "grid" ? (
        <section>
          <div className="section-container">
            <div
              ref={gridRef}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: 24,
              }}
            >
              {visibleCategories.map((cat) => {
                const inQuote = quoteItems.some((q) => q.id === cat.id);
                return (
                  <article
                    key={cat.id}
                    data-flip-id={`cat-${cat.id}`}
                    className="lookbook-card collection-flip-card"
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
                          top: 14,
                          left: 14,
                          padding: "5px 11px",
                          borderRadius: 100,
                          background: "rgba(255,255,255,0.92)",
                          color: "var(--primary)",
                          fontSize: "0.62rem",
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
                          top: 16,
                          right: 14,
                          background: "rgba(78, 17, 11, 0.85)",
                          color: "var(--secondary-light)",
                          padding: "3px 9px",
                          borderRadius: 100,
                          fontSize: "0.6rem",
                          border: "1px solid rgba(228, 193, 112, 0.35)",
                        }}
                      >
                        {cat.num}
                      </span>
                    </div>

                    <div style={{ padding: "22px", display: "flex", flexDirection: "column", flexGrow: 1, gap: 12 }}>
                      <div>
                        <h2 className="h3-card" style={{ fontSize: "1.65rem", marginBottom: 4 }}>
                          {t(cat.titleKey)}
                        </h2>
                        <p style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--secondary)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                          {cat.moq} • {cat.origin}
                        </p>
                      </div>

                      <p style={{ fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.6, flexGrow: 1 }}>
                        {cat.desc}
                      </p>

                      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 6, paddingTop: 4, borderTop: "1px solid var(--border)" }}>
                        {cat.details.map((detail, dIdx) => (
                          <li key={dIdx} style={{ fontSize: "0.8rem", display: "flex", alignItems: "center", gap: 8, color: "var(--foreground)", opacity: 0.84 }}>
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
                          style={{ padding: "11px 12px", fontSize: "0.64rem" }}
                        >
                          {inQuote ? "Added ✓" : "+ Quote"}
                        </button>
                        <a
                          href={`https://wa.me/919347982187?text=Hi%20MK%20Garments%2C%20I'm%20interested%20in%20wholesale%20details%20for%20${encodeURIComponent(cat.title)}.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary btn-gold"
                          style={{ padding: "11px 12px", fontSize: "0.64rem" }}
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : (
        <section>
          <Catalogue3DCarousel
            items={categories}
            activeIndex={active}
            onActiveChange={setActive}
          />

          {/* Active Category Detail Card */}
          <div className="section-container" style={{ marginTop: 32 }}>
            <div
              ref={detailCardRef}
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
                  {activeCategory.moq} • <span style={{ color: "var(--secondary)" }}>{activeCategory.origin}</span>
                </p>
              </div>
              <div>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
                  {activeCategory.details.map((d, idx) => (
                    <li key={idx} style={{ fontSize: "0.84rem", display: "flex", alignItems: "center", gap: 8, color: "var(--foreground)", opacity: 0.85 }}>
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
                    style={{ flex: "1 1 auto", padding: "12px 18px" }}
                  >
                    {isActiveInQuote ? "In Quote List ✓" : "+ Add to Quote"}
                  </button>
                  <a
                    href={`https://wa.me/919347982187?text=Hi%20MK%20Garments%2C%20please%20share%20wholesale%20details%20for%20${encodeURIComponent(activeCategory.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary btn-gold"
                    style={{ flex: "1 1 auto", padding: "12px 18px" }}
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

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

      {/* ── DARK CTA ── */}
      <section className="section-band" style={{ paddingBottom: 0 }}>
        <div className="section-container">
          <EditorialReveal variant="curtain">
            <div
              className="surface-dark"
              style={{
                padding: "clamp(32px, 5vw, 60px)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 24,
              }}
            >
              <div>
                <span className="eyebrow" style={{ color: "var(--secondary-light)", marginBottom: 8 }}>
                  Trade Rates Only
                </span>
                <h2 className="h2-section" style={{ color: "#fdfcf7", fontSize: "clamp(1.85rem, 4vw, 3rem)" }}>
                  Request Wholesale Catalogue &amp; Prices
                </h2>
              </div>
              <Magnetic strength={0.22}>
                <Link href="/contact" className="btn-primary btn-light">
                  Sales Enquiry
                </Link>
              </Magnetic>
            </div>
          </EditorialReveal>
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
