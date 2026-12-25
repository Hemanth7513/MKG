"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import { COLLECTIONS } from "@/lib/collections";
import { RevealBlock, ParallaxFrame, STORE_EASE } from "@/components/ui/MotionPrimitives";

export default function AboutClient() {
  const { t } = useLanguage();

  const values = [
    { num: "01", title: t("val1_title"), desc: t("val1_desc") },
    { num: "02", title: t("val2_title"), desc: t("val2_desc") },
    { num: "03", title: t("val3_title"), desc: t("val3_desc") },
  ];

  return (
    <main style={{ paddingTop: "clamp(38px, 5vw, 60px)", paddingBottom: "clamp(64px, 8vw, 100px)" }}>
      {/* Header */}
      <section style={{ paddingBottom: "clamp(28px, 4vw, 44px)" }}>
        <div className="section-container">
          <RevealBlock immediate y={18}>
            <h1 className="h1-hero">
              {t("about_hero_l1")}
              <br />
              <span className="text-italic-gold">{t("about_hero_l2")}</span>
            </h1>
          </RevealBlock>
        </div>
      </section>

      {/* Editorial Story */}
      <section style={{ paddingBottom: "clamp(48px, 6vw, 72px)" }}>
        <div className="section-container">
          <div className="split-grid-even" style={{ alignItems: "stretch" }}>
            <RevealBlock style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}>
              <h2 className="h2-section" style={{ fontSize: "clamp(1.7rem, 3.2vw, 2.5rem)" }}>
                {t("brand_legal")}
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "1rem", lineHeight: 1.78 }}>
                {t("about_text")}
              </p>
              <p style={{ color: "var(--muted)", fontSize: "0.96rem", lineHeight: 1.78 }}>
                {t("about_text_2")}
              </p>
            </RevealBlock>

            <ParallaxFrame offset={20}>
              <div className="editorial-frame">
                <div className="editorial-frame-inner" style={{ aspectRatio: "4 / 5", maxHeight: 480 }}>
                  <Image
                    src="/images/lehanga.png"
                    alt="Bridal and festive lehanga from Mohan Krishna Garments"
                    fill
                    sizes="(max-width: 1024px) 100vw, 44vw"
                    style={{ objectFit: "cover", objectPosition: "top center" }}
                  />
                </div>
              </div>
            </ParallaxFrame>
          </div>
        </div>
      </section>

      {/* Key Facts */}
      <section aria-label={t("highlights_eyebrow")} style={{ paddingBottom: "clamp(48px, 6vw, 72px)" }}>
        <div className="highlights-grid">
          <div className="highlight-cell">
            <p className="highlight-value">
              50<span className="highlight-suffix">+</span>
            </p>
            <p className="highlight-label">{t("highlight_shades_label")}</p>
          </div>
          <div className="highlight-cell">
            <p className="highlight-value">
              {t("highlight_cycle_val")}
              <span className="highlight-suffix">{t("highlight_cycle_unit")}</span>
            </p>
            <p className="highlight-label">{t("highlight_cycle_label")}</p>
          </div>
          <div className="highlight-cell">
            <p className="highlight-value">{COLLECTIONS.length}</p>
            <p className="highlight-label">{t("highlight_categories_label")}</p>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section>
        <div className="section-container">
          <RevealBlock>
            <div style={{ marginBottom: 24 }}>
              <h2 className="h2-section">{t("about_values_title")}</h2>
            </div>
          </RevealBlock>

          <div className="steps-grid-3">
            {values.map((v, idx) => (
              <RevealBlock key={v.num} delay={idx * 0.06} y={18}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: STORE_EASE }}
                  className="surface-card"
                  style={{ height: "100%", padding: "28px 24px", display: "flex", flexDirection: "column", gap: 12 }}
                >
                  <span className="index-num" style={{ color: "var(--secondary)" }}>
                    {v.num}
                  </span>
                  <h3 className="h3-card" style={{ fontSize: "1.5rem" }}>
                    {v.title}
                  </h3>
                  <p style={{ color: "var(--muted)", fontSize: "0.94rem", lineHeight: 1.68 }}>
                    {v.desc}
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
