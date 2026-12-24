"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import VisitingCardFlip from "@/components/VisitingCardFlip";
import { STORE_INFO } from "@/lib/data";

const emptySubscribe = () => () => {};

export default function Footer() {
  const [cardOpen, setCardOpen] = useState(false);

  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return (
    <>
      <footer
        style={{
          padding: "clamp(28px, 4vw, 40px) 0",
          background: "#4c110b",
          color: "#f9f1e2",
          borderTop: "1px solid rgba(228, 193, 112, 0.34)",
        }}
      >
        <div className="section-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "16px 28px",
              paddingBottom: 20,
              borderBottom: "1px solid rgba(249, 241, 226, 0.12)",
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "var(--display-font)",
                  fontWeight: 600,
                  fontSize: "1.45rem",
                  lineHeight: 1.05,
                  color: "#f9f1e2",
                }}
              >
                Mohan Krishna
              </p>
              <p
                style={{
                  marginTop: 4,
                  fontSize: "0.64rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--secondary-light)",
                }}
              >
                One Town, Vijayawada · Wholesale Only
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              style={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "10px 26px",
                fontFamily: "var(--display-font)",
                fontSize: "0.98rem",
                fontWeight: 600,
              }}
            >
              <Link href="/collections" className="footer-link">
                Collections
              </Link>
              <Link href="/about" className="footer-link">
                About
              </Link>
              <Link href="/contact" className="footer-link">
                Contact
              </Link>
              <button
                type="button"
                onClick={() => setCardOpen(true)}
                className="footer-link"
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontSize: "inherit",
                  fontWeight: "inherit",
                }}
              >
                Visiting Card
              </button>
            </nav>
          </div>

          <p
            style={{
              marginTop: 16,
              fontSize: "0.66rem",
              letterSpacing: "0.1em",
              color: "rgba(249, 241, 226, 0.52)",
              textAlign: "center",
            }}
          >
            © {year} {STORE_INFO.fullName}
          </p>
        </div>
      </footer>

      <VisitingCardFlip isOpen={cardOpen} onClose={() => setCardOpen(false)} />
    </>
  );
}
