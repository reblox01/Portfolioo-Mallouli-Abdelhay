import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { getAdminStatus } from "@/lib/admin-auth";
import { getSection } from "@/lib/admin-sections";
import { AdminShell } from "@/components/admin/AdminShell";
import { RecordForm } from "@/components/admin/RecordForm";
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
  const status = await getAdminStatus();
  const email = status.state === "authorised" ? status.email : null;
  return (
    <AdminShell email={email} active={slug}>
      <h1 className="text-3xl font-semibold tracking-tight">
        Edit: {String(record[section.titleField] ?? section.title)}
      </h1>
      <RecordForm
        fields={section.fields}
        record={record}
        action={saveRecord.bind(null, slug, id)}
        submitLabel="Save changes"
      />
    </AdminShell>
  );
}
