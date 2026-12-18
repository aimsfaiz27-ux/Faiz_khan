export interface MotionShowcaseStage {
  id: string;
  number: string;
  title: string;
  aiHint: string;
}

export const MOTION_SHOWCASES: MotionShowcaseStage[] = [
  {
    id: "halftone-ai",
    number: "01",
    title: "Halftone Dot Wordmark",
    aiHint: "Prompt a 2D Canvas alpha coverage grid with spring pointer physics.",
  },
  {
    id: "orbit-hero",
    number: "02",
    title: "3D Card Cylinder Hero",
    aiHint: "Prompt sliced cylindrical CSS panels around a central hero portrait.",
  },
  {
    id: "scroll-orbit",
    number: "03",
    title: "Scroll Driven 3D Orbit",
    aiHint: "Prompt sine cosine orbit math mapped to scroll progress with spring damping.",
  },
  {
    id: "film-sky-hero",
    number: "04",
    title: "Scroll Scrubbed Sky Film",
    aiHint: "Prompt a monotone scroll to time curve with silhouette polygon clipping.",
  },
  {
    id: "palace-scroll",
    number: "05",
    title: "Courtyard Drive And Grain",
    aiHint: "Prompt 24fps frame locked seeking and dusk veil ramps and Web Audio sound.",
  },
];
