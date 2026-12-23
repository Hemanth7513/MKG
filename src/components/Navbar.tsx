"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";
import VisitingCardFlip from "./VisitingCardFlip";
import { t } from "@/lib/i18n";
import { SPRING_SNAPPY } from "@/lib/motion";
import { ArrowRightIcon, CloseIcon } from "@/components/ui/Icons";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev !== next ? next : prev));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: t("nav_home"), path: "/" },
    { label: t("nav_collections"), path: "/collections" },
    { label: t("nav_about"), path: "/about" },
    { label: t("nav_contact"), path: "/contact" },
  ];

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t("skip_to_content")}
      </a>

      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="section-container header-inner">
          <Link
            href="/"
            className="brand-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Logo size={36} />
            <span className="brand-wordmark">
              <span className="brand-title">{t("brand_short")}</span>
              <span className="brand-sub">{t("wholesale_tag")}</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-desktop" aria-label={t("nav_aria")}>
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`nav-link${active ? " active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={SPRING_SNAPPY}
                      className="nav-active-underline"
                    />
                  )}
                </Link>
              );
            })}

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              className="nav-card-btn"
              onClick={() => setCardOpen(true)}
            >
              {t("nav_card")}
            </motion.button>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="nav-mobile-controls">
            <button
              type="button"
              className="nav-menu-btn"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? t("nav_menu_close") : t("nav_menu_open")}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? (
                <CloseIcon size={18} />
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Animated Mobile Drawer */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              className="mobile-drawer"
              aria-label={t("nav_aria")}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: "hidden" }}
            >
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`mobile-nav-link${active ? " active" : ""}`}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>{link.label}</span>
                    <ArrowRightIcon size={15} />
                  </Link>
                );
              })}
              <button
                type="button"
                className="nav-card-btn"
                style={{ width: "100%", marginTop: 14, minHeight: 44 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCardOpen(true);
                }}
              >
                {t("nav_card")}
              </button>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <VisitingCardFlip isOpen={cardOpen} onClose={() => setCardOpen(false)} />
    </>
  );
}
