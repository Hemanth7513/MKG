"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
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
        height: 2.5,
        background: "linear-gradient(90deg, #741c13 0%, #b98a3f 55%, #5d6b47 100%)",
        transformOrigin: "0% 50%",
        scaleX,
        zIndex: 9998,
        pointerEvents: "none",
      }}
    />
  );
}
