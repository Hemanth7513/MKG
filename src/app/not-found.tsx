"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <main
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "64px 20px",
      }}
    >
      <div style={{ maxWidth: 540, textAlign: "center", display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
        <p className="mono-meta" style={{ color: "var(--secondary)" }}>
          {t("not_found_eyebrow")}
        </p>
        <h1 className="h1-hero" style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}>
          {t("not_found_title")}
        </h1>
        <p style={{ color: "var(--muted)", fontSize: "0.96rem", maxWidth: 440 }}>
          {t("not_found_desc")}
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
          <Link href="/" className="btn-editorial btn-primary-solid">
            {t("not_found_home")}
          </Link>
          <Link href="/collections" className="btn-editorial btn-outline">
            {t("hero_cta")}
          </Link>
        </div>
      </div>
    </main>
  );
}
