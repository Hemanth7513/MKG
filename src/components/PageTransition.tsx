"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { HERITAGE_EASE } from "@/lib/framer";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, ease: HERITAGE_EASE }}
    >
      {children}
    </motion.div>
  );
}
