"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";
import VisitingCardFlip from "./VisitingCardFlip";
import { useLanguage } from "./LanguageContext";
import { ArrowRightIcon, CloseIcon } from "@/components/ui/Icons";
import { STORE_EASE } from "@/components/ui/MotionPrimitives";
import { getCollectionById } from "@/lib/collections";

export default function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const isHome = pathname === "/";
  const [navState, setNavState] = useState({ scrolled: false, heroCrossed: false });
  const [cardOpen, setCardOpen] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [collectionCategory, setCollectionCategory] = useState<string | null>(null);
  const mobileMenuOpen = mobileMenuPath === pathname;
  const { scrolled, heroCrossed } = navState;
  const overLight = !isHome || heroCrossed;
  const glassLight = overLight && !mobileMenuOpen;

  const setMobileMenuOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMobileMenuPath((prevPath) => {
      const prevOpen = prevPath === pathname;
      const shouldOpen = typeof next === "function" ? next(prevOpen) : next;
      return shouldOpen ? pathname : null;
    });
  };

  useEffect(() => {
    let raf = 0;
    const updateScrollState = () => {
      raf = 0;
      const nextScrolled = window.scrollY > 24;
      let nextHeroCrossed = false;
      if (isHome) {
        const heroEl = document.querySelector("main > section");
        nextHeroCrossed = heroEl
          ? heroEl.getBoundingClientRect().bottom <= 56
          : window.scrollY > window.innerHeight * 0.85;
      }
      setNavState((prev) =>
        prev.scrolled === nextScrolled && prev.heroCrossed === nextHeroCrossed
          ? prev
          : { scrolled: nextScrolled, heroCrossed: nextHeroCrossed }
      );
    };

    const scheduleUpdate = () => {
      if (raf !== 0) return;
      raf = requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (raf !== 0) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [isHome, pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const syncFromUrl = () => {
      if (!pathname.startsWith("/collections")) {
        setCollectionCategory(null);
        return;
      }
      const cat = new URLSearchParams(window.location.search).get("category");
      setCollectionCategory(getCollectionById(cat) ? cat : null);
    };
    syncFromUrl();

    const onCategoryChange = (e: Event) => {
      const detail = (e as CustomEvent<string | null>).detail;
      setCollectionCategory(detail && getCollectionById(detail) ? detail : null);
    };
    window.addEventListener("mkg-category-change", onCategoryChange);
    return () => window.removeEventListener("mkg-category-change", onCategoryChange);
  }, [pathname]);

  const contactPath =
    pathname.startsWith("/collections") && collectionCategory
      ? `/contact?category=${encodeURIComponent(collectionCategory)}`
      : "/contact";

  const navLinks = [
    { label: t("nav_home"), path: "/", matchPath: "/" },
    { label: t("nav_collections"), path: "/collections", matchPath: "/collections" },
    { label: t("nav_about"), path: "/about", matchPath: "/about" },
    { label: t("nav_contact"), path: contactPath, matchPath: "/contact" },
  ];

  const isActive = (matchPath: string) =>
    matchPath === "/" ? pathname === "/" : pathname.startsWith(matchPath);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t("skip_to_content")}
      </a>

      <header
        className={`site-header${isHome ? " is-home" : ""}${
          isHome && !scrolled && !mobileMenuOpen ? " over-hero" : ""
        }${scrolled ? " scrolled" : ""}${glassLight ? " glass-light" : ""}${
          mobileMenuOpen ? " menu-open" : ""
        }`}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || !spotlightRef.current) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          spotlightRef.current.style.setProperty("--spot-x", `${x.toFixed(1)}%`);
          spotlightRef.current.style.opacity = "1";
        }}
        onPointerLeave={() => {
          if (spotlightRef.current) spotlightRef.current.style.opacity = "0";
        }}
      >
        {/* Whisper-soft Specular Glass Sheen (zero-rerender CSS var) */}
        <div
          ref={spotlightRef}
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            opacity: 0,
            transition: "opacity 0.35s ease",
            background: glassLight
              ? "radial-gradient(360px circle at var(--spot-x, 50%) 50%, rgba(181, 129, 36, 0.16), rgba(255, 255, 255, 0.28) 38%, transparent 72%)"
              : "radial-gradient(380px circle at var(--spot-x, 50%) 50%, rgba(255, 244, 214, 0.18), rgba(236, 197, 114, 0.12) 40%, transparent 72%)",
          }}
        />
        <div className="section-container header-inner" style={{ position: "relative", zIndex: 1 }}>
          <Link
            href="/"
            className="brand-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Logo size={36} />
            <span className="brand-wordmark" translate="no">
              <span className="brand-title">{t("brand_short")}</span>
              <span className="brand-sub">{t("wholesale_tag")}</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-desktop" aria-label={t("nav_aria")}>
            {navLinks.map((link) => {
              const active = isActive(link.matchPath);
              return (
                <Link
                  key={link.matchPath}
                  href={link.path}
                  className={`nav-link${active ? " active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="nav-active-underline"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}

            <button
              type="button"
              className="nav-card-btn"
              onClick={() => setCardOpen(true)}
            >
              {t("nav_card")}
            </button>
          </nav>

          {/* Mobile Controls */}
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

        {/* Mobile Drawer */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              className="mobile-drawer"
              aria-label={t("nav_aria")}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: STORE_EASE }}
              style={{ overflow: "hidden", position: "relative", zIndex: 50 }}
            >
              {navLinks.map((link, idx) => {
                const active = isActive(link.matchPath);
                return (
                  <motion.div
                    key={link.matchPath}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.04, ease: STORE_EASE }}
                  >
                    <Link
                      href={link.path}
                      className={`mobile-nav-link${active ? " active" : ""}`}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span>{link.label}</span>
                      <ArrowRightIcon size={15} />
                    </Link>
                  </motion.div>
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

      {/* Backdrop tap-to-close for mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            aria-hidden="true"
            className="mobile-nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      <VisitingCardFlip isOpen={cardOpen} onClose={() => setCardOpen(false)} />
    </>
  );
}
