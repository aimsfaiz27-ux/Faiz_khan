"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_INFO } from "@/lib/constants";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { useMotionState } from "@/components/system/motion-context";
import { GLYPH_SPECS } from "@/components/motion/letter-portal";

const SOCIAL_LINKS = [
  { label: "LinkedIn", value: "faiz-khan-webixus", href: SITE_INFO.linkedinUrl },
  { label: "GitHub", value: "m-faizkhan", href: SITE_INFO.githubUrl },
  { label: "WhatsApp", value: SITE_INFO.phone, href: SITE_INFO.whatsappUrl },
];

interface StyleStage {
  name: string;
  color: string;
  fontFamily: string;
  fontStyle: string;
  fontWeight: string;
  letterSpacing: string;
  textTransform: string;
}

const HEADLINE_STAGES: StyleStage[] = [
  {
    name: "Oswald",
    color: "#0D0F0E",
    fontFamily: "var(--font-oswald), sans-serif",
    fontStyle: "normal",
    fontWeight: "700",
    letterSpacing: "0.02em",
    textTransform: "uppercase",
  },
  {
    name: "Playfair Display",
    color: "#6E503B",
    fontFamily: "var(--font-playfair-display), Georgia, serif",
    fontStyle: "italic",
    fontWeight: "700",
    letterSpacing: "-0.01em",
    textTransform: "none",
  },
  {
    name: "Syne",
    color: "#1D4ED8",
    fontFamily: "var(--font-syne), sans-serif",
    fontStyle: "normal",
    fontWeight: "800",
    letterSpacing: "-0.03em",
    textTransform: "none",
  },
  {
    name: "Cormorant Garamond",
    color: "#B91C1C",
    fontFamily: "var(--font-cormorant-garamond), Georgia, serif",
    fontStyle: "italic",
    fontWeight: "700",
    letterSpacing: "0.01em",
    textTransform: "none",
  },
  {
    name: "Space Grotesk",
    color: "#6D28D9",
    fontFamily: "var(--font-space-grotesk), sans-serif",
    fontStyle: "normal",
    fontWeight: "700",
    letterSpacing: "-0.02em",
    textTransform: "none",
  },
  {
    name: "Anton",
    color: "#0F766E",
    fontFamily: "var(--font-anton), sans-serif",
    fontStyle: "normal",
    fontWeight: "400",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
  },
  {
    name: "IBM Plex Mono",
    color: "#B45309",
    fontFamily: "var(--font-ibm-plex-mono), monospace",
    fontStyle: "normal",
    fontWeight: "500",
    letterSpacing: "0.01em",
    textTransform: "none",
  },
  {
    name: "Bricolage Grotesque",
    color: "#9D174D",
    fontFamily: "var(--font-bricolage-grotesque), sans-serif",
    fontStyle: "normal",
    fontWeight: "800",
    letterSpacing: "-0.02em",
    textTransform: "none",
  },
  {
    name: "Unbounded",
    color: "#7C2D12",
    fontFamily: "var(--font-unbounded), sans-serif",
    fontStyle: "normal",
    fontWeight: "700",
    letterSpacing: "-0.02em",
    textTransform: "none",
  },
  {
    name: "Bodoni Moda",
    color: "#0D0F0E",
    fontFamily: "var(--font-bodoni-moda), Georgia, serif",
    fontStyle: "normal",
    fontWeight: "700",
    letterSpacing: "-0.025em",
    textTransform: "none",
  },
];

