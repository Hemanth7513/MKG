"use client";

import Logo from "./Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import VisitingCardFlip from "./VisitingCardFlip";
import { useLanguage, Language } from "./LanguageContext";
import { SPRING_SNAPPY } from "@/lib/motion";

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

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 40;
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t("nav_home"), path: "/" },
    { name: t("nav_collections"), path: "/collections" },
    { name: t("nav_about"), path: "/about" },
    { name: t("nav_contact"), path: "/contact" },
  ];

  return (
    <>
      <nav className={`nav-container ${scrolled ? "scrolled" : ""}`} aria-label="Main navigation">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: 16 }}>
          <Link
            href="/"
            className="nav-logo-link"
            style={{ display: "inline-flex", alignItems: "center", gap: 10 }}
            onClick={() => setMobileMenuOpen(false)}
          >
            <Logo size={scrolled ? 28 : 34} />
            <span
              style={{
                color: "#fdfcf7",
                fontFamily: "var(--display-font)",
                fontWeight: 600,
                fontStyle: "italic",
                fontSize: "1.12rem",
                letterSpacing: "0.02em",
                whiteSpace: "nowrap",
              }}
            >
              Mohan Krishna
            </span>
          </Link>

          {/* Desktop links */}
          <div className="nav-links nav-links-desktop">
            {navLinks.map((link) => {
              const active = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`nav-link-item ${active ? "active" : ""}`}
                  style={{ padding: "6px 0", display: "inline-block" }}
                >
                  {link.name}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={SPRING_SNAPPY}
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 1.5,
                        background: "var(--secondary-light)",
                      }}
                    />
                  )}
                </Link>
              );
            })}

            {/* Language Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              style={{
                display: "inline-flex",
                alignItems: "center",
                background: "rgba(255,255,255,0.08)",
                borderRadius: 100,
                padding: 3,
                border: "1px solid rgba(184, 146, 46, 0.25)",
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
                      position: "relative",
                      border: "none",
                      borderRadius: 100,
                      padding: "4px 9px",
                      fontSize: "0.62rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      background: active ? "var(--secondary-light)" : "transparent",
                      color: active ? "#001f19" : "rgba(253,252,247,0.78)",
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
              className="nav-link-item nav-card-btn"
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
                background: "rgba(255,255,255,0.08)",
                borderRadius: 100,
                padding: 2,
                border: "1px solid rgba(184, 146, 46, 0.25)",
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
                      background: active ? "var(--secondary-light)" : "transparent",
                      color: active ? "#001f19" : "rgba(253,252,247,0.78)",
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
                width: 38,
                height: 38,
                borderRadius: "50%",
                border: "1px solid rgba(184, 146, 46, 0.4)",
                background: "rgba(255,255,255,0.08)",
                color: "#fdfcf7",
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
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24 }}
              style={{
                width: "100%",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                paddingTop: 12,
                borderTop: "1px solid rgba(184, 146, 46, 0.2)",
              }}
            >
              {[...navLinks, { name: "AI HELP", path: "/ai-assistant" }].map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`nav-link-item ${pathname === link.path ? "active" : ""}`}
                  style={{
                    padding: "9px 6px",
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
                className="nav-link-item nav-card-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCardOpen(true);
                }}
                style={{ width: "100%", marginTop: 4, padding: "10px 16px" }}
              >
                {t("nav_card")}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <VisitingCardFlip isOpen={cardOpen} onClose={() => setCardOpen(false)} />
    </>
  );
}
