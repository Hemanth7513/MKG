"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { FadeRise } from "@/lib/framer";
import StitchDivider from "@/components/StitchDivider";
import { KalamkariDivider } from "@/components/KalamkariMotifs";
import { STORE_INFO } from "@/lib/data";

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
        padding: "clamp(54px, 7vw, 90px) 0 clamp(28px, 4vw, 42px)",
        background: "linear-gradient(180deg, #4c110b 0%, #300906 100%)",
        color: "#f9f1e2",
        borderTop: "2px solid rgba(228, 193, 112, 0.36)",
        marginTop: "clamp(48px, 6vw, 76px)",
      }}
    >
      <div className="section-container">
        <div style={{ textAlign: "center", marginBottom: "clamp(20px, 3vw, 32px)" }}>
          <FadeRise>
            <KalamkariDivider
              width={220}
              color="#e4c170"
              accent="#8ca06e"
              gold="#e4c170"
              style={{ margin: "0 auto 16px", opacity: 0.78 }}
            />
            <h2
              style={{
                fontFamily: "var(--display-font)",
                fontWeight: 600,
                fontSize: "clamp(2.8rem, 8vw, 6.2rem)",
                letterSpacing: "-0.015em",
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
                letterSpacing: "0.24em",
                fontSize: "0.68rem",
                textTransform: "uppercase",
              }}
            >
              {STORE_INFO.legalName} • Vijayawada • Since {STORE_INFO.establishedYear}
            </p>
          </FadeRise>
        </div>

        <StitchDivider label="WHOLESALE ATELIER" color="var(--secondary-light)" />

        <nav
          aria-label="Footer navigation"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "clamp(20px, 4vw, 48px)",
            flexWrap: "wrap",
            marginTop: 8,
            marginBottom: "clamp(28px, 4vw, 44px)",
            fontFamily: "var(--display-font)",
            fontWeight: 600,
            letterSpacing: "0.06em",
            fontSize: "1rem",
          }}
        >
          {[
            ["Home", "/"],
            ["Collections", "/collections"],
            ["About", "/about"],
            ["Contact", "/contact"],
            ["Help & FAQ", "/ai-assistant"],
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
            color: "rgba(249, 241, 226, 0.74)",
            textAlign: "center",
          }}
        >
          <div>
            <p style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--secondary-light)", marginBottom: 6 }}>
              Showroom
            </p>
            <p style={{ lineHeight: 1.65 }}>
              {STORE_INFO.addressLines[0]}
              <br />
              One Town, Vijayawada — 520001, AP
            </p>
          </div>
          <div>
            <p style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--secondary-light)", marginBottom: 6 }}>
              Wholesale Desk
            </p>
            <p style={{ lineHeight: 1.7 }}>
              <a href={STORE_INFO.contacts.gupta.primaryHref} className="footer-link">
                {STORE_INFO.contacts.gupta.name}: {STORE_INFO.contacts.gupta.primary}
              </a>
              <br />
              <a href={STORE_INFO.contacts.kishore.primaryHref} className="footer-link">
                {STORE_INFO.contacts.kishore.name}: {STORE_INFO.contacts.kishore.primary}
              </a>
            </p>
          </div>
          <div>
            <p style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--secondary-light)", marginBottom: 6 }}>
              Hours
            </p>
            <p style={{ lineHeight: 1.7 }}>
              {STORE_INFO.hoursLong}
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
            color: "rgba(249, 241, 226, 0.45)",
          }}
        >
          © {year} {STORE_INFO.fullName}. Exclusive Wholesale Dealers.
        </p>
      </div>
    </footer>
  );
}
