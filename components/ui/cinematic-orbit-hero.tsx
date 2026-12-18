"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useMotionValueEvent,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

const IMG_BASE =
  "https://pub-8abee449136941f5b0a1cd2c014534e9.r2.dev/vault-listing-images/assets-images/stack-spread";

const IMAGES = [
  { src: `${IMG_BASE}/img8.png`, alt: "Athlete running toward bright horizon" },
  { src: `${IMG_BASE}/img2.png`, alt: "Track sprinters racing down lanes" },
  { src: `${IMG_BASE}/img7.png`, alt: "Cyclist ascending in clear light" },
  { src: `${IMG_BASE}/img3.png`, alt: "Basketball player framed against orange sky" },
  { src: `${IMG_BASE}/img5.png`, alt: "Runner launching from track blocks" },
  { src: `${IMG_BASE}/img6.png`, alt: "Smartwatch trail run split telemetry" },
  { src: `${IMG_BASE}/img1.png`, alt: "Football player striking match ball" },
  { src: `${IMG_BASE}/img4.png`, alt: "Runner wrist watch pace display" },
];

interface OrbitCardItem {
  item: { src: string; alt: string };
  linearOffset: { x: number; y: number };
  linearRotate: number;
  target: { x: number; y: number; rotate: number; scale: number; w: number; h: number };
  targetSm: { x: number; y: number; rotate: number; scale: number; w: number; h: number };
  z: number;
}

// Dynamically generate a 3D Elliptical Orbit
const generateOrbitCards = (): OrbitCardItem[] => {
  const radiusX = 42;
  const radiusY = 15;
  const total = IMAGES.length;

  return IMAGES.map((item, i) => {
    const angle = (i * (Math.PI * 2)) / total;
    const x = Math.cos(angle - Math.PI / 2) * radiusX;
    const y = Math.sin(angle - Math.PI / 2) * radiusY;

    const depthScale = Math.sin(angle - Math.PI / 2);
    const targetScale = 0.8 + depthScale * 0.25;
    const calculatedZIndex = Math.round((depthScale + 1) * 100);
    const rotate = Math.cos(angle - Math.PI / 2) * 15;

    return {
      item,
      linearOffset: { x: (i - total / 2) * 4, y: (i - total / 2) * 3 },
      linearRotate: (i - total / 2) * 3,
      target: { x, y: y + 8, rotate, scale: targetScale, w: 15, h: 22 },
      targetSm: {
        x: x * 0.7,
        y: y * 1.5 + 10,
        rotate,
        scale: targetScale,
        w: 32,
        h: 24,
      },
      z: calculatedZIndex,
    };
  });
};

const CARDS = generateOrbitCards();

const SPRING_CONFIG = { stiffness: 40, damping: 25, mass: 1 };
const PROGRESS_SPRING = { stiffness: 60, damping: 30, restDelta: 0.001 };

function usePointerParallax(active: boolean, enabled: boolean) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  useEffect(() => {
    if (!enabled || !active) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [active, enabled, rawX, rawY]);

  return { x, y };
}

interface CardProps {
  card: OrbitCardItem;
  progress: MotionValue<number>;
  pointer: { x: MotionValue<number>; y: MotionValue<number> };
  isSpreadActive: boolean;
  isMobile: boolean;
}

