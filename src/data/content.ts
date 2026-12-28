/**
 * Site identity and navigation for Sohail Koutari.
 * Project content lives in `@/data/projects`, career content in `@/data/career`.
 */

export const SITE = {
  name: "Sohail Koutari",
  /** Canonical origin, no trailing slash. Drives metadata, sitemap and JSON-LD. */
  url: "https://sohailkoutari.com",
  role: "Cybersecurity Engineer",
  positioning: "Cybersecurity Engineer · Casablanca, Morocco",

  email: "sohailkoutari@gmail.com",
  location: "Casablanca, Morocco",

  github: "https://github.com/reblox01",
  linkedin: "https://www.linkedin.com/in/sohail-koutari",

  resumeHref: "/resume/Sohail-Koutari-CV.pdf",
  /** Booking link for the interview CTA. Leave empty to hide the CTA. */
  schedulingHref: "",

  availability: {
    open: true,
    modes: ["Cybersecurity", "Secure AI Agents", "Freelance"],
  },
} as const;

/** Section ids for nav highlighting, must match the DOM, in order. */
export const SECTION_IDS = [
  "work",
  "about",
  "journey",
  "skills",
  "faq",
] as const;

export const NAV_LINKS = [
  { label: "Work", href: "/#work", id: "work" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Journey", href: "/#journey", id: "journey" },
  { label: "Skills", href: "/#skills", id: "skills" },
] as const;

export const HERO = {
  primaryCta: { label: "View projects", href: "/projects" },
  secondaryCta: { label: "Download CV", href: SITE.resumeHref },
} as const;
