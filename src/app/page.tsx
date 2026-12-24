"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Catalogue3DCarousel from "@/components/Catalogue3DCarousel";
import {
  KalamkariDivider,
  KalamkariFlowerStem,
  KalamkariElephant,
  KalamkariPeacock,
} from "@/components/KalamkariMotifs";
import { useLanguage } from "@/components/LanguageContext";
import { useSplash } from "@/components/SplashContext";
import { FadeRise, HERITAGE_EASE } from "@/lib/framer";
import { WHOLESALE_CATEGORIES } from "@/lib/data";

const ArrowRight = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ width: 15, height: 15, flexShrink: 0 }}
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const ledgerItems = [
  { figure: "1999", label: "Established · One Town" },
  { figure: "Direct", label: "Surat & Ahmedabad Mills" },
  { figure: "10 Days", label: "Fresh Stock Cycle" },
  { figure: "AP & TS", label: "Wholesale Network" },
];

export default function HomePage() {
  const { t } = useLanguage();
  const { splashDone } = useSplash();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(heroScroll, { stiffness: 120, damping: 28 });

  const flowerLeftY = useTransform(smoothScroll, [0, 1], [0, -32]);
  const flowerRightY = useTransform(smoothScroll, [0, 1], [0, -44]);
  const elephantY = useTransform(smoothScroll, [0, 1], [0, 22]);
  const elephantX = useTransform(smoothScroll, [0, 1], [0, -14]);
  const peacockY = useTransform(smoothScroll, [0, 1], [0, -26]);
  const headlineY = useTransform(smoothScroll, [0, 1], [0, 24]);

  return (
    <main style={{ minHeight: "100vh" }}>
      {/* ═══ SERENE 07 HERITAGE HERO ═══ */}
      <section
        ref={heroRef}
        style={{
          paddingTop: "clamp(82px, 10.5vh, 104px)",
          paddingBottom: "clamp(32px, 4.5vw, 56px)",
        }}
      >
        <div className="section-container">
          <motion.div
            className="kalamkari-frame"
            initial={{ opacity: 0, y: 18 }}
            animate={splashDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.78, ease: HERITAGE_EASE }}
            style={{
              minHeight: "clamp(470px, 72vh, 650px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "clamp(64px, 9vw, 108px) clamp(24px, 7vw, 80px)",
            }}
          >
            {/* Inner museum-mat double hairline border */}
            <div className="kalamkari-mat" aria-hidden="true" />

            {/* Subtle corner diamonds */}
            {[
              { top: 18, left: 18 },
              { top: 18, right: 18 },
              { bottom: 18, left: 18 },
              { bottom: 18, right: 18 },
            ].map((pos, i) => (
              <span
                key={i}
                aria-hidden="true"
                style={{
                  position: "absolute",
                  ...pos,
                  width: 6,
                  height: 6,
                  background: "var(--secondary)",
                  transform: "rotate(45deg)",
                  opacity: 0.72,
                  zIndex: 2,
                  pointerEvents: "none",
                }}
              />
            ))}

            {/* Left botanical stem with parallax */}
            <motion.div
              className="hero-motif-flower"
              style={{
                position: "absolute",
                left: "clamp(10px, 2.8vw, 42px)",
                top: "clamp(26px, 6.5vh, 58px)",
                width: "clamp(84px, 11vw, 146px)",
                y: flowerLeftY,
                zIndex: 1,
                pointerEvents: "none",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={splashDone ? { opacity: 0.88, y: 0 } : { opacity: 0 }}
              transition={{ duration: 1, delay: 0.16, ease: HERITAGE_EASE }}
            >
              <KalamkariFlowerStem style={{ width: "100%", height: "auto" }} />
            </motion.div>

            {/* Right botanical stem with parallax */}
            <motion.div
              className="hero-motif-flower"
              style={{
                position: "absolute",
                right: "clamp(10px, 2.8vw, 42px)",
                top: "clamp(22px, 5.5vh, 48px)",
                width: "clamp(80px, 10.5vw, 140px)",
                y: flowerRightY,
                zIndex: 1,
                pointerEvents: "none",
              }}
              initial={{ opacity: 0, y: 22 }}
              animate={splashDone ? { opacity: 0.86, y: 0 } : { opacity: 0 }}
              transition={{ duration: 1, delay: 0.22, ease: HERITAGE_EASE }}
            >
              <KalamkariFlowerStem flip style={{ width: "100%", height: "auto" }} />
            </motion.div>

            {/* Bottom-left Indigo Kalamkari Elephant */}
            <motion.div
              className="hero-motif-elephant"
              style={{
                position: "absolute",
                left: "clamp(14px, 3.6vw, 52px)",
                bottom: "clamp(14px, 2.8vw, 30px)",
                width: "clamp(108px, 15.5vw, 202px)",
                x: elephantX,
                y: elephantY,
                zIndex: 1,
                pointerEvents: "none",
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={splashDone ? { opacity: 0.9, x: 0 } : { opacity: 0 }}
              transition={{ duration: 1.05, delay: 0.28, ease: HERITAGE_EASE }}
            >
              <KalamkariElephant style={{ width: "100%", height: "auto" }} />
            </motion.div>

            {/* Bottom-right generated Indigo Kalamkari Peacock */}
            <motion.div
              className="hero-motif-peacock"
              style={{
                position: "absolute",
                right: "clamp(10px, 3vw, 42px)",
                bottom: "clamp(10px, 2vw, 22px)",
                width: "clamp(92px, 12.5vw, 162px)",
                y: peacockY,
                zIndex: 1,
                pointerEvents: "none",
              }}
              initial={{ opacity: 0, x: 20 }}
              animate={splashDone ? { opacity: 0.94, x: 0 } : { opacity: 0 }}
              transition={{ duration: 1.05, delay: 0.32, ease: HERITAGE_EASE }}
            >
              <KalamkariPeacock style={{ width: "100%", height: "auto" }} />
            </motion.div>

            {/* Quiet, centered editorial centerpiece */}
            <motion.div
              style={{
                position: "relative",
                zIndex: 2,
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                maxWidth: 580,
                y: headlineY,
              }}
            >
              <FadeRise immediate waitForSplash delay={0.12} y={10}>
                <KalamkariDivider width="clamp(180px, 25vw, 250px)" style={{ margin: "0 auto 22px" }} />
              </FadeRise>

              <motion.h1
                className="h1-hero"
                initial={{ opacity: 0, y: 20 }}
                animate={splashDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.85, delay: 0.16, ease: HERITAGE_EASE }}
                style={{
                  margin: 0,
                  color: "var(--primary)",
                  fontWeight: 600,
                  lineHeight: 0.97,
                  letterSpacing: "-0.018em",
                }}
              >
                Wholesale
                <br />
                Ladies Wear
              </motion.h1>

              <FadeRise immediate waitForSplash delay={0.26} y={10}>
                <KalamkariDivider width="clamp(180px, 25vw, 250px)" style={{ margin: "22px auto 30px" }} />
              </FadeRise>

              <FadeRise immediate waitForSplash delay={0.34} y={12}>
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/collections"
                    className="btn-primary btn-gold"
                    style={{ padding: "14px 38px", fontSize: "1.08rem" }}
                  >
                    Explore collection
                  </Link>
                </motion.div>
              </FadeRise>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ CURATED 3D CATALOGUE ═══ */}
      <section className="section-band" style={{ paddingTop: "clamp(34px, 5vw, 60px)", paddingBottom: "clamp(36px, 5vw, 64px)" }}>
        <div className="section-container">
          <FadeRise>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <p
                style={{
                  fontSize: "0.64rem",
                  fontWeight: 700,
                  letterSpacing: "0.28em",
                  textTransform: "uppercase",
                  color: "var(--sage)",
                  marginBottom: 8,
                }}
              >
                Wholesale Catalogue
              </p>
              <h2 className="h2-section">{t("cat_title")}</h2>
            </div>
          </FadeRise>

          <Catalogue3DCarousel items={WHOLESALE_CATEGORIES} linkCardsToCollections />
        </div>
      </section>

      {/* ═══ REFINED HERITAGE LEDGER (ONE QUIET BAND) ═══ */}
      <section style={{ padding: "clamp(16px, 2.5vw, 28px) 0 clamp(44px, 6vw, 72px)" }}>
        <div className="section-container">
          <FadeRise>
            <div className="heritage-ledger">
              {ledgerItems.map((item) => (
                <div key={item.figure} className="heritage-ledger-cell">
                  <p
                    className="tabular-nums"
                    style={{
                      fontFamily: "var(--display-font)",
                      fontWeight: 600,
                      fontSize: "clamp(1.75rem, 3vw, 2.4rem)",
                      color: "var(--primary)",
                      lineHeight: 1.05,
                    }}
                  >
                    {item.figure}
                  </p>
                  <p
                    style={{
                      marginTop: 6,
                      fontSize: "0.64rem",
                      fontWeight: 600,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--muted)",
                    }}
                  >
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeRise>
        </div>
      </section>

      {/* ═══ QUIET SHOWROOM INVITATION ═══ */}
      <section style={{ paddingBottom: "clamp(56px, 8vw, 96px)" }}>
        <div className="section-container">
          <FadeRise>
            <div
              style={{
                maxWidth: 780,
                margin: "0 auto",
                textAlign: "center",
                padding: "clamp(38px, 5vw, 56px) clamp(24px, 5vw, 48px)",
                background: "rgba(250, 243, 228, 0.72)",
                border: "1px solid var(--border-gold)",
                boxShadow: "inset 0 0 0 5px rgba(240, 227, 200, 0.9), inset 0 0 0 6px rgba(116, 28, 19, 0.14)",
              }}
            >
              <p
                style={{
                  fontSize: "0.64rem",
                  fontWeight: 700,
                  letterSpacing: "0.26em",
                  textTransform: "uppercase",
                  color: "var(--sage)",
                  marginBottom: 10,
                }}
              >
                One Town · Vijayawada
              </p>
              <h2 className="h2-section" style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.6rem)", marginBottom: 10 }}>
                {t("cta_partner_heading")}
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "0.96rem", lineHeight: 1.7, maxWidth: 460, margin: "0 auto 24px" }}>
                {t("weekly_update")}
              </p>
              <Link href="/contact" className="btn-primary">
                {t("cta_visit_store")} <ArrowRight />
              </Link>
            </div>
          </FadeRise>
        </div>
      </section>
    </main>
  );
}
