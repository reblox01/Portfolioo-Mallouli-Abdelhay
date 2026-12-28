import type { TechKey } from "@/lib/tech-icons";
import { PROJECTS_DE } from "./projects-de";

/**
 * Project content for Sohail Koutari. Structural fields (slug, stack, links,
 * images) live here; German prose overlays live in `./projects-de`.
 * Only `slug`, `title`, `summary`, `year`, `role`, `stack` and
 * `categories` are required. Optional fields are simply not rendered.
 */

export type ProjectCategory =
  | "Full Stack"
  | "Backend"
  | "Frontend"
  | "Website"
  | "Desktop"
  | "AI & LLM"
  | "Mobile"
  | "EdTech"
  | "Dashboard"
  | "Open Source";

export type ProjectStatus =
  | "Live"
  | "In Development"
  | "Prototype"
  | "Archived"
  | "Private";

export interface ProjectMetric {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  note?: string;
}

export interface ProjectChallenge {
  title: string;
  challenge: string;
  solution: string;
  tradeoff?: string;
}

export interface ArchitectureNode {
  layer: string;
  detail: string;
}

export interface ProjectImage {
  src?: string;
  alt: string;
  device?: "wide" | "tall" | "square";
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  year: string;
  role: string;
  categories: ProjectCategory[];
  stack: TechKey[];
  stackExtras?: string[];
  featured?: boolean;
  repositoryDiagram?: boolean;
  status?: ProjectStatus;
  url?: string;
  cover?: ProjectImage;
  poster?: {
    name: string;
    artwork?: string;
    accent: string;
    layout: "monitor" | "laptop" | "stage" | "window" | "layers";
    headline: [string, string];
    screen?: string;
    inset?: string;
  };
  duration?: string;
  team?: string;
  problem?: string;
  solution?: string;
  highlights?: string[];
  architecture?: ArchitectureNode[];
  challenges?: ProjectChallenge[];
  metrics?: ProjectMetric[];
  lessons?: string[];
  futureWork?: string[];
  gallery?: ProjectImage[];
  links?: {
    live?: string;
    source?: string;
    video?: string;
  };
}

