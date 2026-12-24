"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Catalogue3DCarousel from "@/components/Catalogue3DCarousel";
import StitchDivider from "@/components/StitchDivider";
import CounterStat from "@/components/CounterStat";
import {
  KalamkariDivider,
  KalamkariFlowerStem,
  KalamkariElephant,
  KalamkariPeacock,
} from "@/components/KalamkariMotifs";
import { useLanguage } from "@/components/LanguageContext";
import { useSplash } from "@/components/SplashContext";
import {
  FadeRise,
  ParallaxLayer,
  HeritageTiltCard,
  HERITAGE_EASE,
} from "@/lib/framer";
import { WHOLESALE_CATEGORIES } from "@/lib/data";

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
  const { t } = useLanguage();
  const { splashDone } = useSplash();
  const heroRef = useRef<HTMLElement>(null);

  // Subtle layered scroll-linked parallax inside the framed Kalamkari hero
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothHeroScroll = useSpring(heroScroll, { stiffness: 120, damping: 28 });

  const flowerLeftY = useTransform(smoothHeroScroll, [0, 1], [0, -34]);
  const flowerRightY = useTransform(smoothHeroScroll, [0, 1], [0, -46]);
  const elephantY = useTransform(smoothHeroScroll, [0, 1], [0, 24]);
  const elephantX = useTransform(smoothHeroScroll, [0, 1], [0, -14]);
  const peacockY = useTransform(smoothHeroScroll, [0, 1], [0, -28]);
  const headlineY = useTransform(smoothHeroScroll, [0, 1], [0, 26]);

  return (
    <main style={{ minHeight: "100vh" }}>
      {/* ═══ 07 HERITAGE KALAMKARI HERO (NO MOCKED MODEL IMAGE) ═══ */}
      <section
        ref={heroRef}
        style={{
          paddingTop: "clamp(84px, 11vh, 108px)",
          paddingBottom: "clamp(28px, 4vw, 48px)",
        }}
      >
        <div className="section-container">
          <motion.div
            className="kalamkari-frame"
            initial={{ opacity: 0, y: 20, scale: 0.99 }}
            animate={splashDone ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.99 }}
            transition={{ duration: 0.8, ease: HERITAGE_EASE }}
            style={{
              minHeight: "clamp(460px, 68vh, 640px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "clamp(54px, 8vw, 96px) clamp(20px, 6vw, 72px)",
            }}
          >
            {/* Left botanical stem motif with parallax */}
            <motion.div
              className="hero-motif-flower"
              style={{
                position: "absolute",
                left: "clamp(6px, 2.2vw, 34px)",
                top: "clamp(20px, 6vh, 52px)",
                width: "clamp(86px, 11vw, 148px)",
                y: flowerLeftY,
                zIndex: 1,
                pointerEvents: "none",
              }}
              initial={{ opacity: 0, y: 24, rotate: -3 }}
              animate={splashDone ? { opacity: 0.9, y: 0, rotate: 0 } : { opacity: 0 }}
              transition={{ duration: 1.05, delay: 0.16, ease: HERITAGE_EASE }}
            >
              <KalamkariFlowerStem style={{ width: "100%", height: "auto" }} />
            </motion.div>

            {/* Right botanical stem motif with parallax */}
            <motion.div
              className="hero-motif-flower"
              style={{
                position: "absolute",
                right: "clamp(6px, 2.2vw, 34px)",
                top: "clamp(16px, 5vh, 44px)",
                width: "clamp(82px, 10.5vw, 142px)",
                y: flowerRightY,
                zIndex: 1,
                pointerEvents: "none",
              }}
              initial={{ opacity: 0, y: 26, rotate: 3 }}
              animate={splashDone ? { opacity: 0.88, y: 0, rotate: 0 } : { opacity: 0 }}
              transition={{ duration: 1.05, delay: 0.22, ease: HERITAGE_EASE }}
            >
              <KalamkariFlowerStem flip style={{ width: "100%", height: "auto" }} />
            </motion.div>

            {/* Bottom-left Indigo Kalamkari Elephant with parallax */}
            <motion.div
              className="hero-motif-elephant"
              style={{
                position: "absolute",
                left: "clamp(8px, 3vw, 44px)",
                bottom: "clamp(8px, 2.4vw, 24px)",
                width: "clamp(112px, 16vw, 210px)",
                x: elephantX,
                y: elephantY,
                zIndex: 1,
                pointerEvents: "none",
              }}
              initial={{ opacity: 0, x: -24 }}
              animate={splashDone ? { opacity: 0.92, x: 0 } : { opacity: 0 }}
              transition={{ duration: 1.1, delay: 0.28, ease: HERITAGE_EASE }}
            >
              <KalamkariElephant style={{ width: "100%", height: "auto" }} />
            </motion.div>

            {/* Bottom-right bespoke generated Indigo Kalamkari Peacock with parallax */}
            <motion.div
              className="hero-motif-peacock"
              style={{
                position: "absolute",
                right: "clamp(6px, 2.5vw, 34px)",
                bottom: "clamp(4px, 1.5vw, 16px)",
                width: "clamp(96px, 13vw, 168px)",
                y: peacockY,
                zIndex: 1,
                pointerEvents: "none",
              }}
              initial={{ opacity: 0, x: 24 }}
              animate={splashDone ? { opacity: 0.95, x: 0 } : { opacity: 0 }}
              transition={{ duration: 1.1, delay: 0.32, ease: HERITAGE_EASE }}
            >
              <KalamkariPeacock style={{ width: "100%", height: "auto" }} />
            </motion.div>

            {/* Centered Editorial Headline Composition */}
            <motion.div
              style={{
                position: "relative",
                zIndex: 2,
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                maxWidth: 640,
                y: headlineY,
              }}
            >
              <FadeRise immediate waitForSplash delay={0.08} y={14}>
                <p
                  style={{
                    fontFamily: "var(--sans-font)",
                    fontSize: "0.66rem",
                    fontWeight: 700,
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    color: "var(--sage)",
                    marginBottom: 14,
                  }}
                >
                  Est. 1999 · One Town, Vijayawada
                </p>
              </FadeRise>

              <FadeRise immediate waitForSplash delay={0.14} y={10}>
                <KalamkariDivider width="clamp(190px, 28vw, 270px)" style={{ margin: "0 auto 18px" }} />
              </FadeRise>

              <motion.h1
                className="h1-hero"
                initial={{ opacity: 0, y: 22 }}
                animate={splashDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
                transition={{ duration: 0.85, delay: 0.18, ease: HERITAGE_EASE }}
                style={{
                  margin: 0,
                  color: "var(--primary)",
                  fontWeight: 600,
                  lineHeight: 0.98,
                  letterSpacing: "-0.015em",
                }}
              >
                Wholesale
                <br />
                Ladies Wear
              </motion.h1>

              <FadeRise immediate waitForSplash delay={0.26} y={10}>
                <KalamkariDivider width="clamp(190px, 28vw, 270px)" style={{ margin: "18px auto 20px" }} />
              </FadeRise>

              <FadeRise immediate waitForSplash delay={0.32} y={14}>
                <p
                  style={{
                    maxWidth: 460,
                    fontSize: "var(--p-size)",
                    color: "var(--muted)",
                    lineHeight: 1.68,
                    marginBottom: 28,
                  }}
                >
                  {t("hero_subtitle")} — direct from Ahmedabad &amp; Surat mills. {t("wholesale_tag")}.
                </p>
              </FadeRise>

              <FadeRise immediate waitForSplash delay={0.38} y={12}>
                <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                  <Link href="/collections" className="btn-primary btn-gold" style={{ padding: "14px 36px", fontSize: "1.06rem" }}>
                    Explore collection
                  </Link>
                </motion.div>
              </FadeRise>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ 3D CATALOGUE CAROUSEL ═══ */}
      <section className="section-band" style={{ paddingTop: "clamp(28px, 4vw, 52px)", paddingBottom: "clamp(32px, 5vw, 56px)" }}>
        <div className="section-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 16,
              marginBottom: 18,
            }}
          >
            <FadeRise>
              <span className="eyebrow" style={{ marginBottom: 8 }}>
                Curated Wholesale
              </span>
              <h2 className="h2-section">{t("cat_title")}</h2>
            </FadeRise>
            <FadeRise delay={0.08}>
              <Link href="/collections" className="btn-primary btn-ghost">
                {t("cta_full_catalogue")} <ArrowRight />
              </Link>
            </FadeRise>
          </div>

          <Catalogue3DCarousel items={WHOLESALE_CATEGORIES} linkCardsToCollections />
        </div>
      </section>

      <div className="section-container">
        <StitchDivider label="THE MK STANDARD" />
      </div>

      {/* ═══ HERITAGE STATS + 3D TILT PROCESS CARDS ═══ */}
      <section className="section-band" style={{ paddingTop: "clamp(18px, 3vw, 32px)", position: "relative" }}>
        <div className="section-container" style={{ display: "flex", flexDirection: "column", gap: 40, position: "relative" }}>
          <FadeRise>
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
          </FadeRise>

          <div style={{ position: "relative" }}>
            <FadeRise>
              <div style={{ textAlign: "center", marginBottom: 28 }}>
                <span className="eyebrow eyebrow-plain" style={{ marginBottom: 8 }}>
                  How We Work
                </span>
                <h2 className="h2-section">The MK Wholesale Standard</h2>
                <KalamkariDivider width={200} style={{ margin: "12px auto 0" }} />
              </div>
            </FadeRise>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: 22,
              }}
            >
              {processSteps.map((step, i) => (
                <FadeRise key={step.n} delay={i * 0.09} y={24}>
                  <HeritageTiltCard maxTilt={5} style={{ height: "100%", borderRadius: "var(--radius-lg)" }}>
                    <article
                      className="surface-card"
                      style={{
                        height: "100%",
                        padding: "30px 26px",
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
                            fontSize: "2.5rem",
                            fontStyle: "italic",
                            color: "var(--primary)",
                            lineHeight: 0.9,
                          }}
                        >
                          {step.n}
                        </span>
                        <span className="pill-badge">{step.badge}</span>
                      </div>
                      <h3 className="h3-card" style={{ fontSize: "1.6rem" }}>
                        {step.title}
                      </h3>
                      <p style={{ fontSize: "0.9rem", color: "var(--muted)", lineHeight: 1.7 }}>
                        {step.desc}
                      </p>
                    </article>
                  </HeritageTiltCard>
                </FadeRise>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FINAL SHOWROOM CTA WITH PARALLAX PEACOCK ACCENT ═══ */}
      <section className="section-band" style={{ paddingTop: 0 }}>
        <div className="section-container">
          <FadeRise>
            <div
              className="surface-dark"
              style={{
                position: "relative",
                padding: "clamp(36px, 5vw, 60px)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 24,
                overflow: "hidden",
              }}
            >
              <ParallaxLayer
                offset={18}
                style={{
                  position: "absolute",
                  right: 24,
                  bottom: -36,
                  width: 170,
                  opacity: 0.08,
                  pointerEvents: "none",
                }}
              >
                <KalamkariElephant style={{ width: "100%", height: "auto", filter: "brightness(5)" }} />
              </ParallaxLayer>

              <div style={{ position: "relative", zIndex: 2 }}>
                <span className="eyebrow eyebrow-plain" style={{ color: "var(--secondary-light)", marginBottom: 8 }}>
                  Partner With Us
                </span>
                <h2 className="h2-section" style={{ color: "#f9f1e2", fontSize: "clamp(1.9rem, 3.6vw, 2.8rem)" }}>
                  {t("cta_partner_heading")}
                </h2>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", position: "relative", zIndex: 2 }}>
                <Link href="/collections" className="btn-primary btn-light">
                  {t("cta_build_quote")} <ArrowRight />
                </Link>
                <Link
                  href="/contact"
                  className="btn-primary"
                  style={{ borderColor: "rgba(249, 241, 226, 0.45)", color: "#f9f1e2" }}
                >
                  {t("cta_visit_store")}
                </Link>
              </div>
            </div>
          </FadeRise>
        </div>
      </section>
    </main>
  );
}
