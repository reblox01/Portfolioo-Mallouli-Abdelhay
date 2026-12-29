import { getDb } from "@/lib/db";
import {
  getLocalizedProjects,
  localizeProject,
  type Project,
  type ProjectCategory,
  type ProjectStatus,
} from "@/data/projects";
import { CERTIFICATIONS, EXPERIENCE, type Certification } from "@/data/career";
import enMessages from "@/messages/en.json";
import frMessages from "@/messages/fr.json";
import { SKILL_GROUPS, SKILLS } from "@/data/skills";
import { SITE } from "@/data/content";
import type { TechKey } from "@/lib/tech-icons";

/**
 * Public content reads. When DATABASE_URL is set and rows exist, published
 * DB content wins. Otherwise the built-in Sohail content renders, so the
 * site builds and runs with zero env vars. Drafts never reach the public.
 */

type DbProject = {
  slug: string; title: string; taglineEn: string; taglineFr: string;
  summaryEn: string; summaryFr: string; roleEn: string; roleFr: string;
  year: string; status: string; categories: string[]; stack: string[];
  stackExtras: string[]; highlightsEn: string[]; highlightsFr: string[];
  problemEn: string | null; problemFr: string | null;
  solutionEn: string | null; solutionFr: string | null;
  coverSrc: string | null; coverAltEn: string; coverAltFr: string;
  accent: string; headlineEn: string[]; headlineFr: string[];
  liveUrl: string | null; sourceUrl: string | null; displayUrl: string | null;
  team: string | null; featured: boolean;
};

function pick(locale: string, en: string, fr: string): string {
  return locale === "fr" && fr ? fr : en;
}
function pickList(locale: string, en: string[], fr: string[]): string[] {
  return locale === "fr" && fr.length > 0 ? fr : en;
}

function dbProjectToProject(row: DbProject, locale: string): Project {
  const headline = pickList(locale, row.headlineEn, row.headlineFr);
  return {
    slug: row.slug,
    title: row.title,
    tagline: pick(locale, row.taglineEn, row.taglineFr),
    summary: pick(locale, row.summaryEn, row.summaryFr),
    year: row.year,
    role: pick(locale, row.roleEn, row.roleFr),
    categories: row.categories as ProjectCategory[],
    stack: row.stack.filter((key) => key in SKILLS || key.length > 0) as TechKey[],
    stackExtras: row.stackExtras,
    featured: row.featured,
    status: row.status as ProjectStatus,
    url: row.displayUrl ?? undefined,
    cover: row.coverSrc
      ? { src: row.coverSrc, alt: pick(locale, row.coverAltEn, row.coverAltFr) || row.title }
      : undefined,
    poster: row.coverSrc
      ? {
          name: row.title,
          accent: row.accent,
          layout: "monitor",
          headline: [headline[0] ?? row.title, headline[1] ?? ""],
          screen: row.coverSrc,
        }
      : undefined,
    team: row.team ?? undefined,
    problem: pick(locale, row.problemEn ?? "", row.problemFr ?? "") || undefined,
    solution: pick(locale, row.solutionEn ?? "", row.solutionFr ?? "") || undefined,
    highlights: pickList(locale, row.highlightsEn, row.highlightsFr),
    links: {
      live: row.liveUrl ?? undefined,
      source: row.sourceUrl ?? undefined,
    },
  };
}

