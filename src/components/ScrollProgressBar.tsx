"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        background: "linear-gradient(90deg, #004d40 0%, #c5a028 60%, #e4c158 100%)",
        transformOrigin: "0% 50%",
        scaleX,
        zIndex: 9998,
        pointerEvents: "none",
      }}
    />
  );
}
