"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { COLLECTIONS } from "@/lib/collections";
import {
  AnimatedStat,
  HairlineRule,
  MaskedLine,
  RevealBlock,
  STORE_EASE,
} from "@/components/ui/MotionPrimitives";

interface SilkDyeSwatch {
  id: string;
  label: string;
  primary: string;
  secondary: string;
  tint: string;
  soft: string;
}

const SILK_DYE_SWATCHES: readonly SilkDyeSwatch[] = [
  {
    id: "peacock",
    label: "Peacock Teal",
    primary: "#0f5e63",
    secondary: "#8e1b35",
    tint: "rgba(15, 94, 99, 0.2)",
    soft: "rgba(15, 94, 99, 0.06)",
  },
  {
    id: "rani",
    label: "Rani Rose",
    primary: "#9e1f54",
    secondary: "#b58124",
    tint: "rgba(158, 31, 84, 0.18)",
    soft: "rgba(158, 31, 84, 0.05)",
  },
  {
    id: "haldi",
    label: "Haldi Gold",
    primary: "#b58124",
    secondary: "#0f5e63",
    tint: "rgba(181, 129, 36, 0.2)",
    soft: "rgba(181, 129, 36, 0.06)",
  },
  {
    id: "crimson",
    label: "Sindoor Crimson",
    primary: "#8e1b35",
    secondary: "#44122b",
    tint: "rgba(142, 27, 53, 0.2)",
    soft: "rgba(142, 27, 53, 0.06)",
  },
  {
    id: "plum",
    label: "Royal Plum",
    primary: "#44122b",
    secondary: "#0f5e63",
    tint: "rgba(68, 18, 43, 0.18)",
    soft: "rgba(68, 18, 43, 0.05)",
  },
  {
    id: "emerald",
    label: "Emerald Leaf",
    primary: "#16614a",
    secondary: "#b58124",
    tint: "rgba(22, 97, 74, 0.18)",
    soft: "rgba(22, 97, 74, 0.05)",
  },
];

const BROADSHEET_NOTES = [
  {
    num: "01",
    tag: "DIRECT TRADE",
    accent: "var(--teal)",
    wash: "rgba(15, 94, 99, 0.09)",
    title: "Straightforward Trade",
    line: "Wholesale-only terms with honest pricing built on repeat retail partnerships.",
  },
  {
    num: "02",
    tag: "CURATION",
    accent: "var(--secondary)",
    wash: "rgba(181, 129, 36, 0.11)",
    title: "Handpicked Quality",
    line: "Every lot checked for drape, colour consistency, and clean garment finish.",
  },
  {
    num: "03",
    tag: "SHOWROOM DESK",
    accent: "var(--crimson)",
    wash: "rgba(142, 27, 53, 0.09)",
    title: "Personal Desk",
    line: "Talk directly with our One Town showroom team whenever your shelves need restocking.",
  },
] as const;

