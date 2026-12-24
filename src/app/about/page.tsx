"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import { FadeRise, ParallaxLayer, HeritageTiltCard, HERITAGE_EASE } from "@/lib/framer";
import CounterStat from "@/components/CounterStat";
import StitchDivider from "@/components/StitchDivider";
import {
  KalamkariDivider,
  KalamkariElephant,
  KalamkariPeacock,
} from "@/components/KalamkariMotifs";

const ArrowRight = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ width: 15, height: 15, flexShrink: 0 }}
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
  const { t } = useLanguage();

  return (
    <main style={{ minHeight: "100vh", paddingTop: "clamp(108px, 13vh, 136px)", paddingBottom: 88 }}>
      {/* ── HEADER ── */}
      <section style={{ paddingBottom: "clamp(32px, 5vw, 56px)" }}>
        <div className="section-container">
          <div className="kalamkari-frame" style={{ padding: "clamp(36px, 5vw, 64px)", textAlign: "center" }}>
            <FadeRise immediate>
              <span className="eyebrow eyebrow-plain" style={{ marginBottom: 12 }}>
                Mohan Krishna Garments • {t("about_title")}
              </span>
              <KalamkariDivider width={220} style={{ margin: "0 auto 16px" }} />
              <h1 className="h1-hero" style={{ fontSize: "clamp(2.8rem, 6vw, 4.9rem)" }}>
                Our Heritage, <span className="text-outline">Built on Trust</span>
              </h1>
              <KalamkariDivider width={220} style={{ margin: "18px auto 0" }} />
            </FadeRise>

            <ParallaxLayer
              offset={20}
              className="hero-motif-peacock"
              style={{ position: "absolute", right: 14, bottom: 4, width: 108, opacity: 0.72 }}
            >
              <KalamkariPeacock style={{ width: "100%", height: "auto" }} />
            </ParallaxLayer>

            <ParallaxLayer
              offset={-16}
              className="hero-motif-elephant"
              style={{ position: "absolute", left: 16, bottom: 8, width: 126, opacity: 0.72 }}
            >
              <KalamkariElephant style={{ width: "100%", height: "auto" }} />
            </ParallaxLayer>
          </div>
        </div>
      </section>

      {/* ── EDITORIAL STORY ── */}
      <section style={{ paddingBottom: "clamp(48px, 7vw, 80px)" }}>
        <div className="section-container">
          <div className="grid-editorial" style={{ alignItems: "stretch" }}>
            <FadeRise className="col-span-5" style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}>
              <span className="eyebrow">{t("about_intro_title")}</span>
              <h2 className="h2-section" style={{ fontSize: "clamp(2rem, 3.8vw, 2.9rem)" }}>
                Sri Lakshmi Ganapathi Enterprises
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "1.02rem", lineHeight: 1.78 }}>
                {t("about_text")}
              </p>
              <p style={{ color: "var(--muted)", fontSize: "0.96rem", lineHeight: 1.78 }}>
                {t("manufacturer_text")}
              </p>
            </FadeRise>

            <FadeRise delay={0.1} className="col-span-7">
              <HeritageTiltCard maxTilt={4} style={{ height: "100%", borderRadius: "var(--radius-xl)" }}>
                <div
                  className="surface-dark"
                  style={{
                    position: "relative",
                    height: "100%",
                    minHeight: 350,
                    padding: "clamp(36px, 5vw, 60px)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    gap: 18,
                    overflow: "hidden",
                  }}
                >
                  <svg
                    viewBox="0 0 280 280"
                    aria-hidden="true"
                    style={{ position: "absolute", width: 270, height: 270, opacity: 0.25, pointerEvents: "none" }}
                  >
                    <motion.circle
                      cx="140"
                      cy="140"
                      r="128"
                      fill="none"
                      stroke="#e4c170"
                      strokeWidth="1.25"
                      strokeDasharray="6 6"
                      initial={{ pathLength: 0, rotate: -30 }}
                      whileInView={{ pathLength: 1, rotate: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 1.2, ease: HERITAGE_EASE }}
                    />
                  </svg>

                  <span className="pill-badge pill-badge-gold">EST. 1999 • VIJAYAWADA</span>
                  <p
                    style={{
                      fontFamily: "var(--display-font)",
                      fontSize: "clamp(3.6rem, 7vw, 5.6rem)",
                      fontWeight: 600,
                      fontStyle: "italic",
                      color: "var(--secondary-light)",
                      lineHeight: 0.95,
                    }}
                  >
                    MKG
                  </p>
                  <div style={{ width: 56, height: 1, background: "rgba(228, 193, 112, 0.45)" }} />
                  <p style={{ maxWidth: 440, color: "rgba(249, 241, 226, 0.82)", fontSize: "1rem", lineHeight: 1.7 }}>
                    Dedicated exclusively to wholesale ladies wear — supplying retailers, boutiques, and resellers across Andhra Pradesh and Telangana.
                  </p>
                </div>
              </HeritageTiltCard>
            </FadeRise>
          </div>
        </div>
      </section>

      {/* ── MILESTONES BENTO STRIP ── */}
      <section style={{ paddingBottom: "clamp(36px, 5vw, 60px)" }}>
        <div className="section-container">
          <FadeRise>
            <div className="bento-stats">
              <CounterStat end={1999} label="Founded in One Town, Vijayawada" />
              <CounterStat end={2} suffix=" Hubs" label="Ahmedabad & Surat Direct Mills" />
              <CounterStat end={10} suffix=" Days" label="Fresh Catalogue Rotation" />
              <div className="stat-card">
                <div className="stat-number" style={{ fontSize: "clamp(2rem, 3.4vw, 2.8rem)" }}>
                  AP &amp; TS
                </div>
                <div style={{ width: 28, height: 1.5, background: "var(--secondary)", marginTop: 12 }} />
                <div className="stat-label" style={{ marginTop: 10 }}>
                  Active Wholesale Retail Network
                </div>
              </div>
            </div>
          </FadeRise>
        </div>
      </section>

      <div className="section-container">
        <StitchDivider label="OUR PRINCIPLES" />
      </div>

      {/* ── VALUES ── */}
      <section style={{ paddingBottom: "clamp(48px, 7vw, 80px)", paddingTop: 12 }}>
        <div className="section-container">
          <FadeRise>
            <div style={{ marginBottom: 30 }}>
              <span className="eyebrow" style={{ marginBottom: 8 }}>
                Core Principles
              </span>
              <h2 className="h2-section">What Guides Us</h2>
            </div>
          </FadeRise>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 22 }}>
            {values.map((v, i) => (
              <FadeRise key={v.title} delay={i * 0.08}>
                <HeritageTiltCard maxTilt={5} style={{ height: "100%", borderRadius: "var(--radius-lg)" }}>
                  <div className="surface-card" style={{ padding: "32px 28px", height: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 6,
                          background: "var(--accent)",
                          color: "var(--primary)",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          border: "1px solid var(--border-gold)",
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
                </HeritageTiltCard>
              </FadeRise>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section>
        <div className="section-container">
          <FadeRise>
            <div
              className="surface-card"
              style={{
                padding: "clamp(32px, 5vw, 52px)",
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
                <h2 className="h2-section" style={{ fontSize: "clamp(1.8rem, 3.4vw, 2.5rem)" }}>
                  Visit our Vijayawada showroom
                </h2>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/contact" className="btn-primary btn-gold">
                  Partner With Us <ArrowRight />
                </Link>
                <Link href="/collections" className="btn-primary">
                  Browse Collections
                </Link>
              </div>
            </div>
          </FadeRise>
        </div>
      </section>
    </main>
  );
}
