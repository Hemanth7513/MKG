"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const PARTICLES = [
  { startX: -320, driftX: -280, scale: 0.55, duration: 15, delay: 0.5 },
  { startX: -160, driftX: -200, scale: 0.75, duration: 19, delay: 2.0 },
  { startX: -40, driftX: 10, scale: 0.5, duration: 16, delay: 4.0 },
  { startX: 90, driftX: 130, scale: 0.65, duration: 21, delay: 1.5 },
  { startX: 210, driftX: 170, scale: 0.8, duration: 18, delay: 3.2 },
  { startX: 340, driftX: 300, scale: 0.6, duration: 22, delay: 5.0 },
];

const emptySubscribe = () => () => {};

export default function Footer() {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return (
    <footer
      style={{
        padding: "clamp(72px, 10vw, 136px) 0 clamp(48px, 6vw, 72px)",
        background: "#001a15",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(197, 160, 40, 0.18)",
      }}
    >
      {/* Drifting Gold Aura Glow */}
      <motion.div
        animate={{
          x: ["-35%", "-45%", "-38%", "-35%"],
          y: ["-42%", "-35%", "-48%", "-42%"],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "700px",
          height: "700px",
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(197, 160, 40, 0.09) 0%, rgba(0, 77, 64, 0.04) 45%, transparent 70%)",
          filter: "blur(35px)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Deterministic floating golden thread particles */}
      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          initial={{
            x: p.startX,
            y: 200,
            opacity: 0,
            scale: p.scale,
          }}
          animate={{
            y: -350,
            opacity: [0, 0.35, 0.35, 0],
            x: [p.startX, p.driftX],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            width: "4px",
            height: "4px",
            borderRadius: "50%",
            background: "var(--secondary)",
            boxShadow: "0 0 10px var(--secondary)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />
      ))}

      <div className="section-container" style={{ position: "relative", zIndex: 2 }}>
        <motion.h2
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
          style={{
            fontFamily: "var(--display-font)",
            fontWeight: 700,
            fontSize: "clamp(2.8rem, 10vw, 8.8rem)",
            letterSpacing: "-0.02em",
            lineHeight: 0.9,
            textAlign: "center",
            marginBottom: 18,
          }}
        >
          MOHAN<br />KRISHNA
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          style={{
            textAlign: "center",
            color: "var(--secondary)",
            opacity: 0.75,
            fontWeight: 800,
            letterSpacing: "4px",
            fontSize: "0.75rem",
            marginBottom: "clamp(36px, 5vw, 64px)",
          }}
        >
          SRI LAKSHMI GANAPATHI ENTERPRISES • VIJAYAWADA • SINCE 1999
        </motion.p>

        {/* Navigation Links */}
        <nav
          aria-label="Footer navigation"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "clamp(20px, 5vw, 56px)",
            flexWrap: "wrap",
            marginBottom: "clamp(40px, 5vw, 56px)",
            fontWeight: 800,
            letterSpacing: "4px",
            fontSize: "0.72rem",
          }}
        >
          {[
            ["HOME", "/"],
            ["COLLECTIONS", "/collections"],
            ["OUR LEGACY", "/about"],
            ["VISIT US", "/contact"],
            ["AI ASSISTANT", "/ai-assistant"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              style={{
                color: "rgba(255,255,255,0.65)",
                textDecoration: "none",
                transition: "color 0.25s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#c5a028")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Store & Quick Contact Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 24,
            padding: "28px 0",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            fontSize: "0.82rem",
            color: "rgba(255,255,255,0.65)",
            textAlign: "center",
          }}
        >
          <div>
            <p style={{ fontSize: "0.62rem", fontWeight: 800, letterSpacing: "3px", color: "var(--secondary)", marginBottom: 6 }}>
              SHOWROOM ADDRESS
            </p>
            <p style={{ lineHeight: 1.6 }}>
              3rd Floor, A Block, Naaganna Trade One Mall,
              <br />
              One Town, Vijayawada — 520001, AP
            </p>
          </div>
          <div>
            <p style={{ fontSize: "0.62rem", fontWeight: 800, letterSpacing: "3px", color: "var(--secondary)", marginBottom: 6 }}>
              WHOLESALE DESK
            </p>
            <p style={{ lineHeight: 1.7 }}>
              <a href="tel:+919440175226" style={{ color: "inherit", textDecoration: "none" }}>
                K.L.N. Gupta: +91 94401 75226
              </a>
              <br />
              <a href="tel:+919347982187" style={{ color: "inherit", textDecoration: "none" }}>
                K. Krishna Kishore: +91 93479 82187
              </a>
            </p>
          </div>
          <div>
            <p style={{ fontSize: "0.62rem", fontWeight: 800, letterSpacing: "3px", color: "var(--secondary)", marginBottom: 6 }}>
              STORE HOURS
            </p>
            <p style={{ lineHeight: 1.7 }}>
              Mon – Sat: 10:00 AM – 8:00 PM
              <br />
              Sunday: Closed • Wholesale Only
            </p>
          </div>
        </div>

        <p
          style={{
            marginTop: 28,
            textAlign: "center",
            fontSize: "0.68rem",
            letterSpacing: "2px",
            color: "rgba(255,255,255,0.35)",
          }}
        >
          © {year} MOHAN KRISHNA GARMENTS &amp; CLOTH. EXCLUSIVE WHOLESALE DEALERS.
        </p>
      </div>
    </footer>
  );
}
