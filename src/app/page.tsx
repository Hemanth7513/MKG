"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import LanguageTicker from "@/components/LanguageTicker";
import MarqueeStrip from "@/components/MarqueeStrip";
import CounterStat from "@/components/CounterStat";
import { useLanguage } from "@/components/LanguageContext";
import { EDITORIAL_EASE, MaskedReveal, EditorialReveal } from "@/lib/motion";

const ArrowRight = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ width: 16, height: 16, flexShrink: 0 }}
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const marqueeItems = [
  "Mohan Krishna Garments",
  "మోహన్ కృష్ణ గార్మెంట్స్",
  "मोहन कृष्णा गारमेंट्स",
  "Exclusive Wholesale",
  "Ahmedabad & Surat Direct",
  "Vijayawada • Since 1999",
];

const featuredCollections = [
  { id: "3piece", num: "01", titleKey: "cat_3piece", tag: "Bestseller", img: "/images/three-piece.jpg" },
  { id: "lehangas", num: "02", titleKey: "cat_lehangas", tag: "Bridal & Festive", img: "/images/lehanga.png" },
  { id: "nightwear", num: "03", titleKey: "cat_nightwear", tag: "Comfort Wear", img: "/images/nightwear.png" },
  { id: "leggings", num: "04", titleKey: "cat_leggings", tag: "50+ Shades", img: "/images/leggings-v2.png" },
  { id: "fancy", num: "05", titleKey: "cat_fancy", tag: "Fusion Edit", img: "/images/fancy.png" },
  { id: "coord", num: "06", titleKey: "cat_coord", tag: "New Arrival", img: "/images/coord-set.png" },
];

const processSteps = [
  {
    n: "01",
    title: "Direct Sourcing",
    desc: "Procured directly from mills and weavers in Ahmedabad & Surat — eliminating middlemen so retailers keep stronger margins.",
  },
  {
    n: "02",
    title: "Curated Rotation",
    desc: "Every set is screened for fabric drape, finish, and seasonal demand. Fresh catalogues arrive every 10 days.",
  },
  {
    n: "03",
    title: "Swift Dispatch",
    desc: "Reliable bulk transport & express parcel dispatch to retail partners across Andhra Pradesh, Telangana, and beyond.",
  },
];

