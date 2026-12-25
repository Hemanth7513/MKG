"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { COLLECTIONS } from "@/lib/collections";
import { RevealBlock, ParallaxFrame, STORE_EASE } from "@/components/ui/MotionPrimitives";

const PRINCIPLES = [
  {
    num: "01",
    title: "Straightforward Trade",
    line: "Wholesale-only terms with honest pricing built on repeat retail partnerships.",
  },
  {
    num: "02",
    title: "Handpicked Quality",
    line: "Every lot checked for drape, colour consistency, and clean garment finish.",
  },
  {
    num: "03",
    title: "Personal Desk",
    line: "Talk directly with our One Town showroom team whenever your shelves need restocking.",
  },
] as const;

export default function AboutClient() {
  return (
    <main style={{ paddingTop: "clamp(44px, 6vw, 76px)", paddingBottom: "clamp(72px, 9vw, 112px)" }}>
      {/* Editorial Opener: Asymmetric Headline + Parallax Portrait */}
      <section style={{ paddingBottom: "clamp(56px, 7vw, 88px)" }}>
        <div className="section-container">
          <div className="split-grid-even" style={{ alignItems: "center", gap: "clamp(32px, 6vw, 72px)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <RevealBlock immediate delay={0.05} y={20}>
                <h1
                  className="h1-hero"
                  style={{ fontSize: "clamp(2.6rem, 5.4vw, 4.4rem)", lineHeight: 1.02 }}
                >
                  A Legacy of
                  <br />
                  <span className="text-italic-gold">Quiet Trust</span>
                </h1>
              </RevealBlock>

              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.16, ease: STORE_EASE }}
                style={{
                  width: 72,
                  height: 1.5,
                  background: "var(--secondary)",
                  transformOrigin: "left center",
                }}
              />

              <RevealBlock immediate delay={0.2} y={14}>
                <blockquote
                  style={{
                    fontFamily: "var(--display-font)",
                    fontSize: "clamp(1.3rem, 2.2vw, 1.7rem)",
                    fontStyle: "italic",
                    lineHeight: 1.48,
                    color: "var(--primary)",
                    maxWidth: 440,
                    margin: 0,
                  }}
                >
                  &ldquo;Steady craftsmanship, honest trade, and fresh racks every season — from our One Town showroom to yours.&rdquo;
                </blockquote>
              </RevealBlock>

              <RevealBlock immediate delay={0.28} y={10}>
                <p
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                  }}
                >
                  Sri Lakshmi Ganapathi Enterprises • Vijayawada
                </p>
              </RevealBlock>
            </div>

            <ParallaxFrame offset={24}>
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.72, delay: 0.14, ease: STORE_EASE }}
                className="editorial-frame"
              >
                <div className="editorial-frame-inner" style={{ aspectRatio: "4 / 5", maxHeight: 500 }}>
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

      {/* Open Hairline Numbers (No Boxed Grid) */}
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
                  50<span style={{ color: "var(--secondary)" }}>+</span>
                </p>
                <p style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)", marginTop: 10 }}>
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
                  10 <span style={{ fontSize: "0.52em", color: "var(--secondary)" }}>Days</span>
                </p>
                <p style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)", marginTop: 10 }}>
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
                  {COLLECTIONS.length}
                </p>
                <p style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)", marginTop: 10 }}>
                  Core Categories
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Open Editorial Columns (No Boxed Cards, Tight One-Liners) */}
      <section style={{ paddingTop: "clamp(36px, 5vw, 60px)" }}>
        <div className="section-container">
          <div className="steps-grid-3" style={{ gap: "clamp(28px, 4vw, 48px)" }}>
            {PRINCIPLES.map((item, idx) => (
              <RevealBlock key={item.num} delay={idx * 0.08} y={18}>
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.24, ease: STORE_EASE }}
                  style={{
                    borderTop: "1.5px solid var(--secondary)",
                    paddingTop: 20,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <span className="index-num" style={{ color: "var(--secondary)" }}>
                    {item.num}
                  </span>
                  <h2 className="h3-card" style={{ fontSize: "1.5rem" }}>
                    {item.title}
                  </h2>
                  <p style={{ color: "var(--muted)", fontSize: "0.94rem", lineHeight: 1.66 }}>
                    {item.line}
                  </p>
                </motion.div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
