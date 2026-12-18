"use client";

import * as React from "react";
import { gsap, isTouchDevice, registerGsapPlugins } from "@/lib/gsap";
import { useMotionState } from "./motion-context";

function subscribePointerCapability(cb: () => void) {
  const hoverMq = window.matchMedia("(hover: hover)");
  const pointerMq = window.matchMedia("(pointer: fine)");
  hoverMq.addEventListener("change", cb);
  pointerMq.addEventListener("change", cb);
  return () => {
    hoverMq.removeEventListener("change", cb);
    pointerMq.removeEventListener("change", cb);
  };
}

function getDesktopPointerSnapshot() {
  return !isTouchDevice();
}

function getServerPointerSnapshot() {
  return false;
}

export function CustomCursor() {
  const { reducedMotion } = useMotionState();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const dotRef = React.useRef<HTMLDivElement>(null);
  const ringRef = React.useRef<HTMLDivElement>(null);
  const labelRef = React.useRef<HTMLSpanElement>(null);

  const isDesktopPointer = React.useSyncExternalStore(
    subscribePointerCapability,
    getDesktopPointerSnapshot,
    getServerPointerSnapshot
  );

  const enabled = isDesktopPointer && !reducedMotion;

  React.useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    document.documentElement.classList.add("has-custom-cursor");
    registerGsapPlugins();

    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!root || !dot || !ring || !label) return;

    const xTo = gsap.quickTo(root, "x", { duration: 0.22, ease: "power3.out" });
    const yTo = gsap.quickTo(root, "y", { duration: 0.22, ease: "power3.out" });

    let activeLabel = "";

    const handleMove = (e: MouseEvent) => {
      root.style.opacity = "1";
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      const trigger = target?.closest("[data-cursor]") as HTMLElement | null;
      const nextLabel = trigger?.getAttribute("data-cursor") ?? "";

      if (nextLabel !== activeLabel) {
        activeLabel = nextLabel;
        if (nextLabel) {
          label.textContent = nextLabel;
          gsap.to(dot, { scale: 0, opacity: 0, duration: 0.22, ease: "power4.out" });
          gsap.to(ring, { scale: 1, opacity: 1, duration: 0.32, ease: "power4.out" });
          gsap.to(label, { scale: 1, opacity: 1, duration: 0.25, ease: "power4.out" });
        } else {
          label.textContent = "";
          gsap.to(dot, { scale: 1, opacity: 1, duration: 0.26, ease: "power4.out" });
          gsap.to(ring, { scale: 0.25, opacity: 0, duration: 0.24, ease: "power4.out" });
          gsap.to(label, { scale: 0.75, opacity: 0, duration: 0.16 });
        }
      }
    };

    const handleLeave = () => {
      root.style.opacity = "0";
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="pointer-events-none fixed left-0 top-0 z-[120] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
    >
      <div
        ref={dotRef}
        className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F3F0EB]"
      />
      <div
        ref={ringRef}
        style={{ transform: "scale(0.25)", opacity: 0 }}
        className="flex h-[76px] w-[76px] items-center justify-center rounded-full border border-[#F3F0EB]"
      >
        <span
          ref={labelRef}
          style={{ opacity: 0, transform: "scale(0.75)" }}
          className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#F3F0EB]"
        />
      </div>
    </div>
  );
}
