"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { HERO_MARQUEE_SKILLS } from "@/data/profile";
import { SITE_INFO } from "@/lib/constants";
import { ShaderBackground } from "@/components/ui/flavers";
import {
  gsap,
  MOTION_DURATION,
  MOTION_EASE,
  registerGsapPlugins,
  ScrollTrigger,
  SplitText,
} from "@/lib/gsap";
import { useMotionState } from "@/components/system/motion-context";
import { Magnetic } from "@/components/system/magnetic";
import { LetterPortal } from "@/components/motion/letter-portal";

export function Hero() {
  const { reducedMotion, preloaderDone, scrollTo } = useMotionState();
  const sectionRef = React.useRef<HTMLElement>(null);
  const heroViewportRef = React.useRef<HTMLDivElement>(null);
  const nameParallaxRef = React.useRef<HTMLDivElement>(null);
  const nameHeadingRef = React.useRef<HTMLHeadingElement>(null);
  const roleRef = React.useRef<HTMLParagraphElement>(null);
  const taglineRef = React.useRef<HTMLParagraphElement>(null);
  const ctaRef = React.useRef<HTMLDivElement>(null);
  const photoParallaxRef = React.useRef<HTMLDivElement>(null);
  const photoRevealRef = React.useRef<HTMLDivElement>(null);
  const photoImgRef = React.useRef<HTMLImageElement>(null);
  const sageBlockRef = React.useRef<HTMLDivElement>(null);
  const marqueeWrapRef = React.useRef<HTMLDivElement>(null);
  const marqueeTrackRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!preloaderDone) return;
    registerGsapPlugins();

    const section = sectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      if (photoRevealRef.current) {
        photoRevealRef.current.style.clipPath = "inset(0% 0% 0% 0%)";
      }
      if (photoImgRef.current) {
        photoImgRef.current.style.transform = "scale(1)";
      }
      return;
    }

    const ctx = gsap.context(() => {
      const nameEl = nameHeadingRef.current;
      const roleEl = roleRef.current;
      const taglineEl = taglineRef.current;
      const ctaEl = ctaRef.current;
      const photoReveal = photoRevealRef.current;
      const photoImg = photoImgRef.current;
      const sageBlock = sageBlockRef.current;

      const entranceTl = gsap.timeline();

      if (nameEl) {
        const splitName = SplitText.create(nameEl, {
          type: "chars,lines",
          mask: "chars",
          autoSplit: true,
        });
        entranceTl.from(
          splitName.chars,
          {
            yPercent: 112,
            duration: MOTION_DURATION.medium,
            ease: MOTION_EASE.reveal,
            stagger: 0.045,
          },
          0
        );
      }

      if (roleEl) {
        const splitRole = SplitText.create(roleEl, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
        });
        entranceTl.from(
          splitRole.lines,
          {
            yPercent: 115,
            duration: 0.9,
            ease: MOTION_EASE.reveal,
            stagger: 0.07,
          },
          0.18
        );
      }

      if (taglineEl) {
        entranceTl.from(
          taglineEl,
          {
            y: 24,
            opacity: 0,
            duration: 0.9,
            ease: MOTION_EASE.reveal,
          },
          0.32
        );
      }

      if (ctaEl) {
        entranceTl.from(
          ctaEl,
          {
            y: 20,
            opacity: 0,
            duration: 0.85,
            ease: MOTION_EASE.reveal,
          },
          0.42
        );
      }

      if (sageBlock) {
        entranceTl.from(
          sageBlock,
          {
            xPercent: -18,
            yPercent: 12,
            opacity: 0,
            duration: 1.05,
            ease: MOTION_EASE.reveal,
          },
          0.12
        );
      }

      if (photoReveal) {
        photoReveal.style.willChange = "clip-path";
        entranceTl.fromTo(
          photoReveal,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: MOTION_EASE.reveal,
            onComplete: () => {
              photoReveal.style.willChange = "auto";
            },
          },
          0.14
        );
      }

      if (photoImg) {
        photoImg.style.willChange = "transform";
        entranceTl.fromTo(
          photoImg,
          { scale: 1.15 },
          {
            scale: 1,
            duration: 1.38,
            ease: MOTION_EASE.reveal,
            onComplete: () => {
              photoImg.style.willChange = "auto";
            },
          },
          0.14
        );
      }

      if (nameParallaxRef.current && photoParallaxRef.current && marqueeWrapRef.current) {
        gsap.to(nameParallaxRef.current, {
          y: 40,
          ease: "none",
          scrollTrigger: {
            trigger: marqueeWrapRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(photoParallaxRef.current, {
          y: -44,
          ease: "none",
          scrollTrigger: {
            trigger: marqueeWrapRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      const marqueeTween = marqueeTrackRef.current
        ? gsap.fromTo(
            marqueeTrackRef.current,
            { xPercent: 0 },
            {
              xPercent: -50,
              duration: 24,
              repeat: -1,
              ease: "none",
            }
          )
        : null;

      if (marqueeTween) {
        let resetTimer: number | null = null;
        ScrollTrigger.create({
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            const rawVel = self.getVelocity();
            const speedBoost = Math.min(Math.abs(rawVel) / 260, 4.5);
            const dir = self.direction === -1 ? -1 : 1;

            gsap.to(marqueeTween, {
              timeScale: (1 + speedBoost * 0.9) * dir,
              duration: 0.25,
              overwrite: true,
            });

            if (resetTimer) window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(() => {
              gsap.to(marqueeTween, { timeScale: dir, duration: 0.7, ease: "power2.out" });
            }, 140);
          },
        });
      }
    }, section);

    return () => {
      ctx.revert();
    };
  }, [preloaderDone, reducedMotion]);

  const repeatedMarquee = [
    ...HERO_MARQUEE_SKILLS,
    ...HERO_MARQUEE_SKILLS,
    ...HERO_MARQUEE_SKILLS,
    ...HERO_MARQUEE_SKILLS,
  ];

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative bg-[#F3F0EB] text-[#0D0F0E]"
    >
      <LetterPortal
        id="hero-portal"
        glyph="F"
        curtainColor="#0D0F0E"
        textColor="#F3F0EB"
        scrollDistance={1050}
      >
        <div
          ref={heroViewportRef}
          className="relative flex min-h-screen items-center overflow-hidden bg-[#F3F0EB] pt-[92px] lg:pt-[76px]"
        >
          <ShaderBackground className="pointer-events-none absolute inset-0 z-0 h-full w-full" />
          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-12 md:px-12 md:py-16">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="flex flex-col justify-between lg:col-span-7">
                <div ref={nameParallaxRef}>
                  <p
                    ref={roleRef}
                    className="mb-5 font-mono text-xs uppercase tracking-[0.24em] text-[#6E503B]"
                  >
                    {SITE_INFO.role}
                  </p>

                  <h1
                    ref={nameHeadingRef}
                    className="font-serif text-[16vw] leading-[0.88] tracking-[-0.03em] text-[#0D0F0E] sm:text-[13.5vw] lg:text-[8.2vw]"
                  >
                    {SITE_INFO.name}
                  </h1>
                </div>

                <div className="mt-10 max-w-xl md:mt-14">
                  <p
                    ref={taglineRef}
                    className="text-xl leading-relaxed text-[#1F1F1D] md:text-2xl"
                  >
                    {SITE_INFO.tagline}
                  </p>

                  <div ref={ctaRef} className="mt-8 flex flex-wrap items-center gap-4">
                    <Magnetic strength={0.26}>
                      <button
                        type="button"
                        data-cursor="View"
                        onClick={() => scrollTo("#projects", { duration: 1.3, offset: 0 })}
                        className="group relative inline-flex h-12 items-center gap-2.5 overflow-hidden border border-[#1F1F1D] bg-[#0D0F0E] px-7 font-mono text-xs uppercase tracking-[0.16em] text-[#F3F0EB] transition-colors duration-300 hover:border-[#6E503B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E503B]"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-[#6E503B] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                        />
                        <span className="relative z-10 inline-flex items-center gap-2.5">
                          <span>See my work</span>
                          <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>
                    </Magnetic>
                  </div>
                </div>
              </div>

              <div className="flex justify-start lg:col-span-5 lg:justify-end">
                <div
                  ref={photoParallaxRef}
                  className="relative w-full max-w-[420px] pb-6 pr-5 md:pb-8 md:pr-7"
                >
                  <div
                    ref={sageBlockRef}
                    aria-hidden="true"
                    className="absolute bottom-0 left-5 right-0 top-5 bg-[#A68A73] md:left-7 md:top-7"
                  />

                  <div
                    ref={photoRevealRef}
                    data-cursor="View"
                    style={{ clipPath: "inset(100% 0% 0% 0%)" }}
                    className="relative aspect-[4/5] w-full overflow-hidden border border-[#1F1F1D] bg-[#0D0F0E]"
                  >
                    <Image
                      ref={photoImgRef}
                      src={SITE_INFO.portraitPath}
                      alt={SITE_INFO.portraitAlt}
                      width={960}
                      height={1200}
                      priority
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </LetterPortal>

      <div
        ref={marqueeWrapRef}
        className="overflow-hidden border-y border-[#DAD6CF] bg-[#F3F0EB] py-4"
      >
        <div
          ref={marqueeTrackRef}
          className="flex w-max items-center whitespace-nowrap"
          aria-label="Core technologies and disciplines"
        >
          {repeatedMarquee.map((skill, idx) => (
            <div key={`${skill}-${idx}`} className="flex items-center">
              <span className="px-6 font-mono text-xs uppercase tracking-[0.24em] text-[#1F1F1D] md:px-10 md:text-sm">
                {skill}
              </span>
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#A68A73]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
