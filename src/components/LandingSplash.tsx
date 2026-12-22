"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export default function LandingSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const timer = setTimeout(() => {
      setVisible(false);
    }, prefersReduced ? 50 : 1550);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mk-landing-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          onClick={() => setVisible(false)}
          role="presentation"
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            background:
              "radial-gradient(circle at 50% 44%, #003a30 0%, #001f19 60%, #001410 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            cursor: "pointer",
            userSelect: "none",
          }}
        >
          {/* Logo Medallion with animated gold ring */}
          <div
            style={{
              position: "relative",
              width: 152,
              height: 152,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Outer subtle static ring */}
            <svg
              viewBox="0 0 160 160"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                transform: "rotate(-90deg)",
              }}
            >
              <circle
                cx="80"
                cy="80"
                r="76"
                fill="none"
                stroke="rgba(197, 160, 40, 0.18)"
                strokeWidth="1.5"
              />
              <motion.circle
                cx="80"
                cy="80"
                r="76"
                fill="none"
                stroke="#c5a028"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
              />
            </svg>

            {/* Circular white emblem housing the MK logo */}
            <motion.div
              initial={{ scale: 0.84, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              style={{
                width: 126,
                height: 126,
                borderRadius: "50%",
                background: "#ffffff",
                padding: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow:
                  "0 18px 50px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(197, 160, 40, 0.28)",
                overflow: "hidden",
              }}
            >
              <Image
                src="/logo.png"
                alt="Mohan Krishna Garments"
                width={110}
                height={110}
                priority
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  borderRadius: "50%",
                }}
              />
            </motion.div>
          </div>

          {/* Brand wordmark & hairline rule */}
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EDITORIAL_EASE }}
              style={{
                fontFamily: "var(--display-font)",
                fontSize: "clamp(1.75rem, 4vw, 2.35rem)",
                fontWeight: 600,
                fontStyle: "italic",
                color: "#fdfcf7",
                letterSpacing: "0.02em",
                lineHeight: 1.05,
                margin: 0,
              }}
            >
              Mohan Krishna
            </motion.p>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EDITORIAL_EASE }}
              style={{
                width: 64,
                height: 1,
                background: "linear-gradient(90deg, transparent, #c5a028, transparent)",
                transformOrigin: "center",
              }}
            />

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 0.78, y: 0 }}
              transition={{ duration: 0.45, delay: 0.5, ease: EDITORIAL_EASE }}
              style={{
                fontFamily: "var(--sans-font)",
                fontSize: "0.66rem",
                fontWeight: 700,
                color: "#c5a028",
                letterSpacing: "3.5px",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              Garments &amp; Cloth • Vijayawada
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
