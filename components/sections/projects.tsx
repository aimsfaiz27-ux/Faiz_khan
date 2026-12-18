"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import {
  gsap,
  MOTION_DURATION,
  MOTION_EASE,
  registerGsapPlugins,
  SplitText,
} from "@/lib/gsap";
import { useMotionState } from "@/components/system/motion-context";
import { GLYPH_SPECS } from "@/components/motion/letter-portal";

export function Projects() {
  const { reducedMotion } = useMotionState();
  const stageRef = React.useRef<HTMLElement>(null);
  const deckHeaderRef = React.useRef<HTMLDivElement>(null);
  const deckWrapRef = React.useRef<HTMLDivElement>(null);
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const cardRefs = React.useRef<Array<HTMLElement | null>>([]);
  const dimRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const glyphMoveRef = React.useRef<SVGGElement>(null);
  const glyphScaleRef = React.useRef<SVGGElement>(null);
  const companionRef = React.useRef<SVGGElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const spec = GLYPH_SPECS.S;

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

      const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
      const dims = dimRefs.current.filter(Boolean) as HTMLDivElement[];
      if (cards.length < 2) return;

      cards.forEach((card, idx) => {
        gsap.set(card, {
          yPercent: idx === 0 ? 0 : 128,
          y: 0,
          scale: idx === 0 ? 1 : 0.96,
          opacity: 1,
          zIndex: idx + 1,
          transformOrigin: "center top",
        });
      });

      dims.forEach((dim) => {
        gsap.set(dim, { opacity: 0 });
      });

      const deckHeader = deckHeaderRef.current;
      const deckWrap = deckWrapRef.current;
      const glyphMove = glyphMoveRef.current;
      const glyphScale = glyphScaleRef.current;
      const companion = companionRef.current;
      const overlay = overlayRef.current;

      if (deckHeader && deckWrap) {
        gsap.set([deckHeader, deckWrap], { opacity: 0 });
      }
      if (glyphMove && glyphScale) {
        gsap.set(glyphMove, { x: spec.startX });
        gsap.set(glyphScale, { scale: 1, svgOrigin: "0 0" });
      }

      const portalSpan = 1.15;
      const deckSteps = cards.length - 1;
      const totalScroll = 980 + deckSteps * 840;
      const deckStart = portalSpan / (portalSpan + deckSteps);

      const syncHeaderForS = (isActive: boolean, progress: number) => {
        if (isActive && progress < deckStart * 0.78) {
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
          scrub: 0.4,
          onEnter: (self) => syncHeaderForS(true, self.progress),
          onEnterBack: (self) => syncHeaderForS(true, self.progress),
          onLeave: () => document.documentElement.removeAttribute("data-hide-header"),
          onLeaveBack: () => document.documentElement.removeAttribute("data-hide-header"),
          onUpdate: (self) => {
            const p = self.progress;
            syncHeaderForS(self.isActive, p);
            if (p <= deckStart) {
              setActiveIndex(0);
              return;
            }
            const deckProgress = (p - deckStart) / (1 - deckStart);
            const nextIdx = Math.min(
              cards.length - 1,
              Math.floor(deckProgress * cards.length * 0.999)
            );
            setActiveIndex(nextIdx);
          },
        },
      });

      // Phase 1: Solid letter S zooms into #F3F0EB and reveals Selected Work deck
      if (companion) {
        tl.to(
          companion,
          { x: 140, opacity: 0, duration: 0.36, ease: "power2.in" },
          0
        );
      }
      if (glyphScale) {
        tl.to(
          glyphScale,
          { scale: 78, duration: 0.9, ease: "power3.in" },
          0.12
        );
      }
      if (deckHeader && deckWrap) {
        tl.to(
          [deckHeader, deckWrap],
          { opacity: 1, duration: 0.25, ease: "power2.out" },
          0.84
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
          0.96
        );
      }

      // Phase 2: One opaque project rises forward while previous ones drop behind
      for (let step = 0; step < deckSteps; step += 1) {
        const startAt = portalSpan + step;
        const incoming = cards[step + 1];

        tl.to(
          incoming,
          {
            yPercent: 0,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "power2.out",
          },
          startAt
        );

        for (let prevIdx = 0; prevIdx <= step; prevIdx += 1) {
          const depth = step + 1 - prevIdx;
          const prevCard = cards[prevIdx];
          const prevDim = dims[prevIdx];

          tl.to(
            prevCard,
            {
              y: -26 * depth,
              scale: Math.max(0.84, 1 - 0.052 * depth),
              duration: 1,
              ease: "power2.out",
            },
            startAt
          );

          if (prevDim) {
            tl.to(
              prevDim,
              {
                opacity: Math.min(0.65, 0.22 * depth),
                duration: 1,
                ease: "none",
              },
              startAt
            );
          }
        }
      }
    }, stage);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, spec.startX]);

  if (reducedMotion) {
    return (
      <section
        id="projects"
        className="scroll-mt-[76px] border-b border-[#DAD6CF] bg-[#F3F0EB] py-24 md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#6E503B]">
              02 / Projects
            </p>
            <h2 className="mt-4 font-serif text-5xl leading-[0.98] tracking-tight text-[#0D0F0E] sm:text-6xl">
              Selected Work
            </h2>
          </div>

          <div className="mx-auto flex max-w-5xl flex-col gap-10">
            {PROJECTS.map((project, index) => (
              <article
                key={project.id}
                className="grid grid-cols-1 border border-[#1F1F1D] bg-[#F3F0EB] md:grid-cols-12"
              >
                <div className="border-b border-[#DAD6CF] bg-[#0D0F0E] md:col-span-6 md:border-b-0 md:border-r">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    width={project.width}
                    height={project.height}
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="aspect-[4/3] h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-10">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#6E503B]">
                      0{index + 1} / 0{PROJECTS.length}
                    </span>
                    <h3 className="mt-3 font-serif text-3xl text-[#0D0F0E]">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-base text-[#6C716E]">{project.bio}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="mt-8 border-t border-[#DAD6CF] pt-6">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 w-full items-center justify-between border border-[#1F1F1D] px-5 font-mono text-xs uppercase tracking-[0.16em] text-[#1F1F1D]"
                    >
                      <span>Visit Website</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={stageRef}
      id="projects"
      className="relative flex min-h-screen scroll-mt-[76px] flex-col justify-between overflow-hidden border-b border-[#DAD6CF] bg-[#F3F0EB] pb-10 pt-[88px] md:pb-12 md:pt-[96px]"
    >
      <div
        ref={deckHeaderRef}
        style={{ opacity: 0 }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-end md:px-12"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#6E503B]">
            02 / Projects
          </p>
          <h2
            ref={headingRef}
            className="mt-2 font-serif text-4xl leading-[0.98] tracking-tight text-[#0D0F0E] sm:text-5xl md:text-6xl"
          >
            Selected Work
          </h2>
        </div>

        <div className="flex items-center gap-4 border border-[#DAD6CF] bg-[#F3F0EB] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.2em]">
          <span className="text-[#0D0F0E]">
            0{activeIndex + 1} / 0{PROJECTS.length}
          </span>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {PROJECTS.map((proj, idx) => (
              <span
                key={proj.id}
                className={`h-2 w-4 transition-colors duration-300 ${
                  idx <= activeIndex ? "bg-[#6E503B]" : "bg-[#DAD6CF]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div
        ref={deckWrapRef}
        style={{ opacity: 0 }}
        className="relative z-10 mx-auto mt-10 flex w-full max-w-5xl flex-1 items-center overflow-hidden px-6 pt-16 md:mt-12 md:px-12 md:pt-20"
      >
        <div className="relative h-[530px] w-full sm:h-[520px] md:h-[470px]">
          {PROJECTS.map((project, index) => {
            const isFront = index === activeIndex;
            return (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                data-cursor="Visit"
                style={{
                  pointerEvents: isFront ? "auto" : "none",
                }}
                className="group absolute inset-0 grid grid-cols-1 overflow-hidden border border-[#1F1F1D] bg-[#F3F0EB] transition-colors duration-300 hover:border-[#6E503B] md:grid-cols-12"
              >
                <div
                  ref={(el) => {
                    dimRefs.current[index] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-[#DAD6CF]"
                  style={{ opacity: 0 }}
                />

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title} website`}
                  className="relative z-10 block h-[200px] overflow-hidden border-b border-[#DAD6CF] bg-[#0D0F0E] md:col-span-6 md:h-full md:border-b-0 md:border-r"
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    width={project.width}
                    height={project.height}
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </a>

                <div className="relative z-10 flex flex-col justify-between bg-[#F3F0EB] p-5 sm:p-6 md:col-span-6 md:p-10">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#DAD6CF] pb-3">
                      <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#6E503B]">
                        Project 0{index + 1}
                      </span>
                      <span className="font-mono text-xs text-[#6C716E]">
                        0{index + 1} / 0{PROJECTS.length}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl leading-tight tracking-tight text-[#0D0F0E] sm:text-3xl md:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#6C716E] sm:text-base">
                      {project.bio}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="default">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 border-t border-[#DAD6CF] pt-4 md:pt-6">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn relative inline-flex h-11 w-full items-center justify-between overflow-hidden border border-[#1F1F1D] bg-transparent px-5 font-mono text-xs uppercase tracking-[0.16em] text-[#1F1F1D] transition-colors duration-300 group-hover:border-[#6E503B] group-hover:text-[#F3F0EB] hover:border-[#6E503B] hover:text-[#F3F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E503B]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#6E503B] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:scale-x-100 group-hover:scale-x-100"
                      />
                      <span className="relative z-10">Visit Website</span>
                      <ArrowUpRight
                        className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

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
              <text
                x="0"
                y="218"
                textAnchor="middle"
                fill="#A68A73"
                fontFamily="var(--font-ibm-plex-mono), monospace"
                fontSize="26"
                letterSpacing="12"
              >
                SELECTED WORK
              </text>
            </g>
          </g>
        </svg>
      </div>
    </section>
  );
}
