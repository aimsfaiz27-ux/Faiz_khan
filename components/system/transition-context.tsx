"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useMotionState } from "./motion-context";

interface TransitionContextValue {
  navigate: (href: string, label?: string) => void;
  isTransitioning: boolean;
}

const TransitionContext = React.createContext<TransitionContextValue | null>(null);

const CURTAIN_EASE: [number, number, number, number] = [0.87, 0, 0.13, 1];

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { reducedMotion, scrollTo, setPendingHash } = useMotionState();

  const [curtainPhase, setCurtainPhase] = React.useState<"idle" | "in" | "out">("idle");
  const [curtainLabel, setCurtainLabel] = React.useState("Home");
  const targetRouteRef = React.useRef<string | null>(null);

  const navigate = React.useCallback(
    (href: string, label?: string) => {
      const [rawPath, hashPart] = href.split("#");
      const targetPath = rawPath || "/";
      const hash = hashPart ? `#${hashPart}` : null;

      if (targetPath === pathname) {
        if (hash) {
          scrollTo(hash, { duration: 1.2, offset: -72 });
        } else {
          scrollTo(0, { duration: 1.2 });
        }
        return;
      }

      if (reducedMotion) {
        if (hash) setPendingHash(hash);
        router.push(targetPath);
        if (!hash) window.scrollTo(0, 0);
        return;
      }

      const resolvedLabel =
        label ?? (targetPath === "/motion" ? "Motionverse" : "Home");

      setCurtainLabel(resolvedLabel);
      targetRouteRef.current = targetPath;
      if (hash) {
        setPendingHash(hash);
      } else {
        setPendingHash(null);
      }
      setCurtainPhase("in");
    },
    [pathname, reducedMotion, router, scrollTo, setPendingHash]
  );

  React.useEffect(() => {
    if (curtainPhase !== "in") return;
    const pushTimer = window.setTimeout(() => {
      const target = targetRouteRef.current;
      if (target) {
        router.push(target);
        scrollTo(0, { immediate: true });
      }
    }, 460);

    return () => window.clearTimeout(pushTimer);
  }, [curtainPhase, router, scrollTo]);

  React.useEffect(() => {
    if (curtainPhase === "in" && targetRouteRef.current === pathname) {
      const outTimer = window.setTimeout(() => {
        setCurtainPhase("out");
      }, 140);
      return () => window.clearTimeout(outTimer);
    }
  }, [curtainPhase, pathname]);

  React.useEffect(() => {
    if (curtainPhase !== "out") return;
    const idleTimer = window.setTimeout(() => {
      setCurtainPhase("idle");
      targetRouteRef.current = null;
    }, 520);
    return () => window.clearTimeout(idleTimer);
  }, [curtainPhase]);

  const value = React.useMemo(
    () => ({
      navigate,
      isTransitioning: curtainPhase !== "idle",
    }),
    [navigate, curtainPhase]
  );

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {curtainPhase !== "idle" && (
          <motion.div
            key="page-curtain"
            aria-hidden="true"
            initial={{ x: "-100%" }}
            animate={{ x: curtainPhase === "in" ? "0%" : "100%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.48, ease: CURTAIN_EASE }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#A68A73] px-6"
          >
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: curtainPhase === "in" ? 1 : 0, y: 0 }}
              transition={{ duration: 0.28, delay: curtainPhase === "in" ? 0.14 : 0 }}
              className="font-serif text-5xl tracking-tight text-[#0D0F0E] md:text-8xl"
            >
              {curtainLabel}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  const ctx = React.useContext(TransitionContext);
  if (!ctx) {
    throw new Error("usePageTransition must be used inside TransitionProvider");
  }
  return ctx;
}

interface TransitionLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  pageLabel?: string;
}

export function TransitionLink({
  href,
  pageLabel,
  onClick,
  children,
  ...props
}: TransitionLinkProps) {
  const { navigate } = usePageTransition();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      props.target === "_blank"
    ) {
      onClick?.(e);
      return;
    }
    e.preventDefault();
    onClick?.(e);
    navigate(href, pageLabel);
  };

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
