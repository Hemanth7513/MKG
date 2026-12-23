"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";

const emptySubscribe = () => () => {};

export default function Footer() {
  const { t } = useLanguage();
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return (
    <footer className="site-footer" style={{ paddingBlock: "clamp(32px, 4vw, 48px)" }}>
      <div
        className="section-container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 18,
        }}
      >
        <div>
          <p
            style={{
              fontFamily: "var(--display-font)",
              fontWeight: 600,
              fontStyle: "italic",
              fontSize: "1.4rem",
              color: "#fdfcf7",
              lineHeight: 1.15,
            }}
          >
            {t("brand_short")}
          </p>
          <p style={{ fontSize: "0.76rem", color: "rgba(253,252,247,0.68)", marginTop: 4 }}>
            {t("brand_legal")} • {t("est_label")}
          </p>
        </div>

        <nav
          aria-label={t("footer_nav_aria")}
          style={{
            display: "flex",
            gap: "clamp(14px, 2.4vw, 28px)",
            flexWrap: "wrap",
            fontSize: "0.72rem",
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          <Link href="/collections" className="footer-link">
            {t("nav_collections")}
          </Link>
          <Link href="/about" className="footer-link">
            {t("nav_about")}
          </Link>
          <Link href="/contact" className="footer-link">
            {t("nav_contact")}
          </Link>
          <Link href="/ai-assistant" className="footer-link">
            {t("nav_help")}
          </Link>
        </nav>

        <p style={{ fontSize: "0.72rem", color: "rgba(253,252,247,0.52)" }}>
          © {year} {t("footer_copyright")}
        </p>
      </div>
    </footer>
  );
}
