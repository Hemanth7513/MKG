"use client";

import React, { useSyncExternalStore } from "react";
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
    <footer className="site-footer" style={{ paddingBlock: "clamp(28px, 3.5vw, 40px)" }}>
      <div
        className="section-container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 14,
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
            {t("brand_legal")} • One Town, Vijayawada
          </p>
        </div>

        <p style={{ fontSize: "0.72rem", color: "rgba(253,252,247,0.52)" }}>
          © {year} {t("footer_copyright")}
        </p>
      </div>
    </footer>
  );
}
