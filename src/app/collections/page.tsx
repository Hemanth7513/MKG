"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import React, { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import MarqueeStrip from "@/components/MarqueeStrip";
import { useLanguage } from "@/components/LanguageContext";
import { EDITORIAL_EASE, SPRING_SNAPPY, MaskedReveal, EditorialReveal } from "@/lib/motion";

interface CategoryItem {
  id: string;
  num: string;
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

interface QuoteItem {
  id: string;
  title: string;
  sets: number;
}

function CollectionsContent() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category");
  const initialIndex = initialParam
    ? Math.max(0, categories.findIndex((c) => c.id === initialParam))
    : 0;

  const [active, setActive] = useState(initialIndex);
  const [perspective, setPerspective] = useState(1200);
  const [viewMode, setViewMode] = useState<"grid" | "3d">("grid");
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [shopName, setShopName] = useState("");
  const [city, setCity] = useState("");
  const [copiedQuote, setCopiedQuote] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setPerspective(window.innerWidth < 768 ? 800 : 1200);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = useCallback(() => {
    setActive((prev) => (prev + 1) % categories.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActive((prev) => (prev - 1 + categories.length) % categories.length);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== "3d") return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowLeft") prevSlide();
      else if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewMode, nextSlide, prevSlide]);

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

  return (
    <main style={{ minHeight: "100vh", paddingTop: "clamp(112px, 14vh, 144px)", paddingBottom: 96 }}>
      {/* ── HEADER & SEGMENTED VIEW TOGGLE ── */}
      <section style={{ paddingBottom: "clamp(32px, 4vw, 52px)" }}>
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
                <MaskedReveal immediate>
                  {t("cat_title")}
                </MaskedReveal>
              </h1>
              <p style={{ marginTop: 12, color: "var(--muted)", fontSize: "var(--p-size)", maxWidth: 520 }}>
                {t("weekly_update")} Select categories to compile a single WhatsApp wholesale quote.
              </p>
            </div>

            {/* layoutId Segmented Control */}
            <div
              role="group"
              aria-label="View mode"
              style={{
                display: "inline-flex",
                padding: 4,
                borderRadius: 100,
                background: "var(--surface)",
                border: "1px solid var(--border)",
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
                      padding: "10px 20px",
                      borderRadius: 100,
                      cursor: "pointer",
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: isSelected ? "#fdfcf7" : "var(--primary)",
                      zIndex: 1,
                    }}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="collections-view-pill"
                        transition={SPRING_SNAPPY}
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: 100,
                          background: "var(--primary)",
                          zIndex: -1,
                        }}
                      />
                    )}
                    {mode === "grid" ? "Catalogue Grid" : "3D Showcase"}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── VIEW CONTENT ── */}
      <AnimatePresence mode="wait">
        {viewMode === "grid" ? (
          <motion.section
            key="grid-view"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          >
            <div className="section-container">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                  gap: 24,
                }}
              >
                {categories.map((cat, idx) => {
                  const inQuote = quoteItems.some((q) => q.id === cat.id);
                  return (
                    <EditorialReveal key={cat.id} delay={idx * 0.04}>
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
                              background: "rgba(0, 31, 25, 0.72)",
                              color: "#fdfcf7",
                              padding: "3px 8px",
                              borderRadius: 100,
                              fontSize: "0.6rem",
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
                    </EditorialReveal>
                  );
                })}
              </div>
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="3d-view"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            style={{ overflow: "hidden" }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "460px",
                perspective: `${perspective}px`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "280px",
                  height: "374px",
                  transformStyle: "preserve-3d",
                }}
              >
                {categories.map((cat, i) => {
                  let offset = i - active;
                  const half = Math.floor(categories.length / 2);
                  if (offset > half) offset -= categories.length;
                  if (offset < -half) offset += categories.length;

                  const isCenter = offset === 0;
                  const isVisible = Math.abs(offset) <= 2;

                  return (
                    <motion.div
                      key={cat.id}
                      onClick={() => i !== active && setActive(i)}
                      drag={isCenter ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.18}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -50) nextSlide();
                        else if (info.offset.x > 50) prevSlide();
                      }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        cursor: isCenter ? "grab" : "pointer",
                        pointerEvents: isVisible ? "auto" : "none",
                      }}
                      animate={{
                        x: offset * 240,
                        z: isCenter ? 50 : -110,
                        rotateY: offset * 34,
                        scale: isCenter ? 1 : 0.84,
                        opacity: isCenter ? 1 : isVisible ? 0.6 : 0,
                      }}
                      transition={SPRING_SNAPPY}
                    >
                      <div
                        style={{
                          position: "relative",
                          width: "100%",
                          height: "100%",
                          borderRadius: 20,
                          overflow: "hidden",
                          border: isCenter ? "1.5px solid var(--border-gold)" : "1px solid var(--border)",
                          boxShadow: isCenter ? "var(--shadow-lg)" : "var(--shadow-sm)",
                          background: "var(--surface-subtle)",
                        }}
                      >
                        <Image
                          src={cat.img}
                          alt={t(cat.titleKey)}
                          fill
                          sizes="280px"
                          style={{ objectFit: "cover", objectPosition: "top center" }}
                        />
                        <div
                          style={{
                            position: "absolute",
                            insetInline: 0,
                            bottom: 0,
                            padding: "24px 18px 16px",
                            background: "linear-gradient(to top, rgba(0, 26, 21, 0.85), transparent)",
                            color: "#fdfcf7",
                          }}
                        >
                          <p style={{ fontSize: "0.58rem", fontWeight: 700, letterSpacing: "0.18em", color: "var(--secondary-light)", textTransform: "uppercase" }}>
                            {cat.num} • {cat.tag}
                          </p>
                          <p style={{ fontFamily: "var(--display-font)", fontSize: "1.5rem", fontWeight: 600 }}>
                            {t(cat.titleKey)}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Carousel Controls */}
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 24, marginTop: 12 }}>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous category"
                className="btn-primary btn-ghost"
                style={{ width: 44, height: 44, padding: 0, borderRadius: "50%" }}
              >
                ←
              </button>
              <div style={{ display: "flex", gap: 8 }} role="tablist" aria-label="Category slides">
                {categories.map((cat, i) => (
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
                      background: i === active ? "var(--primary)" : "rgba(11, 40, 35, 0.18)",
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
                style={{ width: 44, height: 44, padding: 0, borderRadius: "50%" }}
              >
                →
              </button>
            </div>

            {/* Active Category Detail Card */}
            <div className="section-container" style={{ marginTop: 32 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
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
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <div style={{ marginTop: 64 }}>
        <MarqueeStrip
          items={["3 Piece Sets", "Designer Lehangas", "Pure Cotton Nightwear", "50+ Legging Shades", "Fancy Fusion", "Co-ord Sets"]}
          speed={40}
        />
      </div>

      <section style={{ padding: "24px 0 0" }}>
        <div className="section-container" style={{ textAlign: "center" }}>
          <p style={{ color: "var(--muted)", fontSize: "0.75rem", fontStyle: "italic", maxWidth: 560, margin: "0 auto" }}>
            * Images are for representation purposes only. Actual prints, fabrics, and configurations may vary with 10-day catalogue arrivals.
          </p>
        </div>
      </section>

      {/* ── DARK CTA ── */}
      <section className="section-band" style={{ paddingBottom: 0 }}>
        <div className="section-container">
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
            <Link href="/contact" className="btn-primary btn-light">
              Sales Enquiry
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHOLESALE QUOTE BUILDER BAR ── */}
      <AnimatePresence>
        {quoteItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.98 }}
            transition={SPRING_SNAPPY}
            style={{
              position: "fixed",
              bottom: 94,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 1500,
              width: "min(620px, calc(100vw - 32px))",
              background: "#001f19",
              color: "#fdfcf7",
              borderRadius: 20,
              border: "1px solid rgba(184, 146, 46, 0.45)",
              boxShadow: "0 20px 56px rgba(0, 20, 16, 0.36)",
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

            <AnimatePresence initial={false}>
              {quoteOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ overflow: "hidden" }}
                >
                  <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.12)", display: "flex", flexDirection: "column", gap: 10 }}>
                    {quoteItems.map((item) => (
                      <div key={item.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, fontSize: "0.84rem" }}>
                        <span style={{ fontWeight: 600 }}>{item.title}</span>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <button
                            type="button"
                            aria-label={`Decrease sets for ${item.title}`}
                            onClick={() => updateSets(item.id, -1)}
                            style={{ width: 26, height: 26, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.3)", background: "transparent", color: "#fff", cursor: "pointer" }}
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
                            style={{ width: 26, height: 26, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.3)", background: "transparent", color: "#fff", cursor: "pointer" }}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove ${item.title}`}
                            onClick={() => setQuoteItems((prev) => prev.filter((q) => q.id !== item.id))}
                            style={{ background: "transparent", border: "none", color: "rgba(255,255,255,0.55)", cursor: "pointer", padding: "0 4px" }}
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
                        style={{ background: "transparent", border: "none", color: "var(--secondary-light)", fontSize: "0.72rem", fontWeight: 700, cursor: "pointer", textDecoration: "underline" }}
                      >
                        {copiedQuote ? "Copied Summary ✓" : "Copy Quote Summary"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setQuoteItems([]);
                          setQuoteOpen(false);
                        }}
                        style={{ background: "transparent", border: "none", color: "rgba(255,255,255,0.55)", fontSize: "0.72rem", cursor: "pointer" }}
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
      </AnimatePresence>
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
