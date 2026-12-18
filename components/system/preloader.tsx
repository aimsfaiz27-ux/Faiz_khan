"use client";

import * as React from "react";
import { gsap, MOTION_EASE, registerGsapPlugins } from "@/lib/gsap";
import { useMotionState } from "./motion-context";

export function Preloader() {
  const { reducedMotion, preloaderDone, setPreloaderDone } = useMotionState();
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const counterRef = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    if (preloaderDone || reducedMotion) return;
    registerGsapPlugins();

    const overlay = overlayRef.current;
    const counter = counterRef.current;
    if (!overlay || !counter) return;

    const state = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          window.sessionStorage.setItem("faiz_preloader_seen", "1");
          document.documentElement.setAttribute("data-skip-preloader", "true");
          setPreloaderDone(true);
        },
      });

      tl.to(state, {
        value: 100,
        duration: 0.78,
        ease: "power2.inOut",
        onUpdate: () => {
          if (counter) {
            counter.textContent = String(Math.round(state.value)).padStart(2, "0");
          }
        },
      }).to(
        overlay,
        {
          yPercent: -100,
          duration: 0.45,
          ease: MOTION_EASE.transition,
        },
        "+=0.02"
      );
    }, overlay);

    return () => {
      ctx.revert();
    };
  }, [preloaderDone, reducedMotion, setPreloaderDone]);

  if (preloaderDone || reducedMotion) return null;

  return (
    <div
      id="faiz-preloader"
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0D0F0E] px-6 py-8 text-[#F3F0EB] md:px-12 md:py-12"
    >
      <div className="flex items-center justify-between border-b border-[#1F1F1D] pb-4">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A68A73]">
          Faiz Khan
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#6C716E]">
          Karachi Pakistan
        </span>
      </div>

      <div className="flex items-end justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#6C716E]">
          Software Developer
        </span>
        <span
          ref={counterRef}
          className="font-serif text-[22vw] leading-[0.82] tracking-tight text-[#F3F0EB] tabular-nums md:text-[14vw]"
        >
          00
        </span>
      </div>
    </div>
  );
}
