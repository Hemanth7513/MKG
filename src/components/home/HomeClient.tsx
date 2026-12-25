"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import { COLLECTIONS } from "@/lib/collections";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { RevealBlock, StoreTicker, STORE_EASE } from "@/components/ui/MotionPrimitives";

const HERO_SLIDES = [
  { id: "3piece", img: "/images/three-piece.jpg", label: "3-Piece Sets", tag: "Bestseller" },
  { id: "lehangas", img: "/images/lehanga.png", label: "Bridal & Festive Lehangas", tag: "Festive Edit" },
  { id: "fancy", img: "/images/fancy.png", label: "Fancy Wear", tag: "Fusion Edit" },
  { id: "coord", img: "/images/coord-set.png", label: "Co-ord Sets", tag: "New Arrival" },
] as const;

const TICKER_ITEMS = [
  "Wholesale Only",
  "Direct from Surat & Ahmedabad Mills",
  "Fresh Stock Every 10 Days",
  "50+ Legging Shades",
  "One Town, Vijayawada · Since 1999",
] as const;

const STORE_PROMISES = [
  {
    title: "Established 1999",
    desc: "Over 25 years serving retail shops & boutiques across AP & Telangana.",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "Direct Mill Rates",
    desc: "Sourced directly from manufacturers in Surat & Ahmedabad with no middlemen.",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </svg>
    ),
  },
  {
    title: "10-Day Fresh Cycle",
    desc: "New seasonal prints and festive catalogues rotated into showroom regularly.",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <polyline points="23 4 23 10 17 10" />
        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
      </svg>
    ),
  },
  {
    title: "Showroom & Dispatch",
    desc: "Visit One Town, Vijayawada or coordinate bulk parcel dispatch on WhatsApp.",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
] as const;

