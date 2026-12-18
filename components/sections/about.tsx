"use client";

import * as React from "react";
import { ABOUT_BIO } from "@/data/profile";
import { gsap, registerGsapPlugins, SplitText } from "@/lib/gsap";
import { useMotionState } from "@/components/system/motion-context";

export function About() {
  const { reducedMotion } = useMotionState();
  const sectionRef = React.useRef<HTMLElement>(null);
  const bioRef = React.useRef<HTMLParagraphElement>(null);

  React.useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    const bioEl = bioRef.current;
    if (!section || !bioEl || reducedMotion) return;

    const ctx = gsap.context(() => {
      let wordScrubTween: gsap.core.Tween | null = null;

      SplitText.create(bioEl, {
        type: "words",
        autoSplit: true,
        onSplit: (self) => {
          wordScrubTween?.kill();

          const fillSpans: HTMLSpanElement[] = [];
          self.words.forEach((wordEl) => {
            const el = wordEl as HTMLElement;
            const text = el.textContent ?? "";
            el.style.position = "relative";
            el.style.display = "inline-block";
            el.textContent = "";

            const baseSpan = document.createElement("span");
            baseSpan.className = "text-[#6C716E]";
            baseSpan.textContent = text;

            const fillSpan = document.createElement("span");
            fillSpan.setAttribute("aria-hidden", "true");
            fillSpan.className = "pointer-events-none absolute inset-0 text-[#1F1F1D]";
            fillSpan.style.opacity = "0";
            fillSpan.textContent = text;

            el.appendChild(baseSpan);
            el.appendChild(fillSpan);
            fillSpans.push(fillSpan);
          });

          wordScrubTween = gsap.to(fillSpans, {
            opacity: 1,
            stagger: 0.04,
            ease: "none",
            scrollTrigger: {
              trigger: bioEl,
              start: "top 78%",
              end: "bottom 58%",
              scrub: true,
            },
          });

          return wordScrubTween;
        },
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="scroll-mt-[76px] border-b border-[#DAD6CF] bg-[#F3F0EB] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-between gap-8 lg:col-span-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#6E503B]">
                01 / About
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-[1.04] tracking-tight text-[#0D0F0E] md:text-5xl">
                Built with intention and speed.
              </h2>
            </div>

            <div className="border-t border-[#DAD6CF] pt-6">
              <div className="grid grid-cols-2 gap-6 font-mono text-xs uppercase tracking-[0.16em]">
                <div>
                  <span className="block text-[#6C716E]">Based in</span>
                  <span className="mt-1.5 block text-[#0D0F0E]">Karachi</span>
                </div>
                <div>
                  <span className="block text-[#6C716E]">Current team</span>
                  <span className="mt-1.5 block text-[#0D0F0E]">Webixus</span>
                </div>
                <div>
                  <span className="block text-[#6C716E]">Studied at</span>
                  <span className="mt-1.5 block text-[#0D0F0E]">Aptech Pakistan</span>
                </div>
                <div>
                  <span className="block text-[#6C716E]">Focus</span>
                  <span className="mt-1.5 block text-[#0D0F0E]">UX and Speed</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <p
              ref={bioRef}
              className="font-serif text-2xl leading-[1.38] tracking-tight text-[#1F1F1D] sm:text-3xl md:text-4xl lg:text-[2.65rem]"
            >
              {ABOUT_BIO}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
