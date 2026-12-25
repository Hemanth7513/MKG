"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import { BUSINESS, getFormattedAddress } from "@/lib/business";
import { RevealBlock, STORE_EASE } from "@/components/ui/MotionPrimitives";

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
  const headingY = useTransform(smoothScroll, [0, 1], [0, 32]);
  const ruleScaleX = useTransform(smoothScroll, [0, 0.7], [1, 0.45]);

  return (
    <main>
      {/* ═══ CENTERED EDITORIAL TYPOGRAPHY HERO ═══ */}
      <section
        ref={heroRef}
        style={{
          minHeight: "calc(100svh - var(--nav-height))",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingBlock: "clamp(56px, 9vw, 112px)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          className="section-container"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "clamp(20px, 3vw, 28px)",
          }}
        >
          <motion.div style={{ y: headingY }}>
            <RevealBlock immediate delay={0.05} y={22}>
              <p
                style={{
                  fontSize: "0.74rem",
                  fontWeight: 600,
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  color: "var(--secondary)",
                  marginBottom: "clamp(14px, 2vw, 22px)",
                }}
              >
                {t("brand_legal")}
              </p>
              <h1
                className="h1-hero"
                style={{
                  fontSize: "clamp(3rem, 7.6vw, 6.4rem)",
                  lineHeight: 0.98,
                  letterSpacing: "-0.025em",
                }}
              >
                {t("hero_title_line1")}
                <br />
                <span className="text-italic-gold">{t("hero_title_line2")}</span>
              </h1>
            </RevealBlock>
          </motion.div>

          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.72, delay: 0.18, ease: STORE_EASE }}
            style={{
              width: 112,
              height: 1.5,
              background:
                "linear-gradient(90deg, transparent, var(--secondary), transparent)",
              transformOrigin: "center",
              scaleX: ruleScaleX,
            }}
          />

          <RevealBlock immediate delay={0.24} y={14}>
            <p
              style={{
                maxWidth: 580,
                fontSize: "clamp(1.02rem, 1.35vw, 1.18rem)",
                color: "var(--muted)",
                lineHeight: 1.78,
              }}
            >
              {t("hero_subtitle")}
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* ═══ SUBTLE EDITORIAL PILLARS ═══ */}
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

      {/* ═══ SHOWROOM PRESENCE ═══ */}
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
