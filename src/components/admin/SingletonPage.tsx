import { getDb } from "@/lib/db";
import { SINGLETON_SECTIONS } from "@/lib/admin-sections";
import { RecordForm } from "@/components/admin/RecordForm";
import { SavedBanner } from "@/components/admin/SavedBanner";
import { saveSingleton } from "@/app/dashboard/actions";

const DESCRIPTIONS: Record<string, string> = {
  contact:
    "Email, GitHub, LinkedIn, location and CV link shown in the navbar, hero, footer and candidature page.",
  profile:
    "Your name, role, about text and profile photo. The photo uploads to Vercel Blob or takes a pasted URL.",
  settings:
    "Site name, canonical URL, availability line and the hero introduction in English and French.",
};

export async function SingletonPage({
  slug, saved = false,
}: {
  slug: string;
  saved?: boolean;
}) {
  const section = SINGLETON_SECTIONS.find((entry) => entry.slug === slug);
  if (!section) return null;
  const db = getDb();
  let record: Record<string, unknown> | null = null;
  if (db) {
    const delegate = (db as unknown as Record<string, {
      findFirst: () => Promise<Record<string, unknown> | null>;
    }>)[section.model];
    record = await delegate.findFirst();
  }
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">{section.title}</h1>
      <p className="mt-2 max-w-2xl leading-relaxed text-secondary">
        {DESCRIPTIONS[slug] ??
          "One record, used across the public site when the database is connected."}
      </p>
      <SavedBanner show={saved} />
      <RecordForm
        fields={section.fields}
        record={record}
        action={saveSingleton.bind(null, slug)}
        submitLabel="Save"
      />
    </>
  );
}
