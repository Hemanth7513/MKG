"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Magnetic from "@/components/Magnetic";
import LanguageTicker from "@/components/LanguageTicker";
import MarqueeStrip from "@/components/MarqueeStrip";
import CounterStat from "@/components/CounterStat";
import StitchDivider from "@/components/StitchDivider";
import { useLanguage } from "@/components/LanguageContext";

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as const } },
};

const marqueeItems = [
  "Mohan Krishna Garments",
  "మోహన్ కృష్ణ గార్మెంట్స్",
  "मोहन कृष्णा गारमेंट्स",
  "Wholesale Only",
  "హోల్ సేల్ మాత్రమే",
  "केवल थोक",
  "Vijayawada's Premier Landmark",
  "విజయవాడ హోల్ సేల్ సెంటర్",
  "विजयवाड़ा थोक केंद्र",
  "Premium Ladies Wear",
  "Ahmedabad • Surat",
];

const featuredCollections = [
  { id: "3piece", titleKey: "cat_3piece", tag: "BESTSELLER", img: "/images/three-piece.jpg", isCutout: false },
  { id: "lehangas", titleKey: "cat_lehangas", tag: "BRIDAL & FESTIVE", img: "/images/lehanga.png", isCutout: true },
  { id: "nightwear", titleKey: "cat_nightwear", tag: "COMFORT WEAR", img: "/images/nightwear.png", isCutout: true },
  { id: "leggings", titleKey: "cat_leggings", tag: "50+ SHADES", img: "/images/leggings-v2.png", isCutout: true },
  { id: "fancy", titleKey: "cat_fancy", tag: "TRENDING FUSION", img: "/images/fancy.png", isCutout: true },
  { id: "coord", titleKey: "cat_coord", tag: "NEW ARRIVALS", img: "/images/coord-set.png", isCutout: true },
];

const process = [
  {
    n: "1",
    title: "Source",
    desc: "Sourced directly from manufacturers in Ahmedabad & Surat — no middlemen, no markups. Pure wholesale pricing straight from the production line.",
  },
  {
    n: "2",
    title: "Curate",
    desc: "Hand-picked for quality, trend, and retailer demand. Fresh new catalogues arrive every 10 days.",
  },
  {
    n: "3",
    title: "Deliver",
    desc: "Wholesale bulk dispatch to retail partners across Andhra Pradesh, Telangana & beyond via reliable transport.",
  },
];

