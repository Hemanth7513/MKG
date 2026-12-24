"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "./LanguageContext";
import { HERITAGE_EASE } from "@/lib/framer";

export default function Navbar() {
  const pathname = usePathname();
  const { language, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const mobileMenuOpen = mobileMenuPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuPath(null);
    };
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMobileMenuPath(null);
      }
    };

    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleOutside);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: language === "en" ? "Collections" : t("nav_collections"), path: "/collections" },
    { name: language === "en" ? "About" : t("nav_about"), path: "/about" },
    { name: language === "en" ? "Contact" : t("nav_contact"), path: "/contact" },
  ];

  return (
    <nav
      ref={navRef}
      className={`nav-container ${scrolled ? "scrolled" : ""}`}
      aria-label="Main navigation"
    >
      <div className="nav-inner">
        <Link
          href="/"
          className="nav-logo-link"
          onClick={() => setMobileMenuPath(null)}
          style={{
            color: "var(--primary)",
            fontFamily: "var(--display-font)",
            fontWeight: 700,
            fontSize: scrolled ? "1.38rem" : "1.56rem",
            letterSpacing: "-0.005em",
            lineHeight: 1,
            whiteSpace: "nowrap",
            transition: "font-size 0.3s ease",
          }}
        >
          MK Garments
        </Link>

        {/* Pure editorial navigation: strictly Collections · About · Contact */}
        <div className="nav-links nav-links-desktop" style={{ gap: 36 }}>
          {navLinks.map((link) => {
            const active = pathname === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`nav-link-item ${active ? "active" : ""}`}
                style={{ padding: "5px 0", display: "inline-block" }}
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

        {/* Mobile menu trigger */}
        <button
          type="button"
          className="nav-mobile-controls"
          onClick={() => setMobileMenuPath((p) => (p === pathname ? null : pathname))}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          style={{
            display: "none",
            width: 36,
            height: 36,
            borderRadius: 3,
            border: "1px solid var(--border-gold)",
            background: "transparent",
            color: "var(--primary)",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          {mobileMenuOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 17, height: 17 }}>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 17, height: 17 }}>
              <line x1="4" y1="8" x2="20" y2="8" />
              <line x1="4" y1="16" x2="20" y2="16" />
            </svg>
          )}
        </button>
      </div>

      {/* Minimal Mobile Drawer */}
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
              marginTop: 10,
              borderTop: "1px solid var(--border-gold)",
            }}
          >
            <div style={{ paddingTop: 10, paddingBottom: 6, display: "flex", flexDirection: "column", gap: 4 }}>
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setMobileMenuPath(null)}
                  className={`nav-link-item ${pathname === link.path ? "active" : ""}`}
                  style={{
                    padding: "10px 2px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>{link.name}</span>
                  <span style={{ opacity: 0.4 }}>→</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