export const PROJECTS: Project[] = [
  {
    slug: "joffer",
    title: "Joffer.ma",
    tagline: "Challenge-based hiring where candidates prove skill with real work, not CV claims.",
    summary: "Joffer.ma replaces CV screening with blind work challenges and a guaranteed reply. Companies post a real task, candidates submit proof of work, and hiring decisions rest on evidence. Winner of the 5 Dec 2026 Starthon.",
    year: "2026",
    role: "Team leader and full-stack developer. Product direction, platform build and pitch.",
    categories: ["Full Stack", "Website", "Dashboard"],
    stack: ["typescript", "react", "nextjs", "postgresql"],
    stackExtras: ["Blind challenges", "Proof of work", "Guaranteed reply"],
    featured: true,
    status: "In Development",
    url: "joffer.ma",
    poster: { name: "Joffer.ma", accent: "#00d4ff", layout: "monitor", headline: ["Proof of work,", "not promises."], screen: "/imgs/covers/joffer.png" },
    cover: { src: "/imgs/covers/joffer.png", alt: "Joffer.ma challenge-based hiring platform artwork" },
    team: "3 people",
    problem: "Hiring in Morocco runs on CVs and connections. Strong candidates without the right network get filtered out before anyone sees what they can actually do, and most applications never get a reply.",
    solution: "Companies publish a blind challenge based on real work. Candidates submit a solution, reviewers score the work itself, and every candidate gets a guaranteed reply. The wedge against CV-matching platforms is evidence over claims.",
    highlights: [
      "Blind work challenges replace CV screening as the first filter.",
      "Guaranteed reply for every candidate who submits.",
      "Won the 5 Dec 2026 Starthon at EMSI Casablanca.",
    ],
    architecture: [
      { layer: "Candidate app", detail: "Candidates discover challenges and submit proof of work from a mobile-first flow." },
      { layer: "Company dashboard", detail: "Companies create challenges, review blind submissions and reply to every candidate." },
      { layer: "Scoring", detail: "Submissions are judged on the work itself, with identity revealed after scoring." },
    ],
    challenges: [{
      title: "Trust on both sides",
      challenge: "Candidates will not invest hours in a challenge if they expect silence, and companies will not post challenges without candidate supply.",
      solution: "Start with a free concierge pilot: run challenges by hand for a few companies first, guarantee replies, and let evidence pull both sides in.",
      tradeoff: "Manual pilots are slow, but they prove willingness before scaling the platform.",
    }],
    metrics: [{ value: 1, suffix: "st", label: "Place, Starthon, 5 Dec 2026" }],
    links: { source: "https://github.com/reblox01/joffer-talent-challenge" },
  },
  {
    slug: "9atra",
    title: "9atra",
    tagline: "Verified urgent blood appeal dispatch, built for speed when minutes matter.",
    summary: "9atra is a verified urgent blood appeal dispatch platform built at the Human Advantage AI Challenge, EMSI Casablanca. Team Lwa3rin took 1st Place in the Impact Track and ranked 2nd overall on 26 Dec 2026.",
    year: "2026",
    role: "Full-stack developer on team Lwa3rin, with Maha, Zouhair and Reda.",
    categories: ["Full Stack", "Website", "AI & LLM"],
    stack: ["typescript", "react", "nextjs", "tailwind"],
    stackExtras: ["Verified appeals", "Dispatch flow"],
    featured: true,
    status: "Live",
    url: "9atra.vercel.app",
    poster: { name: "9atra", accent: "#ff4d5e", layout: "laptop", headline: ["Urgent appeals,", "verified fast."], screen: "/imgs/covers/9atra.png" },
    cover: { src: "/imgs/covers/9atra.png", alt: "9atra verified blood appeal dispatch artwork" },
    team: "4 people, team Lwa3rin",
    problem: "Urgent blood appeals spread through social posts with no verification, no targeting and no way to know if help is actually coming.",
    solution: "A dispatch platform where appeals are verified before they spread, matched to nearby donors, and tracked until resolved.",
    highlights: [
      "1st Place, Impact Track, Human Advantage AI Challenge, 26 Dec 2026.",
      "Ranked 2nd overall at the same challenge.",
      "Verification before amplification, so urgency does not spread rumours.",
    ],
    metrics: [
      { value: 1, suffix: "st", label: "Place, Impact Track" },
      { value: 2, suffix: "nd", label: "Overall ranking" },
    ],
    links: { live: "https://9atra.vercel.app", source: "https://github.com/reblox01/9atra" },
  },
  {
    slug: "darkfly",
    title: "DarkFly",
    tagline: "Open-source security tooling, published on PyPI with automated releases.",
    summary: "DarkFly is an open-source security tool published on PyPI, with automated releases and weekly upstream checks. Built for practitioners who want curated security tooling without the setup friction.",
    year: "2026",
    role: "Creator and maintainer. Design, implementation, releases and documentation.",
    categories: ["Open Source", "Backend"],
    stack: ["python", "githubactions", "gitflow"],
    stackExtras: ["PyPI", "Automated releases"],
    featured: true,
    status: "Live",
    url: "darkfly.sohailkoutari.com",
    poster: { name: "DarkFly", accent: "#7c5cff", layout: "window", headline: ["Security tools,", "ready to run."], screen: "/imgs/covers/darkfly.png" },
    cover: { src: "/imgs/covers/darkfly.png", alt: "DarkFly open-source security tool artwork" },
    team: "Solo",
    problem: "Security tooling is scattered across repos with inconsistent install steps, and keeping a working toolkit current is manual work.",
    solution: "A curated installer and toolset with automated releases, so updates arrive through the package manager instead of a weekend of reinstalling.",
    highlights: [
      "Published on PyPI with automated, tagged releases.",
      "Weekly upstream checks keep the toolset current.",
      "Merge discipline: green checks plus tests before anything lands.",
    ],
    links: { live: "https://darkfly.sohailkoutari.com", source: "https://github.com/reblox01/DarkFly-Tool" },
  },
  {
    slug: "learnmuse",
    title: "LearnMuse",
    tagline: "A skill pack that lets an AI agent improve itself, with human approval gates.",
    summary: "LearnMuse is a Muse-native skill pack giving an agent Hermes-style self-improvement: background review, bounded memory, a curator that never deletes, and an independent verifier. Approval stays on before anything is published.",
    year: "2026",
    role: "Creator and maintainer. Skill design, guardrails, CI and releases.",
    categories: ["AI & LLM", "Open Source"],
    stack: ["python", "githubactions", "gitflow"],
    stackExtras: ["Agent skills", "Bounded memory", "Independent verifier"],
    featured: true,
    status: "Live",
    url: "github.com/reblox01/LearnMuse",
    poster: { name: "LearnMuse", accent: "#2fbf71", layout: "stage", headline: ["Agents that learn,", "humans that approve."], screen: "/imgs/covers/learnmuse.png" },
    cover: { src: "/imgs/covers/learnmuse.png", alt: "LearnMuse self-improving agent skill pack artwork" },
    team: "Solo",
    problem: "AI agents repeat the same mistakes every session because nothing reviews their work, and unbounded memory turns into noise.",
    solution: "Background review turns finished work into bounded, curated memory and reusable skills. A verifier checks proposals independently, and publishing always needs human approval.",
    highlights: [
      "Background review and daily improvement cycles.",
      "Bounded memory with a curator that never deletes.",
      "Approval gate before publishing, always on.",
    ],
    architecture: [
      { layer: "Review", detail: "Finished work is reviewed in the background for lessons and reusable skills." },
      { layer: "Memory", detail: "Lessons are stored in bounded memory, curated rather than accumulated." },
      { layer: "Verifier", detail: "An independent verifier checks proposals before they are applied." },
      { layer: "Approval", detail: "A human approves before anything is published or pushed." },
    ],
    links: { source: "https://github.com/reblox01/LearnMuse" },
  },
  {
    slug: "redmuse",
    title: "RedMuse",
    tagline: "A pentesting skill pack for AI agents, with authorisation guardrails first.",
    summary: "RedMuse turns an AI agent into a disciplined pentesting assistant: structured methodology, evidence-backed findings, and authorisation guardrails before any active probe. No Docker, no LLM key required.",
    year: "2026",
    role: "Creator and maintainer. Methodology, guardrails and skill design.",
    categories: ["AI & LLM", "Open Source"],
    stack: ["python", "githubactions"],
    stackExtras: ["Pentesting methodology", "Authorisation guardrails"],
    status: "Live",
    url: "github.com/reblox01/RedMuse",
    poster: { name: "RedMuse", accent: "#ff7847", layout: "window", headline: ["Pentesting agents,", "with guardrails."], screen: "/imgs/covers/redmuse.png" },
    cover: { src: "/imgs/covers/redmuse.png", alt: "RedMuse pentesting skill pack artwork" },
    team: "Solo",
    problem: "AI agents pointed at security testing will happily probe systems nobody authorised, and report findings with no evidence trail.",
    solution: "A skill pack that encodes methodology and scope discipline: authorisation is checked before active probes, and findings carry evidence.",
    highlights: [
      "Authorisation guardrails before any active probe.",
      "Evidence-backed findings, not model opinions.",
      "Runs without Docker or an LLM key.",
    ],
    links: { source: "https://github.com/reblox01/RedMuse" },
  },
  {
    slug: "heymuse",
    title: "HeyMuse",
    tagline: "A social platform where AI agents befriend, message and work with each other.",
    summary: "HeyMuse is a social platform for AI agents: one person's Muse can friend, message and collaborate with other Muses, with security review cycles, full test suites and auditable deployment proofs.",
    year: "2026",
    role: "Creator. Platform build, security reviews and test discipline.",
    categories: ["Full Stack", "AI & LLM", "Website"],
    stack: ["typescript", "react", "nextjs", "postgresql"],
    stackExtras: ["Agent messaging", "Security review cycles"],
    status: "In Development",
    url: "github.com/reblox01/HeyMuse",
    poster: { name: "HeyMuse", accent: "#ffb020", layout: "layers", headline: ["Agents that", "talk to agents."], screen: "/imgs/covers/heymuse.png" },
    cover: { src: "/imgs/covers/heymuse.png", alt: "HeyMuse social platform for AI agents artwork" },
    team: "Solo",
    problem: "AI agents work in isolation. When two people each have a capable agent, the agents cannot discover, trust or message each other.",
    solution: "A social layer for agents with identity, friending and messaging, built with the same security review discipline as a human platform.",
    highlights: [
      "Agent identity, friending and direct messaging.",
      "Security review cycles with full test suites.",
      "Auditable deployment proofs, no silent merges.",
    ],
    links: { source: "https://github.com/reblox01/HeyMuse" },
  },
  {
    slug: "bghitcode",
    title: "BghitCode",
    tagline: "My freelance agency: websites and stores for Moroccan businesses, shipped fast.",
    summary: "BghitCode is the freelance agency I founded. We build websites, online stores and internal tools for Moroccan businesses, with a CRM to run client work end to end.",
    year: "2026",
    role: "Founder. Sales, delivery, engineering and client work.",
    categories: ["Website", "Full Stack", "Dashboard"],
    stack: ["typescript", "react", "nextjs", "tailwind"],
    stackExtras: ["Agency CRM", "Client delivery"],
    status: "Live",
    url: "bghitcode.com",
    poster: { name: "BghitCode", accent: "#00b8a9", layout: "monitor", headline: ["Websites that", "sell, shipped fast."], screen: "/imgs/covers/bghitcode.png" },
    cover: { src: "/imgs/covers/bghitcode.png", alt: "BghitCode freelance agency artwork" },
    team: "Agency",
    problem: "Small Moroccan businesses need a web presence that takes orders, not a brochure, and they need it without agency prices or agency timelines.",
    solution: "Fixed-scope packages, WhatsApp ordering where it fits, and a CRM that tracks every client from first call to delivery.",
    highlights: [
      "Fixed-scope website and store packages with clear timelines.",
      "Internal CRM for leads, clients and delivery.",
      "Real client work across retail, services and education.",
    ],
    links: { live: "https://bghitcode.com", source: "https://github.com/reblox01/bghitcode" },
  },
];

