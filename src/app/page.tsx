"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  KalamkariDivider,
  KalamkariFlowerStem,
  KalamkariElephant,
  KalamkariPeacock,
} from "@/components/KalamkariMotifs";
import { useSplash } from "@/components/SplashContext";
import { FadeRise, HERITAGE_EASE } from "@/lib/framer";

const ledgerItems = [
  { figure: "1999", label: "Established · One Town" },
  { figure: "Direct", label: "Surat & Ahmedabad Mills" },
  { figure: "10 Days", label: "Fresh Stock Cycle" },
  { figure: "AP & TS", label: "Wholesale Network" },
];

export default function HomePage() {
  const { splashDone } = useSplash();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(heroScroll, { stiffness: 120, damping: 28 });

  const flowerLeftY = useTransform(smoothScroll, [0, 1], [0, -28]);
  const flowerRightY = useTransform(smoothScroll, [0, 1], [0, -38]);
  const elephantY = useTransform(smoothScroll, [0, 1], [0, 18]);
  const elephantX = useTransform(smoothScroll, [0, 1], [0, -12]);
  const peacockY = useTransform(smoothScroll, [0, 1], [0, -24]);
  const headlineY = useTransform(smoothScroll, [0, 1], [0, 20]);

  return (
    <main>
      {/* ═══ HOME: PURE 07 HERITAGE BRAND CANVAS ═══
          Collections, About, and Contact each live strictly on their own navbar pages. */}
      <section
        ref={heroRef}
        style={{
          paddingTop: "clamp(84px, 10.5vh, 106px)",
          paddingBottom: "clamp(28px, 4vw, 44px)",
        }}
      >
        <div className="section-container">
          <motion.div
            className="kalamkari-frame"
            initial={{ opacity: 0, y: 18 }}
            animate={splashDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.78, ease: HERITAGE_EASE }}
            style={{
              minHeight: "clamp(480px, 74vh, 660px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "clamp(64px, 9vw, 112px) clamp(24px, 7vw, 80px)",
            }}
          >
            {/* Museum-mat double hairline inner border */}
            <div className="kalamkari-mat" aria-hidden="true" />

            {/* Subtle antique-gold corner diamonds */}
            {[
              { top: 18, left: 18 },
              { top: 18, right: 18 },
              { bottom: 18, left: 18 },
              { bottom: 18, right: 18 },
            ].map((pos, i) => (
              <span
                key={i}
                aria-hidden="true"
                style={{
                  position: "absolute",
                  ...pos,
                  width: 6,
                  height: 6,
                  background: "var(--secondary)",
                  transform: "rotate(45deg)",
                  opacity: 0.72,
                  zIndex: 2,
                  pointerEvents: "none",
                }}
              />
            ))}

            {/* Left botanical stem with parallax */}
            <motion.div
              className="hero-motif-flower"
              style={{
                position: "absolute",
                left: "clamp(10px, 2.8vw, 44px)",
                top: "clamp(24px, 6.5vh, 58px)",
                width: "clamp(84px, 11vw, 148px)",
                y: flowerLeftY,
                zIndex: 1,
                pointerEvents: "none",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={splashDone ? { opacity: 0.88, y: 0 } : { opacity: 0 }}
              transition={{ duration: 1, delay: 0.16, ease: HERITAGE_EASE }}
            >
              <KalamkariFlowerStem style={{ width: "100%", height: "auto" }} />
            </motion.div>

            {/* Right botanical stem with parallax */}
            <motion.div
              className="hero-motif-flower"
              style={{
                position: "absolute",
                right: "clamp(10px, 2.8vw, 44px)",
                top: "clamp(22px, 5.5vh, 48px)",
                width: "clamp(80px, 10.5vw, 142px)",
                y: flowerRightY,
                zIndex: 1,
                pointerEvents: "none",
              }}
              initial={{ opacity: 0, y: 22 }}
              animate={splashDone ? { opacity: 0.86, y: 0 } : { opacity: 0 }}
              transition={{ duration: 1, delay: 0.22, ease: HERITAGE_EASE }}
            >
              <KalamkariFlowerStem flip style={{ width: "100%", height: "auto" }} />
            </motion.div>

            {/* Bottom-left Indigo Kalamkari Elephant */}
            <motion.div
              className="hero-motif-elephant"
              style={{
                position: "absolute",
                left: "clamp(14px, 3.6vw, 54px)",
                bottom: "clamp(14px, 2.8vw, 30px)",
                width: "clamp(108px, 15.5vw, 206px)",
                x: elephantX,
                y: elephantY,
                zIndex: 1,
                pointerEvents: "none",
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={splashDone ? { opacity: 0.9, x: 0 } : { opacity: 0 }}
              transition={{ duration: 1.05, delay: 0.28, ease: HERITAGE_EASE }}
            >
              <KalamkariElephant style={{ width: "100%", height: "auto" }} />
            </motion.div>

            {/* Bottom-right generated Indigo Kalamkari Peacock */}
            <motion.div
              className="hero-motif-peacock"
              style={{
                position: "absolute",
                right: "clamp(10px, 3vw, 44px)",
                bottom: "clamp(10px, 2vw, 22px)",
                width: "clamp(92px, 12.5vw, 166px)",
                y: peacockY,
                zIndex: 1,
                pointerEvents: "none",
              }}
              initial={{ opacity: 0, x: 20 }}
              animate={splashDone ? { opacity: 0.94, x: 0 } : { opacity: 0 }}
              transition={{ duration: 1.05, delay: 0.32, ease: HERITAGE_EASE }}
            >
              <KalamkariPeacock style={{ width: "100%", height: "auto" }} />
            </motion.div>

            {/* Centered Editorial Centerpiece */}
            <motion.div
              style={{
                position: "relative",
                zIndex: 2,
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                maxWidth: 580,
                y: headlineY,
              }}
            >
              <FadeRise immediate waitForSplash delay={0.12} y={10}>
                <KalamkariDivider width="clamp(180px, 25vw, 250px)" style={{ margin: "0 auto 22px" }} />
              </FadeRise>

              <motion.h1
                className="h1-hero"
                initial={{ opacity: 0, y: 20 }}
                animate={splashDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.85, delay: 0.16, ease: HERITAGE_EASE }}
                style={{
                  margin: 0,
                  color: "var(--primary)",
                  fontWeight: 600,
                  lineHeight: 0.96,
                  letterSpacing: "-0.02em",
                }}
              >
                Wholesale
                <br />
                Ladies Wear
              </motion.h1>

              <FadeRise immediate waitForSplash delay={0.26} y={10}>
                <KalamkariDivider width="clamp(180px, 25vw, 250px)" style={{ margin: "22px auto 32px" }} />
              </FadeRise>

              <FadeRise immediate waitForSplash delay={0.34} y={12}>
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/collections"
                    className="btn-primary btn-gold"
                    style={{ padding: "14px 40px", fontSize: "1.08rem" }}
                  >
                    Explore collection
                  </Link>
                </motion.div>
              </FadeRise>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ QUIET HERITAGE LEDGER STRIP ═══ */}
      <section style={{ padding: "clamp(12px, 2vw, 22px) 0 clamp(56px, 7vw, 88px)" }}>
        <div className="section-container">
          <FadeRise>
            <div className="heritage-ledger">
              {ledgerItems.map((item) => (
                <div key={item.figure} className="heritage-ledger-cell">
                  <p
                    className="tabular-nums"
                    style={{
                      fontFamily: "var(--display-font)",
                      fontWeight: 600,
                      fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
                      color: "var(--primary)",
                      lineHeight: 1.05,
                    }}
                  >
                    {item.figure}
                  </p>
                  <p
                    style={{
                      marginTop: 6,
                      fontSize: "0.64rem",
                      fontWeight: 600,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--muted)",
                    }}
                  >
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeRise>
        </div>
      </section>
    </main>
  );
}
