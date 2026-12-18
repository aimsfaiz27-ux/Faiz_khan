"use client";

import * as React from "react";
import CoreHero, { type StackStage } from "@/components/ui/syntra-hero";
import { SKILL_GROUPS } from "@/data/profile";
import { useMotionState } from "@/components/system/motion-context";

const FAIZ_STACK_STAGES: StackStage[] = [
  {
    title: "Backend and Data",
    items: ["PHP", "MySQL", "Java"],
    badges: ["database", "server", "terminal"],
    icon: "sources",
    side: "right",
  },
  {
    title: "API Integrations",
    items: ["REST APIs", "Booking Flows", "Forms"],
    badges: ["cable", "braces", "workflow"],
    icon: "context",
    side: "left",
  },
  {
    title: "React and Next.js Core",
    items: ["React", "Next.js", "TypeScript", "JavaScript"],
    badges: ["code", "blocks", "cpu"],
    side: "right",
    main: true,
    mainTag: "Core Stack",
  },
  {
    title: "Interface Systems",
    items: ["Tailwind CSS", "HTML5", "CSS3"],
    badges: ["filecode", "layers", "workflow"],
    icon: "automation",
    side: "left",
  },
  {
    title: "Quality and Speed",
    items: ["Performance", "SEO", "UX"],
    badges: ["gauge", "globe", "sparkles"],
    icon: "outcomes",
    side: "right",
  },
];

export function Skills() {
  const { scrollTo } = useMotionState();

  return (
    <CoreHero
      sectionId="skills"
      showNavbar={false}
      eyebrow="05 / Capabilities"
      headline={["Technical", "Skills"]}
      accentWord="Architecture."
      body="Tools and craft used across full stack engineering and interface systems."
      primaryCta="See my work"
      primaryHref="#projects"
      onPrimaryClick={(e) => {
        e.preventDefault();
        scrollTo("#projects", { duration: 1.2, offset: -72 });
      }}
      secondaryCta="Expand Stack"
      skillGroups={SKILL_GROUPS}
      stages={FAIZ_STACK_STAGES}
    />
  );
}
