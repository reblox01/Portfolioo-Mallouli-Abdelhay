import { Check, Trash2 } from "lucide-react";
import { getDb } from "@/lib/db";
import { getAdminStatus } from "@/lib/admin-auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { deleteMessage, markMessageRead } from "../actions";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const status = await getAdminStatus();
  const email = status.state === "authorised" ? status.email : null;
  const db = getDb();
  const messages = db
    ? await db.contactMessage.findMany({ orderBy: { createdAt: "desc" } })
    : [];
  return (
    <AdminShell email={email} active="messages">
      <h1 className="text-3xl font-semibold tracking-tight">Contact messages</h1>
      <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-white">
        {messages.length === 0 && (
          <p className="p-6 text-secondary">No messages yet.</p>
        )}
        <ul className="divide-y divide-line">
          {messages.map((message) => (
            <li key={message.id} className="p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-semibold">{message.name}</p>
                <a href={`mailto:${message.email}`} className="text-sm text-secondary underline underline-offset-4">
                  {message.email}
                </a>
                {!message.read && (
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-ink">New</span>
                )}
                <span className="ml-auto text-xs text-secondary">
                  {message.createdAt.toLocaleString("en-GB")}
                </span>
              </div>
              <p className="mt-2 whitespace-pre-wrap leading-relaxed text-secondary">{message.message}</p>
              <div className="mt-3 flex gap-2">
                <form action={markMessageRead.bind(null, message.id, !message.read)}>
                  <button type="submit" className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-sm font-medium">
                    <Check className="size-4" aria-hidden="true" />
                    {message.read ? "Mark unread" : "Mark read"}
                  </button>
                </form>
                <form action={deleteMessage.bind(null, message.id)}>
                  <button type="submit" className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-red-300 px-3.5 text-sm font-medium text-red-700">
                    <Trash2 className="size-4" aria-hidden="true" /> Delete
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </AdminShell>
  );
}