export async function getPublicProjects(locale: string): Promise<Project[]> {
  const db = getDb();
  if (db) {
    try {
      const rows = await db.project.findMany({
        where: { published: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      });
      if (rows.length > 0) return rows.map((row) => dbProjectToProject(row, locale));
    } catch {
      // DB unreachable: fall back to built-in content, never crash public pages.
    }
  }
  return getLocalizedProjects(locale);
}

export async function getPublicFeaturedProjects(locale: string): Promise<Project[]> {
  const projects = await getPublicProjects(locale);
  const featured = projects.filter((project) => project.featured);
  return featured.length > 0 ? featured : projects.slice(0, 4);
}

export async function getPublicProject(
  slug: string,
  locale: string,
): Promise<Project | undefined> {
  const projects = await getPublicProjects(locale);
  return projects.find((project) => project.slug === slug);
}

export async function getPublicCertifications(): Promise<Certification[]> {
  const db = getDb();
  if (db) {
    try {
      const rows = await db.certification.findMany({
        where: { published: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      });
      if (rows.length > 0) {
        return rows.map((row) => ({
          title: row.title,
          issuer: row.issuer,
          date: row.date,
          href: row.href ?? undefined,
        }));
      }
    } catch { /* fall back */ }
  }
  return CERTIFICATIONS;
}

export interface PublicSkillItem { key: string; label: string }
export interface PublicSkillGroup { id: string; items: PublicSkillItem[] }

export async function getPublicSkillGroups(): Promise<PublicSkillGroup[]> {
  const db = getDb();
  if (db) {
    try {
      const rows = await db.techstack.findMany({
        where: { published: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      });
      if (rows.length > 0) {
        const order = ["security", "ai", "backend", "frontend", "practice"];
        const groups = new Map<string, PublicSkillItem[]>();
        for (const row of rows) {
          const items = groups.get(row.group) ?? [];
          items.push({ key: row.key, label: row.label });
          groups.set(row.group, items);
        }
        return [...groups.entries()]
          .sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]))
          .map(([id, items]) => ({ id, items }));
      }
    } catch { /* fall back */ }
  }
  return SKILL_GROUPS.map((group) => ({
    id: group.id,
    items: group.items.map((key) => ({ key, label: SKILLS[key].label })),
  }));
}

export interface PublicContact {
  email: string; github: string; linkedin: string; location: string; resumeHref: string;
}

export async function getPublicContact(): Promise<PublicContact> {
  const fallback: PublicContact = {
    email: SITE.email, github: SITE.github, linkedin: SITE.linkedin,
    location: SITE.location, resumeHref: SITE.resumeHref,
  };
  const db = getDb();
  if (!db) return fallback;
  try {
    const row = await db.contact.findFirst({ orderBy: { updatedAt: "desc" } });
    if (row) {
      return {
        email: row.email, github: row.github, linkedin: row.linkedin,
        location: row.location, resumeHref: row.resumeHref,
      };
    }
  } catch { /* fall back */ }
  return fallback;
}

export interface PublicMilestoneSeed {
  kind: "Education" | "Role";
  year: string;
  period: string;
  title: string;
  detail: string;
  meta: string;
  sortKey: number;
  details: string[];
  headings?: string[];
  tech: string[];
}

/**
 * DB career milestones, or null when the DB has none, meaning the caller
 * should build milestones from locale messages as before.
 */
export async function getPublicMilestones(
  locale: string,
): Promise<PublicMilestoneSeed[] | null> {
  const db = getDb();
  if (!db) return null;
  try {
    const [education, experience] = await Promise.all([
      db.education.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }),
      db.experience.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }),
    ]);
    if (education.length === 0 && experience.length === 0) return null;
    const milestones: PublicMilestoneSeed[] = [
      ...education.map((row) => ({
        kind: "Education" as const,
        year: String(row.startDate.getFullYear()),
        period: pick(locale, row.periodEn, row.periodFr),
        title: pick(locale, row.programmeEn, row.programmeFr),
        detail: pick(locale, row.detailEn, row.detailFr),
        meta: [row.school, row.location].filter(Boolean).join(" · "),
        sortKey: row.sortOrder,
        details: pickList(locale, row.detailsEn, row.detailsFr),
        tech: row.tech,
      })),
      ...experience.map((row) => ({
        kind: "Role" as const,
        // No invented dates: dateless entries show their period label.
        year: row.startDate
          ? String(row.startDate.getFullYear())
          : pick(locale, row.periodEn, row.periodFr),
        period: pick(locale, row.periodEn, row.periodFr),
        title: pick(locale, row.roleEn, row.roleFr),
        detail: pick(locale, row.summaryEn, row.summaryFr),
        meta: [row.company, row.location].filter(Boolean).join(" · "),
        sortKey: row.sortOrder,
        details: pickList(locale, row.achievementsEn, row.achievementsFr),
        headings: pickList(locale, row.headingsEn, row.headingsFr),
        tech: [],
      })),
    ];
    return milestones.sort((a, b) => a.sortKey - b.sortKey);
  } catch {
    return null;
  }
}

export { localizeProject };

