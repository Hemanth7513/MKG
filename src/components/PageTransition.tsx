"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, useGSAP, SILK_EASE, prefersReducedMotion } from "@/lib/gsap";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el || prefersReducedMotion()) return;

      gsap.fromTo(
        el,
        { opacity: 0.02, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: SILK_EASE,
          clearProps: "transform",
        }
      );
    },
    { scope: containerRef, dependencies: [pathname] }
  );

  return <div ref={containerRef}>{children}</div>;
}
