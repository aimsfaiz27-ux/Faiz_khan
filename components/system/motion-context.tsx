"use client";

import * as React from "react";
import type Lenis from "lenis";

interface MotionContextValue {
  reducedMotion: boolean;
  preloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;
  lenis: Lenis | null;
  setLenis: (instance: Lenis | null) => void;
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { duration?: number; offset?: number; immediate?: boolean }
  ) => void;
  pendingHash: string | null;
  setPendingHash: (hash: string | null) => void;
}

const MotionContext = React.createContext<MotionContextValue | null>(null);

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerFalse() {
  return false;
}

const preloaderListeners = new Set<() => void>();

function subscribePreloaderSkip(callback: () => void) {
  preloaderListeners.add(callback);
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => {
    preloaderListeners.delete(callback);
    mq.removeEventListener("change", callback);
  };
}

function getPreloaderSkipSnapshot() {
  return (
    window.sessionStorage.getItem("faiz_preloader_seen") === "1" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function MotionStateProvider({ children }: { children: React.ReactNode }) {
  const reducedMotion = React.useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerFalse
  );

  const skipPreloader = React.useSyncExternalStore(
    subscribePreloaderSkip,
    getPreloaderSkipSnapshot,
    getServerFalse
  );

  const [preloaderCompleted, setPreloaderCompleted] = React.useState(false);
  const [lenis, setLenis] = React.useState<Lenis | null>(null);
  const [pendingHash, setPendingHash] = React.useState<string | null>(null);

  const preloaderDone = skipPreloader || preloaderCompleted;

  const setPreloaderDone = React.useCallback((done: boolean) => {
    setPreloaderCompleted(done);
    preloaderListeners.forEach((fn) => fn());
  }, []);

  const scrollTo = React.useCallback(
    (
      target: string | number | HTMLElement,
      options?: { duration?: number; offset?: number; immediate?: boolean }
    ) => {
      if (typeof window === "undefined") return;

      if (lenis && !reducedMotion) {
        lenis.scrollTo(target, {
          duration: options?.duration ?? 1.2,
          offset: options?.offset ?? -72,
          immediate: options?.immediate ?? false,
        });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "auto" });
      } else if (typeof target === "string") {
        const id = target.replace(/^\/?#/, "");
        const el = document.getElementById(id);
        if (el) {
          const top =
            el.getBoundingClientRect().top + window.scrollY + (options?.offset ?? -72);
          window.scrollTo({ top, behavior: "auto" });
        }
      } else if (target instanceof HTMLElement) {
        const top =
          target.getBoundingClientRect().top + window.scrollY + (options?.offset ?? -72);
        window.scrollTo({ top, behavior: "auto" });
      }
    },
    [lenis, reducedMotion]
  );

  const value = React.useMemo(
    () => ({
      reducedMotion,
      preloaderDone,
      setPreloaderDone,
      lenis,
      setLenis,
      scrollTo,
      pendingHash,
      setPendingHash,
    }),
    [
      reducedMotion,
      preloaderDone,
      setPreloaderDone,
      lenis,
      scrollTo,
      pendingHash,
    ]
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotionState() {
  const ctx = React.useContext(MotionContext);
  if (!ctx) {
    throw new Error("useMotionState must be used inside MotionStateProvider");
  }
  return ctx;
}
