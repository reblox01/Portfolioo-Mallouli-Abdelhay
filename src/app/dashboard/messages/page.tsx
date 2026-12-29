import Link from "next/link";
import { Check, Mail, Trash2 } from "lucide-react";
import { getDb } from "@/lib/db";
import { deleteMessage, markMessageRead } from "../actions";

export const dynamic = "force-dynamic";

export default async function MessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;
  const unreadOnly = filter === "unread";
  const db = getDb();
  const [messages, unread, total] = db
    ? await Promise.all([
        db.contactMessage.findMany({
          where: unreadOnly ? { read: false } : undefined,
          orderBy: { createdAt: "desc" },
        }),
        db.contactMessage.count({ where: { read: false } }),
        db.contactMessage.count(),
      ])
    : [[], 0, 0];
  const tab = (href: string, label: string, active: boolean) => (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={
        "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium " +
        (active ? "bg-ink text-white" : "border border-line-strong bg-white")
      }
    >
      {label}
    </Link>
  );
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Contact messages</h1>
      <p className="mt-2 max-w-2xl leading-relaxed text-secondary">
        Messages from the public footer form. {unread} unread of {total}.
        Reply from your own mailbox, nothing is sent from here.
      </p>
      <div className="mt-5 flex gap-2">
        {tab("/dashboard/messages", "All (" + total + ")", !unreadOnly)}
        {tab("/dashboard/messages?filter=unread", "Unread (" + unread + ")", unreadOnly)}
      </div>
      <div className="mt-4 overflow-hidden rounded-3xl border border-line bg-white">
        {messages.length === 0 && (
          <p className="p-6 text-secondary">
            {unreadOnly ? "No unread messages. Inbox zero." : "No messages yet."}
          </p>
        )}
        <ul className="divide-y divide-line">
          {messages.map((message) => (
            <li key={message.id} className={"p-4 sm:p-5 " + (message.read ? "" : "bg-primary/10")}>
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-semibold">{message.name}</p>
                <a
                  href={"mailto:" + message.email}
                  className="inline-flex items-center gap-1.5 text-sm text-secondary underline underline-offset-4"
                >
                  <Mail className="size-4" aria-hidden="true" /> {message.email}
                </a>
                {!message.read && (
                  <span className="rounded-full bg-accent-warm px-3 py-1 text-xs font-bold text-ink">New</span>
                )}
                <span className="ml-auto text-xs text-muted">
                  {message.createdAt.toLocaleString("en-GB")}
                </span>
              </div>
              <p className="mt-2 whitespace-pre-wrap leading-relaxed text-secondary">{message.message}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <form action={markMessageRead.bind(null, message.id, !message.read)}>
                  <button type="submit" className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong bg-white px-4 text-sm font-medium">
                    <Check className="size-4" aria-hidden="true" />
                    {message.read ? "Mark unread" : "Mark read"}
                  </button>
                </form>
                <a
                  href={"mailto:" + message.email + "?subject=" + encodeURIComponent("Re: your message on sohailkoutari.com")}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-semibold text-white"
                >
                  <Mail className="size-4" aria-hidden="true" /> Reply by email
                </a>
                <form action={deleteMessage.bind(null, message.id)}>
                  <button type="submit" className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-red-300 bg-white px-4 text-sm font-medium text-red-700">
                    <Trash2 className="size-4" aria-hidden="true" /> Delete
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
