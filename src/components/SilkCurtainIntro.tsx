"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { STORE_EASE } from "@/components/ui/MotionPrimitives";

const INTRO_KEY = "mkg_silk_intro_v1";

export default function SilkCurtainIntro() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (window.sessionStorage.getItem(INTRO_KEY)) return;
      window.sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      return;
    }

    const showTimer = window.setTimeout(() => setVisible(true), 0);
    const hideTimer = window.setTimeout(() => setVisible(false), 780);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.72, ease: STORE_EASE }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9990,
            background:
              "radial-gradient(circle at 50% 45%, #3b1029 0%, #1c0714 75%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            pointerEvents: "none",
          }}
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: STORE_EASE }}
            style={{
              fontFamily: "var(--display-font)",
              fontSize: "clamp(1.9rem, 4.5vw, 3rem)",
              fontStyle: "italic",
              fontWeight: 600,
              color: "#ecc572",
              letterSpacing: "0.02em",
            }}
          >
            Mohan Krishna
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.48, delay: 0.12, ease: STORE_EASE }}
            style={{
              width: 84,
              height: 1,
              background: "linear-gradient(90deg, transparent, #ecc572, transparent)",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
