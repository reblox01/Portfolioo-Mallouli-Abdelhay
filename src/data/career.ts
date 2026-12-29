import type { TechKey } from "@/lib/tech-icons";

// Dates drive Journey ordering. Display copy and period labels live in the locale files.
export interface EducationEntry {
  id: "ofppt" | "emsi";
  /** Unified journey order across education and experience. */
  order: number;
  school: string;
  startDate: string;
  endDate: string;
  location: string;
  tech?: string[];
  certificate?: { url?: string };
}

export const EDUCATION: EducationEntry[] = [
  {
    id: "ofppt",
    order: 0,
    school: "OFPPT, ISTA Settat",
    startDate: "2022-09-01",
    endDate: "2024-06-30",
    location: "Settat, Morocco",
    tech: ["JavaScript", "React", "Node.js", "MySQL", "Git"],
    certificate: {},
  },
  {
    id: "emsi",
    order: 2,
    school: "EMSI Casablanca",
    startDate: "2025-09-01",
    endDate: "2028-06-30",
    location: "Casablanca, Morocco",
    tech: ["Cybersecurity", "Networks", "Java", "Python", "Oracle"],
  },
];

export interface ExperienceEntry {
  id: "enactus" | "hult" | "exocoms" | "matissar";
  /** Unified journey order across education and experience. */
  order: number;
  company: string;
  employmentType: "Full-time" | "Contract" | "Internship" | "Freelance" | "Leadership" | "Current";
  remote?: boolean;
  /** Omitted when no honest date range is known; period label carries it. */
  startDate?: string;
  endDate?: string;
  location: string;
  stack: TechKey[];
  source?: string;
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "exocoms",
    order: 1,
    company: "EXOCOMS Group",
    employmentType: "Internship",
    location: "",
    stack: [],
  },
  {
    id: "enactus",
    order: 3,
    company: "Enactus EMSI Casablanca",
    employmentType: "Leadership",
    startDate: "2026-09-01",
    location: "Casablanca, Morocco",
    stack: [],
  },
  {
    id: "matissar",
    order: 4,
    company: "Matissar",
    employmentType: "Current",
    location: "",
    stack: [],
  },
  {
    id: "hult",
    order: 5,
    company: "Hult Prize, EMSI Casablanca",
    employmentType: "Leadership",
    startDate: "2026-12-01",
    location: "Casablanca, Morocco",
    stack: [],
  },
];

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  href?: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Prompt Engineering for ChatGPT",
    issuer: "Vanderbilt University, Coursera",
    date: "2026",
  },
  {
    title: "ChatGPT Advanced Data Analysis",
    issuer: "Vanderbilt University, Coursera",
    date: "2026",
  },
  {
    title: "AI Fluency",
    issuer: "Anthropic, Claude Academy",
    date: "2026",
  },
  {
    title: "AI Foundations",
    issuer: "OpenAI Academy",
    date: "2026",
  },
];

export interface SpokenLanguage {
  id: "ar" | "en" | "fr";
  name: string;
  level: string;
}

export const LANGUAGES: SpokenLanguage[] = [
  { id: "ar", name: "Arabic", level: "Native" },
  { id: "en", name: "English", level: "Professional" },
  { id: "fr", name: "French", level: "Professional" },
];
