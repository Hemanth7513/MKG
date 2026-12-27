"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import SilkCanvas from "./SilkCanvas";
import {
  HairlineRule,
  MaskedLine,
  RevealBlock,
  STORE_EASE,
} from "@/components/ui/MotionPrimitives";

const PILLARS = [
  {
    index: "01",
    accent: "var(--teal)",
    title: "Wholesale Only",
    desc: "Exclusively structured for retail shops, boutiques, and resellers seeking dependable bulk assortments.",
  },
  {
    index: "02",
    accent: "var(--secondary)",
    title: "Fresh Stock Rotation",
    desc: "Curated seasonal arrivals refreshed every 10 days across all core ladies wear categories.",
  },
  {
    index: "03",
    accent: "var(--crimson)",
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
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });

  const canvasScale = useTransform(smoothScroll, [0, 1], [1, 1.09]);
  const line1X = useTransform(smoothScroll, [0, 1], [0, -42]);
  const line2X = useTransform(smoothScroll, [0, 1], [0, 42]);
  const contentY = useTransform(smoothScroll, [0, 1], [0, 46]);
  const contentOpacity = useTransform(smoothScroll, [0, 0.85], [1, 0.2]);
  const ruleScaleX = useTransform(smoothScroll, [0, 0.7], [1, 0.45]);

  return (
    <main>
      {/* ═══ SCROLL-SCRUBBED KINETIC SILK HERO (ZERO COLLECTION MEDIA, ZERO EXTRA NAV BUTTONS) ═══ */}
      <section
        ref={heroRef}
        style={{
          minHeight: "calc(100svh - var(--nav-height))",
          display: "flex",
          alignItems: "flex-end",
          paddingTop: "clamp(56px, 8vw, 96px)",
          paddingBottom: "clamp(64px, 10vw, 118px)",
          overflow: "hidden",
          position: "relative",
          background: "#1c0714",
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            scale: canvasScale,
            willChange: "transform",
          }}
        >
          <SilkCanvas />
        </motion.div>

        <div
          className="section-container"
          style={{ position: "relative", zIndex: 2 }}
        >
          <motion.div
            style={{
              y: contentY,
              opacity: contentOpacity,
              maxWidth: 880,
              display: "flex",
              flexDirection: "column",
              gap: "clamp(16px, 2.4vw, 24px)",
            }}
          >
            <MaskedLine immediate delay={0.05}>
              <p
                style={{
                  fontSize: "0.74rem",
                  fontWeight: 600,
                  letterSpacing: "0.26em",
                  textTransform: "uppercase",
                  color: "var(--secondary-light)",
                }}
              >
                {t("brand_legal")}
              </p>
            </MaskedLine>

            <h1
              className="h1-hero"
              style={{
                fontSize: "clamp(3.3rem, 9vw, 7.6rem)",
                lineHeight: 0.92,
                letterSpacing: "-0.03em",
                color: "#fff9f0",
                textShadow: "0 6px 32px rgba(0, 0, 0, 0.34)",
              }}
            >
              <motion.div style={{ x: line1X }}>
                <MaskedLine immediate delay={0.12}>
                  <span>{t("hero_title_line1")}</span>
                </MaskedLine>
              </motion.div>
              <motion.div style={{ x: line2X }}>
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
                scaleX: ruleScaleX,
              }}
            />

            <RevealBlock immediate delay={0.32} y={14}>
              <p
                style={{
                  maxWidth: 520,
                  fontSize: "clamp(1.02rem, 1.3vw, 1.16rem)",
                  color: "rgba(255, 249, 240, 0.85)",
                  lineHeight: 1.78,
                }}
              >
                {t("hero_subtitle")}
              </p>
            </RevealBlock>
          </motion.div>
        </div>
      </section>

      {/* ═══ SUNLIT PEARL IVORY BAND WITH JEWEL-TONE HAIRLINE PILLARS ═══ */}
      <section
        style={{
          background: "var(--background)",
          paddingBlock: "clamp(56px, 8vw, 92px)",
        }}
      >
        <div className="section-container">
          <div className="steps-grid-3" style={{ gap: "clamp(28px, 4.5vw, 52px)" }}>
            {PILLARS.map((pillar, idx) => (
              <RevealBlock key={pillar.index} delay={idx * 0.08} y={18}>
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25, ease: STORE_EASE }}
                  style={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  <HairlineRule
                    delay={idx * 0.08}
                    color={pillar.accent}
                    height={2}
                  />
                  <span
                    className="index-num"
                    style={{
                      color: pillar.accent,
                      fontSize: "0.74rem",
                      marginTop: 10,
                    }}
                  >
                    {pillar.index}
                  </span>
                  <h2 className="h3-card" style={{ fontSize: "1.48rem" }}>
                    {pillar.title}
                  </h2>
                  <p
                    style={{
                      fontSize: "0.94rem",
                      color: "var(--muted)",
                      lineHeight: 1.7,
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
    </main>
  );
}
