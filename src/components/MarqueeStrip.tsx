"use client";

import { motion } from "framer-motion";

interface MarqueeStripProps {
  items: string[];
  direction?: "left" | "right";
  speed?: number;
  dark?: boolean;
}

export default function MarqueeStrip({
  items,
  direction = "left",
  speed = 32,
  dark = false,
}: MarqueeStripProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className="marquee-outer"
      style={{
        background: dark
          ? "linear-gradient(90deg, #4c110b 0%, #641810 50%, #4c110b 100%)"
          : "var(--surface)",
        borderColor: dark ? "rgba(228, 193, 112, 0.34)" : "var(--border-gold)",
      }}
    >
      <motion.div
        className="marquee-track"
        animate={{ x: direction === "right" ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: speed, ease: "linear" }}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            className="marquee-item"
            style={{
              color: dark ? "rgba(249, 241, 226, 0.9)" : "var(--primary)",
            }}
          >
            <span className="marquee-dot" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
