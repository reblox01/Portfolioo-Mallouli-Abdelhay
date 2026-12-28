import { getDb } from "@/lib/db";
import {
  getLocalizedProjects,
  localizeProject,
  type Project,
  type ProjectCategory,
  type ProjectStatus,
} from "@/data/projects";
import { CERTIFICATIONS, type Certification } from "@/data/career";
import { SKILL_GROUPS, SKILLS } from "@/data/skills";
import { SITE } from "@/data/content";
import type { TechKey } from "@/lib/tech-icons";

/**
 * Public content reads. When DATABASE_URL is set and rows exist, published
 * DB content wins. Otherwise the built-in Sohail content renders, so the
 * site builds and runs with zero env vars. Drafts never reach the public.
 */

type DbProject = {
  slug: string; title: string; taglineEn: string; taglineDe: string;
  summaryEn: string; summaryDe: string; roleEn: string; roleDe: string;
  year: string; status: string; categories: string[]; stack: string[];
  stackExtras: string[]; highlightsEn: string[]; highlightsDe: string[];
  problemEn: string | null; problemDe: string | null;
  solutionEn: string | null; solutionDe: string | null;
  coverSrc: string | null; coverAltEn: string; coverAltDe: string;
  accent: string; headlineEn: string[]; headlineDe: string[];
  liveUrl: string | null; sourceUrl: string | null; displayUrl: string | null;
  team: string | null; featured: boolean;
};

function pick(locale: string, en: string, de: string): string {
  return locale === "de" && de ? de : en;
}
function pickList(locale: string, en: string[], de: string[]): string[] {
  return locale === "de" && de.length > 0 ? de : en;
}

function dbProjectToProject(row: DbProject, locale: string): Project {
  const headline = pickList(locale, row.headlineEn, row.headlineDe);
  return {
    slug: row.slug,
    title: row.title,
    tagline: pick(locale, row.taglineEn, row.taglineDe),
    summary: pick(locale, row.summaryEn, row.summaryDe),
    year: row.year,
    role: pick(locale, row.roleEn, row.roleDe),
    categories: row.categories as ProjectCategory[],
    stack: row.stack.filter((key) => key in SKILLS || key.length > 0) as TechKey[],
    stackExtras: row.stackExtras,
    featured: row.featured,
    status: row.status as ProjectStatus,
    url: row.displayUrl ?? undefined,
    cover: row.coverSrc
      ? { src: row.coverSrc, alt: pick(locale, row.coverAltEn, row.coverAltDe) || row.title }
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
    problem: pick(locale, row.problemEn ?? "", row.problemDe ?? "") || undefined,
    solution: pick(locale, row.solutionEn ?? "", row.solutionDe ?? "") || undefined,
    highlights: pickList(locale, row.highlightsEn, row.highlightsDe),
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
        period: pick(locale, row.periodEn, row.periodDe),
        title: pick(locale, row.programmeEn, row.programmeDe),
        detail: pick(locale, row.detailEn, row.detailDe),
        meta: `${row.school} · ${row.location}`,
        sortKey: row.startDate.getTime(),
        details: pickList(locale, row.detailsEn, row.detailsDe),
        tech: row.tech,
      })),
      ...experience.map((row) => ({
        kind: "Role" as const,
        year: String(row.startDate.getFullYear()),
        period: pick(locale, row.periodEn, row.periodDe),
        title: pick(locale, row.roleEn, row.roleDe),
        detail: pick(locale, row.summaryEn, row.summaryDe),
        meta: `${row.company} · ${row.location}`,
        sortKey: row.startDate.getTime(),
        details: pickList(locale, row.achievementsEn, row.achievementsDe),
        headings: pickList(locale, row.headingsEn, row.headingsDe),
        tech: [],
      })),
    ];
    return milestones.sort((a, b) => a.sortKey - b.sortKey);
  } catch {
    return null;
  }
}

export { localizeProject };
