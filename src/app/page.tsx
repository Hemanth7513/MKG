"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import LanguageTicker from "@/components/LanguageTicker";
import Catalogue3DCarousel, { CarouselCategory } from "@/components/Catalogue3DCarousel";
import StitchDivider from "@/components/StitchDivider";
import CounterStat from "@/components/CounterStat";
import { useLanguage } from "@/components/LanguageContext";
import { useSplash } from "@/components/SplashContext";
import { MaskedReveal, EditorialReveal, useBatchReveal } from "@/lib/motion";
import { gsap, useGSAP, SILK_EASE, prefersReducedMotion } from "@/lib/gsap";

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

const featuredCollections: (CarouselCategory & { meta: string })[] = [
  {
    id: "3piece",
    num: "01",
    titleKey: "cat_3piece",
    title: "3 Piece Sets",
    tag: "Bestseller",
    moq: "4–6 pcs / set",
    origin: "Surat & Ahmedabad",
    meta: "4–6 pcs / set • Surat & Ahmedabad",
    img: "/images/three-piece.jpg",
  },
  {
    id: "lehangas",
    num: "02",
    titleKey: "cat_lehangas",
    title: "Lehangas",
    tag: "Bridal & Festive",
    moq: "Catalogue bundles",
    origin: "Surat Designer Looms",
    meta: "Catalogue bundles • Designer Looms",
    img: "/images/lehanga.png",
  },
  {
    id: "nightwear",
    num: "03",
    titleKey: "cat_nightwear",
    title: "Nightwear",
    tag: "Comfort Wear",
    moq: "Assorted bundles",
    origin: "Ahmedabad Cotton Mills",
    meta: "Assorted bundles • Combed Cotton",
    img: "/images/nightwear.png",
  },
  {
    id: "leggings",
    num: "04",
    titleKey: "cat_leggings",
    title: "Leggings",
    tag: "50+ Shades",
    moq: "Color-pack wholesale",
    origin: "Direct Mill Supply",
    meta: "Color-pack wholesale • 4-Way Lycra",
    img: "/images/leggings-v2.png",
  },
  {
    id: "fancy",
    num: "05",
    titleKey: "cat_fancy",
    title: "Fancy Wear",
    tag: "Fusion Edit",
    moq: "Catalogue bundles",
    origin: "Surat Fashion Houses",
    meta: "Catalogue bundles • Indo-Western",
    img: "/images/fancy.png",
  },
  {
    id: "coord",
    num: "06",
    titleKey: "cat_coord",
    title: "Co-ord Sets",
    tag: "New Arrival",
    moq: "Full size-set bundles",
    origin: "Ahmedabad & Surat",
    meta: "Full size-set • Contemporary",
    img: "/images/coord-set.png",
  },
];

const processSteps = [
  {
    n: "01",
    badge: "Ahmedabad & Surat Mills",
    title: "Direct Sourcing",
    desc: "Procured straight from mills and weavers in Ahmedabad & Surat — eliminating middlemen so retail shops keep stronger margins.",
  },
  {
    n: "02",
    badge: "Every 10 Days",
    title: "Curated Rotation",
    desc: "Every catalogue is screened for fabric drape, print finish, and retail demand. Fresh collections arrive every 10 days.",
  },
  {
    n: "03",
    badge: "AP & Telangana",
    title: "Swift Dispatch",
    desc: "Reliable bulk transport and express parcel dispatch from One Town, Vijayawada to boutiques and retailers across the region.",
  },
];

