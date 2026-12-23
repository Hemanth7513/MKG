"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  gsap,
  useGSAP,
  SplitText,
  SILK_EASE,
  ROYAL_EASE,
  prefersReducedMotion,
} from "@/lib/gsap";
import { useSplash } from "@/components/SplashContext";

const SPLASH_KEY = "mkg_splash_seen";

export default function LandingSplash() {
  const [mounted, setMounted] = useState(true);
  const { markSplashDone } = useSplash();
  const rootRef = useRef<HTMLDivElement>(null);
  const outerRingRef = useRef<SVGCircleElement>(null);
  const medallionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const exitingRef = useRef(false);

  const dismissFast = React.useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    tlRef.current?.kill();

    try {
      window.sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {
      // Ignore storage errors
    }

    const root = rootRef.current;
    markSplashDone();
    if (!root || prefersReducedMotion()) {
      setMounted(false);
      return;
    }

    gsap.to(root, {
      yPercent: -100,
      duration: 0.36,
      ease: ROYAL_EASE,
      onComplete: () => setMounted(false),
    });
  }, [markSplashDone]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        dismissFast();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dismissFast]);

  useGSAP(
    () => {
      if (!mounted) return;
      const root = rootRef.current;
      if (!root) return;

      let alreadySeen = false;
      try {
        alreadySeen = window.sessionStorage.getItem(SPLASH_KEY) === "1";
      } catch {
        alreadySeen = false;
      }

      if (alreadySeen || prefersReducedMotion()) {
        markSplashDone();
        setMounted(false);
        return;
      }

      try {
        window.sessionStorage.setItem(SPLASH_KEY, "1");
      } catch {
        // Ignore storage errors
      }

      const split = titleRef.current
        ? SplitText.create(titleRef.current, {
            type: "words",
            tag: "span",
            mask: "words",
            wordsClass: "gsap-split-word",
          })
        : null;

      const tl = gsap.timeline({ defaults: { ease: SILK_EASE } });
      tlRef.current = tl;

      if (outerRingRef.current) {
        gsap.set(outerRingRef.current, { drawSVG: "0%" });
        tl.to(outerRingRef.current, { drawSVG: "100%", duration: 0.65 }, 0.04);
      }

      if (medallionRef.current) {
        tl.fromTo(
          medallionRef.current,
          { scale: 0.85, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5 },
          0.08
        );
      }

      if (split && split.words.length) {
        tl.from(
          split.words,
          { yPercent: 110, opacity: 0, duration: 0.45, stagger: 0.06 },
          0.2
        );
      }

      if (ruleRef.current) {
        tl.fromTo(
          ruleRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.35 },
          0.34
        );
      }

      tl.add(() => {
        exitingRef.current = true;
        markSplashDone();
      }, 0.85);

      tl.to(
        root,
        {
          yPercent: -100,
          duration: 0.55,
          ease: ROYAL_EASE,
          onComplete: () => setMounted(false),
        },
        0.88
      );

      return () => {
        tl.kill();
        split?.revert();
      };
    },
    { scope: rootRef, dependencies: [mounted] }
  );

  if (!mounted) return null;

  return (
    <div
      ref={rootRef}
      onClick={dismissFast}
      role="presentation"
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        background:
          "radial-gradient(circle at 50% 42%, #fcf6e8 0%, #f1e3c7 68%, #e8d5b0 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        cursor: "pointer",
        userSelect: "none",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "relative",
          width: 148,
          height: 148,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          viewBox="0 0 148 148"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            transform: "rotate(-90deg)",
          }}
        >
          <circle
            cx="74"
            cy="74"
            r="70"
            fill="none"
            stroke="rgba(125, 31, 22, 0.14)"
            strokeWidth="1.2"
          />
          <circle
            ref={outerRingRef}
            cx="74"
            cy="74"
            r="70"
            fill="none"
            stroke="#7d1f16"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>

        <div
          ref={medallionRef}
          style={{
            width: 114,
            height: 114,
            borderRadius: "50%",
            background: "#ffffff",
            padding: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow:
              "0 14px 36px rgba(125, 31, 22, 0.14), 0 0 0 1px rgba(179, 130, 44, 0.35)",
            overflow: "hidden",
          }}
        >
          <Image
            src="/logo.png"
            alt="Mohan Krishna Garments"
            width={98}
            height={98}
            priority
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              borderRadius: "50%",
            }}
          />
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <p
          ref={titleRef}
          style={{
            fontFamily: "var(--display-font)",
            fontSize: "clamp(1.75rem, 4vw, 2.3rem)",
            fontWeight: 600,
            fontStyle: "italic",
            color: "#7d1f16",
            letterSpacing: "0.02em",
            lineHeight: 1.05,
            margin: 0,
          }}
        >
          Mohan Krishna
        </p>

        <div
          ref={ruleRef}
          style={{
            width: 68,
            height: 1,
            background: "linear-gradient(90deg, transparent, #b3822c, transparent)",
            transformOrigin: "center",
          }}
        />
      </div>
    </div>
  );
}