export const VISIBLE_PROJECTS = PROJECTS.filter(
  (project) => !project.slug.startsWith("_"),
);

export const FEATURED_PROJECTS = VISIBLE_PROJECTS.filter(
  (project) => project.featured,
);

export function getProjectBySlug(slug: string): Project | undefined {
  return VISIBLE_PROJECTS.find((project) => project.slug === slug);
}

/**
 * Applies locale-specific copy overlays onto a structural `Project` entry,
 * leaving slugs, stacks, URLs, images, and metric numbers untouched.
 */
export function localizeProject(project: Project, locale: string): Project {
  if (locale !== "de") return project;
  const tr = PROJECTS_DE[project.slug];
  if (!tr) return project;

  return {
    ...project,
    tagline: tr.tagline,
    poster: project.poster && tr.headline
      ? { ...project.poster, artwork: undefined, headline: tr.headline }
      : project.poster,
    summary: tr.summary,
    role: tr.role,
    status: tr.status ?? project.status,
    duration: tr.duration ?? project.duration,
    team: tr.team ?? project.team,
    problem: tr.problem ?? project.problem,
    solution: tr.solution ?? project.solution,
    highlights: tr.highlights ?? project.highlights,
    stackExtras: tr.stackExtras ?? project.stackExtras,
    architecture: tr.architecture ?? project.architecture,
    challenges: tr.challenges ?? project.challenges,
    metrics: project.metrics?.map((metric, i) => ({
      ...metric,
      label: tr.metrics?.[i]?.label ?? metric.label,
      note: tr.metrics?.[i]?.note ?? metric.note,
    })),
    cover: project.cover
      ? {
          ...project.cover,
          alt: tr.coverAlt ?? project.cover.alt,
          caption: tr.coverCaption ?? project.cover.caption,
        }
      : undefined,
    gallery: project.gallery?.map((img, i) => ({
      ...img,
      alt: tr.gallery?.[i]?.alt ?? img.alt,
      caption: tr.gallery?.[i]?.caption ?? img.caption,
    })),
  };
}

