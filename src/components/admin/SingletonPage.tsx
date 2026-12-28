import { getDb } from "@/lib/db";
import { getAdminStatus } from "@/lib/admin-auth";
import { SINGLETON_SECTIONS } from "@/lib/admin-sections";
import { AdminShell } from "@/components/admin/AdminShell";
import { RecordForm } from "@/components/admin/RecordForm";
import { saveSingleton } from "@/app/dashboard/actions";

export async function SingletonPage({ slug }: { slug: string }) {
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
  const status = await getAdminStatus();
  const email = status.state === "authorised" ? status.email : null;
  return (
    <AdminShell email={email} active={slug}>
      <h1 className="text-3xl font-semibold tracking-tight">{section.title}</h1>
      <p className="mt-2 text-secondary">
        One record, used across the public site when the database is connected.
      </p>
      <RecordForm
        fields={section.fields}
        record={record}
        action={saveSingleton.bind(null, slug)}
        submitLabel="Save"
      />
    </AdminShell>
  );
}
