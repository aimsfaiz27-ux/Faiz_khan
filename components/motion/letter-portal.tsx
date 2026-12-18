"use client";

import * as React from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { useMotionState } from "@/components/system/motion-context";

export type PortalGlyph = "F" | "S" | "M" | "L";

interface GlyphSpec {
  path: string;
  startX: number;
  companionLetters: Array<{ char: string; x: number; y: number; size: number }>;
  subtitle?: string;
}

export const GLYPH_SPECS: Record<PortalGlyph, GlyphSpec> = {
  F: {
    // Centered on thick main vertical stem at (0, 0)
    path: "M -46 136 L -46 -136 L 106 -136 L 106 -84 L 44 -84 L 44 -24 L 92 -24 L 92 24 L 44 24 L 44 136 Z",
    startX: -275,
    companionLetters: [
      { char: "A", x: -120, y: 122, size: 330 },
      { char: "I", x: 118, y: 122, size: 330 },
      { char: "Z", x: 245, y: 122, size: 330 },
    ],
  },
  S: {
    // Centered on diagonal spine waist at (0, 0)
    path: "M 92 -136 L -28 -136 C -86 -136 -110 -100 -110 -56 C -110 -8 -78 16 -22 30 L 28 42 C 54 48 62 60 62 74 C 62 94 42 104 4 104 L -102 104 L -102 138 L 20 138 C 82 138 114 104 114 58 C 114 10 80 -18 22 -32 L -28 -44 C -54 -50 -62 -60 -62 -74 C -62 -92 -42 -100 -4 -100 L 92 -100 Z",
    startX: 0,
    companionLetters: [],
    subtitle: "SELECTED WORK",
  },
  M: {
    // Centered on solid apex bridge at (0, 0)
    path: "M -112 130 L -112 -130 L -50 -130 L 0 -28 L 50 -130 L 112 -130 L 112 130 L 62 130 L 62 -52 L 22 44 L -22 44 L -62 -52 L -62 130 Z",
    startX: -395,
    companionLetters: [
      { char: "O", x: -190, y: 100, size: 240 },
      { char: "T", x: -35, y: 100, size: 240 },
      { char: "I", x: 110, y: 100, size: 240 },
      { char: "O", x: 195, y: 100, size: 240 },
      { char: "N", x: 375, y: 100, size: 240 },
    ],
  },
  L: {
    // Centered on thick vertical stem at (0, 0)
    path: "M -60 -136 L 36 -136 L 36 74 L 108 74 L 108 136 L -60 136 Z",
    startX: 0,
    companionLetters: [],
    subtitle: "CONTACT",
  },
};

interface LetterPortalProps {
  id?: string;
  glyph: PortalGlyph;
  curtainColor?: string;
  textColor?: string;
  scrollDistance?: number;
  children: React.ReactNode;
}

export function LetterPortal({
  id,
  glyph,
  curtainColor = "#0D0F0E",
  textColor = "#F3F0EB",
  scrollDistance = 1050,
  children,
}: LetterPortalProps) {
  const { reducedMotion } = useMotionState();
  const stageRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const glyphMoveRef = React.useRef<SVGGElement>(null);
  const glyphScaleRef = React.useRef<SVGGElement>(null);
  const companionGroupRef = React.useRef<SVGGElement>(null);

  const spec = GLYPH_SPECS[glyph];

  React.useEffect(() => {
    registerGsapPlugins();
    const stage = stageRef.current;
    const content = contentRef.current;
    const overlay = overlayRef.current;
    const glyphMove = glyphMoveRef.current;
    const glyphScale = glyphScaleRef.current;
    const companionGroup = companionGroupRef.current;

    if (reducedMotion) {
      document.documentElement.removeAttribute("data-hide-header");
      if (content) {
        content.style.opacity = "1";
      }
      return;
    }

    if (!stage || !content || !overlay || !glyphMove || !glyphScale) {
      return;
    }

    const syncHeader = (isActive: boolean, progress: number) => {
      if (isActive && progress < 0.72) {
        document.documentElement.setAttribute("data-hide-header", "true");
      } else {
        document.documentElement.removeAttribute("data-hide-header");
      }
    };

    const ctx = gsap.context(() => {
      gsap.set(content, { opacity: 0, scale: 0.96 });
      gsap.set(glyphMove, { x: spec.startX });
      gsap.set(glyphScale, { scale: 1, svgOrigin: "0 0" });

      syncHeader(true, 0);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: `+=${scrollDistance}`,
          pin: true,
          scrub: 0.35,
          onEnter: (self) => syncHeader(true, self.progress),
          onEnterBack: (self) => syncHeader(true, self.progress),
          onLeave: () => syncHeader(false, 1),
          onLeaveBack: () => syncHeader(false, 0),
          onUpdate: (self) => syncHeader(self.isActive, self.progress),
        },
      });

      if (companionGroup) {
        tl.to(
          companionGroup,
          { x: 260, opacity: 0, duration: 0.28, ease: "power2.in" },
          0
        );
      }

      if (spec.startX !== 0) {
        tl.to(glyphMove, { x: 0, duration: 0.3, ease: "power2.out" }, 0.06);
      }

      tl.to(
        glyphScale,
        {
          scale: 78,
          duration: 0.72,
          ease: "power3.in",
        },
        0.14
      )
        .to(
          content,
          {
            opacity: 1,
            scale: 1,
            duration: 0.24,
            ease: "power2.out",
          },
          0.74
        )
        .to(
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
          0.84
        );
    }, stage);

    return () => {
      document.documentElement.removeAttribute("data-hide-header");
      ctx.revert();
    };
  }, [reducedMotion, scrollDistance, spec.startX]);

  if (reducedMotion) {
    return (
      <div id={id} className="relative">
        {children}
      </div>
    );
  }

  return (
    <div ref={stageRef} id={id} className="relative min-h-screen overflow-hidden">
      <div ref={contentRef} className="relative z-10" style={{ opacity: 0 }}>
        {children}
      </div>

      <div
        ref={overlayRef}
        aria-hidden="true"
        style={{ backgroundColor: curtainColor }}
        className="absolute inset-0 z-30 flex items-center justify-center overflow-hidden"
      >
        <svg
          viewBox="0 0 1200 760"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full overflow-visible"
        >
          <g transform="translate(600, 380)">
            <g ref={glyphMoveRef}>
              <g ref={glyphScaleRef}>
                <path d={spec.path} fill={textColor} />
              </g>
            </g>

            <g ref={companionGroupRef}>
              {spec.companionLetters.map((item, idx) => (
                <text
                  key={`${item.char}-${idx}`}
                  x={item.x}
                  y={item.y}
                  fill={textColor}
                  fontFamily="var(--font-bodoni-moda), Georgia, serif"
                  fontSize={item.size}
                  fontWeight="700"
                >
                  {item.char}
                </text>
              ))}

              {spec.subtitle && (
                <text
                  x="0"
                  y="218"
                  textAnchor="middle"
                  fill={textColor}
                  fontFamily="var(--font-ibm-plex-mono), monospace"
                  fontSize="26"
                  letterSpacing="12"
                >
                  {spec.subtitle}
                </text>
              )}
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