export default function HomePage() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <main style={{ minHeight: "100vh" }}>
      {/* ═══ SPLIT EDITORIAL HERO ═══ */}
      <section
        ref={heroRef}
        style={{
          paddingTop: "clamp(112px, 14vh, 148px)",
          paddingBottom: "clamp(52px, 7vw, 88px)",
        }}
      >
        <div className="section-container">
          <div className="grid-editorial" style={{ alignItems: "center" }}>
            {/* Left Copy Column */}
            <div className="col-span-7" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              >
                <LanguageTicker />
              </motion.div>

              <h1 className="h1-hero" style={{ margin: 0 }}>
                <MaskedReveal immediate delay={0.05}>
                  Mohan Krishna
                </MaskedReveal>
                <MaskedReveal immediate delay={0.14}>
                  <span className="text-outline">Garments &amp; Cloth</span>
                </MaskedReveal>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25, ease: EDITORIAL_EASE }}
                style={{
                  maxWidth: 540,
                  fontSize: "var(--p-size)",
                  color: "var(--muted)",
                  lineHeight: 1.7,
                }}
              >
                {t("hero_subtitle")} in Vijayawada since 1999. {t("weekly_update")}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.34, ease: EDITORIAL_EASE }}
                style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", paddingTop: 6 }}
              >
                <Link href="/collections" className="btn-primary btn-gold">
                  {t("hero_cta")} <ArrowRight />
                </Link>
                <Link href="/contact" className="btn-primary">
                  Wholesale Enquiry
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 24,
                  marginTop: 12,
                  paddingTop: 22,
                  borderTop: "1px solid var(--border)",
                }}
              >
                {[
                  ["EST.", "1999 • One Town"],
                  ["POLICY", t("wholesale_tag")],
                  ["DIRECT FROM", "Ahmedabad & Surat"],
                ].map(([label, val]) => (
                  <div key={label}>
                    <p className="index-num" style={{ marginBottom: 2 }}>{label}</p>
                    <p style={{ fontSize: "0.86rem", fontWeight: 600, color: "var(--foreground)" }}>{val}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Editorial Lookbook Visual */}
            <motion.div
              className="col-span-5"
              initial={{ opacity: 0, scale: 0.97, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15, ease: EDITORIAL_EASE }}
              style={{ position: "relative" }}
            >
              <div
                style={{
                  position: "relative",
                  aspectRatio: "4 / 5",
                  borderRadius: "24px",
                  overflow: "hidden",
                  border: "1px solid var(--border-gold)",
                  boxShadow: "var(--shadow-lg)",
                  background: "var(--surface-subtle)",
                }}
              >
                <motion.div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    y: mediaY,
                    scale: mediaScale,
                  }}
                >
                  <Image
                    src="/images/three-piece.jpg"
                    alt="Mohan Krishna Garments Featured Ethnic Collection"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    style={{ objectFit: "cover", objectPosition: "top center" }}
                  />
                </motion.div>

                {/* Bottom subtle editorial caption scrim */}
                <div
                  style={{
                    position: "absolute",
                    insetInline: 0,
                    bottom: 0,
                    padding: "28px 22px 20px",
                    background: "linear-gradient(to top, rgba(0, 26, 21, 0.86) 0%, rgba(0, 26, 21, 0.25) 60%, transparent 100%)",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    gap: 12,
                    color: "#fdfcf7",
                  }}
                >
                  <div>
                    <p style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.2em", color: "var(--secondary-light)", textTransform: "uppercase" }}>
                      Wholesale Edit • 01
                    </p>
                    <p style={{ fontFamily: "var(--display-font)", fontSize: "1.45rem", fontStyle: "italic", fontWeight: 600 }}>
                      New Arrivals Every 10 Days
                    </p>
                  </div>
                  <Link
                    href="/collections"
                    aria-label="Open collections catalogue"
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      background: "var(--secondary-light)",
                      color: "#001f19",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      textDecoration: "none",
                    }}
                  >
                    <ArrowRight />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ MARQUEE ═══ */}
      <MarqueeStrip items={marqueeItems} speed={44} />

      {/* ═══ HAIRLINE BENTO STATS ═══ */}
      <section className="section-band" style={{ paddingBottom: "clamp(28px, 4vw, 48px)" }}>
        <div className="section-container">
          <EditorialReveal>
            <div className="bento-stats">
              <CounterStat end={25} suffix="+" label="Years of Trust" />
              <CounterStat end={50} suffix="+" label="Legging Shades" />
              <CounterStat end={10} suffix=" Days" label="Fresh Stock Cycle" />
              <div className="stat-card">
                <div className="stat-number" style={{ fontSize: "clamp(2.1rem, 3.6vw, 3rem)" }}>
                  AP &amp; TS
                </div>
                <div className="stat-label">Retail Partner Network</div>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* ═══ 3:4 EDITORIAL LOOKBOOK GRID ═══ */}
      <section className="section-band">
        <div className="section-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 20,
              marginBottom: "clamp(28px, 4vw, 44px)",
            }}
          >
            <div>
              <span className="eyebrow" style={{ marginBottom: 10 }}>
                Curated Wholesale
              </span>
              <h2 className="h2-section">
                <MaskedReveal>
                  {t("cat_title")}
                </MaskedReveal>
              </h2>
            </div>
            <Link href="/collections" className="btn-primary btn-ghost">
              Full Catalogue <ArrowRight />
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: 22,
            }}
          >
            {featuredCollections.map((item, idx) => (
              <EditorialReveal key={item.id} delay={idx * 0.05}>
                <Link href={`/collections?category=${item.id}`} className="lookbook-card">
                  <div className="lookbook-media">
                    <Image
                      src={item.img}
                      alt={t(item.titleKey)}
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
                        background: "rgba(255, 255, 255, 0.92)",
                        color: "var(--primary)",
                        fontSize: "0.62rem",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                      }}
                    >
                      {item.tag}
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
                      {item.num}
                    </span>
                  </div>
                  <div
                    style={{
                      padding: "18px 20px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      borderTop: "1px solid var(--border)",
                    }}
                  >
                    <h3 className="h3-card" style={{ fontSize: "1.45rem" }}>
                      {t(item.titleKey)}
                    </h3>
                    <span style={{ color: "var(--secondary)", display: "inline-flex" }}>
                      <ArrowRight />
                    </span>
                  </div>
                </Link>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DARK EMERALD PROCESS BAND ═══ */}
      <section className="section-band" style={{ paddingTop: 0 }}>
        <div className="section-container">
          <EditorialReveal>
            <div className="surface-dark" style={{ padding: "clamp(36px, 5vw, 68px)" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  flexWrap: "wrap",
                  gap: 20,
                  paddingBottom: 32,
                  borderBottom: "1px solid rgba(255,255,255,0.1)",
                  marginBottom: 32,
                }}
              >
                <div>
                  <span className="eyebrow" style={{ color: "var(--secondary-light)", marginBottom: 10 }}>
                    How We Work
                  </span>
                  <h2 className="h2-section" style={{ color: "#fdfcf7" }}>
                    The MK <span style={{ fontStyle: "italic", color: "var(--secondary-light)" }}>Process</span>
                  </h2>
                </div>
                <p style={{ maxWidth: 420, fontSize: "0.92rem", color: "rgba(253,252,247,0.7)", lineHeight: 1.65 }}>
                  Built for boutiques and retail shop owners seeking dependable quality, transparent wholesale pricing, and quick replenishment.
                </p>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                  gap: 28,
                }}
              >
                {processSteps.map((step) => (
                  <div key={step.n} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <span
                      className="tabular-nums"
                      style={{
                        fontFamily: "var(--display-font)",
                        fontSize: "2.6rem",
                        fontWeight: 500,
                        fontStyle: "italic",
                        color: "var(--secondary-light)",
                        lineHeight: 1,
                      }}
                    >
                      {step.n}
                    </span>
                    <h3 style={{ fontFamily: "var(--display-font)", fontSize: "1.6rem", fontWeight: 600, color: "#fdfcf7" }}>
                      {step.title}
                    </h3>
                    <p style={{ fontSize: "0.9rem", color: "rgba(253,252,247,0.7)", lineHeight: 1.7 }}>
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* ═══ FINAL CTA ═══ */}
      <section className="section-band" style={{ paddingTop: 0 }}>
        <div className="section-container">
          <EditorialReveal>
            <div
              className="surface-card"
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
                <span className="eyebrow" style={{ marginBottom: 8 }}>
                  Partner With Us
                </span>
                <h2 className="h2-section" style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.8rem)" }}>
                  Ready to stock your showroom?
                </h2>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/collections" className="btn-primary btn-gold">
                  Build Quote List <ArrowRight />
                </Link>
                <Link href="/contact" className="btn-primary">
                  Visit Vijayawada Store
                </Link>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </main>
  );
}
