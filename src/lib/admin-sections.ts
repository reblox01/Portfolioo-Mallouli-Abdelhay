/**
 * Dashboard section definitions, mirroring the manage-* sections of
 * Sohail's current portfolio admin. One config drives list, create and
 * edit screens for every model.
 */
export type FieldType = "text" | "textarea" | "list" | "checkbox" | "number" | "date" | "select" | "image";

export interface AdminField {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  hint?: string;
}

export interface AdminSection {
  slug: string;
  model: string;
  title: string;
  titleField: string;
  subtitleField?: string;
  publishable: boolean;
  fields: AdminField[];
}

const text = (name: string, label: string, required = false): AdminField =>
  ({ name, label, type: "text", required });
const area = (name: string, label: string, required = false): AdminField =>
  ({ name, label, type: "textarea", required });
const list = (name: string, label: string): AdminField =>
  ({ name, label, type: "list", hint: "One item per line" });
const check = (name: string, label: string): AdminField =>
  ({ name, label, type: "checkbox" });
const num = (name: string, label: string): AdminField =>
  ({ name, label, type: "number" });
const date = (name: string, label: string, required = false): AdminField =>
  ({ name, label, type: "date", required });
const image = (name: string, label: string): AdminField =>
  ({ name, label, type: "image", hint: "Upload to Vercel Blob, or paste a URL / local path" });

export const ADMIN_SECTIONS: AdminSection[] = [
  {
    slug: "projects", model: "project", title: "Projects",
    titleField: "title", subtitleField: "slug", publishable: true,
    fields: [
      text("slug", "Slug", true), text("title", "Title", true),
      text("taglineEn", "Tagline (EN)", true), text("taglineFr", "Tagline (FR)"),
      area("summaryEn", "Summary (EN)", true), area("summaryFr", "Summary (FR)"),
      text("roleEn", "Role (EN)"), text("roleFr", "Role (FR)"),
      text("year", "Year"),
      { name: "status", label: "Status", type: "select",
        options: ["Live", "In Development", "Prototype", "Archived", "Private"] },
      list("categories", "Categories"), list("stack", "Stack keys"),
      list("stackExtras", "Stack extras"),
      list("highlightsEn", "Highlights (EN)"), list("highlightsFr", "Highlights (FR)"),
      area("problemEn", "Problem (EN)"), area("problemFr", "Problem (FR)"),
      area("solutionEn", "Solution (EN)"), area("solutionFr", "Solution (FR)"),
      image("coverSrc", "Cover image"), text("coverAltEn", "Cover alt (EN)"),
      text("coverAltFr", "Cover alt (FR)"), text("accent", "Accent colour"),
      list("headlineEn", "Poster headline lines (EN)"),
      list("headlineFr", "Poster headline lines (FR)"),
      text("liveUrl", "Live URL"), text("sourceUrl", "Source URL"),
      text("displayUrl", "Display URL"), text("team", "Team"),
      check("featured", "Featured on home page"),
      check("published", "Published"), num("sortOrder", "Sort order"),
    ],
  },
  {
    slug: "experience", model: "experience", title: "Experience",
    titleField: "roleEn", subtitleField: "company", publishable: true,
    fields: [
      text("key", "Key", true), text("company", "Company", true),
      { name: "employmentType", label: "Type", type: "select",
        options: ["Leadership", "Full-time", "Contract", "Internship", "Freelance", "Current"] },
      text("location", "Location"),
      date("startDate", "Start date"), date("endDate", "End date"),
      text("roleEn", "Role (EN)", true), text("roleFr", "Role (FR)"),
      text("periodEn", "Period (EN)", true), text("periodFr", "Period (FR)"),
      area("summaryEn", "Summary (EN)", true), area("summaryFr", "Summary (FR)"),
      list("achievementsEn", "Achievements (EN)"),
      list("achievementsFr", "Achievements (FR)"),
      list("headingsEn", "Headings (EN)"), list("headingsFr", "Headings (FR)"),
      check("published", "Published"), num("sortOrder", "Sort order"),
    ],
  },
  {
    slug: "education", model: "education", title: "Education",
    titleField: "programmeEn", subtitleField: "school", publishable: true,
    fields: [
      text("key", "Key", true), text("school", "School", true),
      text("location", "Location", true),
      date("startDate", "Start date", true), date("endDate", "End date", true),
      text("programmeEn", "Programme (EN)", true),
      text("programmeFr", "Programme (FR)"),
      text("periodEn", "Period (EN)", true), text("periodFr", "Period (FR)"),
      area("detailEn", "Detail (EN)", true), area("detailFr", "Detail (FR)"),
      list("detailsEn", "Details (EN)"), list("detailsFr", "Details (FR)"),
      list("tech", "Tech"),
      check("published", "Published"), num("sortOrder", "Sort order"),
    ],
  },
  {
    slug: "certifications", model: "certification", title: "Certifications",
    titleField: "title", subtitleField: "issuer", publishable: true,
    fields: [
      text("title", "Title", true), text("issuer", "Issuer", true),
      text("date", "Date", true), text("href", "Certificate URL"),
      check("published", "Published"), num("sortOrder", "Sort order"),
    ],
  },
  {
    slug: "techstack", model: "techstack", title: "Techstack / Skills",
    titleField: "label", subtitleField: "group", publishable: true,
    fields: [
      text("key", "Key", true), text("label", "Label", true),
      { name: "group", label: "Group", type: "select",
        options: ["security", "ai", "backend", "frontend", "practice"] },
      check("published", "Published"), num("sortOrder", "Sort order"),
    ],
  },
  {
    slug: "seo", model: "pageSEO", title: "Page SEO",
    titleField: "path", subtitleField: "titleEn", publishable: true,
    fields: [
      text("path", "Path", true),
      text("titleEn", "Title (EN)", true), text("titleFr", "Title (FR)"),
      area("descriptionEn", "Description (EN)", true),
      area("descriptionFr", "Description (FR)"),
      check("published", "Published"),
    ],
  },
];

export const SINGLETON_SECTIONS = [
  {
    slug: "contact", model: "contact", title: "Contact info",
    fields: [
      text("email", "Email", true), text("github", "GitHub URL", true),
      text("linkedin", "LinkedIn URL", true), text("location", "Location", true),
      text("resumeHref", "CV path"),
    ],
  },
  {
    slug: "profile", model: "admin", title: "Admin profile",
    fields: [
      text("name", "Name", true), text("roleEn", "Role (EN)", true),
      text("roleFr", "Role (FR)"), area("bioEn", "About intro (EN)", true),
      area("bioFr", "About intro (FR)"),
      list("aboutParagraphsEn", "About paragraphs (EN)"),
      list("aboutParagraphsFr", "About paragraphs (FR)"),
      text("location", "Location", true),
      image("avatarUrl", "Profile photo"),
    ],
  },
  {
    slug: "settings", model: "siteSettings", title: "Site settings",
    fields: [
      text("siteName", "Site name", true), text("siteUrl", "Site URL", true),
      text("availabilityEn", "Availability (EN)"),
      text("availabilityFr", "Availability (FR)"),
      area("heroIntroEn", "Hero intro (EN)"),
      area("heroIntroFr", "Hero intro (FR)"),
    ],
  },
] as const;

export function getSection(slug: string): AdminSection | undefined {
  return ADMIN_SECTIONS.find((section) => section.slug === slug);
}
