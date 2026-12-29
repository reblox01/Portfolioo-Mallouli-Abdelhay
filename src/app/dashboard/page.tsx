import Link from "next/link";
import { ArrowUpRight, Eye, Inbox } from "lucide-react";
import { getDb } from "@/lib/db";
import { getAdminStatus } from "@/lib/admin-auth";
import { ADMIN_SECTIONS } from "@/lib/admin-sections";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function DashboardHome() {
  const status = await getAdminStatus();
  const email = status.state === "authorised" ? status.email : null;
  const db = getDb();
  const counts: Record<string, number> = {};
  let unread = 0;
  let visitors = 0;
  if (db) {
    for (const section of ADMIN_SECTIONS) {
      const delegate = (db as unknown as Record<string, { count: () => Promise<number> }>)[section.model];
      counts[section.slug] = await delegate.count();
    }
    unread = await db.contactMessage.count({ where: { read: false } });
    visitors = await db.visitor.count();
  }
  return (
    <AdminShell email={email}>
      <h1 className="text-3xl font-semibold tracking-tight">Admin dashboard</h1>
      <p className="mt-2 max-w-2xl leading-relaxed text-secondary">
        Manage the public portfolio content. Published changes revalidate
        the public pages immediately; drafts stay hidden.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Link href="/dashboard/messages" className="rounded-3xl border border-line bg-white p-5 transition-colors hover:border-accent">
          <Inbox className="size-5" aria-hidden="true" />
          <p className="mt-3 text-2xl font-semibold">{unread} unread</p>
          <p className="text-sm text-secondary">Contact messages</p>
        </Link>
        <div className="rounded-3xl border border-line bg-white p-5">
          <Eye className="size-5" aria-hidden="true" />
          <p className="mt-3 text-2xl font-semibold">{visitors}</p>
          <p className="text-sm text-secondary">Recorded page visits</p>
        </div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ADMIN_SECTIONS.map((section) => (
          <Link
            key={section.slug}
            href={`/dashboard/${section.slug}`}
            className="group rounded-3xl border border-line bg-white p-5 transition-colors hover:border-accent"
          >
            <span className="flex items-center justify-between">
              <span className="font-semibold">{section.title}</span>
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
            <span className="mt-2 block text-sm text-secondary">
              {counts[section.slug] ?? 0} records
            </span>
          </Link>
        ))}
      </div>
    </AdminShell>
  );
}
