"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import {
  HairlineRule,
  MaskedLine,
  RevealBlock,
  STORE_EASE,
} from "@/components/ui/MotionPrimitives";

export default function AssistantHelpClient() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
    <main style={{ paddingTop: "clamp(44px, 6vw, 76px)", paddingBottom: "clamp(68px, 8.5vw, 108px)" }}>
      {/* Clean Editorial Opener */}
      <section style={{ paddingBottom: "clamp(36px, 5vw, 56px)" }}>
        <div className="section-container">
          <div style={{ maxWidth: 740, display: "flex", flexDirection: "column", gap: 18 }}>
            <RevealBlock immediate delay={0.02} y={8}>
              <p className="mono-meta" style={{ color: "var(--secondary)" }}>
                English · Telugu · Hindi
              </p>
            </RevealBlock>

            <h1
              className="h1-hero"
              style={{ fontSize: "clamp(2.6rem, 5.6vw, 4.6rem)", lineHeight: 0.98 }}
            >
              <MaskedLine immediate delay={0.08}>
                <span>{t("help_title_l1")}</span>
              </MaskedLine>
              <MaskedLine immediate delay={0.16}>
                <span className="text-italic-gold">{t("help_title_l2")}</span>
              </MaskedLine>
            </h1>

            <HairlineRule width={84} delay={0.2} />

            <RevealBlock immediate delay={0.24} y={12}>
              <p
                style={{
                  maxWidth: 540,
                  color: "var(--muted)",
                  fontSize: "var(--p-size)",
                  lineHeight: 1.72,
                }}
              >
                {t("help_desc")}
              </p>
            </RevealBlock>

            <RevealBlock immediate delay={0.28} y={10}>
              <div>
                <button type="button" onClick={launchChat} className="btn-editorial btn-primary-solid">
                  {t("help_launch")}
                </button>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Hairline FAQ Ledger */}
      <section>
        <div className="section-container">
          <RevealBlock>
            <div style={{ marginBottom: 22 }}>
              <p className="mono-meta" style={{ color: "var(--secondary)", marginBottom: 6 }}>
                {t("help_faq_eyebrow")}
              </p>
              <h2 className="h2-section">{t("help_faq_title")}</h2>
            </div>
          </RevealBlock>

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
                        gap: 16,
                        fontWeight: 600,
                        fontSize: "0.96rem",
                        color: "var(--primary)",
                      }}
                    >
                      <span className="mono-meta" style={{ color: "var(--secondary)" }}>
                        0{idx + 1}
                      </span>
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: expanded ? 45 : 0 }}
                      transition={{ duration: 0.2, ease: STORE_EASE }}
                      style={{
                        color: "var(--secondary)",
                        fontSize: "1.25rem",
                        lineHeight: 1,
                        flexShrink: 0,
                      }}
                    >
                      +
                    </motion.span>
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
                        transition={{ duration: 0.22, ease: STORE_EASE }}
                        style={{ overflow: "hidden" }}
                      >
                        <p
                          style={{
                            padding: "0 24px 20px 60px",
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
    </main>
  );
}