export default function AboutClient() {
  const prefersReducedMotion = useReducedMotion();
  const pageRef = useRef<HTMLElement>(null);
  const causticRef = useRef<HTMLDivElement>(null);
  const pointerRafRef = useRef<number>(0);
  const [activeSwatch, setActiveSwatch] = useState<SilkDyeSwatch>(SILK_DYE_SWATCHES[0]);

  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 28,
    restDelta: 0.001,
  });

  const orbATranslateY = useTransform(smoothProgress, [0, 1], [-24, 140]);
  const orbBTranslateY = useTransform(smoothProgress, [0, 1], [36, -110]);
  const threadShiftY = useTransform(smoothProgress, [0, 1], [-18, 84]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !causticRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    if (pointerRafRef.current) return;
    pointerRafRef.current = requestAnimationFrame(() => {
      pointerRafRef.current = 0;
      if (!causticRef.current) return;
      causticRef.current.style.setProperty("--lx", `${x.toFixed(1)}%`);
      causticRef.current.style.setProperty("--ly", `${y.toFixed(1)}%`);
      causticRef.current.style.opacity = "1";
    });
  };

  return (
    <main
      ref={pageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        if (causticRef.current) causticRef.current.style.opacity = "0";
      }}
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#faf6ef",
        paddingTop: "clamp(48px, 7vw, 88px)",
        paddingBottom: "clamp(72px, 9vw, 112px)",
      }}
    >
      {/* ─── AWWWARDS / VENGEANCE-INSPIRED TEXTILE AURORA & LOOM WEAVE (ZERO BLUR FILTER PASSES) ─── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        {/* Subtle Architectural Woven Warp & Weft Micro-Pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(68, 18, 43, 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(181, 129, 36, 0.038) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: "radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%)",
          }}
        />

        {/* Fluid Silk Aurora Wash A (Smooth Multi-Stop Gradient, GPU Transform Only) */}
        <motion.div
          style={{
            position: "absolute",
            top: "-12%",
            right: "-10%",
            width: "min(760px, 95vw)",
            height: "min(760px, 95vw)",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${activeSwatch.tint} 0%, ${activeSwatch.soft} 42%, transparent 70%)`,
            y: prefersReducedMotion ? 0 : orbATranslateY,
            willChange: "transform",
            transition: "background 0.55s ease",
          }}
        />

        {/* Fluid Silk Aurora Wash B */}
        <motion.div
          style={{
            position: "absolute",
            top: "32%",
            left: "-12%",
            width: "min(700px, 90vw)",
            height: "min(700px, 90vw)",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(142, 27, 53, 0.14) 0%, rgba(181, 129, 36, 0.07) 44%, transparent 72%)",
            y: prefersReducedMotion ? 0 : orbBTranslateY,
            willChange: "transform",
          }}
        />

        {/* Ambient Lower Gold Shimmer */}
        <div
          style={{
            position: "absolute",
            bottom: "-10%",
            right: "8%",
            width: "min(620px, 85vw)",
            height: "min(520px, 72vw)",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(181, 129, 36, 0.13) 0%, rgba(181, 129, 36, 0.04) 45%, transparent 70%)",
          }}
        />

        {/* Pointer-Linked Champagne Silk Caustic Light (Zero React Re-renders) */}
        <div
          ref={causticRef}
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0,
            transition: "opacity 0.4s ease",
            background: `radial-gradient(460px circle at var(--lx, 50%) var(--ly, 26%), ${activeSwatch.tint}, rgba(236, 197, 114, 0.1) 42%, transparent 74%)`,
          }}
        />

        {/* Continuous Zari Loom Thread Curves */}
        <motion.svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            opacity: 0.42,
            y: prefersReducedMotion ? 0 : threadShiftY,
            willChange: "transform",
          }}
        >
          <path
            d="M-60,210 C280,120 520,340 890,220 C1180,125 1340,260 1510,190"
            fill="none"
            stroke={activeSwatch.primary}
            strokeOpacity="0.22"
            strokeWidth="1.4"
          />
          <path
            d="M-60,520 C320,620 660,410 1020,560 C1240,650 1390,520 1510,590"
            fill="none"
            stroke="#b58124"
            strokeOpacity="0.28"
            strokeWidth="1.3"
          />
          <path
            d="M-40,760 C380,680 780,820 1160,720 C1340,670 1420,740 1510,710"
            fill="none"
            stroke={activeSwatch.secondary}
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
        </motion.svg>
      </div>

      {/* Editorial Opener */}
      <section style={{ position: "relative", zIndex: 2, paddingBottom: "clamp(36px, 5vw, 56px)" }}>
        <div className="section-container">
          <div style={{ maxWidth: 840, display: "flex", flexDirection: "column", gap: 22 }}>
            <RevealBlock immediate delay={0.02} y={8}>
              <p className="mono-meta" style={{ color: activeSwatch.primary, fontWeight: 700, transition: "color 0.4s ease" }}>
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

            <HairlineRule width={92} delay={0.18} />

            {/* Frosted Liquid Glass Quote Prism */}
            <RevealBlock immediate delay={0.22} y={14}>
              <div
                className="legacy-glass-card"
                style={{
                  borderRadius: "var(--radius-md)",
                  padding: "clamp(20px, 3vw, 28px)",
                  borderLeft: `3.5px solid ${activeSwatch.primary}`,
                  maxWidth: 680,
                }}
              >
                <blockquote
                  style={{
                    fontFamily: "var(--display-font)",
                    fontSize: "clamp(1.26rem, 2.2vw, 1.7rem)",
                    fontStyle: "italic",
                    lineHeight: 1.5,
                    color: "var(--primary)",
                    margin: 0,
                  }}
                >
                  &ldquo;Steady craftsmanship, honest trade, and fresh racks every season — from our One Town showroom to yours.&rdquo;
                </blockquote>
                <p className="mono-meta" style={{ color: "var(--muted)", marginTop: 14 }}>
                  Sri Lakshmi Ganapathi Enterprises
                </p>
              </div>
            </RevealBlock>

            {/* Interactive 50+ Silk Dye Swatch Ribbon */}
            <RevealBlock immediate delay={0.28} y={10}>
              <div
                className="legacy-glass-card"
                style={{
                  borderRadius: "var(--radius-md)",
                  padding: "14px 18px",
                  maxWidth: 680,
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 14,
                }}
              >
                <div>
                  <p className="mono-meta" style={{ color: "var(--secondary)", fontSize: "0.66rem" }}>
                    Couture Dye Spectrum
                  </p>
                  <p
                    style={{
                      fontSize: "0.88rem",
                      fontWeight: 600,
                      color: "var(--primary)",
                      marginTop: 2,
                    }}
                  >
                    {activeSwatch.label}
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Preview showroom silk shades"
                  style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}
                >
                  {SILK_DYE_SWATCHES.map((swatch) => {
                    const selected = activeSwatch.id === swatch.id;
                    return (
                      <motion.button
                        key={swatch.id}
                        type="button"
                        whileHover={{ scale: 1.12, y: -2 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{ duration: 0.18, ease: STORE_EASE }}
                        onClick={() => setActiveSwatch(swatch)}
                        aria-label={`Select ${swatch.label} shade`}
                        aria-pressed={selected}
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: "50%",
                          cursor: "pointer",
                          border: selected
                            ? "2px solid var(--primary)"
                            : "2px solid rgba(255, 255, 255, 0.9)",
                          background: `radial-gradient(circle at 32% 30%, rgba(255,255,255,0.42), ${swatch.primary} 68%)`,
                          boxShadow: selected
                            ? `0 0 0 3px ${swatch.tint}, 0 4px 10px rgba(36, 8, 23, 0.16)`
                            : "0 2px 6px rgba(36, 8, 23, 0.12)",
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Jewel-Tinted Stat Cards */}
      <section style={{ position: "relative", zIndex: 2, paddingBlock: "clamp(24px, 4vw, 40px)" }}>
        <div className="section-container">
          <RevealBlock>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                gap: "clamp(16px, 2.5vw, 26px)",
              }}
            >
              <div
                className="legacy-glass-card"
                style={{
                  borderRadius: "var(--radius-md)",
                  padding: "clamp(22px, 3vw, 32px) 20px",
                  textAlign: "center",
                  borderTop: "2.5px solid var(--teal)",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--display-font)",
                    fontSize: "clamp(2.4rem, 4.4vw, 3.6rem)",
                    fontStyle: "italic",
                    fontWeight: 600,
                    color: "var(--teal)",
                    lineHeight: 1,
                  }}
                >
                  <AnimatedStat value={50} />
                  <span style={{ color: "var(--secondary)" }}>+</span>
                </p>
                <p className="mono-meta" style={{ color: "var(--muted)", marginTop: 10 }}>
                  Legging Shades
                </p>
              </div>

              <div
                className="legacy-glass-card"
                style={{
                  borderRadius: "var(--radius-md)",
                  padding: "clamp(22px, 3vw, 32px) 20px",
                  textAlign: "center",
                  borderTop: "2.5px solid var(--secondary)",
                }}
              >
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
                  <AnimatedStat value={10} />{" "}
                  <span style={{ fontSize: "0.52em", color: "var(--secondary)" }}>Days</span>
                </p>
                <p className="mono-meta" style={{ color: "var(--muted)", marginTop: 10 }}>
                  Fresh Stock Cycle
                </p>
              </div>

              <div
                className="legacy-glass-card"
                style={{
                  borderRadius: "var(--radius-md)",
                  padding: "clamp(22px, 3vw, 32px) 20px",
                  textAlign: "center",
                  borderTop: "2.5px solid var(--crimson)",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--display-font)",
                    fontSize: "clamp(2.4rem, 4.4vw, 3.6rem)",
                    fontStyle: "italic",
                    fontWeight: 600,
                    color: "var(--crimson)",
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

      {/* Jewel-Spined Glass Broadsheet Ledger */}
      <section style={{ position: "relative", zIndex: 2, paddingTop: "clamp(20px, 3.5vw, 36px)" }}>
        <div className="section-container" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {BROADSHEET_NOTES.map((item, idx) => (
            <RevealBlock key={item.num} delay={idx * 0.06} y={16}>
              <div
                className="atelier-row legacy-glass-card"
                style={{
                  borderRadius: "var(--radius-md)",
                  borderTop: "1px solid rgba(68, 18, 43, 0.11)",
                  borderBottom: "1px solid rgba(68, 18, 43, 0.11)",
                  borderLeft: `3.5px solid ${item.accent}`,
                  paddingInline: "clamp(18px, 3vw, 30px)",
                  background: `linear-gradient(120deg, ${item.wash} 0%, rgba(255, 255, 255, 0.72) 45%, rgba(250, 246, 239, 0.56) 100%)`,
                }}
              >
                <span className="mono-meta" style={{ color: item.accent, fontWeight: 700 }}>
                  {item.num}
                </span>
                <div>
                  <p className="mono-meta" style={{ color: item.accent, fontSize: "0.62rem", marginBottom: 4 }}>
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
