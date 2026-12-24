"use client";

import Logo from "./Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import VisitingCardFlip from "./VisitingCardFlip";
import { useLanguage, Language } from "./LanguageContext";
import { HERITAGE_EASE } from "@/lib/framer";

const LANG_OPTIONS: { code: Language; short: string; label: string }[] = [
  { code: "en", short: "EN", label: "English" },
  { code: "te", short: "తె", label: "తెలుగు" },
  { code: "hi", short: "हि", label: "हिन्दी" },
];

const GlobeIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    style={{ width: 13, height: 13, flexShrink: 0, opacity: 0.72 }}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const CardIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    style={{ width: 13, height: 13, flexShrink: 0 }}
  >
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
  </svg>
);

export default function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [langMenuPath, setLangMenuPath] = useState<string | null>(null);

  const navRef = useRef<HTMLElement>(null);
  const langMenuRef = useRef<HTMLDivElement>(null);

  const mobileMenuOpen = mobileMenuPath === pathname;
  const langMenuOpen = langMenuPath === pathname;

  const setMobileMenuOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMobileMenuPath((prevPath) => {
      const prevOpen = prevPath === pathname;
      const shouldOpen = typeof next === "function" ? next(prevOpen) : next;
      return shouldOpen ? pathname : null;
    });
  };

  const setLangMenuOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setLangMenuPath((prevPath) => {
      const prevOpen = prevPath === pathname;
      const shouldOpen = typeof next === "function" ? next(prevOpen) : next;
      return shouldOpen ? pathname : null;
    });
  };

  const activeLangOption = LANG_OPTIONS.find((opt) => opt.code === language) ?? LANG_OPTIONS[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen && !langMenuOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuPath(null);
        setLangMenuPath(null);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (langMenuOpen && langMenuRef.current && !langMenuRef.current.contains(target)) {
        setLangMenuPath(null);
      }
      if (mobileMenuOpen && navRef.current && !navRef.current.contains(target)) {
        setMobileMenuPath(null);
      }
    };

    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileMenuOpen, langMenuOpen]);

  // Ultra-clean editorial navigation echoing "07 Heritage"
  const navLinks = [
    { name: language === "en" ? "Collections" : t("nav_collections"), path: "/collections" },
    { name: language === "en" ? "About" : t("nav_about"), path: "/about" },
    { name: language === "en" ? "Contact" : t("nav_contact"), path: "/contact" },
  ];

  return (
    <>
      <nav ref={navRef} className={`nav-container ${scrolled ? "scrolled" : ""}`} aria-label="Main navigation">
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
                fontSize: scrolled ? "1.32rem" : "1.46rem",
                letterSpacing: "0.005em",
                whiteSpace: "nowrap",
                transition: "font-size 0.3s ease",
              }}
            >
              MK Garments
            </span>
          </Link>

          {/* Serene Desktop Navigation — just Collections · About · Contact + quiet utility icons */}
          <div className="nav-links nav-links-desktop" style={{ gap: 32 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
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
                        layoutId="heritage-nav-underline"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        style={{
                          position: "absolute",
                          left: 0,
                          right: 0,
                          bottom: 0,
                          height: 1.5,
                          background: "var(--primary)",
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                paddingLeft: 18,
                borderLeft: "1px solid var(--border)",
              }}
            >
              {/* Quiet Language Dropdown */}
              <div ref={langMenuRef} style={{ position: "relative" }}>
                <button
                  type="button"
                  onClick={() => setLangMenuOpen((v) => !v)}
                  aria-label={`Change language (current: ${activeLangOption.label})`}
                  aria-haspopup="menu"
                  aria-expanded={langMenuOpen}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    padding: "5px 8px",
                    borderRadius: 3,
                    border: "1px solid transparent",
                    background: langMenuOpen ? "var(--surface)" : "transparent",
                    color: "var(--foreground)",
                    fontSize: "0.68rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    cursor: "pointer",
                  }}
                >
                  <GlobeIcon />
                  <span>{activeLangOption.short}</span>
                </button>

                <AnimatePresence>
                  {langMenuOpen && (
                    <motion.div
                      role="menu"
                      aria-label="Select language"
                      initial={{ opacity: 0, y: -6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.96 }}
                      transition={{ duration: 0.2, ease: HERITAGE_EASE }}
                      style={{
                        position: "absolute",
                        top: "calc(100% + 8px)",
                        right: 0,
                        minWidth: 124,
                        background: "var(--surface-card)",
                        border: "1px solid var(--border-gold)",
                        borderRadius: 6,
                        boxShadow: "var(--shadow-md)",
                        padding: 4,
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        zIndex: 2100,
                      }}
                    >
                      {LANG_OPTIONS.map((opt) => {
                        const active = language === opt.code;
                        return (
                          <button
                            key={opt.code}
                            type="button"
                            role="menuitemradio"
                            aria-checked={active}
                            onClick={() => {
                              setLanguage(opt.code);
                              setLangMenuOpen(false);
                            }}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              width: "100%",
                              border: "none",
                              borderRadius: 4,
                              padding: "7px 10px",
                              fontSize: "0.78rem",
                              fontWeight: active ? 700 : 500,
                              cursor: "pointer",
                              background: active ? "rgba(116, 28, 19, 0.08)" : "transparent",
                              color: active ? "var(--primary)" : "var(--foreground)",
                              textAlign: "left",
                            }}
                          >
                            <span>{opt.label}</span>
                            {active && <span aria-hidden="true">✓</span>}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                className="nav-card-btn"
                onClick={() => setCardOpen(true)}
                aria-label="View Visiting Card"
                title="Digital Visiting Card"
                style={{ display: "inline-flex", alignItems: "center", gap: 5 }}
              >
                <CardIcon />
                <span>{t("nav_card")}</span>
              </button>
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="nav-mobile-controls" style={{ display: "none", alignItems: "center", gap: 8 }}>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              style={{
                width: 38,
                height: 38,
                borderRadius: 4,
                border: "1px solid var(--border-gold)",
                background: "var(--surface-card)",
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

        {/* Mobile Drawer */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: HERITAGE_EASE }}
              style={{
                width: "100%",
                maxWidth: 1320,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                gap: 4,
                marginTop: 8,
                borderTop: "1px solid var(--border-gold)",
              }}
            >
              <div style={{ paddingTop: 10, display: "flex", flexDirection: "column", gap: 4 }}>
                {[
                  { name: language === "en" ? "Home" : t("nav_home"), path: "/" },
                  ...navLinks,
                  { name: t("nav_help"), path: "/ai-assistant" },
                ].map((link) => (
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

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    paddingTop: 10,
                    marginTop: 6,
                    paddingBottom: 6,
                    borderTop: "1px solid var(--border)",
                  }}
                >
                  <div role="group" aria-label="Language switcher" style={{ display: "inline-flex", gap: 4 }}>
                    {LANG_OPTIONS.map((opt) => {
                      const active = language === opt.code;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => setLanguage(opt.code)}
                          aria-pressed={active}
                          style={{
                            border: `1px solid ${active ? "var(--primary)" : "var(--border-gold)"}`,
                            borderRadius: 3,
                            padding: "5px 11px",
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            cursor: "pointer",
                            background: active ? "var(--primary)" : "transparent",
                            color: active ? "#f9f1e2" : "var(--foreground)",
                          }}
                        >
                          {opt.short}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    className="nav-card-btn"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setCardOpen(true);
                    }}
                    style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "7px 12px" }}
                  >
                    <CardIcon />
                    <span>{t("nav_card_full")}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <VisitingCardFlip isOpen={cardOpen} onClose={() => setCardOpen(false)} />
    </>
  );
}
