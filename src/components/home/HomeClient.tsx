"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { t } from "@/lib/i18n";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { EDITORIAL_EASE, MaskedReveal } from "@/lib/motion";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/Icons";

export default function HomeClient() {
  const whatsappUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <main className="home-cover">
      <div className="section-container">
        <motion.div
          className="home-cover-inner"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        >
          <motion.span
            className="eyebrow eyebrow-plain"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: EDITORIAL_EASE }}
          >
            {t("hero_eyebrow")}
          </motion.span>

          <h1 className="h1-hero">
            <MaskedReveal immediate delay={0.08}>
              {t("hero_title_line1")}
            </MaskedReveal>
            <MaskedReveal immediate delay={0.18}>
              <span className="text-italic-gold">{t("hero_title_line2")}</span>
            </MaskedReveal>
          </h1>

          <motion.div
            className="textile-rule"
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EDITORIAL_EASE }}
            style={{ maxWidth: 260, transformOrigin: "center" }}
          >
            <span className="textile-diamond" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EDITORIAL_EASE }}
            style={{
              maxWidth: 540,
              fontSize: "var(--p-size)",
              color: "var(--muted)",
              lineHeight: 1.72,
            }}
          >
            {t("hero_subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36, ease: EDITORIAL_EASE }}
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
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
