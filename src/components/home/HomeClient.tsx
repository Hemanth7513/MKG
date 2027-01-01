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
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
        >
          <span className="eyebrow eyebrow-plain">{t("hero_eyebrow")}</span>

          <h1 className="h1-hero">
            <MaskedReveal immediate delay={0.04}>
              {t("hero_title_line1")}
            </MaskedReveal>
            <MaskedReveal immediate delay={0.12}>
              <span className="text-italic-gold">{t("hero_title_line2")}</span>
            </MaskedReveal>
          </h1>

          <motion.div
            className="textile-rule"
            aria-hidden="true"
            initial={{ scaleX: 0.35 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EDITORIAL_EASE }}
            style={{ maxWidth: 260, transformOrigin: "center" }}
          >
            <span className="textile-diamond" />
          </motion.div>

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
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link href="/collections" className="btn-editorial btn-primary-solid">
                {t("hero_cta")}
                <ArrowRightIcon size={15} />
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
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
          </div>
        </motion.div>
      </div>
    </main>
  );
}
