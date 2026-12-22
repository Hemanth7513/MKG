"use client";

import Logo from "./Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import VisitingCardFlip from "./VisitingCardFlip";
import Magnetic from "./Magnetic";
import { useLanguage, Language } from "./LanguageContext";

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
      const isScrolled = window.scrollY > 50;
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
          <Magnetic strength={0.2}>
            <Link
              href="/"
              className="nav-logo-link"
              style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10 }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                <Logo size={scrolled ? 30 : 38} />
              </motion.div>
              <span
                className="nav-brand-text"
                style={{
                  color: "#fff",
                  fontFamily: "var(--display-font)",
                  fontWeight: 700,
                  fontSize: "1rem",
                  letterSpacing: "1.5px",
                  whiteSpace: "nowrap",
                }}
              >
                MK GARMENTS
              </span>
            </Link>
          </Magnetic>

          {/* Desktop links */}
          <div className="nav-links nav-links-desktop" style={{ display: "flex", alignItems: "center", gap: "22px" }}>
            {navLinks.map((link) => (
              <Magnetic key={link.path} strength={0.25}>
                <Link
                  href={link.path}
                  className={`nav-link-item ${pathname === link.path ? "active" : ""}`}
                  style={{ position: "relative", display: "inline-block" }}
                >
                  <motion.span whileHover={{ y: -2 }} transition={{ duration: 0.15 }}>
                    {link.name}
                  </motion.span>
                  {pathname === link.path && (
                    <motion.div
                      layoutId="nav-underline"
                      className="nav-underline-indicator"
                      style={{
                        position: "absolute",
                        bottom: "-8px",
                        left: 0,
                        right: 0,
                        height: "2px",
                        background: "var(--secondary)",
                        boxShadow: "0 0 8px var(--secondary)",
                      }}
                    />
                  )}
                </Link>
              </Magnetic>
            ))}

            {/* Language Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              style={{
                display: "inline-flex",
                alignItems: "center",
                background: "rgba(255,255,255,0.08)",
                borderRadius: "100px",
                padding: "3px",
                border: "1px solid rgba(197, 160, 40, 0.28)",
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
                      borderRadius: "100px",
                      padding: "4px 9px",
                      fontSize: "0.62rem",
                      fontWeight: 800,
                      cursor: "pointer",
                      background: active ? "var(--secondary)" : "transparent",
                      color: active ? "#002d25" : "rgba(255,255,255,0.75)",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Visiting Card trigger */}
            <Magnetic strength={0.3}>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="nav-link-item nav-card-btn"
                onClick={() => setCardOpen(true)}
                aria-label="View Visiting Card"
              >
                {t("nav_card")}
              </motion.button>
            </Magnetic>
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
                borderRadius: "100px",
                padding: "2px",
                border: "1px solid rgba(197, 160, 40, 0.28)",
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
                      borderRadius: "100px",
                      padding: "4px 7px",
                      fontSize: "0.6rem",
                      fontWeight: 800,
                      cursor: "pointer",
                      background: active ? "var(--secondary)" : "transparent",
                      color: active ? "#002d25" : "rgba(255,255,255,0.78)",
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
                border: "1px solid rgba(197, 160, 40, 0.4)",
                background: "rgba(255,255,255,0.08)",
                color: "#fff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              {mobileMenuOpen ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ width: 18, height: 18 }}>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ width: 18, height: 18 }}>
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
              transition={{ duration: 0.25 }}
              className="nav-mobile-drawer"
              style={{
                width: "100%",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                paddingTop: 14,
                borderTop: "1px solid rgba(197, 160, 40, 0.2)",
              }}
            >
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`nav-link-item ${pathname === link.path ? "active" : ""}`}
                  style={{
                    padding: "8px 4px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>{link.name}</span>
                  <span style={{ opacity: 0.45 }}>→</span>
                </Link>
              ))}
              <Link
                href="/ai-assistant"
                onClick={() => setMobileMenuOpen(false)}
                className={`nav-link-item ${pathname === "/ai-assistant" ? "active" : ""}`}
                style={{
                  padding: "8px 4px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>AI HELP</span>
                <span style={{ opacity: 0.45 }}>→</span>
              </Link>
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

      {/* Modal rendered outside nav */}
      <VisitingCardFlip isOpen={cardOpen} onClose={() => setCardOpen(false)} />
    </>
  );
}
