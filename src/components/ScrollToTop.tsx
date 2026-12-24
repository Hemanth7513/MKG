"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="scroll-top-btn"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          initial={{ opacity: 0, scale: 0.72, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.72, y: 16 }}
          whileHover={{ scale: 1.07, y: -2 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          style={{
            position: "fixed",
            bottom: "24px",
            left: "24px",
            zIndex: 999,
            width: "46px",
            height: "46px",
            borderRadius: "50%",
            background: "rgba(78, 17, 11, 0.94)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: "1px solid rgba(228, 193, 112, 0.45)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 10px 26px rgba(42, 24, 16, 0.25)",
            padding: 0,
          }}
        >
          <svg
            viewBox="0 0 36 36"
            style={{
              width: "100%",
              height: "100%",
              position: "absolute",
              transform: "rotate(-90deg)",
            }}
          >
            <circle
              cx="18"
              cy="18"
              r="15.9155"
              fill="none"
              stroke="rgba(228, 193, 112, 0.2)"
              strokeWidth="2.2"
            />
            <motion.circle
              cx="18"
              cy="18"
              r="15.9155"
              fill="none"
              stroke="#e4c170"
              strokeWidth="2.4"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#e4c170"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ width: 16, height: 16, position: "relative", zIndex: 2 }}
          >
            <line x1="12" y1="19" x2="12" y2="5" />
            <polyline points="5 12 12 5 19 12" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