export interface PublicProfile {
  name: string;
  role: string;
  bio: string;
  aboutParagraphs: string[];
  location: string;
  avatarUrl: string;
  siteName: string;
  siteUrl: string;
  availability: string;
  heroIntro: string;
  contact: PublicContact;
}

/**
 * Admin profile, site settings and contact from the DB, with the built-in
 * Sohail content as fallback. Drives navbar, hero, about, footer and layout
 * metadata, so editing the dashboard actually changes the public site.
 */
export async function getPublicProfile(locale: string): Promise<PublicProfile> {
  const messages = locale === "fr" ? frMessages : enMessages;
  const contact = await getPublicContact();
  const fallback: PublicProfile = {
    name: SITE.name,
    role: messages.meta.role,
    bio: messages.about.intro,
    aboutParagraphs: messages.about.paragraphs,
    location: SITE.location,
    avatarUrl: "/imgs/sohail-koutari.jpg",
    siteName: SITE.name,
    siteUrl: SITE.url,
    availability: messages.hero.availability,
    heroIntro: messages.hero.intro,
    contact,
  };
  const db = getDb();
  if (!db) return fallback;
  try {
    const [admin, settings] = await Promise.all([
      db.admin.findFirst({ orderBy: { updatedAt: "desc" } }),
      db.siteSettings.findFirst({ orderBy: { updatedAt: "desc" } }),
    ]);
    return {
      name: admin?.name || fallback.name,
      role: admin ? pick(locale, admin.roleEn, admin.roleFr) || fallback.role : fallback.role,
      bio: admin ? pick(locale, admin.bioEn, admin.bioFr) || fallback.bio : fallback.bio,
      aboutParagraphs: admin
        ? pickList(locale, admin.aboutParagraphsEn, admin.aboutParagraphsFr).length > 0
          ? pickList(locale, admin.aboutParagraphsEn, admin.aboutParagraphsFr)
          : fallback.aboutParagraphs
        : fallback.aboutParagraphs,
      location: admin?.location || fallback.location,
      avatarUrl: admin?.avatarUrl || fallback.avatarUrl,
      siteName: settings?.siteName || fallback.siteName,
      siteUrl: settings?.siteUrl || fallback.siteUrl,
      availability: settings
        ? pick(locale, settings.availabilityEn, settings.availabilityFr) || fallback.availability
        : fallback.availability,
      heroIntro: settings
        ? pick(locale, settings.heroIntroEn, settings.heroIntroFr) || fallback.heroIntro
        : fallback.heroIntro,
      contact,
    };
  } catch {
    return fallback;
  }
}

export interface PublicPageSeo { title: string; description: string }

/** Published PageSEO row for a path, or null to use static metadata. */
export async function getPublicPageSeo(
  path: string,
  locale: string,
): Promise<PublicPageSeo | null> {
  const db = getDb();
  if (!db) return null;
  try {
    const row = await db.pageSEO.findFirst({ where: { path, published: true } });
    if (!row) return null;
    return {
      title: pick(locale, row.titleEn, row.titleFr),
      description: pick(locale, row.descriptionEn, row.descriptionFr),
    };
  } catch {
    return null;
  }
}

export interface PublicExperience {
  key: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  achievements: string[];
}

/** Published experience for the candidature page, DB first, static fallback. */
export async function getPublicExperience(
  locale: string,
): Promise<PublicExperience[]> {
  const db = getDb();
  if (db) {
    try {
      const rows = await db.experience.findMany({
        where: { published: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      });
      if (rows.length > 0) {
        return rows.map((row) => ({
          key: row.key,
          role: pick(locale, row.roleEn, row.roleFr),
          company: row.company,
          location: row.location,
          period: pick(locale, row.periodEn, row.periodFr),
          summary: pick(locale, row.summaryEn, row.summaryFr),
          achievements: pickList(locale, row.achievementsEn, row.achievementsFr),
        }));
      }
    } catch { /* fall back */ }
  }
  const messages = locale === "fr" ? frMessages : enMessages;
  return [...EXPERIENCE]
    .sort((a, b) => a.order - b.order)
    .map((entry) => {
      const copy = messages.career.experience[entry.id];
      return {
        key: entry.id,
        role: copy.role,
        company: entry.company,
        location: entry.location,
        period: copy.period,
        summary: copy.summary,
        achievements: copy.achievements,
      };
    });
}
