"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import {
  gsap,
  MOTION_DURATION,
  MOTION_EASE,
  registerGsapPlugins,
  SplitText,
} from "@/lib/gsap";
import { useMotionState } from "@/components/system/motion-context";
import { TransitionLink } from "@/components/system/transition-context";
import { Magnetic } from "@/components/system/magnetic";
import { GLYPH_SPECS } from "@/components/motion/letter-portal";

const ORBIT_SKILLS = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "REST APIs",
];

const LANE_TOP = [
  "HTML5",
  "CSS3",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "JavaScript",
];

const LANE_BOTTOM = [
  "PHP",
  "MySQL",
  "Java",
  "REST APIs",
  "Performance",
  "SEO",
  "UX",
];

const RISING_LEFT = ["HTML5", "CSS3", "React", "Next.js", "GSAP"];
const RISING_RIGHT = ["TypeScript", "Tailwind CSS", "PHP", "MySQL", "UX"];

export function MotionTeaser() {
  const { reducedMotion } = useMotionState();
  const stageRef = React.useRef<HTMLElement>(null);
  const contentWrapRef = React.useRef<HTMLDivElement>(null);
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const orbitRingRef = React.useRef<HTMLDivElement>(null);
  const laneTopRef = React.useRef<HTMLDivElement>(null);
  const laneBottomRef = React.useRef<HTMLDivElement>(null);
  const riseLeftRef = React.useRef<HTMLDivElement>(null);
  const riseRightRef = React.useRef<HTMLDivElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);

  const overlayRef = React.useRef<HTMLDivElement>(null);
  const glyphMoveRef = React.useRef<SVGGElement>(null);
  const glyphScaleRef = React.useRef<SVGGElement>(null);
  const companionRef = React.useRef<SVGGElement>(null);

  const spec = GLYPH_SPECS.M;

  React.useEffect(() => {
    registerGsapPlugins();
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        SplitText.create(headingRef.current, {
          type: "chars,lines",
          mask: "chars",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.chars, {
              yPercent: 112,
              duration: MOTION_DURATION.medium,
              ease: MOTION_EASE.reveal,
              stagger: 0.04,
              scrollTrigger: {
                trigger: stage,
                start: "top 65%",
                once: true,
              },
            }),
        });
      }

      const contentWrap = contentWrapRef.current;
      const overlay = overlayRef.current;
      const glyphMove = glyphMoveRef.current;
      const glyphScale = glyphScaleRef.current;
      const companion = companionRef.current;

      if (contentWrap) {
        gsap.set(contentWrap, { opacity: 0 });
      }
      if (glyphMove && glyphScale) {
        gsap.set(glyphMove, { x: spec.startX });
        gsap.set(glyphScale, { scale: 1, svgOrigin: "0 0" });
      }

      const portalSpan = 1.15;
      const motionSpan = 3.2;
      const totalScroll = 980 + 2250;
      const portalEndRatio = portalSpan / (portalSpan + motionSpan);

      const syncHeaderForM = (isActive: boolean, progress: number) => {
        if (isActive && progress < portalEndRatio * 0.78) {
          document.documentElement.setAttribute("data-hide-header", "true");
        } else if (isActive) {
          document.documentElement.removeAttribute("data-hide-header");
        }
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: `+=${totalScroll}`,
          pin: true,
          scrub: 0.45,
          onEnter: (self) => syncHeaderForM(true, self.progress),
          onEnterBack: (self) => syncHeaderForM(true, self.progress),
          onLeave: () => document.documentElement.removeAttribute("data-hide-header"),
          onLeaveBack: () => document.documentElement.removeAttribute("data-hide-header"),
          onUpdate: (self) => {
            syncHeaderForM(self.isActive, self.progress);
            if (progressBarRef.current) {
              const stageP =
                self.progress <= portalEndRatio
                  ? 0
                  : (self.progress - portalEndRatio) / (1 - portalEndRatio);
              progressBarRef.current.style.transform = `scaleX(${Math.max(0, Math.min(1, stageP))})`;
            }
          },
        },
      });

      // Phase 1: M O T I O N solid letter M zoom portal
      if (companion) {
        tl.to(
          companion,
          { x: 260, opacity: 0, duration: 0.28, ease: "power2.in" },
          0
        );
      }
      if (glyphMove) {
        tl.to(glyphMove, { x: 0, duration: 0.32, ease: "power2.out" }, 0.06);
      }
      if (glyphScale) {
        tl.to(
          glyphScale,
          { scale: 78, duration: 0.85, ease: "power3.in" },
          0.14
        );
      }
      if (contentWrap) {
        tl.to(
          contentWrap,
          { opacity: 1, duration: 0.24, ease: "power2.out" },
          0.86
        );
      }
      if (overlay) {
        tl.to(
          overlay,
          {
            opacity: 0,
            duration: 0.18,
            ease: "none",
            onComplete: () => {
              overlay.style.pointerEvents = "none";
            },
            onReverseComplete: () => {
              overlay.style.pointerEvents = "auto";
            },
          },
          0.98
        );
      }

      // Phase 2: 3D orbiting ring + side-to-side sweeping lanes + vertical rising depth columns
      if (orbitRingRef.current) {
        tl.fromTo(
          orbitRingRef.current,
          { rotationY: -40, rotationX: -16, rotationZ: -5 },
          {
            rotationY: 500,
            rotationX: 16,
            rotationZ: 5,
            duration: motionSpan,
            ease: "none",
          },
          portalSpan
        );
      }

      if (laneTopRef.current) {
        tl.fromTo(
          laneTopRef.current,
          { xPercent: -34, rotationY: -12, rotationX: 18 },
          {
            xPercent: -6,
            rotationY: 12,
            rotationX: -10,
            duration: motionSpan,
            ease: "none",
          },
          portalSpan
        );
      }

      if (laneBottomRef.current) {
        tl.fromTo(
          laneBottomRef.current,
          { xPercent: -6, rotationY: 12, rotationX: -18 },
          {
            xPercent: -34,
            rotationY: -12,
            rotationX: 10,
            duration: motionSpan,
            ease: "none",
          },
          portalSpan
        );
      }

      if (riseLeftRef.current) {
        tl.fromTo(
          riseLeftRef.current,
          { yPercent: 55, rotationY: 22 },
          { yPercent: -55, rotationY: -14, duration: motionSpan, ease: "none" },
          portalSpan
        );
      }

      if (riseRightRef.current) {
        tl.fromTo(
          riseRightRef.current,
          { yPercent: 60, rotationY: -22 },
          { yPercent: -50, rotationY: 14, duration: motionSpan, ease: "none" },
          portalSpan
        );
      }
    }, stage);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, spec.startX]);

  if (reducedMotion) {
    return (
      <section
        id="motion-teaser"
        className="scroll-mt-[76px] bg-[#0D0F0E] py-24 text-[#F3F0EB] md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="flex flex-col justify-between gap-8 border-b border-[#1F1F1D] pb-10 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#A68A73]">
                03 / Motion Playground
              </p>
              <h2 className="mt-4 font-serif text-5xl leading-[0.94] tracking-tight text-[#F3F0EB] md:text-7xl">
                Motionverse
              </h2>
            </div>

            <TransitionLink
              href="/motion"
              pageLabel="Motionverse"
              className="inline-flex h-12 items-center gap-3 border border-[#F3F0EB] px-7 font-mono text-xs uppercase tracking-[0.18em] text-[#F3F0EB]"
            >
              <span>Enter Motionverse</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TransitionLink>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {[...ORBIT_SKILLS, ...LANE_BOTTOM].map((skill, idx) => (
              <span
                key={`${skill}-${idx}`}
                className="border border-[#1F1F1D] px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-[#A68A73]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const repeatedTop = [...LANE_TOP, ...LANE_TOP, ...LANE_TOP];
  const repeatedBottom = [...LANE_BOTTOM, ...LANE_BOTTOM, ...LANE_BOTTOM];

  return (
    <section
      ref={stageRef}
      id="motion-teaser"
      className="relative flex min-h-screen scroll-mt-[76px] flex-col justify-between overflow-hidden bg-[#0D0F0E] text-[#F3F0EB]"
    >
      <div
        ref={contentWrapRef}
        style={{ opacity: 0 }}
        className="relative z-10 flex min-h-screen w-full flex-col justify-between pt-[84px] pb-8 md:pt-[92px] md:pb-10"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-6 border-b border-[#1F1F1D] px-6 pb-6 sm:flex-row sm:items-end md:px-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#A68A73]">
              03 / Motion Playground
            </p>
            <h2
              ref={headingRef}
              className="mt-2 font-serif text-4xl leading-[0.94] tracking-tight text-[#F3F0EB] sm:text-5xl md:text-6xl"
            >
              Motionverse
            </h2>
          </div>

          <Magnetic strength={0.26}>
            <TransitionLink
              href="/motion"
              pageLabel="Motionverse"
              data-cursor="Play"
              className="group relative inline-flex h-11 items-center gap-3 overflow-hidden border border-[#F3F0EB] bg-transparent px-6 font-mono text-xs uppercase tracking-[0.18em] text-[#F3F0EB] transition-colors duration-300 hover:border-[#A68A73] hover:text-[#0D0F0E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68A73]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-[#A68A73] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
              />
              <span className="relative z-10 inline-flex items-center gap-3">
                <span>Enter Motionverse</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </TransitionLink>
          </Magnetic>
        </div>

        {/* 3D Kinetic Stage */}
        <div className="relative my-auto flex h-[540px] w-full flex-col justify-between overflow-hidden py-4 [perspective:1100px] sm:h-[580px]">
          {/* Horizontal 3D Lane Top (Idar sy Udar) */}
          <div className="relative z-10 overflow-hidden [perspective:900px]">
            <div
              ref={laneTopRef}
              className="flex w-max items-center whitespace-nowrap [transform-style:preserve-3d]"
            >
              {repeatedTop.map((item, i) => (
                <div key={`top-${item}-${i}`} className="flex items-center">
                  <span className="px-6 font-serif text-3xl tracking-tight text-[#F3F0EB] md:px-10 md:text-5xl">
                    {item}
                  </span>
                  <span aria-hidden="true" className="h-2 w-2 bg-[#A68A73]" />
                </div>
              ))}
            </div>
          </div>

          {/* Side Rising Columns (Neechy sy Upper in 3D) */}
          <div className="pointer-events-none absolute inset-y-10 left-3 w-28 overflow-hidden [perspective:800px] sm:left-6 sm:w-36 lg:left-10">
            <div
              ref={riseLeftRef}
              className="flex flex-col gap-5 [transform-style:preserve-3d]"
            >
              {RISING_LEFT.map((item) => (
                <div
                  key={`rl-${item}`}
                  className="border border-[#1F1F1D] bg-[#0D0F0E] px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A68A73] sm:px-4 sm:py-3 sm:text-xs"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute inset-y-10 right-3 w-28 overflow-hidden [perspective:800px] sm:right-6 sm:w-40 lg:right-10">
            <div
              ref={riseRightRef}
              className="flex flex-col gap-5 [transform-style:preserve-3d]"
            >
              {RISING_RIGHT.map((item) => (
                <div
                  key={`rr-${item}`}
                  className="border border-[#6E503B] bg-[#0D0F0E] px-3 py-2.5 text-right font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3F0EB] sm:px-4 sm:py-3 sm:text-xs"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Center 3D Orbiting Ring (Ghumrey hoo round in 3D) */}
          <div
            data-cursor="Play"
            className="relative z-20 flex flex-1 items-center justify-center [--orbit-z:142px] [perspective:1100px] sm:[--orbit-z:220px] md:[--orbit-z:300px]"
          >
            <div
              ref={orbitRingRef}
              className="relative h-24 w-40 [transform-style:preserve-3d] sm:h-28 sm:w-48 md:h-32 md:w-56"
            >
              {ORBIT_SKILLS.map((skill, idx) => {
                const angle = idx * (360 / ORBIT_SKILLS.length);
                const isSage = idx % 2 === 1;
                return (
                  <div
                    key={skill}
                    style={{
                      transform: `rotateY(${angle}deg) translateZ(var(--orbit-z))`,
                      transformStyle: "preserve-3d",
                    }}
                    className="absolute inset-0"
                  >
                    <div
                      style={{ backfaceVisibility: "hidden" }}
                      className={`absolute inset-0 flex flex-col items-center justify-center border px-3 py-2 text-center ${
                        isSage
                          ? "border-[#A68A73] bg-[#A68A73] text-[#0D0F0E]"
                          : "border-[#6E503B] bg-[#1F1F1D] text-[#F3F0EB]"
                      }`}
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-75">
                        0{idx + 1}
                      </span>
                      <span className="mt-1 font-serif text-xl leading-none tracking-tight sm:text-2xl md:text-3xl">
                        {skill}
                      </span>
                    </div>
                    <div
                      aria-hidden="true"
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                      className={`absolute inset-0 flex flex-col items-center justify-center border px-3 py-2 text-center ${
                        isSage
                          ? "border-[#6E503B] bg-[#6E503B] text-[#F3F0EB]"
                          : "border-[#1F1F1D] bg-[#0D0F0E] text-[#A68A73]"
                      }`}
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-75">
                        0{idx + 1}
                      </span>
                      <span className="mt-1 font-serif text-xl leading-none tracking-tight sm:text-2xl md:text-3xl">
                        {skill}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Horizontal 3D Lane Bottom (Reverse Sweep) */}
          <div className="relative z-10 overflow-hidden [perspective:900px]">
            <div
              ref={laneBottomRef}
              className="flex w-max items-center whitespace-nowrap [transform-style:preserve-3d]"
            >
              {repeatedBottom.map((item, i) => (
                <div key={`bot-${item}-${i}`} className="flex items-center">
                  <span className="px-6 font-mono text-sm uppercase tracking-[0.26em] text-[#A68A73] md:px-10 md:text-lg">
                    {item}
                  </span>
                  <span aria-hidden="true" className="h-2 w-2 border border-[#6E503B]" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 3D Scroll Progress Rail */}
        <div className="mx-auto w-full max-w-[1440px] px-6 pr-24 md:px-12 md:pr-28">
          <div className="flex items-center justify-between gap-4 pb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#6C716E]">
            <span>Three Dimensional Orbit</span>
            <span>Scroll to revolve stack</span>
          </div>
          <div className="h-px w-full bg-[#1F1F1D]">
            <div
              ref={progressBarRef}
              style={{ transform: "scaleX(0)" }}
              className="h-full w-full origin-left bg-[#A68A73]"
            />
          </div>
        </div>
      </div>

      {/* M O T I O N Solid Letter M Zoom Portal */}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="absolute inset-0 z-30 flex items-center justify-center overflow-hidden bg-[#0D0F0E]"
      >
        <svg
          viewBox="0 0 1200 760"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full overflow-visible"
        >
          <g transform="translate(600, 380)">
            <g ref={glyphMoveRef}>
              <g ref={glyphScaleRef}>
                <path d={spec.path} fill="#F3F0EB" />
              </g>
            </g>

            <g ref={companionRef}>
              {spec.companionLetters.map((item, idx) => (
                <text
                  key={`${item.char}-${idx}`}
                  x={item.x}
                  y={item.y}
                  fill="#F3F0EB"
                  fontFamily="var(--font-bodoni-moda), Georgia, serif"
                  fontSize={item.size}
                  fontWeight="700"
                >
                  {item.char}
                </text>
              ))}
            </g>
          </g>
        </svg>
      </div>
    </section>
  );
}
