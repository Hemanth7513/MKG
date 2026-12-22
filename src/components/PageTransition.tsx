"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { EDITORIAL_EASE } from "@/lib/motion";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
