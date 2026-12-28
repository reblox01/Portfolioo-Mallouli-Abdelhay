import Link from "next/link";
import { notFound } from "next/navigation";
import { Eye, EyeOff, Pencil, Plus, Trash2 } from "lucide-react";
import { getDb } from "@/lib/db";
import { getAdminStatus } from "@/lib/admin-auth";
import { getSection } from "@/lib/admin-sections";
import { AdminShell } from "@/components/admin/AdminShell";
import { deleteRecord, togglePublished } from "../actions";

export const dynamic = "force-dynamic";

type Row = Record<string, unknown> & { id: string };

export default async function SectionList({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section: slug } = await params;
  const section = getSection(slug);
  if (!section) notFound();
  const status = await getAdminStatus();
  const email = status.state === "authorised" ? status.email : null;
  const db = getDb();
  let rows: Row[] = [];
  if (db) {
    const delegate = (db as unknown as Record<string, {
      findMany: (args: object) => Promise<Row[]>;
    }>)[section.model];
    rows = await delegate.findMany({
      orderBy: section.publishable
        ? [{ sortOrder: "asc" }, { createdAt: "asc" }]
        : [{ createdAt: "asc" }],
    }).catch(() => delegate.findMany({}));
  }
  return (
    <AdminShell email={email} active={slug}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">{section.title}</h1>
        <Link
          href={`/dashboard/${slug}/new`}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 font-semibold text-white"
        >
          <Plus className="size-4" aria-hidden="true" /> New
        </Link>
      </div>
      <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-white">
        {rows.length === 0 && (
          <p className="p-6 text-secondary">
            No records yet. Create one, or run the seed to load Sohail&apos;s content.
          </p>
        )}
        <ul className="divide-y divide-line">
          {rows.map((row) => (
            <li key={row.id} className="flex flex-wrap items-center gap-3 p-4 sm:p-5">
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{String(row[section.titleField] ?? row.id)}</p>
                {section.subtitleField && (
                  <p className="truncate text-sm text-secondary">
                    {String(row[section.subtitleField] ?? "")}
                  </p>
                )}
              </div>
              {section.publishable && (
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  row.published ? "bg-primary text-ink" : "bg-black/10 text-secondary"
                }`}>
                  {row.published ? "Published" : "Draft"}
                </span>
              )}
              {section.publishable && (
                <form action={togglePublished.bind(null, slug, row.id, !row.published)}>
                  <button type="submit" className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-sm font-medium">
                    {row.published
                      ? <><EyeOff className="size-4" aria-hidden="true" /> Draft</>
                      : <><Eye className="size-4" aria-hidden="true" /> Publish</>}
                  </button>
                </form>
              )}
              <Link
                href={`/dashboard/${slug}/${row.id}`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-sm font-medium"
              >
                <Pencil className="size-4" aria-hidden="true" /> Edit
              </Link>
              <form action={deleteRecord.bind(null, slug, row.id)}>
                <button type="submit" className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-red-300 px-3.5 text-sm font-medium text-red-700">
                  <Trash2 className="size-4" aria-hidden="true" /> Delete
                </button>
              </form>
            </li>
          ))}
        </ul>
      </div>
    </AdminShell>
  );
}
