"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/LanguageContext";
import SilkShaderCanvas from "./SilkShaderCanvas";
import { MaskedLine, RevealBlock, STORE_EASE } from "@/components/ui/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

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
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const [scrollVal, setScrollVal] = useState(0);
  const [activeRow, setActiveRow] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => setScrollVal(self.progress),
      });

      if (line1Ref.current && line2Ref.current && heroCopyRef.current) {
        gsap.to(line1Ref.current, {
          x: -48,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(line2Ref.current, {
          x: 48,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(heroCopyRef.current, {
          y: 52,
          opacity: 0.18,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <main>
      {/* ═══ FULL-BLEED WEBG-L LIQUID SILK HERO + GSAP SCROLLTRIGGER ═══ */}
      <section
        ref={heroRef}
        style={{
          minHeight: "calc(100svh - var(--nav-height))",
          display: "flex",
          alignItems: "flex-end",
          paddingTop: "clamp(56px, 8vw, 96px)",
          paddingBottom: "clamp(56px, 9vw, 108px)",
          overflow: "hidden",
          position: "relative",
          background: "#1c0714",
        }}
      >
        <SilkShaderCanvas scrollProgress={scrollVal} />

        <div
          className="section-container"
          style={{ position: "relative", zIndex: 2 }}
        >
          <div
            ref={heroCopyRef}
            style={{
              maxWidth: 920,
              display: "flex",
              flexDirection: "column",
              gap: "clamp(16px, 2.2vw, 22px)",
            }}
          >
            <MaskedLine immediate delay={0.05}>
              <p
                className="mono-meta"
                style={{ color: "var(--secondary-light)" }}
              >
                {t("brand_legal")} · One Town, Vijayawada
              </p>
            </MaskedLine>

            <h1
              className="h1-hero"
              style={{
                fontSize: "clamp(3.3rem, 9vw, 7.6rem)",
                lineHeight: 0.94,
                letterSpacing: "-0.028em",
                color: "#fff9f0",
                textShadow: "0 6px 32px rgba(0, 0, 0, 0.36)",
              }}
            >
              <div ref={line1Ref}>
                <MaskedLine immediate delay={0.12}>
                  <span>{t("hero_title_line1")}</span>
                </MaskedLine>
              </div>
              <div ref={line2Ref}>
                <MaskedLine immediate delay={0.2}>
                  <span
                    className="text-italic-gold"
                    style={{ color: "var(--secondary-light)" }}
                  >
                    {t("hero_title_line2")}
                  </span>
                </MaskedLine>
              </div>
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
          </div>
        </div>
      </section>

      {/* ═══ HOVERSTAT-STYLE KINETIC ATELIER LEDGER (NO 3-COLUMN BOXES) ═══ */}
      <section
        style={{
          background: "var(--background)",
          paddingBlock: "clamp(56px, 8vw, 96px)",
        }}
      >
        <div className="section-container">
          <div>
            {LEDGER_ROWS.map((row, idx) => {
              const hovered = activeRow === idx;
              return (
                <RevealBlock key={row.index} delay={idx * 0.06} y={16}>
                  <div
                    className="atelier-row"
                    onMouseEnter={() => setActiveRow(idx)}
                    onMouseLeave={() => setActiveRow(null)}
                  >
                    {/* Animated Accent Index */}
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <motion.span
                        aria-hidden="true"
                        animate={{ width: hovered ? 22 : 10 }}
                        transition={{ duration: 0.28, ease: STORE_EASE }}
                        style={{
                          height: 2,
                          background: row.accent,
                          display: "inline-block",
                        }}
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
                      <motion.h2
                        className="h3-card"
                        animate={{ x: hovered ? 6 : 0 }}
                        transition={{ duration: 0.28, ease: STORE_EASE }}
                        style={{ fontSize: "clamp(1.38rem, 2.2vw, 1.85rem)" }}
                      >
                        {row.title}
                      </motion.h2>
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
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
