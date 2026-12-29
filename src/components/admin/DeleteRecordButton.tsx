"use client";

import { Trash2 } from "lucide-react";
import { deleteRecord } from "@/app/dashboard/actions";

export function DeleteRecordButton({
  slug, id, label,
}: {
  slug: string;
  id: string;
  label: string;
}) {
  return (
    <form
      action={deleteRecord.bind(null, slug, id)}
      onSubmit={(event) => {
        if (!window.confirm('Delete "' + label + '"? This cannot be undone.')) {
          event.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-red-300 bg-white px-4 text-sm font-medium text-red-700"
      >
        <Trash2 className="size-4" aria-hidden="true" /> Delete
      </button>
    </form>
  );
}
