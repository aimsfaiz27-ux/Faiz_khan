export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  url: string;
  bio: string;
  tags: [string, string, string];
  image: string;
  imageAlt: string;
  width: number;
  height: number;
}

/**
 * Five slot data array where index 4 stays null as an empty fifth slot
 * reserved for a future project.
 */
export const PROJECT_SLOTS: Array<ProjectItem | null> = [
  {
    id: "faiz-khan-developer",
    slug: "faiz-khan-developer",
    title: "Faiz Khan Developer",
    url: "https://faizkhandeveloper.netlify.app",
    bio: "My personal developer portfolio. A clean home for my work and my story.",
    tags: ["React", "Tailwind", "Netlify"],
    image: "/projects/faiz-khan-developer.webp",
    imageAlt: "Stacked composite view of Faiz Khan Developer website home and about and footer sections",
    width: 1200,
    height: 1500,
  },
  {
    id: "faiz-medical-city",
    slug: "faiz-medical-city",
    title: "Faiz Medical City",
    url: "https://faiz-medical-city.netlify.app",
    bio: "A medical city website with clear services and simple appointment booking. Built to feel trusted and easy for every patient.",
    tags: ["React", "UX", "Booking"],
    image: "/projects/faiz-medical-city.webp",
    imageAlt: "Stacked composite view of Faiz Medical City website home and about and footer sections",
    width: 1200,
    height: 1500,
  },
  {
    id: "crochet-by-nabiha",
    slug: "crochet-by-nabiha",
    title: "Crochet by Nabiha",
    url: "https://crochetbynabiha.netlify.app",
    bio: "A warm online store for handmade crochet bouquets and keychains. Made to feel cozy and easy to browse.",
    tags: ["Ecommerce", "Responsive", "Design"],
    image: "/projects/crochet-by-nabiha.webp",
    imageAlt: "Stacked composite view of Crochet by Nabiha store home and about and footer sections",
    width: 1200,
    height: 1500,
  },
  {
    id: "fatemeh-portfolio",
    slug: "fatemeh-portfolio",
    title: "Fatemeh Portfolio",
    url: "https://curious-clafoutis-0081b2.netlify.app",
    bio: "A personal portfolio for an apparel production coordinator in Istanbul. It shows her fashion manufacturing work from concept to launch.",
    tags: ["Portfolio", "Branding", "Frontend"],
    image: "/projects/fatemeh-portfolio.webp",
    imageAlt: "Stacked composite view of Fatemeh Portfolio website home and about and footer sections",
    width: 1200,
    height: 1500,
  },
  null,
];

export const PROJECTS: ProjectItem[] = PROJECT_SLOTS.filter(
  (slot): slot is ProjectItem => slot !== null
);
