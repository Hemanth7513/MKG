"use client";

import React from "react";
import { COLLECTIONS } from "@/lib/collections";
import {
  AnimatedStat,
  HairlineRule,
  MaskedLine,
  RevealBlock,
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
    <main style={{ paddingTop: "clamp(48px, 7vw, 88px)", paddingBottom: "clamp(72px, 9vw, 112px)" }}>
      {/* Editorial Opener (Pure Typography, No Collection Photo) */}
      <section style={{ paddingBottom: "clamp(44px, 6vw, 72px)" }}>
        <div className="section-container">
          <div style={{ maxWidth: 820, display: "flex", flexDirection: "column", gap: 24 }}>
            <RevealBlock immediate delay={0.02} y={8}>
              <p className="mono-meta" style={{ color: "var(--secondary)" }}>
                One Town, Vijayawada
              </p>
            </RevealBlock>

            <h1
              className="h1-hero"
              style={{ fontSize: "clamp(2.8rem, 6.2vw, 5rem)", lineHeight: 0.98 }}
            >
              <MaskedLine immediate delay={0.06}>
                <span>A Legacy of</span>
              </MaskedLine>
              <MaskedLine immediate delay={0.14}>
                <span className="text-italic-gold">Quiet Trust</span>
              </MaskedLine>
            </h1>

            <HairlineRule width={88} delay={0.18} />

            <RevealBlock immediate delay={0.22} y={14}>
              <blockquote
                style={{
                  fontFamily: "var(--display-font)",
                  fontSize: "clamp(1.32rem, 2.3vw, 1.78rem)",
                  fontStyle: "italic",
                  lineHeight: 1.5,
                  color: "var(--primary)",
                  maxWidth: 620,
                  margin: 0,
                }}
              >
                &ldquo;Steady craftsmanship, honest trade, and fresh racks every season — from our One Town showroom to yours.&rdquo;
              </blockquote>
            </RevealBlock>

            <RevealBlock immediate delay={0.28} y={10}>
              <p className="mono-meta" style={{ color: "var(--muted)" }}>
                Sri Lakshmi Ganapathi Enterprises
              </p>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Open Hairline Numbers */}
      <section style={{ paddingBlock: "clamp(32px, 5vw, 52px)" }}>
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

      {/* Broadsheet Asymmetric Ledger */}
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
