"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { EditorialReveal } from "@/lib/motion";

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
        padding: "clamp(64px, 8vw, 108px) 0 clamp(32px, 4vw, 48px)",
        background: "#001f19",
        color: "#fdfcf7",
        borderTop: "1px solid rgba(184, 146, 46, 0.2)",
        marginTop: "clamp(56px, 8vw, 96px)",
      }}
    >
      <div className="section-container">
        <EditorialReveal>
          <div style={{ textAlign: "center", marginBottom: "clamp(36px, 5vw, 56px)" }}>
            <h2
              style={{
                fontFamily: "var(--display-font)",
                fontWeight: 600,
                fontStyle: "italic",
                fontSize: "clamp(2.8rem, 8.5vw, 7rem)",
                letterSpacing: "-0.02em",
                lineHeight: 0.94,
                marginBottom: 14,
              }}
            >
              Mohan Krishna
            </h2>
            <p
              style={{
                color: "var(--secondary-light)",
                fontWeight: 700,
                letterSpacing: "0.22em",
                fontSize: "0.7rem",
                textTransform: "uppercase",
              }}
            >
              Sri Lakshmi Ganapathi Enterprises • Vijayawada • Since 1999
            </p>
          </div>
        </EditorialReveal>

        <nav
          aria-label="Footer navigation"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "clamp(20px, 4vw, 48px)",
            flexWrap: "wrap",
            marginBottom: "clamp(32px, 4vw, 48px)",
            fontWeight: 600,
            letterSpacing: "0.18em",
            fontSize: "0.68rem",
            textTransform: "uppercase",
          }}
        >
          {[
            ["Home", "/"],
            ["Collections", "/collections"],
            ["Our Legacy", "/about"],
            ["Visit Us", "/contact"],
            ["AI Assistant", "/ai-assistant"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="footer-link">
              {label}
            </Link>
          ))}
        </nav>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 24,
            padding: "28px 0",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            fontSize: "0.84rem",
            color: "rgba(253,252,247,0.7)",
            textAlign: "center",
          }}
        >
          <div>
            <p style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--secondary-light)", marginBottom: 6 }}>
              Showroom
            </p>
            <p style={{ lineHeight: 1.65 }}>
              3rd Floor, A Block, Naaganna Trade One Mall
              <br />
              One Town, Vijayawada — 520001, AP
            </p>
          </div>
          <div>
            <p style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--secondary-light)", marginBottom: 6 }}>
              Wholesale Desk
            </p>
            <p style={{ lineHeight: 1.7 }}>
              <a href="tel:+919440175226" className="footer-link">
                K.L.N. Gupta: +91 94401 75226
              </a>
              <br />
              <a href="tel:+919347982187" className="footer-link">
                K. Krishna Kishore: +91 93479 82187
              </a>
            </p>
          </div>
          <div>
            <p style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--secondary-light)", marginBottom: 6 }}>
              Hours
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
            marginTop: 24,
            textAlign: "center",
            fontSize: "0.66rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(253,252,247,0.42)",
          }}
        >
          © {year} Mohan Krishna Garments &amp; Cloth. Exclusive Wholesale Dealers.
        </p>
      </div>
    </footer>
  );
}
