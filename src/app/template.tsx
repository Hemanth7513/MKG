"use client";

import React from "react";
import { motion } from "framer-motion";
import { STORE_EASE } from "@/components/ui/MotionPrimitives";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: STORE_EASE }}
    >
      {children}
    </motion.div>
  );
}