export default function HomePage() {
  const { t, language } = useLanguage();
  const { splashDone } = useSplash();

  const heroRef = useRef<HTMLElement>(null);
  const heroMotifRef = useRef<SVGSVGElement>(null);
  const processGridRef = useRef<HTMLDivElement>(null);

  useBatchReveal(processGridRef, ".process-batch-card");

  useGSAP(
    () => {
      if (!splashDone || !heroMotifRef.current) return;
      const paths = heroMotifRef.current.querySelectorAll("path, circle");
      if (!paths.length || prefersReducedMotion()) return;

      gsap.set(paths, { drawSVG: "0%" });
      gsap.to(paths, {
        drawSVG: "100%",
        duration: 1.2,
        stagger: 0.04,
        ease: SILK_EASE,
      });
    },
    { scope: heroRef, dependencies: [splashDone] }
  );

  return (
    <main style={{ minHeight: "100vh" }}>
      {/* ═══ HERITAGE KALAMKARI HERO ═══ */}
      <section
        ref={heroRef}
        style={{
          paddingTop: "clamp(88px, 11vh, 114px)",
          paddingBottom: "clamp(32px, 4vw, 52px)",
        }}
      >
        <div className="section-container">
          <div className="heritage-frame">
            <div className="heritage-frame-inner" style={{ padding: "clamp(28px, 4.5vw, 56px)" }}>
              {/* Delicate Kalamkari Botanical Corner & Motif Accents */}
              <svg
                ref={heroMotifRef}
                viewBox="0 0 1200 620"
                preserveAspectRatio="none"
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  pointerEvents: "none",
                  opacity: 0.3,
                }}
              >
                <g fill="none" stroke="#7d1f16" strokeWidth="1.2" strokeLinecap="round">
                  {/* Top-left floral stem */}
                  <path d="M 32 140 Q 42 82 28 38" />
                  <path d="M 34 102 Q 16 90 14 74" />
                  <path d="M 35 76 Q 54 64 56 48" />
                  <circle cx="28" cy="34" r="6" />
                  {/* Bottom-left heritage arch */}
                  <path d="M 18 540 L 18 598 L 76 598" />
                  {/* Top-right heritage arch */}
                  <path d="M 1124 22 L 1182 22 L 1182 80" />
                  {/* Bottom-right botanical stem */}
                  <path d="M 1168 480 Q 1158 538 1172 582" />
                  <path d="M 1166 518 Q 1184 530 1186 546" />
                  <circle cx="1172" cy="586" r="6" />
                </g>
              </svg>

              <div className="grid-editorial" style={{ alignItems: "center", position: "relative", zIndex: 2 }}>
                {/* Left Editorial Copy */}
                <div className="col-span-7" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <LanguageTicker />

                  <h1 className="h1-hero" style={{ margin: 0 }}>
                    <MaskedReveal immediate waitForSplash splitBy="words" delay={0.04} deps={[language]}>
                      Mohan Krishna
                    </MaskedReveal>
                    <MaskedReveal immediate waitForSplash splitBy="words" delay={0.14} deps={[language]}>
                      <span className="text-outline">Wholesale Ladies Wear</span>
                    </MaskedReveal>
                  </h1>

                  <EditorialReveal immediate waitForSplash delay={0.22}>
                    <p
                      style={{
                        maxWidth: 530,
                        fontSize: "var(--p-size)",
                        color: "var(--muted)",
                        lineHeight: 1.72,
                      }}
                    >
                      {t("hero_subtitle")} in Vijayawada since 1999. {t("weekly_update")}
                    </p>
                  </EditorialReveal>

                  <EditorialReveal immediate waitForSplash delay={0.28}>
                    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", paddingTop: 4 }}>
                      <Link href="/collections" className="btn-primary btn-gold">
                        {t("hero_cta")} <ArrowRight />
                      </Link>
                      <Link href="/contact" className="btn-primary">
                        Wholesale Enquiry
                      </Link>
                    </div>
                  </EditorialReveal>

                  <EditorialReveal immediate waitForSplash delay={0.34}>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "16px 28px",
                        marginTop: 8,
                        paddingTop: 20,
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
                    </div>
                  </EditorialReveal>
                </div>

                {/* Right Heritage Portrait Frame with smooth ScrollSmoother Parallax */}
                <div className="col-span-5" data-speed="0.95">
                  <EditorialReveal immediate waitForSplash variant="curtain" delay={0.12}>
                    <div
                      style={{
                        position: "relative",
                        aspectRatio: "4 / 5",
                        maxWidth: 420,
                        margin: "0 auto",
                        borderRadius: "16px",
                        overflow: "hidden",
                        border: "1.5px solid var(--border-gold)",
                        boxShadow: "var(--shadow-lg)",
                        background: "var(--surface-subtle)",
                      }}
                    >
                      <Image
                        src="/images/three-piece.jpg"
                        alt="Mohan Krishna Garments Featured Ethnic Collection"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 420px"
                        style={{ objectFit: "cover", objectPosition: "top center" }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          insetInline: 0,
                          bottom: 0,
                          padding: "28px 20px 18px",
                          background:
                            "linear-gradient(to top, rgba(42, 14, 11, 0.88) 0%, rgba(42, 14, 11, 0.25) 60%, transparent 100%)",
                          display: "flex",
                          alignItems: "flex-end",
                          justifyContent: "space-between",
                          gap: 12,
                          color: "#fcf8ef",
                        }}
                      >
                        <div>
                          <p style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.2em", color: "var(--secondary-light)", textTransform: "uppercase" }}>
                            Heritage Edit • 01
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
                            color: "#2a1c16",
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
                  </EditorialReveal>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 3D CATALOGUE CAROUSEL ═══ */}
      <section className="section-band" style={{ paddingTop: "clamp(28px, 4vw, 52px)", paddingBottom: "clamp(36px, 5vw, 64px)" }}>
        <div className="section-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 16,
              marginBottom: 20,
            }}
          >
            <div>
              <span className="eyebrow" style={{ marginBottom: 8 }}>
                Curated Wholesale
              </span>
              <h2 className="h2-section">
                <MaskedReveal splitBy="words" deps={[language]}>
                  {t("cat_title")}
                </MaskedReveal>
              </h2>
            </div>
            <Link href="/collections" className="btn-primary btn-ghost">
              Full Catalogue <ArrowRight />
            </Link>
          </div>

          <Catalogue3DCarousel items={featuredCollections} linkCardsToCollections />
        </div>
      </section>

      <div className="section-container">
        <StitchDivider label="THE MK STANDARD" />
      </div>

      {/* ═══ HERITAGE BENTO STATS + 3-BOX PROCESS ═══ */}
      <section className="section-band" style={{ paddingTop: "clamp(20px, 3vw, 36px)" }}>
        <div className="section-container" style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          <EditorialReveal>
            <div className="bento-stats">
              <CounterStat end={25} suffix="+" label="Years of Trust" />
              <CounterStat end={50} suffix="+" label="Legging Shades" />
              <CounterStat end={10} suffix=" Days" label="Fresh Stock Cycle" />
              <div className="stat-card">
                <div className="stat-number" style={{ fontSize: "clamp(1.9rem, 3.2vw, 2.6rem)" }}>
                  AP &amp; TS
                </div>
                <div style={{ width: 28, height: 1.5, background: "var(--secondary)", marginTop: 12 }} />
                <div className="stat-label" style={{ marginTop: 10 }}>
                  Retail Partner Network
                </div>
              </div>
            </div>
          </EditorialReveal>

          <div>
            <div style={{ marginBottom: 24 }}>
              <span className="eyebrow" style={{ marginBottom: 8 }}>
                How We Work
              </span>
              <h2 className="h2-section">
                <MaskedReveal splitBy="words">The MK Wholesale Standard</MaskedReveal>
              </h2>
            </div>

            <div
              ref={processGridRef}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: 22,
              }}
            >
              {processSteps.map((step) => (
                <article
                  key={step.n}
                  className="surface-card process-batch-card"
                  style={{
                    padding: "28px 26px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span
                      className="tabular-nums"
                      style={{
                        fontFamily: "var(--display-font)",
                        fontSize: "2.4rem",
                        fontStyle: "italic",
                        color: "var(--primary)",
                        lineHeight: 0.9,
                      }}
                    >
                      {step.n}
                    </span>
                    <span className="pill-badge">{step.badge}</span>
                  </div>
                  <h3 className="h3-card" style={{ fontSize: "1.55rem" }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--muted)", lineHeight: 1.68 }}>
                    {step.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FINAL SHOWROOM CTA ═══ */}
      <section className="section-band" style={{ paddingTop: 0 }}>
        <div className="section-container">
          <EditorialReveal variant="curtain">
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
                <span className="eyebrow" style={{ color: "var(--secondary-light)", marginBottom: 8 }}>
                  Partner With Us
                </span>
                <h2 className="h2-section" style={{ color: "#fcf8ef", fontSize: "clamp(1.85rem, 3.6vw, 2.8rem)" }}>
                  Ready to stock your showroom?
                </h2>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/collections" className="btn-primary btn-light">
                  Build Quote List <ArrowRight />
                </Link>
                <Link
                  href="/contact"
                  className="btn-primary"
                  style={{ borderColor: "rgba(252,248,239,0.45)", color: "#fcf8ef" }}
                >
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
