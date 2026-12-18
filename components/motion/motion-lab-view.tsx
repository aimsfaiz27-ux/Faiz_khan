"use client";

import * as React from "react";
import { ArrowLeft, ArrowUp, ArrowUpRight, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/lib/constants";
import HalftoneWordmarkFooter from "@/components/ui/halftone-wordmark-footer";
import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import CinematicOrbitHero from "@/components/ui/cinematic-orbit-hero";
import { CabinToSkyFilmHero } from "@/components/ui/cabin-to-sky-film-hero";
import { ArrivalPalaceScroll } from "@/components/ui/arrival-palace-scroll";
import { useMotionState } from "@/components/system/motion-context";
import { TransitionLink, usePageTransition } from "@/components/system/transition-context";

const HALFTONE_AI_COLUMNS = [
  {
    title: "AI Prompt",
    links: [
      { label: "Canvas dot grid from text" },
      { label: "Spring push near pointer" },
      { label: "Click wave outward ripple" },
    ],
  },
  {
    title: "How To Build",
    links: [
      { label: "Sample 3x3 cell alpha" },
      { label: "Lerp ink toward brown" },
      { label: "Wake raf only on motion" },
    ],
  },
  {
    title: "Jump To Stage",
    links: [
      { label: "02 3D Card Cylinder", href: "#orbit-hero" },
      { label: "03 Scroll 3D Orbit", href: "#scroll-orbit" },
      { label: "04 Sky Film Scrub", href: "#film-sky-hero" },
      { label: "05 Courtyard Drive", href: "#palace-scroll" },
    ],
  },
];

const ORBIT_RING_CARDS = [
  { title: "Prompt", subtitle: "Describe depth and angle." },
  { title: "Slices", subtitle: "Bend panels along Y." },
  { title: "Cull", subtitle: "Fade cards past back." },
  { title: "Timing", subtitle: "Stagger delays." },
  { title: "Motion", subtitle: "Spin per frame." },
  { title: "React", subtitle: "Clean TSX code." },
];

export function MotionLabView() {
  const { scrollTo } = useMotionState();
  const { navigate } = usePageTransition();

  React.useEffect(() => {
    document.documentElement.removeAttribute("data-hide-header");
  }, []);

  const handleAnchorOrRoute = React.useCallback(
    (href: string, event?: React.MouseEvent<HTMLAnchorElement>) => {
      if (href === "/") {
        event?.preventDefault();
        navigate("/", "Home");
        return;
      }
      if (href.startsWith("#")) {
        event?.preventDefault();
        scrollTo(href, { duration: 1.15, offset: -72 });
      }
    },
    [navigate, scrollTo]
  );

  return (
    <main className="bg-[#0D0F0E] pt-[72px] text-[#F3F0EB]">
      <h1 className="sr-only">
        Motionverse AI Animation Showcase by Faiz Khan
      </h1>

      {/* Section 1: Faiz Halftone Wordmark animation with AI guide */}
      <section
        id="halftone-ai"
        aria-label="Halftone Wordmark animation and AI prompt guide"
        className="border-b border-[#1F1F1D] bg-[#0D0F0E]"
      >
        <HalftoneWordmarkFooter
          wordmark="FAIZ"
          label="01 / Motionverse Halftone Type"
          meta="Hover across FAIZ or click dots to build and test physics"
          columns={HALFTONE_AI_COLUMNS}
          backToTop={false}
          preset="night"
          palette={{
            background: "#0D0F0E",
            ink: "#F3F0EB",
            warm: "#A68A73",
          }}
          dotGap={5}
          radius={90}
          crop={0}
          grain={0.35}
          interactive
          fontFamily="var(--font-bodoni-moda)"
          fontWeight={700}
          monoFamily="var(--font-ibm-plex-mono)"
          height="640px"
          onLinkClick={(href, event) => handleAnchorOrRoute(href, event)}
        />
      </section>

      {/* Section 2: 3D Cylinder Orbit Hero with AI prompt workflow */}
      <section id="orbit-hero" className="scroll-mt-[76px]" aria-label="3D Card Cylinder Hero built with AI">
        <OrbitHero
          brand="Faiz Lab"
          navItems={[
            { label: "Halftone", href: "#halftone-ai" },
            { label: "Cylinder", href: "#orbit-hero", active: true },
            { label: "Scroll Orbit", href: "#scroll-orbit" },
            { label: "Film", href: "#film-sky-hero" },
          ]}
          navActionLabel="Scroll Orbit"
          navActionHref="#scroll-orbit"
          titleLine1="Build 3D heroes"
          titleLine2="with clear AI prompts."
          subtitle={
            "Describe perspective depth and curved cylinder slices\nand let AI generate clean CSS keyframes in one pass."
          }
          primaryCta="See Scroll Orbit"
          primaryHref="#scroll-orbit"
          secondaryCta="Replay entry"
          ringCardCopy={ORBIT_RING_CARDS}
          leftCardTitle={"Prompt timing\nand motion cues."}
          leftCardBody={"State delay and spring\neasing before code."}
          rightCardTitle={"Refine depth\nstep by step."}
          rightCardBody={"Tune tilt radius and\nperspective with AI."}
          badgeText="PROMPT DEPTH AND MOTION WITH AI • "
          trustedText={"AI prompt craft for\nmodern React UI."}
          calmText={"Clear prompt.\nSmooth 3D orbit."}
          ringSeconds={46}
          onNavClick={(href) => handleAnchorOrRoute(href)}
        />
      </section>

      {/* Section 3: Scroll-Driven 3D Elliptical Card Orbit with AI breakdown */}
      <div id="scroll-orbit" className="scroll-mt-[76px]">
        <CinematicOrbitHero
          eyebrow="03 / Scroll Driven Orbit with AI"
          titleLine1="Scroll unfolds stacked cards"
          titleLine2="into 3D orbital depth."
          description="Ask AI for elliptical sine and cosine coordinates mapped to scroll progress with spring damping and pointer depth parallax."
          steps={[
            { code: "01", label: "Ellipse trig math" },
            { code: "02", label: "Spring scroll scrub" },
            { code: "03", label: "Depth Z pointer layer" },
          ]}
        />
      </div>

      {/* Section 4: Scroll-scrubbed Cabin to Sky Film Hero with AI notes */}
      <div id="film-sky-hero">
        <CabinToSkyFilmHero
          coldLabel="04 / AI Scroll Cinema"
          coldLines={["Prompt frames", "into scroll."]}
          insideLabel="24fps Frame Lock"
          distanceLabel="Silhouette Clip"
          distanceLines={["Words", "rise behind", "the wing."]}
          finalLabel="Single RAF Loop"
          finalLine1="No player runs"
          finalLine2Left="every frame"
          finalLine2Right="*scrubbed* with scroll."
          finalNote="Ask AI for monotone cubic time curves and polygon masks and browser audio filtering."
          scrollCueLabel="Scroll film"
          ariaLabel="Scroll scrubbed cabin to sky film built with AI"
          navOffsetPx={72}
        />
      </div>

      {/* Section 5: Arrival Courtyard Scroll Film + AI architecture grid */}
      <div id="palace-scroll">
        <ArrivalPalaceScroll
          navBrand="AI Cinema"
          navNumber="/ 05"
          navPlace="Scroll Pacing"
          openingKicker="05 / Monotone curve timing"
          openingTitle="Scroll slowly."
          noteNumber="01 / The gate"
          noteText="Flatten scroll velocity curves while headlines stand over the frame."
          statementLines={["Ask AI to", "tie scroll curve", "and frame sync."]}
          brandStepNumber="02"
          brandStepLabel="/ Keyframe lock"
          targetKicker="24 frames per second"
          targetTitle="Shape cinema with AI."
          ringLabel="AI GUIDE · EXPLORE · AI GUIDE ·"
          houseKicker="How To Prompt This"
          houseTitleBefore="Built with one smoothed scroll "
          houseTitleItalic="curve."
          houseText="Tell AI to map container height into a monotone cubic timeline and request whole video frames only after the previous decode lands. One loop drives playback and blur and subtle grain together."
          facts={[
            { title: "Decoder", value: "24fps frame lock" },
            { title: "Timing", value: "Monotone cubic" },
            { title: "Audio", value: "Filtered Web Sound" },
          ]}
          stayKicker="Three AI Prompts"
          stayTitleBefore="Three steps to build scroll film heroes with "
          stayTitleItalic="AI."
          stayCtaLabel="Back to first animation"
          stayCtaHref="#halftone-ai"
          onStayCtaClick={() => scrollTo("#halftone-ai", { duration: 1.4, offset: -72 })}
          rooms={[
            {
              art: "Prompt 01",
              title: "Curve Your Pace",
              text: "Ask AI to flatten time slopes where copy reads clearly and speed through empty transitions.",
            },
            {
              art: "Prompt 02",
              title: "Lock Whole Frames",
              text: "Instruct AI to round target time to frame midpoints and wait for seeked events before seeking.",
            },
            {
              art: "Prompt 03",
              title: "Mask The Handoff",
              text: "Request a sixteen step dark gradient ramp and static pixel noise so the video melts into the page.",
            },
          ]}
          navOffsetPx={72}
        />
      </div>

      {/* Section 6: Custom Website Vision CTA with direct WhatsApp contact */}
      <section
        id="motionverse-contact"
        aria-label="Custom website animations inquiry"
        className="scroll-mt-[76px] border-t border-[#1F1F1D] bg-[#0D0F0E] py-20 text-[#F3F0EB] md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 items-end gap-8 border border-[#3A281E] bg-[#16120F] p-6 sm:p-10 md:gap-10 lg:grid-cols-12 lg:p-16">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#A68A73]">
                06 / Website Visions
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-[0.98] tracking-tight text-[#F3F0EB] sm:text-5xl md:text-6xl">
                Want Animations Like This For Your Website Vision
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#DAD6CF] sm:text-base md:mt-6 md:text-lg">
                If you want custom interactive animations and 3D motion built for your own website vision or SaaS product or Ecommerce store contact me directly on WhatsApp and let us build it together.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
              <a
                href={SITE_INFO.whatsappPrefillUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Visit"
                className="group inline-flex h-12 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-[#A68A73] bg-[#A68A73] py-1.5 pl-4 pr-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#0D0F0E] transition-colors duration-300 hover:border-[#F3F0EB] hover:bg-[#F3F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68A73] sm:h-14 sm:gap-3.5 sm:pl-6 sm:pr-2 sm:text-xs sm:tracking-[0.16em]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0D0F0E] text-[#F3F0EB] transition-colors duration-300 group-hover:bg-[#6E503B] sm:h-10 sm:w-10">
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="break-all font-mono text-[11px] uppercase tracking-[0.16em] text-[#DAD6CF] transition-colors duration-300 hover:text-[#A68A73] sm:text-xs"
              >
                Or email {SITE_INFO.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom bar */}
      <div className="bg-[#A68A73] py-14 text-[#0D0F0E]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-6 md:px-12">
          <p className="font-serif text-3xl tracking-tight md:text-4xl">
            Return to main portfolio
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo(0, { duration: 1.2 })}
              className="inline-flex h-11 items-center gap-2 border border-[#0D0F0E] bg-transparent px-5 font-mono text-xs uppercase tracking-[0.18em] text-[#0D0F0E] transition-colors duration-300 hover:bg-[#0D0F0E] hover:text-[#F3F0EB]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
            <TransitionLink
              href="/"
              pageLabel="Home"
              data-cursor="View"
              className="inline-flex h-11 items-center gap-2 border border-[#0D0F0E] bg-[#0D0F0E] px-6 font-mono text-xs uppercase tracking-[0.18em] text-[#F3F0EB] transition-colors duration-300 hover:border-[#6E503B] hover:bg-[#6E503B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back Home</span>
            </TransitionLink>
          </div>
        </div>
      </div>
    </main>
  );
}
