"use client";

import React from "react";
import Link from "next/link";
import { t } from "@/lib/i18n";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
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
      <div
        className="surface-card"
        style={{
          maxWidth: 520,
          width: "100%",
          padding: "36px 28px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <h1 className="h2-section">{t("err_title")}</h1>
        <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>{t("err_desc")}</p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 8 }}>
          <button type="button" onClick={reset} className="btn-editorial btn-primary-solid btn-sm">
            {t("err_retry")}
          </button>
          <Link href="/" className="btn-editorial btn-outline btn-sm">
            {t("not_found_home")}
          </Link>
        </div>
      </div>
    </main>
  );
}
