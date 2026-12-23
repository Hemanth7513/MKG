"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Draggable } from "gsap/Draggable";
import { Flip } from "gsap/Flip";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { Observer } from "gsap/Observer";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

let isRegistered = false;

export function ensureGsapRegistered() {
  if (typeof window === "undefined" || isRegistered) return;
  gsap.registerPlugin(
    useGSAP,
    CustomEase,
    DrawSVGPlugin,
    Draggable,
    Flip,
    InertiaPlugin,
    Observer,
    ScrollSmoother,
    ScrollToPlugin,
    ScrollTrigger,
    SplitText
  );

  CustomEase.create("silk", "M0,0 C0.19,1 0.22,1 1,1");
  CustomEase.create("royal", "M0,0 C0.76,0 0.24,1 1,1");
  CustomEase.create("zari", "M0,0 C0.22,1.12 0.36,1 1,1");

  isRegistered = true;
}

ensureGsapRegistered();

export const SILK_EASE = "silk";
export const ROYAL_EASE = "royal";
export const ZARI_EASE = "zari";

export function containsIndicScript(text: string): boolean {
  return /[\u0900-\u097F\u0C00-\u0C7F]/.test(text);
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export {
  gsap,
  useGSAP,
  CustomEase,
  DrawSVGPlugin,
  Draggable,
  Flip,
  InertiaPlugin,
  Observer,
  ScrollSmoother,
  ScrollToPlugin,
  ScrollTrigger,
  SplitText,
};
