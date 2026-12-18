"use client";

import * as React from "react";
import { TIMELINE_ENTRIES } from "@/data/profile";
import { gsap, MOTION_EASE, registerGsapPlugins } from "@/lib/gsap";
import { useMotionState } from "@/components/system/motion-context";

export function Experience() {
  const { reducedMotion } = useMotionState();
  const sectionRef = React.useRef<HTMLElement>(null);
  const lineFillRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      if (lineFillRef.current) {
        lineFillRef.current.style.transform = "scaleY(1)";
      }
      section
        .querySelectorAll<HTMLElement>(".timeline-node")
        .forEach((node) => {
          node.style.backgroundColor = "#A68A73";
          node.style.borderColor = "#6E503B";
        });
      return;
    }

    const ctx = gsap.context(() => {
      const list = section.querySelector<HTMLElement>(".timeline-list");
      const lineFill = lineFillRef.current;

      if (list && lineFill) {
        gsap.fromTo(
          lineFill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: list,
              start: "top 70%",
              end: "bottom 75%",
              scrub: true,
            },
          }
        );
      }

      const items = gsap.utils.toArray<HTMLElement>(".timeline-item", section);
      items.forEach((item) => {
        const node = item.querySelector<HTMLElement>(".timeline-node");
        const masks = item.querySelectorAll<HTMLElement>(".timeline-slide");

        if (masks.length > 0) {
          gsap.from(masks, {
            yPercent: 105,
            duration: 0.95,
            stagger: 0.08,
            ease: MOTION_EASE.reveal,
            scrollTrigger: {
              trigger: item,
              start: "top 82%",
              once: true,
            },
          });
        }

        if (node) {
          gsap.to(node, {
            backgroundColor: "#A68A73",
            borderColor: "#6E503B",
            scale: 1.15,
            duration: 0.45,
            ease: MOTION_EASE.reveal,
            scrollTrigger: {
              trigger: item,
              start: "top 68%",
              toggleActions: "play none none reverse",
            },
          });
        }
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="scroll-mt-[76px] border-b border-[#DAD6CF] bg-[#F3F0EB] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#6E503B]">
              04 / Background
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.02] tracking-tight text-[#0D0F0E] md:text-5xl">
              Experience and Education
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="timeline-list relative pl-8 md:pl-12">
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-[6px] top-2 w-px bg-[#DAD6CF]"
              >
                <div
                  ref={lineFillRef}
                  className="h-full w-full origin-top bg-[#A68A73]"
                  style={{ transform: "scaleY(0)" }}
                />
              </div>

              <div className="space-y-12">
                {TIMELINE_ENTRIES.map((entry) => (
                  <article
                    key={entry.id}
                    className="timeline-item relative border-b border-[#DAD6CF] pb-10 last:border-b-0 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="timeline-node absolute -left-8 top-1.5 h-3.5 w-3.5 border border-[#6C716E] bg-[#F3F0EB] md:-left-12"
                    />
                    <div className="overflow-hidden">
                      <div className="timeline-slide flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.18em] text-[#6C716E]">
                        <span>{entry.kind}</span>
                        <span>{entry.period}</span>
                        {entry.meta ? <span>{entry.meta}</span> : null}
                      </div>
                    </div>
                    <div className="mt-3 overflow-hidden">
                      <h3 className="timeline-slide font-serif text-2xl leading-snug text-[#0D0F0E] md:text-3xl">
                        {entry.title}
                      </h3>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
