"use client";

import Logo from "./Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef } from "react";
import VisitingCardFlip from "./VisitingCardFlip";
import { useLanguage, Language } from "./LanguageContext";
import { gsap, useGSAP, ScrollTrigger, ZARI_EASE, SILK_EASE, prefersReducedMotion } from "@/lib/gsap";

const LANG_OPTIONS: { code: Language; label: string; aria: string }[] = [
  { code: "en", label: "EN", aria: "Switch language to English" },
  { code: "te", label: "తె", aria: "Switch language to Telugu" },
  { code: "hi", label: "हि", aria: "Switch language to Hindi" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinksWrapRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const isScrolled = self.scroll() > 36;
        setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
      },
    });
    return () => trigger.kill();
  });

  useGSAP(
    () => {
      const container = navLinksWrapRef.current;
      const indicator = indicatorRef.current;
      const activeEl = linkRefs.current[pathname];

      if (!container || !indicator) return;

      if (!activeEl) {
        gsap.to(indicator, { opacity: 0, duration: 0.2 });
        return;
      }

      const containerRect = container.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();
      const left = activeRect.left - containerRect.left;

      if (prefersReducedMotion()) {
        gsap.set(indicator, { x: left, width: activeRect.width, opacity: 1 });
        return;
      }

      gsap.to(indicator, {
        x: left,
        width: activeRect.width,
        opacity: 1,
        duration: 0.42,
        ease: ZARI_EASE,
      });
    },
    { scope: navLinksWrapRef, dependencies: [pathname, language, scrolled] }
  );

  useGSAP(
    () => {
      const drawer = mobileDrawerRef.current;
      if (!drawer) return;

      if (prefersReducedMotion()) {
        drawer.style.display = mobileMenuOpen ? "flex" : "none";
        drawer.style.height = "auto";
        drawer.style.opacity = mobileMenuOpen ? "1" : "0";
        return;
      }

      if (mobileMenuOpen) {
        gsap.set(drawer, { display: "flex", height: "auto", opacity: 1 });
        const fullHeight = drawer.scrollHeight;
        gsap.fromTo(
          drawer,
          { height: 0, opacity: 0 },
          { height: fullHeight, opacity: 1, duration: 0.34, ease: SILK_EASE }
        );
      } else {
        gsap.to(drawer, {
          height: 0,
          opacity: 0,
          duration: 0.22,
          ease: "power2.in",
          onComplete: () => {
            if (mobileDrawerRef.current) {
              mobileDrawerRef.current.style.display = "none";
            }
          },
        });
      }
    },
    { dependencies: [mobileMenuOpen] }
  );

  const navLinks = [
    { name: t("nav_home"), path: "/" },
    { name: t("nav_collections"), path: "/collections" },
    { name: t("nav_about"), path: "/about" },
    { name: t("nav_contact"), path: "/contact" },
  ];

  return (
    <>
      <nav className={`nav-container ${scrolled ? "scrolled" : ""}`} aria-label="Main navigation">
        <div className="nav-inner">
          <Link
            href="/"
            className="nav-logo-link"
            style={{ display: "inline-flex", alignItems: "center", gap: 10 }}
            onClick={() => setMobileMenuOpen(false)}
          >
            <Logo size={scrolled ? 26 : 30} />
            <span
              style={{
                color: "var(--primary)",
                fontFamily: "var(--display-font)",
                fontWeight: 700,
                fontSize: "1.22rem",
                letterSpacing: "0.01em",
                whiteSpace: "nowrap",
              }}
            >
              MK Garments
            </span>
          </Link>

          {/* Clean, Uncluttered Desktop Links */}
          <div className="nav-links nav-links-desktop">
            <div
              ref={navLinksWrapRef}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: 26,
              }}
            >
              {navLinks.map((link) => {
                const active = pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    ref={(el) => {
                      linkRefs.current[link.path] = el;
                    }}
                    className={`nav-link-item ${active ? "active" : ""}`}
                    style={{ padding: "6px 0", display: "inline-block" }}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <span
                ref={indicatorRef}
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  height: 1.5,
                  width: 0,
                  opacity: 0,
                  background: "var(--primary)",
                  pointerEvents: "none",
                }}
              />
            </div>

            <div
              role="group"
              aria-label="Language switcher"
              style={{
                display: "inline-flex",
                alignItems: "center",
                background: "rgba(125, 31, 22, 0.06)",
                borderRadius: 100,
                padding: 2,
                border: "1px solid var(--border)",
              }}
            >
              {LANG_OPTIONS.map((opt) => {
                const active = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    aria-label={opt.aria}
                    aria-pressed={active}
                    style={{
                      border: "none",
                      borderRadius: 100,
                      padding: "4px 8px",
                      fontSize: "0.62rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      background: active ? "var(--primary)" : "transparent",
                      color: active ? "#fcf8ef" : "var(--foreground)",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="nav-card-btn"
              onClick={() => setCardOpen(true)}
              aria-label="View Visiting Card"
            >
              {t("nav_card")}
            </button>
          </div>

          {/* Mobile controls */}
          <div className="nav-mobile-controls" style={{ display: "none", alignItems: "center", gap: 8 }}>
            <div
              role="group"
              aria-label="Language switcher"
              style={{
                display: "inline-flex",
                alignItems: "center",
                background: "rgba(125, 31, 22, 0.06)",
                borderRadius: 100,
                padding: 2,
                border: "1px solid var(--border)",
              }}
            >
              {LANG_OPTIONS.map((opt) => {
                const active = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    aria-label={opt.aria}
                    aria-pressed={active}
                    style={{
                      border: "none",
                      borderRadius: 100,
                      padding: "4px 7px",
                      fontSize: "0.6rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      background: active ? "var(--primary)" : "transparent",
                      color: active ? "#fcf8ef" : "var(--foreground)",
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                border: "1px solid var(--border)",
                background: "var(--surface)",
                color: "var(--primary)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              {mobileMenuOpen ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 17, height: 17 }}>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 17, height: 17 }}>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <div
          ref={mobileDrawerRef}
          style={{
            display: "none",
            width: "100%",
            maxWidth: 1360,
            overflow: "hidden",
            flexDirection: "column",
            gap: 6,
            paddingTop: 12,
            marginTop: 8,
            borderTop: "1px solid var(--border)",
          }}
        >
          {[...navLinks, { name: "AI HELP", path: "/ai-assistant" }].map((link) => (
            <Link
              key={link.path}
              href={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`nav-link-item ${pathname === link.path ? "active" : ""}`}
              style={{
                padding: "9px 4px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>{link.name}</span>
              <span style={{ opacity: 0.45 }}>→</span>
            </Link>
          ))}
          <button
            type="button"
            className="nav-card-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              setCardOpen(true);
            }}
            style={{ width: "100%", marginTop: 4, padding: "10px 16px" }}
          >
            {t("nav_card")}
          </button>
        </div>
      </nav>

      <VisitingCardFlip isOpen={cardOpen} onClose={() => setCardOpen(false)} />
    </>
  );
}
