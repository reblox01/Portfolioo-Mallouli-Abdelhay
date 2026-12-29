import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getDb } from "@/lib/db";
import { getSection } from "@/lib/admin-sections";
import { RecordForm } from "@/components/admin/RecordForm";
import { DeleteRecordButton } from "@/components/admin/DeleteRecordButton";
import { saveRecord } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditRecord({
  params,
}: {
  params: Promise<{ section: string; id: string }>;
}) {
  const { section: slug, id } = await params;
  const section = getSection(slug);
  if (!section) notFound();
  const db = getDb();
  if (!db) notFound();
  const delegate = (db as unknown as Record<string, {
    findUnique: (args: object) => Promise<Record<string, unknown> | null>;
  }>)[section.model];
  const record = await delegate.findUnique({ where: { id } });
  if (!record) notFound();
  const title = String(record[section.titleField] ?? section.title);
  return (
    <>
      <Link
        href={`/dashboard/${slug}`}
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-secondary hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden="true" /> Back to {section.title}
      </Link>
      <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="truncate text-3xl font-semibold tracking-tight">
            Edit: {title}
          </h1>
          <p className="mt-2 text-secondary">
            {section.publishable
              ? record.published
                ? "Published. Saving updates the public site immediately."
                : "Draft. Hidden from the public site until published."
              : "Saving updates the public site immediately."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {section.publishable && (
            <span
              className={
                "rounded-full px-3 py-1 text-xs font-semibold " +
                (record.published ? "bg-primary text-ink" : "bg-black/10 text-secondary")
              }
            >
              {record.published ? "Published" : "Draft"}
            </span>
          )}
          <DeleteRecordButton slug={slug} id={id} label={title} />
        </div>
      </div>
      <RecordForm
        fields={section.fields}
        record={record}
        action={saveRecord.bind(null, slug, id)}
        submitLabel="Save changes"
      />
    </>
  );
}
