export const ABOUT_BIO =
  "I am a Software Developer in Karachi who studied Web Development at Aptech Pakistan. I build RAG systems and SaaS products and Ecommerce websites using React and Next.js and Tailwind CSS and API integrations. I care about UX that builds trust fast alongside booking flows and forms that people use plus high performance and AI search readiness. Currently I work at Webixus.";

export interface TimelineEntry {
  id: string;
  kind: "Experience" | "Education";
  title: string;
  meta: string;
  period: string;
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: "webixus-swe",
    kind: "Experience",
    title: "Software Engineer at Webixus",
    meta: "Freelance",
    period: "July 2026 to Present",
  },
  {
    id: "webixus-dev",
    kind: "Experience",
    title: "Web Developer at Webixus",
    meta: "",
    period: "June 2026",
  },
  {
    id: "aims-intern",
    kind: "Experience",
    title: "Web Developer Intern at Aims Advertising",
    meta: "Karachi",
    period: "October 2025 to December 2025",
  },
  {
    id: "aptech-diploma",
    kind: "Education",
    title: "Diploma in Web Development at Aptech Pakistan",
    meta: "Diploma",
    period: "June 2022 to July 2024",
  },
  {
    id: "happy-palace-ics",
    kind: "Education",
    title: "Intermediate in Computer Science at Happy Palace Group School",
    meta: "Computer Science",
    period: "2022 to 2024",
  },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Backend",
    items: ["PHP", "MySQL", "Java", "REST APIs"],
  },
  {
    category: "Practice",
    items: ["Performance", "SEO", "UX"],
  },
];

export const HERO_MARQUEE_SKILLS = [
  "RAG Systems",
  "SaaS Products",
  "Ecommerce Websites",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "REST APIs",
  "Performance",
  "UX",
];

export const SKILLS_MARQUEE_ROW_ONE = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "HTML5",
  "CSS3",
];

export const SKILLS_MARQUEE_ROW_TWO = [
  "PHP",
  "MySQL",
  "Java",
  "REST APIs",
  "Performance",
  "SEO",
  "UX",
];
