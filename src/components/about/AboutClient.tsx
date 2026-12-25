"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageContext";
import { COLLECTIONS } from "@/lib/collections";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { RevealBlock, ParallaxFrame } from "@/components/ui/MotionPrimitives";

export default function AboutClient() {
  const { t } = useLanguage();

  const values = [
    { num: "01", title: t("val1_title"), desc: t("val1_desc") },
    { num: "02", title: t("val2_title"), desc: t("val2_desc") },
    { num: "03", title: t("val3_title"), desc: t("val3_desc") },
  ];

  const standards = [
    { n: "01", title: t("step1_title"), desc: t("step1_desc") },
    { n: "02", title: t("step2_title"), desc: t("step2_desc") },
    { n: "03", title: t("step3_title"), desc: t("step3_desc") },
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
          <RevealBlock immediate y={18}>
            <span className="eyebrow" style={{ marginBottom: 12 }}>
              {t("brand_short")} • {t("about_eyebrow")}
            </span>
            <h1 className="h1-hero">
              {t("about_hero_l1")}
              <br />
              <span className="text-italic-gold">{t("about_hero_l2")}</span>
            </h1>
          </RevealBlock>
        </div>
      </section>

      {/* Editorial Story */}
      <section style={{ paddingBottom: "clamp(48px, 7vw, 76px)" }}>
        <div className="section-container">
          <div className="split-grid-even" style={{ alignItems: "stretch" }}>
            <RevealBlock style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}>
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
            </RevealBlock>

            <ParallaxFrame offset={24}>
              <div className="editorial-frame">
              <div className="editorial-frame-inner" style={{ aspectRatio: "4 / 5", maxHeight: 520 }}>
                <Image
                  src="/images/lehanga.png"
                  alt="Traditional bridal and festive lehanga from Mohan Krishna Garments"
                  fill
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  style={{ objectFit: "cover", objectPosition: "top center" }}
                />
                <div
                  style={{
                    position: "absolute",
                    insetInline: 0,
                    bottom: 0,
                    padding: "32px 20px 18px",
                    background:
                      "linear-gradient(to top, rgba(6, 33, 28, 0.88) 0%, transparent 100%)",
                    color: "#fdfcf7",
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 600,
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      color: "var(--secondary-light)",
                      marginBottom: 4,
                    }}
                  >
                    {t("about_monogram_tag")}
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "rgba(253,252,247,0.88)", lineHeight: 1.55 }}>
                    {t("about_monogram_desc")}
                  </p>
                </div>
              </div>
              </div>
            </ParallaxFrame>
          </div>
        </div>
      </section>

      {/* Verified Highlights */}
      <section aria-label={t("highlights_eyebrow")} style={{ paddingBottom: "clamp(48px, 7vw, 76px)" }}>
        <div className="highlights-grid">
          <div className="highlight-cell">
            <p className="highlight-value">
              25<span className="highlight-suffix">+</span>
            </p>
            <p className="highlight-label">{t("highlight_years_label")}</p>
          </div>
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
      <section style={{ paddingBottom: "clamp(48px, 7vw, 76px)" }}>
        <div className="section-container">
          <div style={{ marginBottom: 28 }}>
            <span className="eyebrow" style={{ marginBottom: 10 }}>
              {t("about_values_eyebrow")}
            </span>
            <h2 className="h2-section">{t("about_values_title")}</h2>
          </div>

          <div className="steps-grid-3">
            {values.map((v) => (
              <article
                key={v.num}
                className="surface-card"
                style={{ padding: "28px 24px", display: "flex", flexDirection: "column", gap: 12 }}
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
            ))}
          </div>
        </div>
      </section>

      {/* Wholesale Standards */}
      <section style={{ paddingBottom: "clamp(48px, 7vw, 76px)" }}>
        <div className="section-container">
          <div className="surface-dark" style={{ padding: "clamp(32px, 5vw, 56px)" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                flexWrap: "wrap",
                gap: 20,
                paddingBottom: 26,
                marginBottom: 26,
                borderBottom: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              <div>
                <span className="eyebrow eyebrow-light" style={{ marginBottom: 10 }}>
                  {t("advantages_eyebrow")}
                </span>
                <h2 className="h2-section" style={{ color: "#fdfcf7" }}>
                  {t("advantages_title")}
                </h2>
              </div>
              <p style={{ maxWidth: 420, fontSize: "0.94rem", color: "rgba(253,252,247,0.78)", lineHeight: 1.65 }}>
                {t("advantages_sub")}
              </p>
            </div>

            <div className="steps-grid-3">
              {standards.map((step) => (
                <div key={step.n} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span
                    className="tabular-nums"
                    style={{
                      fontFamily: "var(--display-font)",
                      fontSize: "2.1rem",
                      fontStyle: "italic",
                      color: "var(--secondary-light)",
                      lineHeight: 1,
                    }}
                  >
                    {step.n}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--display-font)",
                      fontSize: "1.4rem",
                      fontWeight: 600,
                      color: "#fdfcf7",
                    }}
                  >
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "rgba(253,252,247,0.76)", lineHeight: 1.66 }}>
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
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
            <h2 className="h2-section">{t("order_title")}</h2>
          </div>

          <div className="steps-grid-4">
            {orderSteps.map((item) => (
              <div
                key={item.n}
                className="surface-card"
                style={{ padding: "24px 20px", display: "flex", flexDirection: "column", gap: 8 }}
              >
                <span className="index-num" style={{ color: "var(--secondary)" }}>
                  {item.n}
                </span>
                <h3 className="h3-card" style={{ fontSize: "1.25rem" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.62 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="section-container">
          <div
            className="surface-card"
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
              <span className="eyebrow" style={{ marginBottom: 8 }}>
                {t("about_cta_eyebrow")}
              </span>
              <h2 className="h2-section">{t("about_cta_title")}</h2>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/contact" className="btn-editorial btn-primary-solid">
                {t("about_cta_primary")}
                <ArrowRightIcon size={15} />
              </Link>
              <Link href="/collections" className="btn-editorial btn-outline">
                {t("about_cta_secondary")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
