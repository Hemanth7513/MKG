"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { t } from "@/lib/i18n";
import { COLLECTIONS } from "@/lib/collections";
import { CountUp, EditorialReveal, MaskedReveal, SPRING_SNAPPY } from "@/lib/motion";
import { ArrowRightIcon } from "@/components/ui/Icons";

export default function AboutClient() {
  const [activeOrderStep, setActiveOrderStep] = useState(0);
  const values = [
    { num: "01", title: t("val1_title"), desc: t("val1_desc") },
    { num: "02", title: t("val2_title"), desc: t("val2_desc") },
    { num: "03", title: t("val3_title"), desc: t("val3_desc") },
  ];

  const orderSteps = [
    { n: "01", title: t("order1_title"), desc: t("order1_desc") },
    { n: "02", title: t("order2_title"), desc: t("order2_desc") },
    { n: "03", title: t("order3_title"), desc: t("order3_desc") },
    { n: "04", title: t("order4_title"), desc: t("order4_desc") },
  ];

  return (
    <main style={{ paddingTop: "clamp(38px, 5vw, 60px)", paddingBottom: "clamp(60px, 8vw, 96px)" }}>
      {/* Header */}
      <section style={{ paddingBottom: "clamp(32px, 5vw, 52px)" }}>
        <div className="section-container">
          <span className="eyebrow" style={{ marginBottom: 12 }}>
            {t("brand_short")} • {t("about_eyebrow")}
          </span>
          <h1 className="h1-hero">
            <MaskedReveal immediate>{t("about_hero_l1")}</MaskedReveal>
            <MaskedReveal immediate delay={0.1}>
              <span className="text-italic-gold">{t("about_hero_l2")}</span>
            </MaskedReveal>
          </h1>
        </div>
      </section>

      {/* Editorial Story */}
      <section style={{ paddingBottom: "clamp(48px, 7vw, 76px)" }}>
        <div className="section-container">
          <div className="split-grid-even" style={{ alignItems: "stretch" }}>
            <EditorialReveal
              immediate
              delay={0.08}
              style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}
            >
              <span className="eyebrow">{t("about_intro_title")}</span>
              <h2 className="h2-section" style={{ fontSize: "clamp(1.7rem, 3.2vw, 2.5rem)" }}>
                {t("brand_legal")}
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "1rem", lineHeight: 1.78 }}>
                {t("about_text")}
              </p>
              <p style={{ color: "var(--muted)", fontSize: "0.96rem", lineHeight: 1.78 }}>
                {t("about_text_2")}
              </p>
              <p
                style={{
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--secondary)",
                }}
              >
                {t("about_monogram_tag")}
              </p>
            </EditorialReveal>

            <EditorialReveal immediate delay={0.14}>
              <div className="editorial-frame">
                <div
                  className="editorial-frame-inner"
                  style={{ aspectRatio: "3 / 4", maxHeight: 540, background: "#f2eee4" }}
                >
                  <Image
                    src="/images/lehanga.png"
                    alt="Traditional bridal and festive lehanga from Mohan Krishna Garments"
                    fill
                    sizes="(max-width: 1024px) 100vw, 44vw"
                    style={{ objectFit: "contain", padding: 14 }}
                  />
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Verified Highlights */}
      <section aria-label={t("highlights_eyebrow")} style={{ paddingBottom: "clamp(48px, 7vw, 76px)" }}>
        <EditorialReveal>
          <div className="highlights-grid">
            <div className="highlight-cell">
              <p className="highlight-value">
                <CountUp value={25} />
                <span className="highlight-suffix">+</span>
              </p>
              <p className="highlight-label">{t("highlight_years_label")}</p>
            </div>
            <div className="highlight-cell">
              <p className="highlight-value">
                <CountUp value={50} />
                <span className="highlight-suffix">+</span>
              </p>
              <p className="highlight-label">{t("highlight_shades_label")}</p>
            </div>
            <div className="highlight-cell">
              <p className="highlight-value">
                <CountUp value={Number(t("highlight_cycle_val")) || 10} />
                <span className="highlight-suffix">{t("highlight_cycle_unit")}</span>
              </p>
              <p className="highlight-label">{t("highlight_cycle_label")}</p>
            </div>
            <div className="highlight-cell">
              <p className="highlight-value">
                <CountUp value={COLLECTIONS.length} />
              </p>
              <p className="highlight-label">{t("highlight_categories_label")}</p>
            </div>
          </div>
        </EditorialReveal>
      </section>

      {/* Core Principles */}
      <section style={{ paddingBottom: "clamp(48px, 7vw, 76px)" }}>
        <div className="section-container">
          <div style={{ marginBottom: 28 }}>
            <span className="eyebrow" style={{ marginBottom: 10 }}>
              {t("about_values_eyebrow")}
            </span>
            <h2 className="h2-section">
              <MaskedReveal>{t("about_values_title")}</MaskedReveal>
            </h2>
          </div>

          <div className="steps-grid-3">
            {values.map((v, idx) => (
              <EditorialReveal key={v.num} delay={idx * 0.06}>
                <article
                  className="surface-card"
                  style={{ padding: "28px 24px", height: "100%", display: "flex", flexDirection: "column", gap: 12 }}
                >
                  <span className="index-num" style={{ color: "var(--secondary)" }}>
                    {v.num}
                  </span>
                  <h3 className="h3-card" style={{ fontSize: "1.55rem" }}>
                    {v.title}
                  </h3>
                  <p style={{ color: "var(--muted)", fontSize: "0.94rem", lineHeight: 1.68 }}>
                    {v.desc}
                  </p>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ordering Process */}
      <section style={{ paddingBottom: "clamp(48px, 7vw, 76px)" }}>
        <div className="section-container">
          <div style={{ marginBottom: 28 }}>
            <span className="eyebrow" style={{ marginBottom: 10 }}>
              {t("order_eyebrow")}
            </span>
            <h2 className="h2-section">
              <MaskedReveal>{t("order_title")}</MaskedReveal>
            </h2>
          </div>

          <div className="steps-grid-4">
            {orderSteps.map((item, idx) => {
              const isCurrent = activeOrderStep === idx;
              return (
                <EditorialReveal key={item.n} delay={idx * 0.05}>
                  <button
                    type="button"
                    onClick={() => setActiveOrderStep(idx)}
                    aria-current={isCurrent ? "step" : undefined}
                    className="surface-card"
                    style={{
                      position: "relative",
                      width: "100%",
                      textAlign: "left",
                      padding: "24px 20px",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                      cursor: "pointer",
                      borderColor: isCurrent ? "var(--secondary)" : undefined,
                      background: isCurrent ? "var(--surface)" : undefined,
                    }}
                  >
                    {isCurrent && (
                      <motion.span
                        layoutId="about-order-step-bar"
                        transition={SPRING_SNAPPY}
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          height: 3,
                          background: "var(--secondary)",
                        }}
                      />
                    )}
                    <span
                      className="index-num"
                      style={{ color: isCurrent ? "var(--primary)" : "var(--secondary)" }}
                    >
                      {item.n}
                    </span>
                    <h3 className="h3-card" style={{ fontSize: "1.25rem" }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.62 }}>
                      {item.desc}
                    </p>
                  </button>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="section-container">
          <EditorialReveal>
            <div
              className="surface-dark"
              style={{
                padding: "clamp(28px, 4.5vw, 48px)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 20,
              }}
            >
              <div>
                <span className="eyebrow eyebrow-light" style={{ marginBottom: 8 }}>
                  {t("about_cta_eyebrow")}
                </span>
                <h2 className="h2-section" style={{ color: "#fdfcf7" }}>
                  {t("about_cta_title")}
                </h2>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/contact" className="btn-editorial btn-gold-light">
                  {t("about_cta_primary")}
                  <ArrowRightIcon size={15} />
                </Link>
                <Link href="/collections" className="btn-editorial btn-outline-light">
                  {t("about_cta_secondary")}
                </Link>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </main>
  );
}
