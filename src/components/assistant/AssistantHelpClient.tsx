"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { t } from "@/lib/i18n";
import { EditorialReveal, MaskedReveal } from "@/lib/motion";
import { BUSINESS, toTelHref } from "@/lib/business";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export default function AssistantHelpClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const steps = [
    { num: "01", title: t("help_step1_title"), desc: t("help_step1_desc") },
    { num: "02", title: t("help_step2_title"), desc: t("help_step2_desc") },
    { num: "03", title: t("help_step3_title"), desc: t("help_step3_desc") },
  ];

  const faqs = [
    { q: t("help_faq1_q"), a: t("help_faq1_a") },
    { q: t("help_faq2_q"), a: t("help_faq2_a") },
    { q: t("help_faq3_q"), a: t("help_faq3_a") },
    { q: t("help_faq4_q"), a: t("help_faq4_a") },
    { q: t("help_faq5_q"), a: t("help_faq5_a") },
  ];

  const launchChat = () => {
    window.dispatchEvent(new Event("mkg-open-chat"));
  };

  return (
    <main style={{ paddingTop: "clamp(38px, 5vw, 60px)", paddingBottom: "clamp(60px, 8vw, 96px)" }}>
      <section style={{ paddingBottom: "clamp(32px, 5vw, 52px)" }}>
        <div className="section-container">
          <span className="eyebrow" style={{ marginBottom: 12 }}>
            {t("help_eyebrow")}
          </span>
          <h1 className="h1-hero">
            <MaskedReveal immediate>{t("help_title_l1")}</MaskedReveal>
            <MaskedReveal immediate delay={0.1}>
              <span className="text-italic-gold">{t("help_title_l2")}</span>
            </MaskedReveal>
          </h1>
          <p
            style={{
              marginTop: 16,
              maxWidth: 560,
              color: "var(--muted)",
              fontSize: "var(--p-size)",
              lineHeight: 1.7,
            }}
          >
            {t("help_desc")}
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 22 }}>
            <button type="button" onClick={launchChat} className="btn-editorial btn-primary-solid">
              {t("help_launch")}
            </button>
            <Link href="/collections" className="btn-editorial btn-outline">
              {t("hero_cta")}
            </Link>
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: "clamp(44px, 6vw, 72px)" }}>
        <div className="section-container">
          <EditorialReveal immediate delay={0.08}>
            <div className="surface-dark" style={{ padding: "clamp(28px, 4.5vw, 50px)" }}>
              <span className="eyebrow eyebrow-light" style={{ marginBottom: 14 }}>
                {t("help_steps_eyebrow")}
              </span>
              <div className="steps-grid-3">
                {steps.map((s) => (
                  <div key={s.num} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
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
                      {s.num}
                    </span>
                    <h2 style={{ fontFamily: "var(--display-font)", fontSize: "1.4rem", fontWeight: 600, color: "#fdfcf7" }}>
                      {s.title}
                    </h2>
                    <p style={{ fontSize: "0.9rem", color: "rgba(253,252,247,0.76)", lineHeight: 1.65 }}>
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      <section style={{ paddingBottom: "clamp(44px, 6vw, 72px)" }}>
        <div className="section-container">
          <div style={{ marginBottom: 24 }}>
            <span className="eyebrow" style={{ marginBottom: 10 }}>
              {t("help_faq_eyebrow")}
            </span>
            <h2 className="h2-section">
              <MaskedReveal>{t("help_faq_title")}</MaskedReveal>
            </h2>
          </div>

          <div className="surface-card" style={{ overflow: "hidden" }}>
            {faqs.map((faq, idx) => {
              const expanded = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;
              return (
                <div
                  key={faq.q}
                  style={{
                    borderBottom:
                      idx === faqs.length - 1 ? "none" : "1px solid var(--border-subtle)",
                  }}
                >
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(expanded ? null : idx)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      background: "transparent",
                      border: "none",
                      padding: "20px 24px",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 16,
                    }}
                  >
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        fontWeight: 600,
                        fontSize: "0.96rem",
                        color: "var(--primary)",
                      }}
                    >
                      <span className="index-num">0{idx + 1}</span>
                      {faq.q}
                    </span>
                    <span style={{ color: "var(--secondary)", fontSize: "1.2rem", flexShrink: 0 }}>
                      {expanded ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        style={{ overflow: "hidden" }}
                      >
                        <p
                          style={{
                            padding: "0 24px 20px 54px",
                            color: "var(--muted)",
                            fontSize: "0.92rem",
                            lineHeight: 1.68,
                          }}
                        >
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <div className="section-container">
          <div className="steps-grid-3">
            <a
              href={toTelHref(BUSINESS.primaryPhoneDigits)}
              className="surface-dark"
              style={{ padding: "22px 24px", textDecoration: "none", color: "#fdfcf7" }}
            >
              <p style={{ fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--secondary-light)" }}>
                {t("footer_desk")}
              </p>
              <p style={{ fontWeight: 700, fontSize: "1.05rem", marginTop: 4 }}>+91 94903 35556</p>
              <p style={{ fontSize: "0.8rem", color: "rgba(253,252,247,0.72)", marginTop: 2 }}>
                K. Krishna Kishore
              </p>
            </a>
            <a
              href={buildWhatsAppUrl(buildGeneralEnquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card"
              style={{ padding: "22px 24px", textDecoration: "none", color: "var(--foreground)" }}
            >
              <p style={{ fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--secondary)" }}>
                WhatsApp
              </p>
              <p style={{ fontWeight: 700, fontSize: "1.05rem", color: "var(--primary)", marginTop: 4 }}>
                +91 94903 35556
              </p>
              <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: 2 }}>
                {t("hero_whatsapp")}
              </p>
            </a>
            <a
              href={`mailto:${BUSINESS.email}`}
              className="surface-card"
              style={{ padding: "22px 24px", textDecoration: "none", color: "var(--foreground)" }}
            >
              <p style={{ fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--secondary)" }}>
                Email
              </p>
              <p style={{ fontWeight: 700, fontSize: "1rem", color: "var(--primary)", marginTop: 4, overflowWrap: "anywhere" }}>
                {BUSINESS.email}
              </p>
              <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: 2 }}>
                {BUSINESS.brandName}
              </p>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
