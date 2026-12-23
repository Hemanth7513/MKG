"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, useGSAP, ScrollSmoother, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

export default function SmoothScrollShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const smootherRef = useRef<ScrollSmoother | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      if (!wrapperRef.current || !contentRef.current) return;

      const smoother = ScrollSmoother.create({
        wrapper: wrapperRef.current,
        content: contentRef.current,
        smooth: 1.05,
        effects: true,
        smoothTouch: 0,
        normalizeScroll: false,
        ignoreMobileResize: true,
      });

      smootherRef.current = smoother;

      return () => {
        smoother.kill();
        smootherRef.current = null;
      };
    },
    { scope: wrapperRef }
  );

  // Reset scroll position and refresh ScrollTrigger bounds on route change
  useEffect(() => {
    const smoother = smootherRef.current || ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTop(0);
    } else {
      window.scrollTo(0, 0);
    }

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh(true);
    }, 90);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  // Allow modals to temporarily freeze smooth scrolling without layout jump
  useEffect(() => {
    const onModalToggle = (e: Event) => {
      const detail = (e as CustomEvent<{ locked?: boolean }>).detail;
      const smoother = smootherRef.current || ScrollSmoother.get();
      if (smoother) {
        smoother.paused(Boolean(detail?.locked));
      }
    };
    window.addEventListener("mkg-scroll-lock", onModalToggle);
    return () => window.removeEventListener("mkg-scroll-lock", onModalToggle);
  }, []);

  // Expose gsap globally for ScrollTrigger/ScrollSmoother safe interop if needed
  useEffect(() => {
    if (typeof window !== "undefined") {
      (window as unknown as { gsap?: typeof gsap }).gsap = gsap;
    }
  }, []);

  return (
    <div id="smooth-wrapper" ref={wrapperRef}>
      <div id="smooth-content" ref={contentRef}>
        {children}
      </div>
    </div>
  );
}