export function Contact() {
  const { reducedMotion } = useMotionState();
  const stageRef = React.useRef<HTMLElement>(null);
  const contentWrapRef = React.useRef<HTMLDivElement>(null);
  const headlineRef = React.useRef<HTMLHeadingElement>(null);
  const fontBadgeRef = React.useRef<HTMLSpanElement>(null);
  const detailsWrapRef = React.useRef<HTMLDivElement>(null);

  const overlayRef = React.useRef<HTMLDivElement>(null);
  const glyphMoveRef = React.useRef<SVGGElement>(null);
  const glyphScaleRef = React.useRef<SVGGElement>(null);
  const companionRef = React.useRef<SVGGElement>(null);

  const spec = GLYPH_SPECS.L;

  React.useEffect(() => {
    registerGsapPlugins();
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;

    const ctx = gsap.context(() => {
      const contentWrap = contentWrapRef.current;
      const headline = headlineRef.current;
      const fontBadge = fontBadgeRef.current;
      const detailsWrap = detailsWrapRef.current;
      const overlay = overlayRef.current;
      const glyphMove = glyphMoveRef.current;
      const glyphScale = glyphScaleRef.current;
      const companion = companionRef.current;

      if (contentWrap) gsap.set(contentWrap, { opacity: 0 });
      if (detailsWrap) gsap.set(detailsWrap, { opacity: 0, y: 36 });
      if (headline) {
        gsap.set(headline, {
          z: -980,
          scale: 0.22,
          opacity: 0.15,
          transformOrigin: "center center",
        });
      }
      if (glyphMove && glyphScale) {
        gsap.set(glyphMove, { x: spec.startX });
        gsap.set(glyphScale, { scale: 1, svgOrigin: "0 0" });
      }

      const portalSpan = 1.1;
      const flySpan = 2.8;
      const totalScroll = 950 + 2500;
      const portalRatio = portalSpan / (portalSpan + flySpan);

      const syncHeaderForL = (isActive: boolean, progress: number) => {
        if (isActive && progress < portalRatio * 0.78) {
          document.documentElement.setAttribute("data-hide-header", "true");
        } else if (isActive) {
          document.documentElement.removeAttribute("data-hide-header");
        }
      };

      let lastStageIdx = -1;
      const applyHeadlineStyle = (stageIdx: number) => {
        if (!headline || stageIdx === lastStageIdx) return;
        lastStageIdx = stageIdx;
        const st = HEADLINE_STAGES[stageIdx] ?? HEADLINE_STAGES[9];
        headline.style.color = st.color;
        headline.style.fontFamily = st.fontFamily;
        headline.style.fontStyle = st.fontStyle;
        headline.style.fontWeight = st.fontWeight;
        headline.style.letterSpacing = st.letterSpacing;
        headline.style.textTransform = st.textTransform;
        if (fontBadge) {
          fontBadge.textContent = `${String(stageIdx + 1).padStart(2, "0")} / 10   ${st.name}`;
          fontBadge.style.color = st.color;
        }
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: `+=${totalScroll}`,
          pin: true,
          scrub: 0.35,
          onEnter: (self) => syncHeaderForL(true, self.progress),
          onEnterBack: (self) => syncHeaderForL(true, self.progress),
          onLeave: () => document.documentElement.removeAttribute("data-hide-header"),
          onLeaveBack: () => document.documentElement.removeAttribute("data-hide-header"),
          onUpdate: (self) => {
            syncHeaderForL(self.isActive, self.progress);
            if (!headline) return;
            if (self.progress <= portalRatio) {
              applyHeadlineStyle(0);
              return;
            }
            const flyP = (self.progress - portalRatio) / (1 - portalRatio);
            const idx = Math.min(
              HEADLINE_STAGES.length - 1,
              Math.floor(flyP * HEADLINE_STAGES.length * 0.999)
            );
            applyHeadlineStyle(idx);
          },
        },
      });

      // Phase 1: Solid letter L zoom portal
      if (companion) {
        tl.to(companion, { x: 140, opacity: 0, duration: 0.35, ease: "power2.in" }, 0);
      }
      if (glyphScale) {
        tl.to(glyphScale, { scale: 82, duration: 0.88, ease: "power3.in" }, 0.12);
      }
      if (contentWrap) {
        tl.to(contentWrap, { opacity: 1, duration: 0.25, ease: "power2.out" }, 0.82);
      }
      if (overlay) {
        tl.to(
          overlay,
          {
            opacity: 0,
            duration: 0.16,
            ease: "none",
            onComplete: () => {
              overlay.style.pointerEvents = "none";
            },
            onReverseComplete: () => {
              overlay.style.pointerEvents = "auto";
            },
          },
          0.94
        );
      }

      // Phase 2: "Let us build something good" rushes from deep Z-space cycling 10 fonts & 10 colors
      if (headline) {
        tl.to(
          headline,
          {
            z: 0,
            scale: 1,
            opacity: 1,
            duration: flySpan * 0.68,
            ease: "power2.out",
          },
          portalSpan
        );
      }

      if (detailsWrap) {
        tl.to(
          detailsWrap,
          {
            opacity: 1,
            y: 0,
            duration: flySpan * 0.38,
            ease: "power2.out",
          },
          portalSpan + flySpan * 0.56
        );
      }
    }, stage);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, spec.startX]);

  return (
    <section
      ref={stageRef}
      id="contact"
      className="relative flex min-h-screen scroll-mt-[76px] flex-col justify-between overflow-hidden bg-[#F3F0EB] pb-12 pt-[88px] text-[#0D0F0E] md:pb-16 md:pt-[100px]"
    >
      <div
        ref={contentWrapRef}
        style={reducedMotion ? undefined : { opacity: 0 }}
        className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-6 md:px-12"
      >
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#6E503B]">
            07 / Contact
          </p>
          {!reducedMotion && (
            <span
              ref={fontBadgeRef}
              className="border border-[#DAD6CF] bg-[#F3F0EB] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0D0F0E]"
            >
              01 / 10 Oswald
            </span>
          )}
        </div>

        <div className="my-auto flex w-full items-center justify-center py-8 [perspective:1200px]">
          <h2
            ref={headlineRef}
            className="max-w-4xl text-center font-serif text-3xl leading-[1.08] tracking-tight text-[#0D0F0E] sm:text-5xl md:text-6xl lg:text-[3.75rem]"
          >
            Let us build
            <br />
            something good
          </h2>
        </div>

        <div ref={detailsWrapRef} className="border-t border-[#DAD6CF] pt-8">
          <div className="flex flex-col justify-between gap-4 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#6C716E]">
                Direct Email
              </p>

              <a
                href={`mailto:${SITE_INFO.email}`}
                data-cursor="View"
                className="group relative mt-3 inline-block max-w-full break-all pb-1.5 font-serif text-2xl tracking-tight text-[#0D0F0E] transition-colors duration-300 hover:text-[#6E503B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E503B] sm:text-4xl md:text-5xl"
              >
                <span>{SITE_INFO.email}</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#6E503B] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 border-t border-[#DAD6CF] sm:grid-cols-3">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Visit"
                className="group relative flex items-center justify-between overflow-hidden border-b border-[#DAD6CF] px-4 py-5 transition-colors duration-300 hover:text-[#F3F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E503B] sm:border-r sm:last:border-r-0 sm:px-6"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-[#6E503B] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                />
                <div className="relative z-10">
                  <span className="block font-serif text-xl sm:text-2xl">
                    {item.label}
                  </span>
                  {item.label === "WhatsApp" && (
                    <span className="mt-0.5 block font-mono text-xs tracking-widest opacity-75">
                      {item.value}
                    </span>
                  )}
                </div>
                <ArrowUpRight className="relative z-10 h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {!reducedMotion && (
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
                  LET US BUILD
                </text>
              </g>
            </g>
          </svg>
        </div>
      )}
    </section>
  );
}
