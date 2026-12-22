"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import React, { useState, useEffect, useRef, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Magnetic from "@/components/Magnetic";
import MarqueeStrip from "@/components/MarqueeStrip";
import { useLanguage } from "@/components/LanguageContext";

interface CategoryItem {
  id: string;
  titleKey: string;
  title: string;
  img: string;
  isCutout: boolean;
  tag: string;
  moq: string;
  origin: string;
  desc: string;
  details: string[];
}

const categories: CategoryItem[] = [
  {
    id: "3piece",
    titleKey: "cat_3piece",
    title: "3 Piece Sets",
    img: "/images/three-piece.jpg",
    isCutout: false,
    tag: "BESTSELLER",
    moq: "Set-wise bundles (4–6 pcs/set)",
    origin: "Surat & Ahmedabad Mills",
    desc: "Premium three-piece ethnic suit sets featuring intricate designs, dupattas, and classic fits.",
    details: [
      "Premium Cotton, Rayon & Silk-blend fabrics",
      "Includes Top, Bottom & Matching Dupatta",
      "Ideal for daily elegant wear & semi-formal gatherings",
    ],
  },
  {
    id: "lehangas",
    titleKey: "cat_lehangas",
    title: "Lehangas",
    img: "/images/lehanga.png",
    isCutout: true,
    tag: "BRIDAL & FESTIVE",
    moq: "Wholesale box / catalog bundles",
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
    titleKey: "cat_nightwear",
    title: "Nightwear",
    img: "/images/nightwear.png",
    isCutout: true,
    tag: "COMFORT WEAR",
    moq: "Assorted size & print bundles",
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
    titleKey: "cat_leggings",
    title: "Leggings",
    img: "/images/leggings-v2.png",
    isCutout: true,
    tag: "50+ SHADES",
    moq: "Color-pack & size-wise wholesale",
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
    titleKey: "cat_fancy",
    title: "Fancy Wear",
    img: "/images/fancy.png",
    isCutout: true,
    tag: "TRENDING FUSION",
    moq: "Catalog set bundles",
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
    titleKey: "cat_coord",
    title: "Co-ord Sets",
    img: "/images/coord-set.png",
    isCutout: true,
    tag: "NEW ARRIVALS",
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
  const [viewMode, setViewMode] = useState<"3d" | "grid">("3d");
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [shopName, setShopName] = useState("");
  const [city, setCity] = useState("");
  const [copiedQuote, setCopiedQuote] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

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
    <main style={{ minHeight: "100vh", background: "var(--bg)", paddingBottom: "120px", paddingTop: "130px" }}>
      {/* ── HEADER & VIEW TOGGLE ── */}
      <section style={{ padding: "32px 0 40px", overflow: "hidden", position: "relative" }}>
        <div className="section-container" style={{ textAlign: "center", marginBottom: "36px" }}>
          <span
            style={{
              color: "var(--secondary)",
              fontWeight: 700,
              fontSize: "0.75rem",
              letterSpacing: "4px",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "10px",
            }}
          >
            The Showcase
          </span>
          <h1
            style={{
              fontFamily: "var(--display-font)",
              fontWeight: 700,
              fontSize: "clamp(2.6rem, 5.5vw, 4.4rem)",
              color: "var(--text)",
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              lineHeight: 0.95,
              margin: 0,
            }}
          >
            {t("cat_title")}
          </h1>
          <p style={{ marginTop: 12, opacity: 0.6, fontSize: "0.92rem", maxWidth: 560, marginInline: "auto" }}>
            {t("weekly_update")} Add categories to your wholesale quote list to request prices on WhatsApp in one tap.
          </p>

          {/* View Toggle Mode */}
          <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: "24px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => setViewMode("3d")}
              className="btn-primary"
              aria-pressed={viewMode === "3d"}
              style={{
                padding: "10px 24px",
                fontSize: "0.68rem",
                borderRadius: "30px",
                background: viewMode === "3d" ? "var(--primary)" : "transparent",
                color: viewMode === "3d" ? "#fff" : "var(--primary)",
                border: "1.5px solid var(--primary)",
                cursor: "pointer",
                fontWeight: 800,
                letterSpacing: "2px",
                transition: "all 0.3s ease",
              }}
            >
              3D SHOWCASE
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className="btn-primary"
              aria-pressed={viewMode === "grid"}
              style={{
                padding: "10px 24px",
                fontSize: "0.68rem",
                borderRadius: "30px",
                background: viewMode === "grid" ? "var(--primary)" : "transparent",
                color: viewMode === "grid" ? "#fff" : "var(--primary)",
                border: "1.5px solid var(--primary)",
                cursor: "pointer",
                fontWeight: 800,
                letterSpacing: "2px",
                transition: "all 0.3s ease",
              }}
            >
              CATALOGUE GRID
            </button>
          </div>
        </div>

        {viewMode === "grid" ? (
          <div className="section-container">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: "28px",
                marginTop: "28px",
              }}
            >
              {categories.map((cat) => {
                const inQuote = quoteItems.some((q) => q.id === cat.id);
                return (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,77,64,0.14)" }}
                    style={{
                      background: "#ffffff",
                      borderRadius: "var(--radius-lg)",
                      border: inQuote ? "1.5px solid var(--secondary)" : "1.5px solid rgba(0, 77, 64, 0.08)",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      position: "relative",
                      transition: "border-color 0.3s ease",
                    }}
                  >
                    <div
                      style={{
                        height: "280px",
                        width: "100%",
                        position: "relative",
                        background: "linear-gradient(135deg, #fdf8f0 0%, #f9f4eb 100%)",
                        overflow: "hidden",
                      }}
                    >
                      <Image
                        src={cat.img}
                        alt={t(cat.titleKey)}
                        fill
                        sizes="(max-width: 768px) 100vw, 380px"
                        style={{
                          objectFit: cat.isCutout ? "contain" : "cover",
                          padding: cat.isCutout ? "16px" : "0px",
                        }}
                      />
                      <span
                        style={{
                          position: "absolute",
                          top: "16px",
                          left: "16px",
                          background: "var(--secondary)",
                          color: "#002d25",
                          fontSize: "0.6rem",
                          fontWeight: 900,
                          padding: "4px 10px",
                          borderRadius: "20px",
                          letterSpacing: "1px",
                          boxShadow: "0 4px 12px rgba(197,160,40,0.25)",
                        }}
                      >
                        {cat.tag}
                      </span>
                    </div>

                    <div style={{ padding: "26px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                      <h2
                        style={{
                          fontFamily: "var(--display-font)",
                          fontSize: "1.9rem",
                          fontWeight: 700,
                          color: "var(--primary)",
                          marginBottom: "6px",
                          letterSpacing: "0.01em",
                          lineHeight: 1.15,
                        }}
                      >
                        {t(cat.titleKey)}
                      </h2>
                      <p style={{ fontSize: "0.72rem", fontWeight: 800, color: "var(--secondary)", letterSpacing: "1px", marginBottom: 10 }}>
                        {cat.moq} • {cat.origin}
                      </p>
                      <p style={{ opacity: 0.68, fontSize: "0.88rem", lineHeight: 1.6, marginBottom: "18px", flexGrow: 1 }}>
                        {cat.desc}
                      </p>

                      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 22px 0", display: "flex", flexDirection: "column", gap: "8px" }}>
                        {cat.details.map((detail, dIdx) => (
                          <li key={dIdx} style={{ fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "8px", opacity: 0.85 }}>
                            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--secondary)", display: "inline-block", flexShrink: 0 }} />
                            {detail}
                          </li>
                        ))}
                      </ul>

                      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        <button
                          type="button"
                          onClick={() => toggleQuoteItem(cat)}
                          style={{
                            width: "100%",
                            padding: "11px 18px",
                            borderRadius: "100px",
                            border: "1.5px solid var(--primary)",
                            background: inQuote ? "var(--primary)" : "transparent",
                            color: inQuote ? "#fff" : "var(--primary)",
                            fontSize: "0.68rem",
                            fontWeight: 800,
                            letterSpacing: "1.5px",
                            cursor: "pointer",
                            transition: "all 0.25s ease",
                          }}
                        >
                          {inQuote ? "✓ ADDED TO WHOLESALE QUOTE" : "+ ADD TO WHOLESALE QUOTE"}
                        </button>

                        <Magnetic strength={0.2}>
                          <a
                            href={`https://wa.me/919347982187?text=Hi%20MK%20Garments%2C%20I'm%20interested%20in%20wholesale%20details%20for%20${encodeURIComponent(cat.title)}.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary btn-gold"
                            style={{
                              width: "100%",
                              padding: "13px 20px",
                              fontSize: "0.7rem",
                              borderRadius: "100px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "8px",
                              textDecoration: "none",
                              fontWeight: 800,
                              letterSpacing: "1px",
                            }}
                          >
                            INQUIRE VIA WHATSAPP
                          </a>
                        </Magnetic>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ) : (
          <>
            <div
              ref={containerRef}
              style={{
                position: "relative",
                width: "100%",
                height: "480px",
                perspective: `${perspective}px`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "270px",
                  height: "410px",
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

                  const rotateY = offset * 36;
                  const translateZ = isCenter ? 50 : -120;
                  const translateX = offset * 240;
                  const scale = isCenter ? 1 : 0.82;
                  const opacity = isCenter ? 1 : isVisible ? 0.65 : 0;
                  const pointerEvents = isVisible ? "auto" : "none";

                  return (
                    <motion.div
                      key={cat.id}
                      onClick={() => i !== active && setActive(i)}
                      style={{
                        position: "absolute",
                        width: "100%",
                        height: "100%",
                        top: 0,
                        left: 0,
                        cursor: isCenter ? "grab" : "pointer",
                        pointerEvents,
                      }}
                      drag={isCenter ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.2}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -50) nextSlide();
                        else if (info.offset.x > 50) prevSlide();
                      }}
                      animate={{
                        x: translateX,
                        z: translateZ,
                        rotateY,
                        scale,
                        opacity,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 140,
                        damping: 18,
                      }}
                    >
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          background: "transparent",
                          border: "none",
                          overflow: "visible",
                          position: "relative",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "flex-end",
                          alignItems: "center",
                        }}
                      >
                        {/* Shadow pedestal */}
                        <div
                          style={{
                            position: "absolute",
                            bottom: "56px",
                            left: "15%",
                            right: "15%",
                            height: "12px",
                            background: "rgba(197, 160, 40, 0.28)",
                            filter: "blur(6px)",
                            borderRadius: "50%",
                            zIndex: 1,
                            opacity: isCenter ? 1 : 0.4,
                            transition: "opacity 0.3s",
                          }}
                        />

                        {/* Image Wrapper */}
                        <div
                          style={{
                            position: "absolute",
                            top: "0px",
                            left: "0px",
                            right: "0px",
                            bottom: "68px",
                            zIndex: 2,
                          }}
                        >
                          <motion.div
                            style={{ width: "100%", height: "100%", position: "relative" }}
                            animate={{ y: isCenter ? [0, -10, 0] : 0 }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                          >
                            {cat.isCutout ? (
                              <Image
                                src={cat.img}
                                alt={t(cat.titleKey)}
                                fill
                                sizes="280px"
                                style={{
                                  objectFit: "contain",
                                  filter: isCenter
                                    ? "drop-shadow(0 20px 25px rgba(0,0,0,0.18))"
                                    : "drop-shadow(0 8px 10px rgba(0,0,0,0.12))",
                                  transition: "filter 0.3s",
                                }}
                              />
                            ) : (
                              <div
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  borderRadius: "24px",
                                  overflow: "hidden",
                                  border: "2px solid rgba(197, 160, 40, 0.45)",
                                  boxShadow: isCenter
                                    ? "0 20px 35px rgba(0,77,64,0.22)"
                                    : "0 8px 14px rgba(0,0,0,0.12)",
                                  position: "relative",
                                }}
                              >
                                <Image
                                  src={cat.img}
                                  alt={t(cat.titleKey)}
                                  fill
                                  sizes="280px"
                                  style={{ objectFit: "cover" }}
                                />
                              </div>
                            )}
                          </motion.div>
                        </div>

                        {/* Label */}
                        <div style={{ position: "relative", zIndex: 3, textAlign: "center", opacity: isCenter ? 1 : 0.4, transition: "opacity 0.3s" }}>
                          <span
                            style={{
                              fontSize: "0.55rem",
                              fontWeight: 800,
                              letterSpacing: "3px",
                              color: "var(--gold)",
                              textTransform: "uppercase",
                              display: "block",
                              marginBottom: "2px",
                            }}
                          >
                            {cat.tag}
                          </span>
                          <h2
                            style={{
                              fontFamily: "var(--display-font)",
                              fontSize: "1.85rem",
                              fontWeight: 700,
                              color: "var(--text)",
                              margin: 0,
                              lineHeight: 1.15,
                            }}
                          >
                            {t(cat.titleKey)}
                          </h2>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* ── CONTROLS ── */}
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 28, marginTop: "8px" }}>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous category"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  border: "1px solid var(--border)",
                  background: "var(--surface)",
                  color: "var(--text)",
                  fontSize: "1.15rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "var(--shadow-sm)",
                  transition: "transform 0.2s, background-color 0.2s",
                }}
              >
                ←
              </button>

              <div style={{ display: "flex", gap: 10 }} role="tablist" aria-label="Category slides">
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
                      borderRadius: "4px",
                      background: i === active ? "var(--gold)" : "rgba(197, 160, 40, 0.28)",
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      padding: 0,
                    }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next category"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  border: "1px solid var(--border)",
                  background: "var(--surface)",
                  color: "var(--text)",
                  fontSize: "1.15rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "var(--shadow-sm)",
                  transition: "transform 0.2s, background-color 0.2s",
                }}
              >
                →
              </button>
            </div>

            {/* ── ACTIVE CATEGORY DETAIL PANEL ── */}
            <div className="section-container" style={{ marginTop: 36 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    maxWidth: 880,
                    margin: "0 auto",
                    background: "#ffffff",
                    borderRadius: "var(--radius-lg)",
                    border: "1.5px solid rgba(0, 77, 64, 0.1)",
                    boxShadow: "var(--shadow-md)",
                    padding: "clamp(24px, 4vw, 36px)",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                    gap: 24,
                    alignItems: "center",
                  }}
                >
                  <div>
                    <span style={{ fontSize: "0.62rem", fontWeight: 800, letterSpacing: "3px", color: "var(--secondary)", textTransform: "uppercase" }}>
                      {activeCategory.tag} • {activeCategory.origin}
                    </span>
                    <h3 style={{ fontFamily: "var(--display-font)", fontWeight: 700, fontSize: "1.95rem", color: "var(--primary)", margin: "6px 0 8px", lineHeight: 1.1 }}>
                      {t(activeCategory.titleKey)}
                    </h3>
                    <p style={{ opacity: 0.72, fontSize: "0.9rem", lineHeight: 1.65, marginBottom: 14 }}>
                      {activeCategory.desc}
                    </p>
                    <p style={{ fontSize: "0.76rem", fontWeight: 800, color: "var(--primary)" }}>
                      MOQ: <span style={{ color: "var(--secondary)" }}>{activeCategory.moq}</span>
                    </p>
                  </div>

                  <div>
                    <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px 0", display: "flex", flexDirection: "column", gap: 8 }}>
                      {activeCategory.details.map((d, idx) => (
                        <li key={idx} style={{ fontSize: "0.84rem", display: "flex", alignItems: "center", gap: 8, opacity: 0.85 }}>
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--secondary)", flexShrink: 0 }} />
                          {d}
                        </li>
                      ))}
                    </ul>

                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                      <button
                        type="button"
                        onClick={() => toggleQuoteItem(activeCategory)}
                        style={{
                          padding: "11px 18px",
                          borderRadius: "100px",
                          border: "1.5px solid var(--primary)",
                          background: isActiveInQuote ? "var(--primary)" : "transparent",
                          color: isActiveInQuote ? "#fff" : "var(--primary)",
                          fontSize: "0.68rem",
                          fontWeight: 800,
                          letterSpacing: "1.2px",
                          cursor: "pointer",
                          flex: "1 1 auto",
                        }}
                      >
                        {isActiveInQuote ? "✓ IN QUOTE LIST" : "+ ADD TO QUOTE"}
                      </button>

                      <a
                        href={`https://wa.me/919347982187?text=Hi%20MK%20Garments%2C%20please%20share%20wholesale%20details%20for%20${encodeURIComponent(activeCategory.title)}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary btn-gold"
                        style={{
                          padding: "12px 20px",
                          fontSize: "0.68rem",
                          borderRadius: "100px",
                          textDecoration: "none",
                          fontWeight: 800,
                          letterSpacing: "1.2px",
                          flex: "1 1 auto",
                        }}
                      >
                        WHATSAPP INQUIRY
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </>
        )}
      </section>

      <MarqueeStrip items={["3 Piece Sets", "Designer Lehangas", "Pure Cotton Nightwear", "50+ Legging Shades", "Fancy Fusion", "Co-ord Sets"]} speed={36} />

      {/* ── FOOTNOTE DISCLAIMER ── */}
      <section style={{ padding: "28px 0 24px" }}>
        <div className="section-container" style={{ textAlign: "center" }}>
          <p
            style={{
              color: "var(--text)",
              opacity: 0.45,
              fontSize: "0.75rem",
              fontStyle: "italic",
              maxWidth: "560px",
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            * Images are for representation purposes only. Actual prints, fabrics, and configurations may vary based on fresh 10-day catalogue arrivals.
          </p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "48px 0 40px" }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              padding: "clamp(36px, 6vw, 72px)",
              background: "var(--primary)",
              border: "1.5px solid var(--secondary)",
              borderRadius: "var(--radius-xl)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "32px",
              boxShadow: "0 12px 40px rgba(0, 77, 64, 0.15)",
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: "var(--display-font)",
                  fontWeight: 700,
                  fontSize: "clamp(2.2rem, 4.8vw, 3.6rem)",
                  color: "#FFFFFF",
                  lineHeight: 1.05,
                  marginBottom: "10px",
                  textTransform: "uppercase",
                }}
              >
                REQUEST WHOLESALE<br />CATALOGUE &amp; PRICES
              </h2>
              <p style={{ opacity: 0.78, fontSize: "0.95rem", fontWeight: 600, color: "#FFFFFF" }}>
                Direct manufacturer rates for retail shops &amp; boutiques.
              </p>
            </div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Magnetic>
                <Link href="/contact" className="btn-primary btn-gold">
                  SALES ENQUIRY
                </Link>
              </Magnetic>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── WHOLESALE QUOTE FLOATING BAR & DRAWER ── */}
      <AnimatePresence>
        {quoteItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            style={{
              position: "fixed",
              bottom: 94,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 1500,
              width: "min(620px, calc(100vw - 32px))",
              background: "#002d25",
              color: "#fff",
              borderRadius: "24px",
              border: "1.5px solid rgba(197, 160, 40, 0.55)",
              boxShadow: "0 20px 60px rgba(0, 26, 21, 0.4)",
              padding: "14px 20px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <div>
                <p style={{ fontSize: "0.6rem", fontWeight: 800, letterSpacing: "2px", color: "var(--secondary)" }}>
                  WHOLESALE QUOTE BUILDER
                </p>
                <p style={{ fontSize: "0.86rem", fontWeight: 700 }}>
                  {quoteItems.length} {quoteItems.length === 1 ? "category" : "categories"} selected
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <button
                  type="button"
                  onClick={() => setQuoteOpen((v) => !v)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "100px",
                    border: "1px solid rgba(255,255,255,0.28)",
                    background: "transparent",
                    color: "#fff",
                    fontSize: "0.66rem",
                    fontWeight: 800,
                    cursor: "pointer",
                  }}
                >
                  {quoteOpen ? "HIDE" : "REVIEW"}
                </button>
                <a
                  href={`https://wa.me/919347982187?text=${encodeURIComponent(buildQuoteMessage())}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary btn-gold"
                  style={{
                    padding: "10px 18px",
                    fontSize: "0.66rem",
                    borderRadius: "100px",
                  }}
                >
                  SEND VIA WHATSAPP
                </a>
              </div>
            </div>

            {quoteOpen && (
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
                        -
                      </button>
                      <span style={{ minWidth: 52, textAlign: "center", fontWeight: 700 }}>{item.sets} sets</span>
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
                        style={{ background: "transparent", border: "none", color: "rgba(255,255,255,0.55)", cursor: "pointer", fontSize: "0.85rem", padding: "0 4px" }}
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
                    placeholder="Your Shop / Boutique Name"
                    aria-label="Shop or boutique name"
                    style={{
                      padding: "8px 12px",
                      borderRadius: "10px",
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
                      borderRadius: "10px",
                      border: "1px solid rgba(255,255,255,0.2)",
                      background: "rgba(255,255,255,0.08)",
                      color: "#fff",
                      fontSize: "0.78rem",
                      outline: "none",
                    }}
                  />
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                  <button
                    type="button"
                    onClick={handleCopyQuote}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "var(--secondary)",
                      fontSize: "0.72rem",
                      fontWeight: 800,
                      cursor: "pointer",
                      textDecoration: "underline",
                    }}
                  >
                    {copiedQuote ? "Copied Quote Summary ✓" : "Copy Quote Summary"}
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
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default function CollectionsPage() {
  return (
    <Suspense fallback={<main style={{ minHeight: "100vh", paddingTop: "140px", textAlign: "center" }}>Loading collections...</main>}>
      <CollectionsContent />
    </Suspense>
  );
}
