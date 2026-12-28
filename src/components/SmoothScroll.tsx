"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export default function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.125,
      smoothWheel: true,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;

    const onScrollTop = () => {
      lenis.scrollTo(0, { duration: 0.75 });
    };
    const onScrollTo = (e: Event) => {
      const top = (e as CustomEvent<{ top?: number }>).detail?.top;
      if (typeof top === "number" && Number.isFinite(top)) {
        lenis.scrollTo(top, { duration: 0.75 });
      }
    };
    window.addEventListener("mkg-scroll-top", onScrollTop);
    window.addEventListener("mkg-scroll-to", onScrollTo);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      window.removeEventListener("mkg-scroll-top", onScrollTop);
      window.removeEventListener("mkg-scroll-to", onScrollTo);
      cancelAnimationFrame(rafId);
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    lenisRef.current?.resize();
  }, [pathname]);

  return null;
}