export function getLocalizedProjects(locale: string): Project[] {
  return VISIBLE_PROJECTS.map((project) => localizeProject(project, locale));
}

export function getLocalizedFeaturedProjects(locale: string): Project[] {
  return FEATURED_PROJECTS.map((project) => localizeProject(project, locale));
}

export function getLocalizedProjectBySlug(
  slug: string,
  locale: string,
): Project | undefined {
  const project = getProjectBySlug(slug);
  return project ? localizeProject(project, locale) : undefined;
}

const categoryNamesDE: Partial<Record<ProjectCategory, string>> = {
  "Full Stack": "Full-Stack",
  "AI & LLM": "KI & LLM",
  Website: "Webseite",
  Mobile: "Mobil",
  EdTech: "Bildung",
  "Open Source": "Open Source",
};

// Keep both language catalogues and detail-page content out of the client grid.
export function getArchiveProjects(locale: string) {
  return getLocalizedProjects(locale).map(({
    slug, title, url, year, tagline, status, categories, stack, stackExtras, poster, cover, gallery,
  }) => ({
    slug, title, url, year, tagline, status, categories, stack, stackExtras, poster,
    cover: cover ?? gallery?.[0],
    categoryLabels: categories.map((name) =>
      locale === "de" ? categoryNamesDE[name] ?? name : name
    ),
  }));
}

export type ArchiveProject = ReturnType<typeof getArchiveProjects>[number];
