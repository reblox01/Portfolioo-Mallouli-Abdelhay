import { CheckCircle2 } from "lucide-react";

export function SavedBanner({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <p
      role="status"
      className="mt-4 flex items-center gap-2 rounded-2xl bg-dusty-green/15 px-4 py-3 text-sm font-medium text-ink"
    >
      <CheckCircle2 className="size-5 text-dusty-green" aria-hidden="true" />
      Saved. The public site has been revalidated.
    </p>
  );
}
