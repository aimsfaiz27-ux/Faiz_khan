export const SITE_INFO = {
  name: "Faiz Khan",
  shortName: "Faiz",
  role: "Software Developer",
  tagline: "I build websites and RAG systems that look clean and work fast.",
  location: "Karachi Pakistan",
  cvPath: "/Faiz-Khan-CV.pdf",
  portraitPath: "/faiz-portrait-2.webp",
  portraitAlt: "Portrait of Faiz Khan Software Developer from Karachi",
  email: "Faizkhan@webixus.com",
  phone: "03062573751",
  linkedinUrl: "https://www.linkedin.com/in/faiz-khan-webixus/",
  githubUrl: "https://github.com/m-faizkhan",
  whatsappUrl: "https://wa.me/923062573751",
  whatsappPrefillUrl:
    "https://wa.me/923062573751?text=Assalam%20o%20Alaikum%20Faiz%20I%20saw%20your%20portfolio%20and%20want%20to%20build%20something%20together",
  siteUrl: "https://faizkhandeveloper.netlify.app",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Motionverse", href: "/motion" },
  { label: "Contact", href: "/#contact" },
] as const;

export const FOOTER_COLUMNS = {
  navigate: [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/#projects" },
    { label: "Motionverse", href: "/motion" },
    { label: "Contact", href: "/#contact" },
  ],
  work: [
    { label: "Faiz Khan Developer", href: "https://faizkhandeveloper.netlify.app" },
    { label: "Faiz Medical City", href: "https://faiz-medical-city.netlify.app" },
    { label: "Crochet by Nabiha", href: "https://crochetbynabiha.netlify.app" },
    { label: "Fatemeh Portfolio", href: "https://curious-clafoutis-0081b2.netlify.app" },
  ],
  connect: [
    { label: "Faizkhan@webixus.com", href: "mailto:Faizkhan@webixus.com", external: false },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/faiz-khan-webixus/", external: true },
    { label: "GitHub", href: "https://github.com/m-faizkhan", external: true },
    { label: "03062573751", href: "https://wa.me/923062573751", external: true },
  ],
} as const;
