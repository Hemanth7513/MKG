import React from "react";
import Link from "next/link";
import { t } from "@/lib/i18n";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/Icons";

export default function HomeClient() {
  const whatsappUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <main className="home-cover">
      <div className="section-container">
        <div className="home-cover-inner">
          <span className="eyebrow eyebrow-plain">{t("hero_eyebrow")}</span>

          <h1 className="h1-hero">
            {t("hero_title_line1")}
            <br />
            <span className="text-italic-gold">{t("hero_title_line2")}</span>
          </h1>

          <div className="textile-rule" aria-hidden="true" style={{ maxWidth: 260 }}>
            <span className="textile-diamond" />
          </div>

          <p
            style={{
              maxWidth: 540,
              fontSize: "var(--p-size)",
              color: "var(--muted)",
              lineHeight: 1.72,
            }}
          >
            {t("hero_subtitle")}
          </p>

          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              justifyContent: "center",
              paddingTop: 6,
            }}
          >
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
      </div>
    </main>
  );
}
