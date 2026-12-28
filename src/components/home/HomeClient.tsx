"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import SilkShaderCanvas from "./SilkShaderCanvas";
import { MaskedLine, RevealBlock, STORE_EASE } from "@/components/ui/MotionPrimitives";

const LEDGER_ROWS = [
  {
    index: "01",
    tag: "TRADE MODEL",
    accent: "var(--teal)",
    title: "Wholesale Only",
    desc: "Exclusively structured for retail shops, boutiques, and resellers seeking dependable bulk assortments.",
  },
  {
    index: "02",
    tag: "CADENCE",
    accent: "var(--secondary)",
    title: "10-Day Stock Rotation",
    desc: "Curated seasonal arrivals refreshed every 10 days across all core ladies wear categories.",
  },
  {
    index: "03",
    tag: "SHOWROOM DESK",
    accent: "var(--crimson)",
    title: "Direct Showroom Support",
    desc: "Visit One Town, Vijayawada in person, message us on WhatsApp, or chat with our Assistant for queries.",
  },
] as const;

export default function HomeClient() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const line1X = useTransform(scrollYProgress, [0, 1], [0, -44]);
  const line2X = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const copyOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  return (
    <main>
      {/* ═══ FULL-BLEED WEBG-L LIQUID SILK HERO (COMPOSITOR SCROLL) ═══ */}
      <section
        ref={heroRef}
        style={{
          minHeight: "100svh",
          display: "flex",
          alignItems: "flex-end",
          paddingTop: "calc(var(--nav-height) + clamp(36px, 6vw, 72px))",
          paddingBottom: "clamp(56px, 9vw, 108px)",
          overflow: "hidden",
          position: "relative",
          background: "#1c0714",
        }}
      >
        <SilkShaderCanvas />

        <div
          className="section-container"
          style={{ position: "relative", zIndex: 2 }}
        >
          <motion.div
            style={{
              maxWidth: 920,
              display: "flex",
              flexDirection: "column",
              gap: "clamp(16px, 2.2vw, 22px)",
              y: prefersReduced ? 0 : copyY,
              opacity: prefersReduced ? 1 : copyOpacity,
              willChange: "transform, opacity",
            }}
          >
            <h1
              className="h1-hero"
              style={{
                fontSize: "clamp(2.55rem, 8.8vw, 7.6rem)",
                lineHeight: 0.94,
                letterSpacing: "-0.028em",
                color: "#fff9f0",
                textShadow: "0 6px 32px rgba(0, 0, 0, 0.36)",
              }}
            >
              <motion.div style={{ x: prefersReduced ? 0 : line1X, willChange: "transform" }}>
                <MaskedLine immediate delay={0.12}>
                  <span>{t("hero_title_line1")}</span>
                </MaskedLine>
              </motion.div>
              <motion.div style={{ x: prefersReduced ? 0 : line2X, willChange: "transform" }}>
                <MaskedLine immediate delay={0.2}>
                  <span
                    className="text-italic-gold"
                    style={{ color: "var(--secondary-light)" }}
                  >
                    {t("hero_title_line2")}
                  </span>
                </MaskedLine>
              </motion.div>
            </h1>

            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.28, ease: STORE_EASE }}
              style={{
                width: 120,
                height: 1.5,
                background:
                  "linear-gradient(90deg, var(--secondary-light), transparent)",
                transformOrigin: "left center",
              }}
            />

            <RevealBlock immediate delay={0.32} y={14}>
              <p
                style={{
                  maxWidth: 520,
                  fontSize: "clamp(1.02rem, 1.3vw, 1.16rem)",
                  color: "rgba(255, 249, 240, 0.86)",
                  lineHeight: 1.78,
                }}
              >
                {t("hero_subtitle")}
              </p>
            </RevealBlock>
          </motion.div>
        </div>
      </section>

      {/* ═══ HOVERSTAT-STYLE KINETIC ATELIER LEDGER (PURE CSS HOVER, ZERO RE-RENDERS) ═══ */}
      <section
        style={{
          background: "var(--background)",
          paddingBlock: "clamp(56px, 8vw, 96px)",
        }}
      >
        <div className="section-container">
          <div>
            {LEDGER_ROWS.map((row, idx) => (
              <RevealBlock key={row.index} delay={idx * 0.06} y={16}>
                <div className="atelier-row">
                  {/* Animated Accent Index */}
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      aria-hidden="true"
                      className="ledger-accent-bar"
                      style={{ background: row.accent }}
                    />
                    <span
                      className="mono-meta"
                      style={{ color: row.accent, fontWeight: 700 }}
                    >
                      {row.index}
                    </span>
                  </div>

                  {/* Title + Tag */}
                  <div>
                    <p
                      className="mono-meta"
                      style={{
                        color: "var(--muted-light)",
                        fontSize: "0.64rem",
                        marginBottom: 4,
                      }}
                    >
                      {row.tag}
                    </p>
                    <h2
                      className="h3-card atelier-title"
                      style={{ fontSize: "clamp(1.38rem, 2.2vw, 1.85rem)" }}
                    >
                      {row.title}
                    </h2>
                  </div>

                  {/* Concise Copy */}
                  <p
                    style={{
                      fontSize: "0.95rem",
                      color: "var(--muted)",
                      lineHeight: 1.68,
                    }}
                  >
                    {row.desc}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
