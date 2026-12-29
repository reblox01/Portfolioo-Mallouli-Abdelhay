import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getSection } from "@/lib/admin-sections";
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
  return (
    <>
      <Link
        href={`/dashboard/${slug}`}
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-secondary hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden="true" /> Back to {section.title}
      </Link>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">
        New: {section.title}
      </h1>
      <p className="mt-2 max-w-2xl leading-relaxed text-secondary">
        Fill English first, French mirrors it. Leave Published off to save a
        draft that stays hidden from the public site.
      </p>
      <RecordForm
        fields={section.fields}
        action={saveRecord.bind(null, slug, null)}
        submitLabel="Create"
      />
    </>
  );
}
