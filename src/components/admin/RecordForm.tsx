import type { AdminField } from "@/lib/admin-sections";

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
    if (raw === null || raw === undefined) {
      if (field.name === "published") return "on";
      return "";
    }
    if (Array.isArray(raw)) return raw.join("\n");
    if (raw instanceof Date) return raw.toISOString().slice(0, 10);
    return String(raw);
  };
  const inputClass =
    "mt-1.5 w-full rounded-xl border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent";
  return (
    <form action={action} className="mt-6 space-y-5 rounded-3xl border border-line bg-white p-5 sm:p-7">
      {fields.map((field) => {
        if (field.type === "checkbox") {
          const checked = record ? Boolean(record[field.name]) : field.name === "published";
          return (
            <label key={field.name} className="flex min-h-11 items-center gap-3 text-sm font-medium">
              <input
                type="checkbox" name={field.name} defaultChecked={checked}
                className="size-5 accent-[#00d4ff]"
              />
              {field.label}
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
      })}
      <button
        type="submit"
        className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-semibold text-white transition-colors hover:bg-surface-dark"
      >
        {submitLabel}
      </button>
    </form>
  );
}