export default function HomeClient() {
  const { t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 130, damping: 28 });
  const frameY = useTransform(smoothScroll, [0, 1], [0, 44]);
  const copyY = useTransform(smoothScroll, [0, 1], [0, 22]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeSlide = HERO_SLIDES[slideIndex];

  return (
    <main>
      {/* ═══ STOREFRONT EDITORIAL HERO WITH LIVE LOOKBOOK SLIDER ═══ */}
      <section
        ref={heroRef}
        style={{
          minHeight: "calc(100svh - var(--nav-height))",
          display: "flex",
          alignItems: "center",
          paddingBlock: "clamp(32px, 5vw, 64px)",
          overflow: "hidden",
        }}
      >
        <div className="section-container">
          <div className="hero-grid">
            <motion.div
              style={{ display: "flex", flexDirection: "column", gap: 20, y: copyY }}
            >
              <RevealBlock immediate delay={0.04} y={14}>
                <span className="eyebrow">{t("est_label")} • One Town, Vijayawada</span>
              </RevealBlock>

              <RevealBlock immediate delay={0.12} y={22}>
                <h1 className="h1-hero">
                  {t("hero_title_line1")}
                  <br />
                  <span className="text-italic-gold">{t("hero_title_line2")}</span>
                </h1>
              </RevealBlock>

              <RevealBlock immediate delay={0.2} y={16}>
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
              </RevealBlock>

              <RevealBlock immediate delay={0.28} y={14}>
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
              </RevealBlock>

              <RevealBlock immediate delay={0.36} y={12}>
                <div className="hero-meta-strip" style={{ marginTop: 8 }}>
                  <div>
                    <p className="index-num">POLICY</p>
                    <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--primary)", marginTop: 2 }}>
                      Wholesale Only
                    </p>
                  </div>
                  <div>
                    <p className="index-num">STOCK CYCLE</p>
                    <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--primary)", marginTop: 2 }}>
                      Every 10 Days
                    </p>
                  </div>
                  <div>
                    <p className="index-num">SOURCING</p>
                    <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--primary)", marginTop: 2 }}>
                      Surat &amp; Ahmedabad
                    </p>
                  </div>
                </div>
              </RevealBlock>
            </motion.div>

            {/* Right: Parallax Editorial Lookbook Slider */}
            <motion.div
              style={{ y: frameY }}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.14, ease: STORE_EASE }}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="editorial-frame">
                <div
                  className="editorial-frame-inner"
                  style={{ aspectRatio: "4 / 5", maxHeight: "70svh" }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide.id}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.65, ease: STORE_EASE }}
                      style={{ position: "absolute", inset: 0 }}
                    >
                      <Image
                        src={activeSlide.img}
                        alt={`${activeSlide.label} — Mohan Krishna Garments`}
                        fill
                        priority={slideIndex === 0}
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        style={{ objectFit: "cover", objectPosition: "top center" }}
                      />
                    </motion.div>
                  </AnimatePresence>

                  <div
                    style={{
                      position: "absolute",
                      insetInline: 0,
                      bottom: 0,
                      padding: "36px 18px 16px",
                      background:
                        "linear-gradient(to top, rgba(6, 33, 28, 0.88) 0%, rgba(6, 33, 28, 0.25) 60%, transparent 100%)",
                      display: "flex",
                      alignItems: "flex-end",
                      justifyContent: "space-between",
                      gap: 12,
                      color: "#fdfcf7",
                      zIndex: 2,
                    }}
                  >
                    <div>
                      <p
                        style={{
                          fontSize: "0.64rem",
                          fontWeight: 700,
                          letterSpacing: "0.16em",
                          textTransform: "uppercase",
                          color: "var(--secondary-light)",
                          marginBottom: 2,
                        }}
                      >
                        {activeSlide.tag}
                      </p>
                      <p
                        style={{
                          fontFamily: "var(--display-font)",
                          fontSize: "1.45rem",
                          fontWeight: 600,
                          lineHeight: 1.1,
                        }}
                      >
                        {activeSlide.label}
                      </p>
                    </div>

                    <div role="tablist" aria-label="Featured looks" style={{ display: "flex", gap: 6, paddingBottom: 4 }}>
                      {HERO_SLIDES.map((slide, idx) => {
                        const active = idx === slideIndex;
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            aria-label={`Show ${slide.label}`}
                            onClick={() => setSlideIndex(idx)}
                            style={{
                              width: active ? 22 : 7,
                              height: 7,
                              borderRadius: 2,
                              border: "none",
                              background: active ? "var(--secondary-light)" : "rgba(255,255,255,0.45)",
                              cursor: "pointer",
                              padding: 0,
                              transition: "width 0.28s ease, background-color 0.28s ease",
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ STORE ANNOUNCEMENT TICKER ═══ */}
      <StoreTicker items={TICKER_ITEMS} speed={34} />

      {/* ═══ SHOP BY CATEGORY (STOREFRONT VISUAL TILES) ═══ */}
      <section className="section-band">
        <div className="section-container">
          <RevealBlock>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                flexWrap: "wrap",
                gap: 16,
                marginBottom: "clamp(24px, 3vw, 36px)",
              }}
            >
              <div>
                <span className="eyebrow" style={{ marginBottom: 8 }}>
                  Wholesale Storefront
                </span>
                <h2 className="h2-section">Shop by Category</h2>
              </div>
              <Link href="/collections" className="btn-editorial btn-outline btn-sm">
                View All Collections
                <ArrowRightIcon size={14} />
              </Link>
            </div>
          </RevealBlock>

          <div className="lookbook-grid">
            {COLLECTIONS.map((item, idx) => (
              <RevealBlock key={item.id} delay={idx * 0.05} y={24}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.26, ease: STORE_EASE }}
                  style={{ height: "100%" }}
                >
                  <Link
                    href={`/collections?category=${item.id}`}
                    className="catalogue-card"
                    style={{ textDecoration: "none", color: "inherit", height: "100%" }}
                  >
                    <div className="catalogue-media">
                      <Image
                        src={item.img}
                        alt={t(item.titleKey)}
                        fill
                        sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="catalogue-img"
                      />
                      <span className="tag-flag">{t(item.tagKey)}</span>
                    </div>
                    <div
                      style={{
                        padding: "16px 18px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                      }}
                    >
                      <div>
                        <h3 className="h3-card" style={{ fontSize: "1.32rem" }}>
                          {t(item.titleKey)}
                        </h3>
                        <p style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: 2 }}>
                          {t(item.moqKey)}
                        </p>
                      </div>
                      <span
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: "var(--radius-sm)",
                          border: "1px solid var(--border)",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--primary)",
                          flexShrink: 0,
                        }}
                      >
                        <ArrowRightIcon size={15} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ STORE PROMISES STRIP ═══ */}
      <section
        className="section-divider"
        style={{ background: "var(--surface)", paddingBlock: "clamp(40px, 5vw, 60px)" }}
      >
        <div className="section-container">
          <div className="steps-grid-4">
            {STORE_PROMISES.map((promise, idx) => (
              <RevealBlock key={promise.title} delay={idx * 0.06} y={18}>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <span
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: "var(--radius-sm)",
                      background: "var(--accent)",
                      color: "var(--primary)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {promise.icon}
                  </span>
                  <h3 className="h3-card" style={{ fontSize: "1.22rem" }}>
                    {promise.title}
                  </h3>
                  <p style={{ fontSize: "0.86rem", color: "var(--muted)", lineHeight: 1.62 }}>
                    {promise.desc}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ RETAIL PARTNER INVITATION ═══ */}
      <section className="section-band">
        <div className="section-container">
          <RevealBlock>
            <div
              className="surface-dark"
              style={{
                padding: "clamp(32px, 5vw, 56px)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 24,
              }}
            >
              <div>
                <span className="eyebrow eyebrow-light" style={{ marginBottom: 10 }}>
                  For Retailers &amp; Boutiques
                </span>
                <h2 className="h2-section" style={{ color: "#fdfcf7" }}>
                  Visit Our Vijayawada Showroom
                </h2>
                <p
                  style={{
                    color: "rgba(253, 252, 247, 0.78)",
                    fontSize: "0.94rem",
                    marginTop: 8,
                    maxWidth: 500,
                  }}
                >
                  Open Monday to Saturday, 10:00 AM – 8:00 PM at Naaganna Trade One Mall, One Town.
                </p>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/contact" className="btn-editorial btn-gold-light">
                  Showroom &amp; Contact
                  <ArrowRightIcon size={15} />
                </Link>
                <Link href="/about" className="btn-editorial btn-outline-light">
                  Our Story
                </Link>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </main>
  );
}
