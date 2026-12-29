"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Pencil, Search, Trash2 } from "lucide-react";
import {
  bulkDelete, bulkSetPublished, deleteRecord, togglePublished,
} from "@/app/dashboard/actions";

/**
 * Manage table like Sohail's current portfolio admin: search, status
 * filter, sorting, bulk select with bulk publish/draft/delete, row
 * actions with delete confirmation. All mutations are server actions
 * guarded by requireAdmin.
 */

export interface SectionRow {
  id: string;
  title: string;
  subtitle: string;
  published: boolean;
  sortOrder: number | null;
  coverSrc: string | null;
  updatedAt: string;
}

type StatusFilter = "all" | "published" | "draft";
type SortKey = "sortOrder" | "title" | "updatedAt";

export function SectionTable({
  slug, title, publishable, rows,
}: {
  slug: string;
  title: string;
  publishable: boolean;
  rows: SectionRow[];
}) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [sort, setSort] = useState<SortKey>("sortOrder");
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = rows.filter((row) => {
      if (status === "published" && !row.published) return false;
      if (status === "draft" && row.published) return false;
      if (!needle) return true;
      return (row.title + " " + row.subtitle).toLowerCase().includes(needle);
    });
    return [...filtered].sort((a, b) => {
      if (sort === "title") return a.title.localeCompare(b.title);
      if (sort === "updatedAt") return b.updatedAt.localeCompare(a.updatedAt);
      return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
    });
  }, [rows, query, status, sort]);

  const toggleOne = (id: string) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const allVisibleSelected =
    visible.length > 0 && visible.every((row) => selected.has(row.id));

  const confirmDelete = (label: string) => (event: React.FormEvent) => {
    if (!window.confirm("Delete " + label + "? This cannot be undone.")) {
      event.preventDefault();
    }
  };

  const controlClass =
    "min-h-11 rounded-full border border-line-strong bg-white px-4 text-sm outline-none focus:border-accent";

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-2">
        <label className="relative min-w-52 flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={"Search " + title.toLowerCase() + "..."}
            aria-label={"Search " + title}
            className={controlClass + " w-full pl-10"}
          />
        </label>
        {publishable && (
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as StatusFilter)}
            aria-label="Filter by status"
            className={controlClass}
          >
            <option value="all">All statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        )}
        <select
          value={sort}
          onChange={(event) => setSort(event.target.value as SortKey)}
          aria-label="Sort records"
          className={controlClass}
        >
          <option value="sortOrder">Sort: display order</option>
          <option value="title">Sort: title</option>
          <option value="updatedAt">Sort: recently updated</option>
        </select>
        <span className="text-sm text-secondary">
          {visible.length} of {rows.length}
        </span>
      </div>

      {selected.size > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl bg-surface-dark p-3 text-white">
          <span className="px-2 text-sm font-semibold">{selected.size} selected</span>
          {publishable && (
            <>
              <form action={bulkSetPublished.bind(null, slug, true)}>
                {[...selected].map((id) => (
                  <input key={id} type="hidden" name="ids" value={id} />
                ))}
                <button type="submit" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-ink">
                  <Eye className="size-4" aria-hidden="true" /> Publish
                </button>
              </form>
              <form action={bulkSetPublished.bind(null, slug, false)}>
                {[...selected].map((id) => (
                  <input key={id} type="hidden" name="ids" value={id} />
                ))}
                <button type="submit" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white/10 px-4 text-sm font-medium">
                  <EyeOff className="size-4" aria-hidden="true" /> Move to draft
                </button>
              </form>
            </>
          )}
          <form
            action={bulkDelete.bind(null, slug)}
            onSubmit={confirmDelete(selected.size + " records")}
          >
            {[...selected].map((id) => (
              <input key={id} type="hidden" name="ids" value={id} />
            ))}
            <button type="submit" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-red-600 px-4 text-sm font-semibold text-white">
              <Trash2 className="size-4" aria-hidden="true" /> Delete
            </button>
          </form>
          <button
            type="button"
            onClick={() => setSelected(new Set())}
            className="min-h-11 rounded-full px-3 text-sm text-white/75 hover:text-white"
          >
            Clear
          </button>
        </div>
      )}

      <div className="mt-4 overflow-hidden rounded-3xl border border-line bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-subtle/70 text-xs uppercase tracking-[0.12em] text-muted">
                <th scope="col" className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label="Select all visible records"
                    checked={allVisibleSelected}
                    onChange={(event) =>
                      setSelected(
                        event.target.checked
                          ? new Set(visible.map((row) => row.id))
                          : new Set(),
                      )
                    }
                    className="size-5 accent-[#00d4ff]"
                  />
                </th>
                <th scope="col" className="px-2 py-3 font-bold">Record</th>
                {publishable && <th scope="col" className="px-2 py-3 font-bold">Status</th>}
                <th scope="col" className="px-2 py-3 font-bold">Order</th>
                <th scope="col" className="px-2 py-3 font-bold">Updated</th>
                <th scope="col" className="px-4 py-3 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {visible.map((row) => (
                <tr key={row.id} className="align-middle hover:bg-subtle/50">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      aria-label={"Select " + row.title}
                      checked={selected.has(row.id)}
                      onChange={() => toggleOne(row.id)}
                      className="size-5 accent-[#00d4ff]"
                    />
                  </td>
                  <td className="px-2 py-3">
                    <div className="flex items-center gap-3">
                      {row.coverSrc && (
                        // Plain img: covers may be pasted URLs outside next/image hosts.
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={row.coverSrc}
                          alt=""
                          className="h-12 w-[4.5rem] shrink-0 rounded-lg border border-line object-cover"
                        />
                      )}
                      <span className="min-w-0">
                        <Link
                          href={"/dashboard/" + slug + "/" + row.id}
                          className="block truncate font-semibold hover:underline"
                        >
                          {row.title}
                        </Link>
                        {row.subtitle && (
                          <span className="block truncate text-secondary">{row.subtitle}</span>
                        )}
                      </span>
                    </div>
                  </td>
                  {publishable && (
                    <td className="px-2 py-3">
                      <span
                        className={
                          "rounded-full px-3 py-1 text-xs font-semibold " +
                          (row.published ? "bg-primary text-ink" : "bg-black/10 text-secondary")
                        }
                      >
                        {row.published ? "Published" : "Draft"}
                      </span>
                    </td>
                  )}
                  <td className="px-2 py-3 tabular text-secondary">{row.sortOrder ?? "-"}</td>
                  <td className="whitespace-nowrap px-2 py-3 text-secondary">
                    {new Date(row.updatedAt).toLocaleDateString("en-GB")}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1.5">
                      {publishable && (
                        <form action={togglePublished.bind(null, slug, row.id, !row.published)}>
                          <button
                            type="submit"
                            title={row.published ? "Move to draft" : "Publish"}
                            aria-label={(row.published ? "Move to draft: " : "Publish: ") + row.title}
                            className="grid size-11 place-items-center rounded-full border border-line-strong"
                          >
                            {row.published
                              ? <EyeOff className="size-4" aria-hidden="true" />
                              : <Eye className="size-4" aria-hidden="true" />}
                          </button>
                        </form>
                      )}
                      <Link
                        href={"/dashboard/" + slug + "/" + row.id}
                        title="Edit"
                        aria-label={"Edit " + row.title}
                        className="grid size-11 place-items-center rounded-full border border-line-strong"
                      >
                        <Pencil className="size-4" aria-hidden="true" />
                      </Link>
                      <form
                        action={deleteRecord.bind(null, slug, row.id)}
                        onSubmit={confirmDelete('"' + row.title + '"')}
                      >
                        <button
                          type="submit"
                          title="Delete"
                          aria-label={"Delete " + row.title}
                          className="grid size-11 place-items-center rounded-full border border-red-300 text-red-700"
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {visible.length === 0 && (
          <p className="p-6 text-secondary">
            {rows.length === 0
              ? "No records yet. Create one, or run the seed to load Sohail's content."
              : "No records match this search and filter."}
          </p>
        )}
      </div>
    </div>
  );
}
