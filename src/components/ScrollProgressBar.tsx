"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  const opacity = useTransform(scrollYProgress, [0, 0.03], [0, 1]);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        background: "linear-gradient(90deg, var(--primary) 0%, var(--secondary) 60%, var(--secondary-light) 100%)",
        transformOrigin: "0% 50%",
        scaleX,
        opacity,
        zIndex: 9998,
        pointerEvents: "none",
      }}
    />
  );
}
