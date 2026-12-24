"use client";

import React, { useEffect, useCallback, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useSplash } from "@/components/SplashContext";
import { HERITAGE_EASE } from "@/lib/framer";

const SPLASH_KEY = "mkg_splash_seen";

export default function LandingSplash() {
  const pathname = usePathname();
  const { markSplashDone } = useSplash();
  const [visible, setVisible] = useState(false);

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
    markSplashDone();
  }, [markSplashDone]);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SPLASH_KEY) === "1";
    } catch {
      seen = false;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || pathname !== "/" || reduceMotion) {
      markSplashDone();
      return;
    }

    try {
      window.sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {
      // Ignore storage errors
    }

    const showTimer = window.setTimeout(() => setVisible(true), 0);
    const hideTimer = window.setTimeout(() => {
      dismiss();
    }, 920);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [pathname, markSplashDone, dismiss]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          onClick={dismiss}
          role="presentation"
          aria-hidden="true"
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0.98 }}
          transition={{ duration: 0.62, ease: HERITAGE_EASE }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            background: "radial-gradient(circle at 50% 42%, #faf3e4 0%, #eedfc0 72%, #e3cfa8 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            cursor: "pointer",
            userSelect: "none",
          }}
        >
          <div
            style={{
              position: "relative",
              width: 146,
              height: 146,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              viewBox="0 0 146 146"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", transform: "rotate(-90deg)" }}
            >
              <circle cx="73" cy="73" r="69" fill="none" stroke="rgba(116, 28, 19, 0.14)" strokeWidth="1.2" />
              <motion.circle
                cx="73"
                cy="73"
                r="69"
                fill="none"
                stroke="#741c13"
                strokeWidth="1.8"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.68, ease: HERITAGE_EASE }}
              />
            </svg>

            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: HERITAGE_EASE }}
              style={{
                width: 112,
                height: 112,
                borderRadius: "50%",
                background: "#fffaf0",
                padding: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 14px 36px rgba(116, 28, 19, 0.14), 0 0 0 1px rgba(185, 138, 63, 0.36)",
                overflow: "hidden",
              }}
            >
              <Image
                src="/logo.png"
                alt="Mohan Krishna Garments"
                width={96}
                height={96}
                priority
                style={{ width: 96, height: 96, objectFit: "contain", borderRadius: "50%" }}
              />
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15, ease: HERITAGE_EASE }}
            style={{
              fontFamily: "var(--display-font)",
              fontSize: "clamp(1.85rem, 4vw, 2.35rem)",
              fontWeight: 600,
              color: "var(--primary)",
              letterSpacing: "0.015em",
              margin: 0,
            }}
          >
            Mohan Krishna
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
