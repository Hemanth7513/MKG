"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import { BUSINESS, getFormattedAddress } from "@/lib/business";
import { RevealBlock, STORE_EASE } from "@/components/ui/MotionPrimitives";
import Logo from "@/components/Logo";

const PILLARS = [
  {
    index: "01",
    title: "Wholesale Only",
    desc: "Exclusively structured for retail shops, boutiques, and resellers seeking dependable bulk assortments.",
  },
  {
    index: "02",
    title: "Fresh Stock Rotation",
    desc: "Curated seasonal arrivals refreshed every 10 days across all core ladies wear categories.",
  },
  {
    index: "03",
    title: "Direct Showroom Support",
    desc: "Visit One Town, Vijayawada in person, message us on WhatsApp, or chat with our Assistant for queries.",
  },
] as const;

export default function HomeClient() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const emblemY = useTransform(smoothScroll, [0, 1], [0, 36]);
  const emblemRotate = useTransform(smoothScroll, [0, 1], [0, 6]);
  const ruleScaleX = useTransform(smoothScroll, [0, 0.7], [1, 0.55]);

  return (
    <main>
      {/* ═══ CLEAN EDITORIAL BRAND HERO (NO REPEATED NAV BUTTONS, NO COLLECTION MEDIA) ═══ */}
      <section
        ref={heroRef}
        style={{
          minHeight: "calc(100svh - var(--nav-height))",
          display: "flex",
          alignItems: "center",
          paddingBlock: "clamp(48px, 8vw, 96px)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div className="section-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.3fr) minmax(0, 0.7fr)",
              gap: "clamp(32px, 6vw, 72px)",
              alignItems: "center",
            }}
            className="hero-clean-grid"
          >
            {/* Left: Pure brand typography & concise description */}
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <RevealBlock immediate delay={0.06} y={20}>
                <h1 className="h1-hero">
                  {t("hero_title_line1")}
                  <br />
                  <span className="text-italic-gold">{t("hero_title_line2")}</span>
                </h1>
              </RevealBlock>

              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.18, ease: STORE_EASE }}
                style={{
                  width: 88,
                  height: 1.5,
                  background: "linear-gradient(90deg, var(--secondary), transparent)",
                  transformOrigin: "left center",
                  scaleX: ruleScaleX,
                }}
              />

              <RevealBlock immediate delay={0.22} y={14}>
                <p
                  style={{
                    maxWidth: 520,
                    fontSize: "clamp(1.02rem, 1.3vw, 1.16rem)",
                    color: "var(--muted)",
                    lineHeight: 1.78,
                  }}
                >
                  {t("hero_subtitle")}
                </p>
              </RevealBlock>
            </div>

            {/* Right: Minimal geometric brand emblem (zero collection images) */}
            <motion.div
              style={{
                y: emblemY,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.78, delay: 0.16, ease: STORE_EASE }}
            >
              <motion.div
                style={{ rotate: emblemRotate }}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
                className="hero-emblem-card"
              >
                <span className="hero-emblem-ring" aria-hidden="true" />
                <Logo size={84} />
                <div style={{ textAlign: "center", marginTop: 18 }}>
                  <p
                    style={{
                      fontFamily: "var(--display-font)",
                      fontSize: "1.45rem",
                      fontWeight: 600,
                      fontStyle: "italic",
                      color: "var(--primary)",
                      lineHeight: 1.2,
                    }}
                  >
                    {t("brand_legal")}
                  </p>
                  <p
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--secondary)",
                      marginTop: 8,
                    }}
                  >
                    {t("wholesale_tag")} • One Town, Vijayawada
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ SUBTLE EDITORIAL PILLARS (NO MARQUEE, NO OTHER STATES, NO YEARS) ═══ */}
      <section
        className="section-divider"
        style={{ background: "var(--surface)", paddingBlock: "clamp(48px, 6vw, 76px)" }}
      >
        <div className="section-container">
          <div className="steps-grid-3">
            {PILLARS.map((pillar, idx) => (
              <RevealBlock key={pillar.index} delay={idx * 0.08} y={20}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: STORE_EASE }}
                  style={{
                    height: "100%",
                    padding: "28px 26px",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-md)",
                    background: "var(--background)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  <span
                    className="index-num"
                    style={{ color: "var(--secondary)", fontSize: "0.72rem" }}
                  >
                    {pillar.index}
                  </span>
                  <h2 className="h3-card" style={{ fontSize: "1.45rem" }}>
                    {pillar.title}
                  </h2>
                  <p
                    style={{
                      fontSize: "0.92rem",
                      color: "var(--muted)",
                      lineHeight: 1.68,
                    }}
                  >
                    {pillar.desc}
                  </p>
                </motion.article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SHOWROOM PRESENCE (NO REPEATED NAV BUTTONS) ═══ */}
      <section className="section-band">
        <div className="section-container">
          <RevealBlock>
            <div
              className="surface-dark"
              style={{
                padding: "clamp(32px, 5vw, 56px)",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "clamp(20px, 4vw, 48px)",
                alignItems: "center",
              }}
            >
              <div>
                <h2 className="h2-section" style={{ color: "#fdfcf7" }}>
                  One Town, Vijayawada
                </h2>
                <p
                  style={{
                    color: "rgba(253, 252, 247, 0.78)",
                    fontSize: "0.95rem",
                    marginTop: 10,
                    lineHeight: 1.72,
                    maxWidth: 460,
                  }}
                >
                  {getFormattedAddress()}
                </p>
              </div>
              <div
                style={{
                  borderLeft: "1px solid rgba(215, 182, 101, 0.35)",
                  paddingLeft: "clamp(18px, 3vw, 32px)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <p
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "var(--secondary-light)",
                  }}
                >
                  Showroom Hours (IST)
                </p>
                <p style={{ fontSize: "1.02rem", fontWeight: 600, color: "#fdfcf7" }}>
                  {BUSINESS.hours.daysEn}
                </p>
                <p style={{ fontSize: "0.88rem", color: "rgba(253, 252, 247, 0.72)" }}>
                  {BUSINESS.hours.sundayEn}
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </main>
  );
}
