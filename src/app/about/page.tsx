"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Magnetic from "@/components/Magnetic";
import { useLanguage } from "@/components/LanguageContext";

const values = [
  {
    title: "INTEGRITY",
    desc: "Honest dealings and transparent wholesale pricing with zero hidden markups.",
    bg: "linear-gradient(135deg, #b8860b 0%, #C5A028 100%)",
    border: "1.5px solid var(--secondary)",
    titleColor: "#FFFFFF",
    descColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    shadow: "0 20px 40px rgba(197, 160, 40, 0.15)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 28, height: 28 }}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "QUALITY",
    desc: "Every stitch inspected, every fabric hand-picked directly from textile hubs.",
    bg: "linear-gradient(135deg, #004d40 0%, #002d25 100%)",
    border: "1.5px solid var(--secondary)",
    titleColor: "var(--secondary)",
    descColor: "#FFFFFF",
    iconColor: "var(--secondary)",
    shadow: "0 20px 40px rgba(0, 77, 64, 0.15)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 28, height: 28 }}>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    title: "PARTNERSHIP",
    desc: "We grow when our retail partners across AP & Telangana grow.",
    bg: "linear-gradient(135deg, #4a0e1e 0%, #6b1a2e 100%)",
    border: "1.5px solid var(--secondary)",
    titleColor: "var(--secondary)",
    descColor: "#FFFFFF",
    iconColor: "var(--secondary)",
    shadow: "0 20px 40px rgba(74, 14, 30, 0.15)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 28, height: 28 }}>
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
];

const highlights = [
  { year: "1999", title: "Founded in Vijayawada", text: "Established in One Town as a trusted wholesale hub for ladies wear retailers." },
  { year: "DIRECT", title: "Ahmedabad & Surat Mills", text: "Direct manufacturer partnerships remove middlemen for sharper retailer margins." },
  { year: "10 DAYS", title: "Fresh Catalogue Rotation", text: "New festive, daily-wear, and fusion arrivals land every 10 days." },
];

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <main style={{ minHeight: "100vh", paddingBottom: "120px" }}>
      {/* ── HEADER ── */}
      <section style={{ padding: "160px 0 80px" }}>
        <div className="section-container">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ display: "block", color: "var(--secondary)", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "4px", textTransform: "uppercase", marginBottom: "16px" }}
          >
            Mohan Krishna Garments • {t("about_title")}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="h1-hero"
            style={{ fontSize: "clamp(3.2rem, 9.5vw, 8.8rem)", lineHeight: 0.9 }}
          >
            ABOUT
            <br />
            <span className="text-outline">US</span>
          </motion.h1>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section style={{ padding: "0 0 80px", position: "relative" }}>
        <div className="section-container">
          <div className="grid-editorial" style={{ alignItems: "center" }}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="col-span-5"
            >
              <h2 style={{ fontSize: "clamp(2.2rem, 4.2vw, 3.6rem)", fontFamily: "var(--display-font)", fontWeight: 700, color: "var(--primary)", lineHeight: 1.05, textTransform: "uppercase", marginBottom: "24px" }}>
                {t("about_intro_title")}
              </h2>
              <p style={{ opacity: 0.72, fontSize: "1.08rem", lineHeight: 1.85, marginBottom: "22px" }}>
                {t("about_text")}
              </p>
              <p style={{ opacity: 0.6, fontSize: "1rem", lineHeight: 1.85 }}>
                {t("manufacturer_text")}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="col-span-7"
              style={{
                minHeight: "380px",
                borderRadius: "var(--radius-xl)",
                overflow: "hidden",
                position: "relative",
                boxShadow: "var(--shadow-lg)",
                background: "linear-gradient(135deg, #004d40 0%, #001a15 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "clamp(32px, 5vw, 56px)",
              }}
            >
              <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "24px 24px", pointerEvents: "none" }} />

              <div style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
                <span style={{ fontFamily: "var(--display-font)", fontSize: "clamp(3rem, 6.5vw, 5rem)", fontWeight: 700, color: "var(--secondary)", display: "block", lineHeight: 1, marginBottom: "18px", letterSpacing: "0.06em" }}>
                  MKG
                </span>
                <p style={{ color: "white", opacity: 0.82, fontSize: "1.15rem", fontWeight: 600, lineHeight: 1.75, maxWidth: "460px", margin: "0 auto 24px" }}>
                  Sri Lakshmi Ganapathi Enterprises — Dedicated to supplying premium quality ladies wear to retail partners across Andhra Pradesh and Telangana.
                </p>
                <span className="pill-badge pill-badge-gold">EST. 1999 • ONE TOWN, VIJAYAWADA</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── MILESTONES ── */}
      <section style={{ padding: "0 0 80px" }}>
        <div className="section-container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
            {highlights.map((h, i) => (
              <motion.div
                key={h.year}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="stat-card"
                style={{ padding: "32px 28px" }}
              >
                <div style={{ fontFamily: "var(--display-font)", fontWeight: 700, fontSize: "2.15rem", color: "var(--secondary)", marginBottom: 6, lineHeight: 1 }}>
                  {h.year}
                </div>
                <h3 style={{ fontFamily: "var(--sans-font)", fontWeight: 700, fontSize: "1.02rem", color: "var(--primary)", marginBottom: 8 }}>
                  {h.title}
                </h3>
                <p style={{ opacity: 0.65, fontSize: "0.9rem", lineHeight: 1.65 }}>{h.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section style={{ padding: "0 0 80px" }}>
        <div className="section-container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: "0.75rem", fontWeight: 800, letterSpacing: "8px", marginBottom: "40px", opacity: 0.45, textTransform: "uppercase" }}
          >
            OUR VALUES
          </motion.h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "28px" }}>
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -10, scale: 1.02, boxShadow: v.shadow }}
                className="process-card"
                style={{
                  background: v.bg,
                  border: v.border,
                  padding: "44px 34px",
                  transition: "all 0.4s var(--ease-expo)",
                }}
              >
                <span style={{ fontSize: "2rem", marginBottom: "20px", display: "block", color: v.iconColor }}>{v.icon}</span>
                <h3 style={{ fontFamily: "var(--display-font)", fontWeight: 700, fontSize: "1.9rem", color: v.titleColor, marginBottom: "10px" }}>
                  {v.title}
                </h3>
                <p style={{ color: v.descColor, opacity: 0.88, lineHeight: 1.8, fontSize: "0.95rem" }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", padding: "48px 0" }}
        >
          <p style={{ opacity: 0.45, fontWeight: 800, letterSpacing: "6px", fontSize: "0.75rem", marginBottom: "28px", textTransform: "uppercase" }}>
            WE LOOK FORWARD TO SEEING YOU
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
            <Magnetic>
              <Link href="/contact" className="btn-primary btn-gold" style={{ fontSize: "0.8rem" }}>
                PARTNER WITH US
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/collections" className="btn-primary" style={{ fontSize: "0.8rem" }}>
                BROWSE COLLECTIONS
              </Link>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
