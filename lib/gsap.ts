"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";

let pluginsRegistered = false;

export function registerGsapPlugins() {
  if (typeof window === "undefined" || pluginsRegistered) return;
  gsap.registerPlugin(ScrollTrigger, SplitText, MorphSVGPlugin);
  pluginsRegistered = true;
}

export const MOTION_EASE = {
  reveal: "power4.out",
  transition: "expo.inOut",
} as const;

export const MOTION_DURATION = {
  fast: 0.8,
  medium: 1.05,
  slow: 1.35,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isTouchDevice(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: none)").matches ||
    window.matchMedia("(pointer: coarse)").matches ||
    navigator.maxTouchPoints > 0
  );
}

export { gsap, ScrollTrigger, SplitText, MorphSVGPlugin };
