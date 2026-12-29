"use client";

import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import type { AdminField } from "@/lib/admin-sections";
import { ImageUploadField } from "@/components/admin/ImageUploadField";

/**
 * Grouped record form, modelled on Sohail's current portfolio admin:
 * basics first, media uploads, English/French field pairs side by side,
 * then publishing controls. One config drives every section.
 */

const inputClass =
  "mt-1.5 w-full rounded-xl border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent";

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-white transition-colors hover:bg-surface-dark disabled:opacity-60"
    >
      {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
      {pending ? "Saving..." : label}
    </button>
  );
}

export function RecordForm({
  fields, record, action, submitLabel,
}: {
  fields: readonly AdminField[];
  record?: Record<string, unknown> | null;
  action: (form: FormData) => Promise<void>;
  submitLabel: string;
}) {
  const value = (field: AdminField): string => {
    const raw = record?.[field.name];
    if (raw === null || raw === undefined) return "";
    if (Array.isArray(raw)) return raw.join("\n");
    if (raw instanceof Date) return raw.toISOString().slice(0, 10);
    return String(raw);
  };

  const isLocalised = (field: AdminField) => /(En|Fr)$/.test(field.name);
  const media = fields.filter((field) => field.type === "image");
  const publishing = fields.filter(
    (field) => field.type === "checkbox" || field.name === "sortOrder",
  );
  const basics = fields.filter(
    (field) =>
      field.type !== "image" &&
      !publishing.includes(field) &&
      !isLocalised(field),
  );

  const localised = fields.filter(
    (field) => isLocalised(field) && field.type !== "image",
  );
  const pairs: { en?: AdminField; fr?: AdminField }[] = [];
  const seen = new Set<string>();
  for (const field of localised) {
    const base = field.name.replace(/(En|Fr)$/, "");
    if (seen.has(base)) continue;
    seen.add(base);
    pairs.push({
      en: localised.find((entry) => entry.name === base + "En"),
      fr: localised.find((entry) => entry.name === base + "Fr"),
    });
  }

  const renderField = (field: AdminField) => {
    if (field.type === "image") {
      return (
        <ImageUploadField
          key={field.name}
          name={field.name}
          label={field.label}
          hint={field.hint}
          initialValue={value(field)}
        />
      );
    }
    if (field.type === "checkbox") {
      const checked = record ? Boolean(record[field.name]) : field.name === "published";
      return (
        <label
          key={field.name}
          className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl border border-line bg-subtle/60 px-4 py-2.5 text-sm font-medium"
        >
          <span>
            {field.label}
            <span className="block text-xs font-normal text-secondary">
              {field.name === "published"
                ? "Off keeps this as a draft, hidden from the public site."
                : field.name === "featured"
                  ? "Shown in the home page showcase."
                  : ""}
            </span>
          </span>
          <input
            type="checkbox" name={field.name} defaultChecked={checked}
            className="size-5 shrink-0 accent-[#00d4ff]"
          />
        </label>
      );
    }
    return (
      <div key={field.name}>
        <label htmlFor={field.name} className="text-sm font-semibold">
          {field.label}{field.required ? " *" : ""}
        </label>
        {field.hint && <p className="mt-0.5 text-xs text-secondary">{field.hint}</p>}
        {field.type === "textarea" || field.type === "list" ? (
          <textarea
            id={field.name} name={field.name} rows={field.type === "list" ? 4 : 5}
            required={field.required} defaultValue={value(field)}
            className={inputClass}
          />
        ) : field.type === "select" ? (
          <select id={field.name} name={field.name} defaultValue={value(field)} className={inputClass}>
            {(field.options ?? []).map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        ) : (
          <input
            id={field.name} name={field.name}
            type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
            required={field.required} defaultValue={value(field)}
            className={inputClass}
          />
        )}
      </div>
    );
  };

  const group = (title: string, children: React.ReactNode) => (
    <fieldset className="rounded-3xl border border-line bg-white p-5 sm:p-7">
      <legend className="px-2 text-xs font-bold uppercase tracking-[0.14em] text-muted">
        {title}
      </legend>
      <div className="space-y-5">{children}</div>
    </fieldset>
  );

  return (
    <form action={action} className="mt-6 space-y-6">
      {basics.length > 0 &&
        group(
          "Basics",
          <div className="grid gap-5 sm:grid-cols-2">
            {basics.map((field) => (
              <div
                key={field.name}
                className={field.type === "textarea" || field.type === "list" ? "sm:col-span-2" : ""}
              >
                {renderField(field)}
              </div>
            ))}
          </div>,
        )}
      {media.length > 0 && group("Media", media.map(renderField))}
      {pairs.length > 0 &&
        group(
          "Content, English and French",
          pairs.map((pair, index) => (
            <div key={index} className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl bg-subtle/70 p-4">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-muted">EN</p>
                {pair.en ? renderField(pair.en) : <p className="text-sm text-secondary">No English field.</p>}
              </div>
              <div className="rounded-2xl bg-subtle/70 p-4">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-muted">FR</p>
                {pair.fr ? renderField(pair.fr) : <p className="text-sm text-secondary">No French field.</p>}
              </div>
            </div>
          )),
        )}
      {publishing.length > 0 &&
        group(
          "Publishing",
          <div className="grid gap-4 sm:grid-cols-2">
            {publishing.map((field) =>
              field.name === "sortOrder" ? (
                <div key={field.name}>
                  {renderField(field)}
                  <p className="mt-1 text-xs text-secondary">
                    Lower numbers appear first on the public site.
                  </p>
                </div>
              ) : (
                renderField(field)
              ),
            )}
          </div>,
        )}
      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton label={submitLabel} />
        <p className="text-sm text-secondary">
          Published changes appear on the public site immediately.
        </p>
      </div>
    </form>
  );
}
