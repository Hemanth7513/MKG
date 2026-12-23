import React from "react";
import Link from "next/link";
import { t } from "@/lib/i18n";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="section-container">
        <div className="footer-inner">
          <p style={{ fontSize: "0.78rem", color: "rgba(253,252,247,0.78)" }}>
            <strong style={{ color: "#fdfcf7", fontWeight: 600 }}>{t("brand_full")}</strong>
            {" · "}
            {t("brand_legal")}
            {" · "}
            {t("est_label")}
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              flexWrap: "wrap",
              fontSize: "0.76rem",
            }}
          >
            <Link href="/ai-assistant" className="footer-link">
              {t("nav_help")}
            </Link>
            <span style={{ color: "rgba(253,252,247,0.56)" }}>
              © {year} {t("footer_copyright")}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
