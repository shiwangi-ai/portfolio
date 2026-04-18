/**
 * All portfolio content lives here.
 * Components must read from this file — never hardcode copy inside JSX.
 */

// ---------- Types ----------

export type SocialLink = {
  label: string;
  href: string;
};

export type HeroData = {
  name: string;
  title: string;
  avatarInitial: string;
  socials: SocialLink[];
};

export type EducationItem = {
  degree: string;
  university: string;
  years: string;
};

export type CareerItem = {
  role: string;
  company: string;
  years: string;
  stack?: string[];
};

export type Project = {
  name: string;
  description: string;
  stack: string[];
  github: string;
  live: string;
};

export type Language = {
  flag: string;
  name: string;
  level: string;
};

// ---------- Content ----------

export const HERO: HeroData = {
  name: "Shiwangi Dubey",
  title: "Full Stack Developer",
  avatarInitial: "S",
  socials: [
    { label: "GitHub", href: "https://github.com/shiwangi-ai" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/shiwangi-dubey-21a0b7250/",
    },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    university: "Punjab Technical University",
    years: "2018 – 2021",
  },
  {
    degree: "Master of Computer Applications (MCA)",
    university: "Punjab Technical University",
    years: "2022 – 2024",
  },
];

export const CAREER: CareerItem[] = [
  {
    role: "Frontend Developer Training (6 months)",
    company: "Sourcefuse Technologies",
    years: "2024",
    stack: ["JavaScript", "TypeScript", "ReactJS"],
  },
  {
    role: "Junior Software Engineer",
    company: "Sourcefuse Technologies",
    years: "2024 – Present",
  },
];

export const PROJECTS: Project[] = [
  {
    name: "News Web Application",
    description:
      "A full stack news aggregator with category filters, saved articles, and user authentication.",
    stack: ["Next.js", "Node.js", "PostgreSQL"],
    github: "https://github.com/shiwangi-ai/news-web-application",
    live: "https://news-web-application.vercel.app",
  },
  {
    name: "Namaste Tokyo Restaurant",
    description:
      "A full stack restaurant web app for an Indo-Japanese fusion restaurant featuring online reservations, menu management, and an admin dashboard.",
    stack: ["Next.js", "Express", "MongoDB"],
    github: "https://github.com/shiwangi-ai/namaste-tokyo",
    live: "https://namaste-tokyo.vercel.app",
  },
  {
    name: "Sticker Library",
    description:
      "A full stack sticker browsing platform where users can explore, upload, and download stickers by category.",
    stack: ["Next.js", "Node.js", "AWS S3"],
    github: "https://github.com/shiwangi-ai/sticker-library",
    live: "https://sticker-library.vercel.app",
  },
];

export const LANGUAGES: Language[] = [
  { flag: "🇬🇧", name: "English", level: "Fluent" },
  {
    flag: "🇯🇵",
    name: "Japanese",
    level: "JLPT N5 Cleared | Currently targeting JLPT N3",
  },
];

export const NAV_LINKS: { label: string; href: string }[] = [
  { label: "Home", href: "#hero" },
  { label: "Education", href: "#education" },
  { label: "Career", href: "#career" },
  { label: "Projects", href: "#projects" },
  { label: "Languages", href: "#languages" },
];
