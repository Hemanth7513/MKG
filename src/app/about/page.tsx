"use client";

import { useRef } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { MaskedReveal, EditorialReveal, useBatchReveal } from "@/lib/motion";
import CounterStat from "@/components/CounterStat";
import StitchDivider from "@/components/StitchDivider";
import Magnetic from "@/components/Magnetic";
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

const values = [
  {
    num: "01",
    title: "Integrity",
    desc: "Honest trade relationships and transparent wholesale pricing with zero hidden markups.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Quality",
    desc: "Every garment range is curated directly from reputable mills for consistent fabric, dye, and stitch.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Partnership",
    desc: "Our wholesale desk grows when retail shop owners and boutiques across AP & Telangana grow.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
];

export default function AboutPage() {
  const { t, language } = useLanguage();
  const crestRingRef = useRef<SVGCircleElement>(null);
  const crestWrapRef = useRef<HTMLDivElement>(null);
  const valuesGridRef = useRef<HTMLDivElement>(null);

  useBatchReveal(valuesGridRef, ".value-batch-card");

  useGSAP(
    () => {
      if (!crestRingRef.current || !crestWrapRef.current) return;
      if (prefersReducedMotion()) {
        gsap.set(crestRingRef.current, { drawSVG: "100%" });
        return;
      }

      gsap.set(crestRingRef.current, { drawSVG: "0%" });
      gsap.to(crestRingRef.current, {
        drawSVG: "100%",
        duration: 1.4,
        ease: SILK_EASE,
        scrollTrigger: {
          trigger: crestWrapRef.current,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: crestWrapRef }
  );

  return (
    <main style={{ minHeight: "100vh", paddingTop: "clamp(112px, 14vh, 144px)", paddingBottom: 96 }}>
      {/* ── HEADER ── */}
      <section style={{ paddingBottom: "clamp(36px, 5vw, 64px)" }}>
        <div className="section-container">
          <span className="eyebrow" style={{ marginBottom: 12 }}>
            Mohan Krishna Garments • {t("about_title")}
          </span>
          <h1 className="h1-hero">
            <MaskedReveal immediate waitForSplash splitBy="chars">
              Our Heritage,
            </MaskedReveal>
            <MaskedReveal immediate waitForSplash splitBy="words" delay={0.1}>
              <span className="text-outline">Built on Trust</span>
            </MaskedReveal>
          </h1>
        </div>
      </section>

      {/* ── EDITORIAL STORY ── */}
      <section style={{ paddingBottom: "clamp(48px, 7vw, 88px)" }}>
        <div className="section-container">
          <div className="grid-editorial" style={{ alignItems: "stretch" }}>
            <EditorialReveal className="col-span-5" style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 20 }}>
              <span className="eyebrow">{t("about_intro_title")}</span>
              <h2 className="h2-section" style={{ fontSize: "clamp(2rem, 3.8vw, 3rem)" }}>
                Sri Lakshmi Ganapathi Enterprises
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "1.02rem", lineHeight: 1.78 }}>
                {t("about_text")}
              </p>
              <p style={{ color: "var(--muted)", fontSize: "0.96rem", lineHeight: 1.78 }}>
                {t("manufacturer_text")}
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.1} variant="curtain" className="col-span-7">
              <div
                ref={crestWrapRef}
                className="surface-dark"
                style={{
                  position: "relative",
                  height: "100%",
                  minHeight: 360,
                  padding: "clamp(36px, 5vw, 64px)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  gap: 20,
                  overflow: "hidden",
                }}
              >
                <svg
                  viewBox="0 0 280 280"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    width: 280,
                    height: 280,
                    opacity: 0.24,
                    pointerEvents: "none",
                  }}
                >
                  <circle
                    ref={crestRingRef}
                    cx="140"
                    cy="140"
                    r="130"
                    fill="none"
                    stroke="#ebcb70"
                    strokeWidth="1.25"
                    strokeDasharray="6 6"
                  />
                </svg>

                <span className="pill-badge pill-badge-gold">EST. 1999 • VIJAYAWADA</span>
                <p
                  style={{
                    fontFamily: "var(--display-font)",
                    fontSize: "clamp(3.6rem, 7vw, 5.8rem)",
                    fontWeight: 600,
                    fontStyle: "italic",
                    color: "var(--secondary-light)",
                    lineHeight: 0.95,
                  }}
                >
                  MKG
                </p>
                <div style={{ width: 56, height: 1, background: "rgba(235, 203, 112, 0.45)" }} />
                <p style={{ maxWidth: 440, color: "rgba(253,252,247,0.8)", fontSize: "1rem", lineHeight: 1.7 }}>
                  Dedicated exclusively to wholesale ladies wear — supplying retailers, boutiques, and resellers across Andhra Pradesh and Telangana.
                </p>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* ── MILESTONES BENTO STRIP ── */}
      <section style={{ paddingBottom: "clamp(36px, 5vw, 64px)" }}>
        <div className="section-container">
          <EditorialReveal>
            <div className="bento-stats">
              <CounterStat end={1999} label="Founded in One Town, Vijayawada" />
              <CounterStat end={2} suffix=" Hubs" label="Ahmedabad & Surat Direct Mills" />
              <CounterStat end={10} suffix=" Days" label="Fresh Catalogue Rotation" />
              <div className="stat-card">
                <div className="stat-number" style={{ fontSize: "clamp(2rem, 3.4vw, 2.9rem)" }}>
                  AP &amp; TS
                </div>
                <div style={{ width: 28, height: 1.5, background: "var(--secondary)", marginTop: 12 }} />
                <div className="stat-label" style={{ marginTop: 10 }}>
                  Active Wholesale Retail Network
                </div>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      <div className="section-container">
        <StitchDivider label="OUR PRINCIPLES" />
      </div>

      {/* ── VALUES ── */}
      <section style={{ paddingBottom: "clamp(48px, 7vw, 88px)", paddingTop: 16 }}>
        <div className="section-container">
          <div style={{ marginBottom: 32 }}>
            <span className="eyebrow" style={{ marginBottom: 10 }}>
              Core Principles
            </span>
            <h2 className="h2-section">
              <MaskedReveal splitBy="words" deps={[language]}>What Guides Us</MaskedReveal>
            </h2>
          </div>

          <div ref={valuesGridRef} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 22 }}>
            {values.map((v) => (
              <div key={v.title} className="surface-card value-batch-card" style={{ padding: "32px 28px", height: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: "var(--accent)",
                      color: "var(--primary)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {v.icon}
                  </div>
                  <span className="index-num">{v.num}</span>
                </div>
                <h3 className="h3-card" style={{ fontSize: "1.7rem" }}>
                  {v.title}
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.7 }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section>
        <div className="section-container">
          <EditorialReveal variant="curtain">
            <div
              className="surface-card"
              style={{
                padding: "clamp(32px, 5vw, 56px)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 24,
                borderColor: "var(--border-gold)",
              }}
            >
              <div>
                <span className="eyebrow" style={{ marginBottom: 8 }}>
                  Wholesale Desk
                </span>
                <h2 className="h2-section" style={{ fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)" }}>
                  Visit our Vijayawada showroom
                </h2>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Magnetic strength={0.22}>
                  <Link href="/contact" className="btn-primary btn-gold">
                    Partner With Us <ArrowRight />
                  </Link>
                </Magnetic>
                <Magnetic strength={0.2}>
                  <Link href="/collections" className="btn-primary">
                    Browse Collections
                  </Link>
                </Magnetic>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </main>
  );
}