function Card({ card, progress, pointer, isSpreadActive, isMobile }: CardProps) {
  const { item, linearOffset, linearRotate, z } = card;
  const activeTarget = isMobile ? card.targetSm : card.target;
  const depthFactor = 0.2 + z / 200;

  const translate = useTransform(
    [progress, pointer.x, pointer.y],
    ([p, px, py]: number[]) => {
      const easeP = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      const tx = linearOffset.x + (activeTarget.x - linearOffset.x) * easeP;
      const ty = linearOffset.y + (activeTarget.y - linearOffset.y) * easeP;

      const dx = tx - px * 5 * depthFactor * p;
      const dy = ty - py * 5 * depthFactor * p;
      return `calc(-50% + ${dx}vw) calc(-50% + ${dy}vh)`;
    }
  );

  const rotate = useTransform(progress, [0, 1], [linearRotate, activeTarget.rotate]);
  const scale = useTransform(progress, [0, 1], [0.6, activeTarget.scale]);

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 cursor-pointer will-change-transform"
      style={{
        width: `${activeTarget.w}vw`,
        height: `${activeTarget.h}vh`,
        zIndex: z,
        translate,
        rotate,
        scale,
      }}
      whileHover={
        isSpreadActive
          ? { scale: activeTarget.scale * 1.15, zIndex: 999, transition: SPRING_CONFIG }
          : undefined
      }
    >
      <div className="relative h-full w-full overflow-hidden rounded-2xl ring-1 ring-black/5 shadow-xl shadow-black/10 transition-all duration-500 hover:shadow-2xl hover:shadow-black/30 dark:ring-white/20 dark:shadow-black/40 dark:hover:shadow-black/80">
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/50 via-transparent to-black/5 opacity-70 dark:to-white/10" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.src}
          alt={item.alt}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-110"
        />
      </div>
    </motion.div>
  );
}

export interface CinematicOrbitStep {
  code: string;
  label: string;
}

export interface CinematicOrbitHeroProps {
  eyebrow?: string;
  titleLine1?: string;
  titleLine2?: string;
  description?: string;
  steps?: CinematicOrbitStep[];
  className?: string;
}

const DEFAULT_STEPS: CinematicOrbitStep[] = [
  { code: "01", label: "Ellipse trig math" },
  { code: "02", label: "Spring scroll scrub" },
  { code: "03", label: "Depth Z pointer layer" },
];

export default function CinematicOrbitHero({
  eyebrow = "03 / Scroll Driven Orbit with AI",
  titleLine1 = "Scroll turns stacked cards",
  titleLine2 = "into a 3D orbital stage.",
  description = "Ask AI for elliptical coordinates and scroll progress transforms and cursor depth parallax in one component.",
  steps = DEFAULT_STEPS,
  className = "",
}: CinematicOrbitHeroProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [isSpreadActive, setIsSpreadActive] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mql.matches);
    const raf = window.requestAnimationFrame(sync);
    mql.addEventListener("change", sync);
    return () => {
      window.cancelAnimationFrame(raf);
      mql.removeEventListener("change", sync);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, PROGRESS_SPRING);
  const reducedProgress = useMotionValue(1);
  const scrollProgress = useTransform(smoothProgress, [0.04, 0.84], [0, 1]);
  const progress = reduce ? reducedProgress : scrollProgress;

  useMotionValueEvent(progress, "change", (latest) => {
    const next = latest > 0.55;
    setIsSpreadActive((prev) => (prev === next ? prev : next));
  });

  const pointer = usePointerParallax(reduce ? true : isSpreadActive, !reduce);

  return (
    <section
      ref={wrapRef}
      aria-label={titleLine1}
      className={`relative h-[240vh] w-full bg-[#0D0F0E] text-[#F3F0EB] ${className}`}
    >
      <div className="sticky top-[72px] flex h-[calc(100vh-72px)] w-full flex-col items-center justify-start overflow-hidden px-6 pt-6 md:pt-8">
        <div className="relative z-[260] mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A68A73]">
            {eyebrow}
          </p>
          <h2 className="mt-2.5 font-serif text-3xl leading-[0.98] tracking-tight text-[#F3F0EB] sm:text-5xl md:text-[54px]">
            <span className="block">{titleLine1}</span>
            <span className="mt-1 block text-[#A68A73]">{titleLine2}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-[#DAD6CF] sm:text-sm md:text-base">
            {description}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {steps.map((step) => (
              <div
                key={step.code}
                className="inline-flex items-center gap-2 border border-[#DAD6CF]/20 bg-[#1F1F1D] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F3F0EB]"
              >
                <span className="text-[#A68A73]">{step.code}</span>
                <span>{step.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pointer-events-auto absolute inset-0 md:translate-y-[6vh]">
          {CARDS.map((card, index) => (
            <Card
              key={card.item.src + index}
              card={card}
              progress={progress}
              pointer={pointer}
              isSpreadActive={reduce ? true : isSpreadActive}
              isMobile={isMobile}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
