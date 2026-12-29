"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/admin-auth";
import {
  SINGLETON_SECTIONS, getSection,
  type AdminField,
} from "@/lib/admin-sections";

type ModelDelegate = {
  create: (args: { data: Record<string, unknown> }) => Promise<unknown>;
  update: (args: { where: { id: string }; data: Record<string, unknown> }) => Promise<unknown>;
  delete: (args: { where: { id: string } }) => Promise<unknown>;
  updateMany: (args: { where: { id: { in: string[] } }; data: Record<string, unknown> }) => Promise<unknown>;
  deleteMany: (args: { where: { id: { in: string[] } } }) => Promise<unknown>;
  findFirst: (args?: object) => Promise<{ id: string } | null>;
};

function delegate(model: string): ModelDelegate {
  const db = getDb();
  if (!db) throw new Error("DATABASE_URL is not configured.");
  return (db as unknown as Record<string, ModelDelegate>)[model];
}

function revalidatePublic() {
  for (const path of ["/", "/fr", "/projects", "/fr/projects", "/candidature", "/fr/candidature"]) {
    revalidatePath(path);
  }
  revalidatePath("/projects/[slug]", "page");
  revalidatePath("/fr/projects/[slug]", "page");
  revalidatePath("/dashboard", "layout");
}

function parseFields(fields: readonly AdminField[], form: FormData) {
  const data: Record<string, unknown> = {};
  for (const field of fields) {
    const raw = form.get(field.name);
    if (field.type === "checkbox") {
      data[field.name] = raw === "on";
    } else if (field.type === "number") {
      data[field.name] = Number(raw ?? 0) || 0;
    } else if (field.type === "list") {
      data[field.name] = String(raw ?? "")
        .split("\n").map((line) => line.trim()).filter(Boolean);
    } else if (field.type === "date") {
      const value = String(raw ?? "").trim();
      data[field.name] = value ? new Date(value) : null;
    } else {
      const value = String(raw ?? "").trim();
      if (field.required && !value) {
        throw new Error(`${field.label} is required.`);
      }
      data[field.name] = value || null;
      // Required and defaulted string columns must not receive null.
      if (data[field.name] === null && field.required) data[field.name] = "";
    }
  }
  return data;
}

/** Columns that are non-nullable strings with defaults in the schema. */
const STRING_DEFAULTS: Record<string, string> = {
  taglineFr: "", summaryFr: "", roleEn: "", roleFr: "", year: "2026",
  status: "Live", coverAltEn: "", coverAltFr: "", accent: "#00d4ff",
  employmentType: "Leadership", location: "",
  periodFr: "", programmeFr: "", detailFr: "", group: "practice",
  resumeHref: "/resume/Sohail-Koutari-CV.pdf",
  availabilityEn: "", availabilityFr: "",
  heroIntroEn: "", heroIntroFr: "", titleFr: "", descriptionFr: "",
  bioFr: "", siteName: "", siteUrl: "",
};

function fillDefaults(data: Record<string, unknown>) {
  for (const [key, fallback] of Object.entries(STRING_DEFAULTS)) {
    if (key in data && data[key] === null) data[key] = fallback;
  }
  return data;
}

export async function saveRecord(sectionSlug: string, id: string | null, form: FormData) {
  await requireAdmin();
  const section = getSection(sectionSlug);
  if (!section) throw new Error("Unknown section.");
  const data = fillDefaults(parseFields(section.fields, form));
  if (id) {
    await delegate(section.model).update({ where: { id }, data });
  } else {
    await delegate(section.model).create({ data });
  }
  revalidatePublic();
  redirect(`/dashboard/${sectionSlug}?saved=1`);
}

export async function deleteRecord(sectionSlug: string, id: string) {
  await requireAdmin();
  const section = getSection(sectionSlug);
  if (!section) throw new Error("Unknown section.");
  await delegate(section.model).delete({ where: { id } });
  revalidatePublic();
  redirect(`/dashboard/${sectionSlug}`);
}

export async function togglePublished(sectionSlug: string, id: string, published: boolean) {
  await requireAdmin();
  const section = getSection(sectionSlug);
  if (!section || !section.publishable) throw new Error("Unknown section.");
  await delegate(section.model).update({ where: { id }, data: { published } });
  revalidatePublic();
  redirect(`/dashboard/${sectionSlug}`);
}

export async function saveSingleton(slug: string, form: FormData) {
  await requireAdmin();
  const section = SINGLETON_SECTIONS.find((entry) => entry.slug === slug);
  if (!section) throw new Error("Unknown section.");
  const data = fillDefaults(parseFields(section.fields, form));
  const existing = await delegate(section.model).findFirst();
  if (existing) {
    await delegate(section.model).update({ where: { id: existing.id }, data });
  } else {
    await delegate(section.model).create({ data });
  }
  revalidatePublic();
  redirect(`/dashboard/${slug}?saved=1`);
}

export async function markMessageRead(id: string, read: boolean) {
  await requireAdmin();
  const db = getDb();
  if (!db) throw new Error("DATABASE_URL is not configured.");
  await db.contactMessage.update({ where: { id }, data: { read } });
  revalidatePath("/dashboard/messages");
  redirect("/dashboard/messages");
}

export async function deleteMessage(id: string) {
  await requireAdmin();
  const db = getDb();
  if (!db) throw new Error("DATABASE_URL is not configured.");
  await db.contactMessage.delete({ where: { id } });
  revalidatePath("/dashboard/messages");
  redirect("/dashboard/messages");
}


function bulkIds(form: FormData): string[] {
  return form.getAll("ids").map(String).filter(Boolean);
}

export async function bulkSetPublished(sectionSlug: string, published: boolean, form: FormData) {
  await requireAdmin();
  const section = getSection(sectionSlug);
  if (!section || !section.publishable) throw new Error("Unknown section.");
  const ids = bulkIds(form);
  if (ids.length > 0) {
    await delegate(section.model).updateMany({
      where: { id: { in: ids } },
      data: { published },
    });
  }
  revalidatePublic();
  redirect(`/dashboard/${sectionSlug}?saved=1`);
}

export async function bulkDelete(sectionSlug: string, form: FormData) {
  await requireAdmin();
  const section = getSection(sectionSlug);
  if (!section) throw new Error("Unknown section.");
  const ids = bulkIds(form);
  if (ids.length > 0) {
    await delegate(section.model).deleteMany({ where: { id: { in: ids } } });
  }
  revalidatePublic();
  redirect(`/dashboard/${sectionSlug}?saved=1`);
}
