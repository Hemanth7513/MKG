"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { EDITORIAL_EASE } from "@/lib/motion";

let hasMountedOnce = false;

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const shouldAnimate = hasMountedOnce;

  useEffect(() => {
    hasMountedOnce = true;
  }, []);

  return (
    <motion.div
      key={pathname}
      initial={shouldAnimate ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
      style={{ flex: "1 0 auto", display: "flex", flexDirection: "column" }}
    >
      {children}
    </motion.div>
  );
}
