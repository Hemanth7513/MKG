"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageContext";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/Icons";

export default function HomeClient() {
  const { t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  const sections = [
    {
      num: "01",
      title: t("nav_collections"),
      desc: t("cat_subtitle"),
      cta: t("hero_cta"),
      href: "/collections",
    },
    {
      num: "02",
      title: t("nav_about"),
      desc: t("about_monogram_desc"),
      cta: t("about_title"),
      href: "/about",
    },
    {
      num: "03",
      title: t("nav_contact"),
      desc: t("showroom_desc"),
      cta: t("showroom_cta_contact"),
      href: "/contact",
    },
  ];

  return (
    <main>
      {/* ═══ IMMERSIVE EDITORIAL HERO ═══ */}
      <section
        style={{
          minHeight: "calc(100svh - var(--nav-height))",
          display: "flex",
          alignItems: "center",
          paddingBlock: "clamp(36px, 6vw, 72px)",
        }}
      >
        <div className="section-container">
          <div className="hero-grid">
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <h1 className="h1-hero">
                {t("hero_title_line1")}
                <br />
                <span className="text-italic-gold">{t("hero_title_line2")}</span>
              </h1>

              <p
                style={{
                  maxWidth: 500,
                  fontSize: "var(--p-size)",
                  color: "var(--muted)",
                  lineHeight: 1.72,
                }}
              >
                {t("hero_subtitle")}
              </p>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", paddingTop: 6 }}>
                <Link href="/collections" className="btn-editorial btn-primary-solid">
                  {t("hero_cta")}
                  <ArrowRightIcon size={15} />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial btn-outline"
                >
                  <WhatsAppIcon size={16} />
                  {t("hero_whatsapp")}
                </a>
              </div>
            </div>

            <div className="editorial-frame">
              <div className="editorial-frame-inner" style={{ aspectRatio: "4 / 5", maxHeight: "72svh" }}>
                <Image
                  src="/images/three-piece.jpg"
                  alt="Mohan Krishna Garments wholesale ladies wear"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  style={{ objectFit: "cover", objectPosition: "top center" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ QUIET EDITORIAL INDEX (LINKS INTO NAVBAR DESTINATIONS) ═══ */}
      <section
        className="section-divider"
        aria-label={t("nav_aria")}
        style={{ paddingBlock: "clamp(40px, 5vw, 64px)", background: "var(--surface)" }}
      >
        <div className="section-container">
          <div className="steps-grid-3">
            {sections.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  paddingRight: 16,
                }}
              >
                <span className="index-num" style={{ color: "var(--secondary)" }}>
                  {item.num}
                </span>
                <h2 className="h3-card" style={{ fontSize: "1.6rem" }}>
                  {item.title}
                </h2>
                <p style={{ fontSize: "0.9rem", color: "var(--muted)", lineHeight: 1.65, flexGrow: 1 }}>
                  {item.desc}
                </p>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    marginTop: 6,
                    fontSize: "0.74rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "var(--primary)",
                  }}
                >
                  {item.cta}
                  <ArrowRightIcon size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
