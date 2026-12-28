import { notFound } from "next/navigation";
import { getAdminStatus } from "@/lib/admin-auth";
import { getSection } from "@/lib/admin-sections";
import { AdminShell } from "@/components/admin/AdminShell";
import { RecordForm } from "@/components/admin/RecordForm";
import { saveRecord } from "../../actions";

export const dynamic = "force-dynamic";

export default async function NewRecord({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section: slug } = await params;
  const section = getSection(slug);
  if (!section) notFound();
  const status = await getAdminStatus();
  const email = status.state === "authorised" ? status.email : null;
  return (
    <AdminShell email={email} active={slug}>
      <h1 className="text-3xl font-semibold tracking-tight">New: {section.title}</h1>
      <RecordForm
        fields={section.fields}
        action={saveRecord.bind(null, slug, null)}
        submitLabel="Create"
      />
    </AdminShell>
  );
}
