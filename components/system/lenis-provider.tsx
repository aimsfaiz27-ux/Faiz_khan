"use client";

import * as React from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap";
import { useMotionState } from "./motion-context";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { reducedMotion, setLenis, pendingHash, setPendingHash, scrollTo } = useMotionState();
  const lenisRef = React.useRef<Lenis | null>(null);

  React.useEffect(() => {
    registerGsapPlugins();

    if (reducedMotion) {
      setLenis(null);
      return;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      syncTouch: false,
    });

    lenisRef.current = lenis;
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      setLenis(null);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [reducedMotion, setLenis]);

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (pendingHash && pathname === "/") {
        scrollTo(pendingHash, { duration: 1.2, offset: -72 });
        setPendingHash(null);
      }
    }, 120);

    return () => window.clearTimeout(timer);
  }, [pathname, pendingHash, setPendingHash, scrollTo]);

  return <>{children}</>;
}
