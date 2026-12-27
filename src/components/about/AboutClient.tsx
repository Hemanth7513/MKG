"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { COLLECTIONS } from "@/lib/collections";
import {
  AnimatedStat,
  HairlineRule,
  MaskedLine,
  ParallaxFrame,
  RevealBlock,
  STORE_EASE,
} from "@/components/ui/MotionPrimitives";

const BROADSHEET_NOTES = [
  {
    num: "01",
    tag: "DIRECT TRADE",
    accent: "var(--teal)",
    title: "Straightforward Trade",
    line: "Wholesale-only terms with honest pricing built on repeat retail partnerships.",
  },
  {
    num: "02",
    tag: "CURATION",
    accent: "var(--secondary)",
    title: "Handpicked Quality",
    line: "Every lot checked for drape, colour consistency, and clean garment finish.",
  },
  {
    num: "03",
    tag: "SHOWROOM DESK",
    accent: "var(--crimson)",
    title: "Personal Desk",
    line: "Talk directly with our One Town showroom team whenever your shelves need restocking.",
  },
] as const;

export default function AboutClient() {
  return (
    <main style={{ paddingTop: "clamp(44px, 6vw, 76px)", paddingBottom: "clamp(72px, 9vw, 112px)" }}>
      {/* Editorial Opener: Asymmetric Headline + Luminous Parallax Portrait */}
      <section style={{ paddingBottom: "clamp(56px, 7vw, 88px)" }}>
        <div className="section-container">
          <div className="split-grid-even" style={{ alignItems: "center", gap: "clamp(32px, 6vw, 72px)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <h1
                className="h1-hero"
                style={{ fontSize: "clamp(2.6rem, 5.4vw, 4.5rem)", lineHeight: 1.02 }}
              >
                <MaskedLine immediate delay={0.05}>
                  <span>A Legacy of</span>
                </MaskedLine>
                <MaskedLine immediate delay={0.13}>
                  <span className="text-italic-gold">Quiet Trust</span>
                </MaskedLine>
              </h1>

              <HairlineRule width={72} delay={0.16} />

              <RevealBlock immediate delay={0.2} y={14}>
                <blockquote
                  style={{
                    fontFamily: "var(--display-font)",
                    fontSize: "clamp(1.28rem, 2.2vw, 1.68rem)",
                    fontStyle: "italic",
                    lineHeight: 1.5,
                    color: "var(--primary)",
                    maxWidth: 440,
                    margin: 0,
                  }}
                >
                  &ldquo;Steady craftsmanship, honest trade, and fresh racks every season — from our One Town showroom to yours.&rdquo;
                </blockquote>
              </RevealBlock>

              <RevealBlock immediate delay={0.28} y={10}>
                <p className="mono-meta" style={{ color: "var(--muted)" }}>
                  Sri Lakshmi Ganapathi Enterprises · Vijayawada
                </p>
              </RevealBlock>
            </div>

            <ParallaxFrame offset={24}>
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.72, delay: 0.14, ease: STORE_EASE }}
                className="luminous-frame"
                style={{ padding: 2 }}
              >
                <div
                  className="editorial-frame-inner"
                  style={{ aspectRatio: "4 / 5", maxHeight: 500, position: "relative", zIndex: 1 }}
                >
                  <Image
                    src="/images/lehanga.png"
                    alt="Festive lehanga from Mohan Krishna Garments"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 44vw"
                    style={{ objectFit: "cover", objectPosition: "top center" }}
                  />
                </div>
              </motion.div>
            </ParallaxFrame>
          </div>
        </div>
      </section>

      {/* Open Hairline Numbers */}
      <section style={{ paddingBlock: "clamp(36px, 5vw, 56px)" }}>
        <div className="section-container">
          <RevealBlock>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "clamp(24px, 4vw, 40px)",
                borderTop: "1px solid var(--border)",
                borderBottom: "1px solid var(--border)",
                paddingBlock: "clamp(28px, 4vw, 44px)",
                textAlign: "center",
              }}
            >
              <div>
                <p
                  style={{
                    fontFamily: "var(--display-font)",
                    fontSize: "clamp(2.4rem, 4.4vw, 3.6rem)",
                    fontStyle: "italic",
                    fontWeight: 600,
                    color: "var(--primary)",
                    lineHeight: 1,
                  }}
                >
                  <AnimatedStat value={50} /><span style={{ color: "var(--secondary)" }}>+</span>
                </p>
                <p className="mono-meta" style={{ color: "var(--muted)", marginTop: 10 }}>
                  Legging Shades
                </p>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "var(--display-font)",
                    fontSize: "clamp(2.4rem, 4.4vw, 3.6rem)",
                    fontStyle: "italic",
                    fontWeight: 600,
                    color: "var(--primary)",
                    lineHeight: 1,
                  }}
                >
                  <AnimatedStat value={10} /> <span style={{ fontSize: "0.52em", color: "var(--secondary)" }}>Days</span>
                </p>
                <p className="mono-meta" style={{ color: "var(--muted)", marginTop: 10 }}>
                  Fresh Stock Cycle
                </p>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "var(--display-font)",
                    fontSize: "clamp(2.4rem, 4.4vw, 3.6rem)",
                    fontStyle: "italic",
                    fontWeight: 600,
                    color: "var(--primary)",
                    lineHeight: 1,
                  }}
                >
                  <AnimatedStat value={COLLECTIONS.length} />
                </p>
                <p className="mono-meta" style={{ color: "var(--muted)", marginTop: 10 }}>
                  Core Categories
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Broadsheet Asymmetric Ledger (Replaces 3 Symmetrical Columns) */}
      <section style={{ paddingTop: "clamp(32px, 5vw, 56px)" }}>
        <div className="section-container">
          {BROADSHEET_NOTES.map((item, idx) => (
            <RevealBlock key={item.num} delay={idx * 0.06} y={16}>
              <div className="atelier-row">
                <span className="mono-meta" style={{ color: item.accent, fontWeight: 700 }}>
                  {item.num}
                </span>
                <div>
                  <p className="mono-meta" style={{ color: "var(--muted-light)", fontSize: "0.62rem", marginBottom: 4 }}>
                    {item.tag}
                  </p>
                  <h2 className="h3-card" style={{ fontSize: "1.45rem" }}>
                    {item.title}
                  </h2>
                </div>
                <p style={{ color: "var(--muted)", fontSize: "0.94rem", lineHeight: 1.68 }}>
                  {item.line}
                </p>
              </div>
            </RevealBlock>
          ))}
        </div>
      </section>
    </main>
  );
}
