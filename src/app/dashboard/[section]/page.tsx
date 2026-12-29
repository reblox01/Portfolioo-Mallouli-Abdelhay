import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus } from "lucide-react";
import { getDb } from "@/lib/db";
import { getSection } from "@/lib/admin-sections";
import { SectionTable, type SectionRow } from "@/components/admin/SectionTable";
import { SavedBanner } from "@/components/admin/SavedBanner";

export const dynamic = "force-dynamic";

type Row = Record<string, unknown> & { id: string };

const DESCRIPTIONS: Record<string, string> = {
  projects: "Case studies shown on the home showcase and the projects archive.",
  experience: "Roles shown in the journey and on the candidature page.",
  education: "Schools and programmes shown in the journey.",
  certifications: "Certificates shown in the certifications dialog.",
  techstack: "Skills grouped by practice area on the public site.",
  seo: "Titles and descriptions for the home, projects and candidature pages.",
};

export default async function SectionList({
  params, searchParams,
}: {
  params: Promise<{ section: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { section: slug } = await params;
  const { saved } = await searchParams;
  const section = getSection(slug);
  if (!section) notFound();
  const db = getDb();
  let rows: Row[] = [];
  if (db) {
    const delegate = (db as unknown as Record<string, {
      findMany: (args: object) => Promise<Row[]>;
    }>)[section.model];
    rows = await delegate.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    }).catch(() => delegate.findMany({}));
  }
  const tableRows: SectionRow[] = rows.map((row) => ({
    id: row.id,
    title: String(row[section.titleField] ?? row.id),
    subtitle: section.subtitleField ? String(row[section.subtitleField] ?? "") : "",
    published: Boolean(row.published),
    sortOrder: typeof row.sortOrder === "number" ? row.sortOrder : null,
    coverSrc: typeof row.coverSrc === "string" && row.coverSrc ? row.coverSrc : null,
    updatedAt:
      row.updatedAt instanceof Date
        ? row.updatedAt.toISOString()
        : new Date().toISOString(),
  }));
  const publishedCount = tableRows.filter((row) => row.published).length;
  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{section.title}</h1>
          <p className="mt-2 max-w-2xl leading-relaxed text-secondary">
            {DESCRIPTIONS[slug] ?? "Records managed in this section."}{" "}
            {tableRows.length} records, {publishedCount} published,{" "}
            {tableRows.length - publishedCount} draft.
          </p>
        </div>
        <Link
          href={`/dashboard/${slug}/new`}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 font-semibold text-white"
        >
          <Plus className="size-4" aria-hidden="true" /> New
        </Link>
      </div>
      <SavedBanner show={saved === "1"} />
      <SectionTable
        slug={slug}
        title={section.title}
        publishable={section.publishable}
        rows={tableRows}
      />
    </>
  );
}