export default function HomePage() {
  const { t } = useLanguage();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const bgParallaxSlow = useTransform(scrollYProgress, [0, 1], [0, 160]);

  return (
    <main style={{ minHeight: "100vh" }}>
      {/* ═══ HERO ═══ */}
      <section
        ref={heroRef}
        style={{
          minHeight: "100vh",
          position: "relative",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          paddingTop: 120,
          paddingBottom: 60,
        }}
      >
        {/* Floating gold dust particles (deterministic coordinates) */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: i * 120 - 400,
              y: 100,
              opacity: 0,
              scale: 0.5,
            }}
            animate={{
              y: -300,
              opacity: [0, 0.4, 0.4, 0],
              x: [i * 120 - 400, i * 120 - 360 + (i % 2 === 0 ? 30 : -30)],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              delay: i * 1.2,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              bottom: "10%",
              left: "50%",
              width: i % 2 === 0 ? "5px" : "3px",
              height: i % 2 === 0 ? "5px" : "3px",
              borderRadius: "50%",
              background: "var(--secondary)",
              boxShadow: "0 0 12px var(--secondary)",
              pointerEvents: "none",
              zIndex: 1,
            }}
          />
        ))}

        <motion.div
          style={{
            position: "absolute",
            bottom: "-10%",
            left: "-2%",
            y: bgParallaxSlow,
            zIndex: 1,
            pointerEvents: "none",
            width: "clamp(300px, 50vw, 800px)",
            height: "clamp(300px, 50vw, 800px)",
            borderRadius: "50%",
            border: "1px solid rgba(197, 160, 40, 0.15)",
            background: "radial-gradient(circle, rgba(197, 160, 40, 0.03) 0%, transparent 70%)",
          }}
        />

        <motion.div style={{ opacity: heroOpacity, y: heroY, position: "relative", zIndex: 2, width: "100%" }}>
          <div className="section-container">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <LanguageTicker />
            </motion.div>

            <motion.div variants={stagger} initial="hidden" animate="show" style={{ marginTop: 20 }}>
              <motion.h1 variants={fadeUp} className="h1-hero" style={{ marginBottom: 0 }}>
                <span style={{ color: "var(--primary)" }}>MO</span>
                <span style={{ WebkitTextStroke: "1.5px var(--primary)", color: "#C5A028" }}>HAN</span>
              </motion.h1>
              <motion.h1 variants={fadeUp} className="h1-hero" style={{ marginBottom: 0 }}>
                <span style={{ color: "var(--primary)" }}>KRI</span>
                <span style={{ WebkitTextStroke: "1.5px var(--primary)", color: "#C5A028" }}>SHNA</span>
              </motion.h1>
              <motion.div variants={fadeUp} style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                <span style={{ fontSize: "clamp(0.9rem,1.5vw,1.2rem)", color: "var(--secondary)", fontWeight: 700, letterSpacing: "3px" }}>
                  GARMENTS &amp; CLOTH
                </span>
                <span style={{ width: 40, height: 1, background: "var(--secondary)", opacity: 0.4, display: "inline-block" }} />
                <span style={{ fontSize: "0.68rem", fontWeight: 800, letterSpacing: "4px", opacity: 0.55 }}>
                  VIJAYAWADA • {t("wholesale_tag").toUpperCase()}
                </span>
              </motion.div>
              <motion.p
                variants={fadeUp}
                style={{
                  marginTop: 18,
                  maxWidth: 580,
                  fontSize: "clamp(0.95rem, 1.3vw, 1.12rem)",
                  color: "var(--foreground)",
                  opacity: 0.72,
                  lineHeight: 1.7,
                }}
              >
                {t("hero_subtitle")} — {t("weekly_update")}
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.75 }}
              style={{ marginTop: 40, display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}
            >
              <Magnetic strength={0.35}>
                <Link href="/collections" className="btn-primary btn-gold">
                  {t("hero_cta").toUpperCase()} <ArrowRight />
                </Link>
              </Magnetic>
              <Magnetic strength={0.25}>
                <Link href="/contact" className="btn-primary">
                  WHOLESALE ENQUIRY
                </Link>
              </Magnetic>
            </motion.div>

            {/* Scroll hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              style={{ marginTop: 64, display: "flex", alignItems: "center", gap: 12 }}
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  width: 1,
                  height: 44,
                  background: "linear-gradient(to bottom, var(--secondary), transparent)",
                  borderRadius: 1,
                }}
              />
              <span style={{ fontSize: "0.6rem", fontWeight: 800, letterSpacing: "6px", opacity: 0.35, textTransform: "uppercase" }}>
                Scroll
              </span>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ═══ MARQUEE ═══ */}
      <MarqueeStrip items={marqueeItems} speed={65} />

      {/* ═══ FEATURED COLLECTIONS PREVIEW ═══ */}
      <section style={{ padding: "clamp(64px, 10vw, 120px) 0" }}>
        <div className="section-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20, marginBottom: 44 }}>
            <div>
              <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "3.5px", textTransform: "uppercase", color: "var(--secondary)", marginBottom: 10 }}>
                WHOLESALE CATALOGUE
              </p>
              <h2
                style={{
                  fontFamily: "var(--display-font)",
                  fontWeight: 700,
                  fontSize: "clamp(2.4rem, 5.5vw, 4.4rem)",
                  color: "var(--primary)",
                  letterSpacing: "-0.02em",
                  lineHeight: 0.96,
                  textTransform: "uppercase",
                }}
              >
                {t("cat_title")}
              </h2>
            </div>
            <Link href="/collections" className="btn-primary btn-ghost">
              EXPLORE 3D SHOWCASE <ArrowRight />
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
            {featuredCollections.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
              >
                <Link
                  href={`/collections?category=${item.id}`}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    textDecoration: "none",
                    background: "#ffffff",
                    borderRadius: "var(--radius-lg)",
                    border: "1px solid rgba(0, 77, 64, 0.08)",
                    boxShadow: "var(--shadow-sm)",
                    overflow: "hidden",
                    transition: "transform 0.35s var(--ease-expo), box-shadow 0.35s var(--ease-expo)",
                    height: "100%",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                    e.currentTarget.style.boxShadow = "var(--shadow-md)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      height: 240,
                      background: "linear-gradient(135deg, #fdf8f0 0%, #f5efe3 100%)",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={item.img}
                      alt={t(item.titleKey)}
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      style={{
                        objectFit: item.isCutout ? "contain" : "cover",
                        padding: item.isCutout ? "14px" : "0px",
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: 14,
                        left: 14,
                        background: "rgba(0, 45, 37, 0.88)",
                        color: "#f0d060",
                        fontSize: "0.58rem",
                        fontWeight: 800,
                        letterSpacing: "1.5px",
                        padding: "5px 11px",
                        borderRadius: "100px",
                      }}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <div style={{ padding: "20px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                    <span style={{ fontFamily: "var(--display-font)", fontWeight: 700, fontSize: "1.35rem", color: "var(--primary)", letterSpacing: "0.01em" }}>
                      {t(item.titleKey)}
                    </span>
                    <span style={{ color: "var(--secondary)", display: "inline-flex" }}>
                      <ArrowRight />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ STATS ═══ */}
      <section style={{ padding: "clamp(64px,10vw,120px) 0", background: "linear-gradient(135deg, #fdf8f0 0%, #f9f4eb 100%)" }}>
        <div className="section-container">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: "0.65rem", fontWeight: 800, letterSpacing: "7px", textTransform: "uppercase", opacity: 0.45, marginBottom: 40, color: "var(--primary)" }}
          >
            By The Numbers
          </motion.p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 24, marginBottom: 24 }}>
            <CounterStat end={25} suffix="+" label="Years of Wholesale Trust" />
            <CounterStat end={50} suffix="+" label="Legging Shades Stocked" />
            <CounterStat end={10} suffix=" Days" label="Fresh Stock Arrival Cycle" />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 24 }}>
            {[
              { value: "WHOLESALE ONLY", suffix: "", label: "Exclusive Ladies Wear", bg: "linear-gradient(135deg, #004d40 0%, #00695c 100%)", color: "#fff", accent: "#C5A028", className: "" },
              { value: "RETAIL PARTNERS", suffix: "", label: "Across AP & TS", bg: "linear-gradient(135deg, #b8860b 0%, #C5A028 100%)", color: "#fff", accent: "rgba(255,255,255,0.5)", className: "gold-shimmer" },
              { value: "DIRECT MILLS", suffix: "", label: "Ahmedabad & Surat", bg: "linear-gradient(135deg, #6b2737 0%, #8B1A3A 100%)", color: "#fff", accent: "#f0c060", className: "" },
            ].map((s, i) => (
              <motion.div
                key={i}
                className={s.className}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                style={{
                  padding: "40px 36px",
                  background: s.bg,
                  borderRadius: "var(--radius-xl)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                  position: "relative",
                  overflow: "hidden",
                  cursor: "default",
                  willChange: "transform",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }}
              >
                <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "18px 18px", pointerEvents: "none" }} />
                <div style={{ position: "relative" }}>
                  <div style={{ fontFamily: "var(--display-font)", fontWeight: 700, fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)", color: s.color, letterSpacing: "-0.01em", lineHeight: 1.12, marginBottom: 10 }}>
                    <span>{s.value}</span>
                    {s.suffix && <span style={{ fontSize: "0.55em", color: s.accent }}>{s.suffix}</span>}
                  </div>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase", color: s.color, opacity: 0.78 }}>
                    {s.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StitchDivider label="How We Work" />

      {/* ═══ PROCESS ═══ */}
      <section style={{ padding: "clamp(32px,4vw,60px) 0 clamp(80px,12vw,140px)" }}>
        <div className="section-container">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontFamily: "var(--display-font)", fontWeight: 700, fontSize: "clamp(2.6rem,6vw,5.4rem)", color: "var(--primary)", letterSpacing: "-0.02em", lineHeight: 0.94, textTransform: "uppercase", marginBottom: "clamp(40px,5vw,64px)" }}
          >
            The MK <span className="text-outline">Process</span>
          </motion.h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 24 }}>
            {process.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="process-card"
              >
                <span style={{ fontFamily: "var(--display-font)", fontWeight: 700, fontSize: "4.6rem", lineHeight: 1, color: "var(--secondary)", display: "block", marginBottom: 12 }}>
                  {s.n}
                </span>
                <h3 style={{ fontFamily: "var(--display-font)", fontWeight: 700, fontSize: "2rem", color: "var(--primary)", marginBottom: 12 }}>
                  {s.title}
                </h3>
                <p style={{ opacity: 0.7, lineHeight: 1.8, fontSize: "0.95rem" }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
