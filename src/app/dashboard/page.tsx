import Link from "next/link";
import {
  ArrowUpRight, Award, Eye, FolderGit2, Inbox, Pencil, Plus, Wrench,
} from "lucide-react";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

const DAY = 24 * 60 * 60 * 1000;

export default async function DashboardHome() {
  const db = getDb();
  // Server component rendered per request; current time is the point.
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();
  const since30 = new Date(now - 30 * DAY);
  const since7 = new Date(now - 7 * DAY);

  const [
    projectsPublished, projectsDraft, certifications, techstack,
    unread, messagesTotal, visitorsTotal, visitors7, visitors30,
    visitorRows, recentProjects, recentMessages, techRows,
  ] = db
    ? await Promise.all([
        db.project.count({ where: { published: true } }),
        db.project.count({ where: { published: false } }),
        db.certification.count({ where: { published: true } }),
        db.techstack.count({ where: { published: true } }),
        db.contactMessage.count({ where: { read: false } }),
        db.contactMessage.count(),
        db.visitor.count(),
        db.visitor.count({ where: { createdAt: { gte: since7 } } }),
        db.visitor.count({ where: { createdAt: { gte: since30 } } }),
        db.visitor.findMany({
          where: { createdAt: { gte: since30 } },
          select: { createdAt: true },
          orderBy: { createdAt: "asc" },
        }),
        db.project.findMany({
          orderBy: { updatedAt: "desc" },
          take: 5,
          select: {
            id: true, title: true, slug: true, coverSrc: true,
            published: true, featured: true, updatedAt: true,
          },
        }),
        db.contactMessage.findMany({
          orderBy: { createdAt: "desc" },
          take: 5,
          select: { id: true, name: true, email: true, read: true, createdAt: true },
        }),
        db.techstack.findMany({
          where: { published: true },
          orderBy: [{ group: "asc" }, { sortOrder: "asc" }],
          select: { id: true, label: true, group: true },
        }),
      ])
    : [0, 0, 0, 0, 0, 0, 0, 0, 0, [], [], [], []];

  // Visitors per day, last 30 days, from real Visitor rows.
  const perDay = new Map<string, number>();
  for (let offset = 29; offset >= 0; offset -= 1) {
    const day = new Date(now - offset * DAY).toISOString().slice(0, 10);
    perDay.set(day, 0);
  }
  for (const row of visitorRows) {
    const day = row.createdAt.toISOString().slice(0, 10);
    if (perDay.has(day)) perDay.set(day, (perDay.get(day) ?? 0) + 1);
  }
  const days = [...perDay.entries()];
  const maxDay = Math.max(1, ...days.map(([, count]) => count));

  const techGroups = new Map<string, string[]>();
  for (const row of techRows) {
    const list = techGroups.get(row.group) ?? [];
    list.push(row.label);
    techGroups.set(row.group, list);
  }

  const stats = [
    {
      icon: FolderGit2, label: "Projects published", value: projectsPublished,
      detail: projectsDraft + " draft", href: "/dashboard/projects",
    },
    {
      icon: Inbox, label: "Unread messages", value: unread,
      detail: messagesTotal + " total", href: "/dashboard/messages",
    },
    {
      icon: Eye, label: "Visitors, 30 days", value: visitors30,
      detail: visitors7 + " in 7 days, " + visitorsTotal + " all time",
      href: "/dashboard/help",
    },
    {
      icon: Award, label: "Certifications", value: certifications,
      detail: techstack + " techstack skills", href: "/dashboard/certifications",
    },
  ];

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Overview</h1>
          <p className="mt-2 max-w-2xl leading-relaxed text-secondary">
            Manage the public portfolio content. Published changes revalidate
            the public pages immediately; drafts stay hidden.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/dashboard/projects/new"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-5 font-semibold text-white"
          >
            <Plus className="size-4" aria-hidden="true" /> New project
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong bg-white px-5 font-medium"
          >
            View site <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-3xl border border-line bg-white p-5 transition-colors hover:border-accent"
          >
            <stat.icon className="size-5 text-muted" aria-hidden="true" />
            <p className="mt-3 text-3xl font-semibold tabular">{stat.value}</p>
            <p className="mt-1 text-sm font-medium">{stat.label}</p>
            <p className="text-sm text-secondary">{stat.detail}</p>
          </Link>
        ))}
      </div>

      <section className="mt-6 rounded-3xl border border-line bg-white p-5 sm:p-7" aria-label="Visitors chart">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold">Visitors, last 30 days</h2>
          <p className="text-sm text-secondary">
            {visitors30} visits recorded, path and locale only
          </p>
        </div>
        {visitors30 === 0 ? (
          <p className="mt-4 rounded-2xl bg-subtle p-5 text-secondary">
            No visits recorded in the last 30 days yet. The chart fills in as
            people browse the public site.
          </p>
        ) : (
          <div className="mt-5 flex h-36 items-end gap-1" role="img" aria-label={"Bar chart of daily visits, peak " + maxDay + " in one day"}>
            {days.map(([day, count]) => (
              <div key={day} className="group relative flex flex-1 flex-col items-center justify-end self-stretch">
                <span className="pointer-events-none absolute -top-1 hidden rounded-md bg-ink px-2 py-0.5 text-xs text-white group-hover:block">
                  {day}: {count}
                </span>
                <div
                  className="w-full rounded-t-md bg-primary"
                  style={{ height: Math.max(3, (count / maxDay) * 100) + "%" }}
                />
              </div>
            ))}
          </div>
        )}
        <div className="mt-2 flex justify-between text-xs text-muted">
          <span>{days[0]?.[0]}</span>
          <span>{days[days.length - 1]?.[0]}</span>
        </div>
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className="min-w-0 rounded-3xl border border-line bg-white p-5 sm:p-7" aria-label="Recent projects">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Recent projects</h2>
            <Link href="/dashboard/projects" className="text-sm font-medium underline underline-offset-4">
              Manage all
            </Link>
          </div>
          {recentProjects.length === 0 ? (
            <p className="mt-4 text-secondary">No projects yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {recentProjects.map((project) => (
                <li key={project.id} className="flex items-center gap-3 py-3">
                  {project.coverSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.coverSrc}
                      alt=""
                      className="h-12 w-[4.5rem] shrink-0 rounded-lg border border-line object-cover"
                    />
                  ) : (
                    <span className="grid h-12 w-[4.5rem] shrink-0 place-items-center rounded-lg bg-subtle">
                      <FolderGit2 className="size-5 text-muted" aria-hidden="true" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{project.title}</span>
                    <span className="block truncate text-sm text-secondary">
                      /{project.slug}
                      {project.featured ? ", featured" : ""}
                      {", updated " + project.updatedAt.toLocaleDateString("en-GB")}
                    </span>
                  </span>
                  <span
                    className={
                      "rounded-full px-3 py-1 text-xs font-semibold " +
                      (project.published ? "bg-primary text-ink" : "bg-black/10 text-secondary")
                    }
                  >
                    {project.published ? "Published" : "Draft"}
                  </span>
                  <Link
                    href={"/dashboard/projects/" + project.id}
                    aria-label={"Edit " + project.title}
                    className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong"
                  >
                    <Pencil className="size-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="min-w-0 rounded-3xl border border-line bg-white p-5 sm:p-7" aria-label="Recent messages">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Recent messages</h2>
            <Link href="/dashboard/messages" className="text-sm font-medium underline underline-offset-4">
              Open inbox
            </Link>
          </div>
          {recentMessages.length === 0 ? (
            <p className="mt-4 text-secondary">
              No contact messages yet. They land here from the public footer form.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {recentMessages.map((message) => (
                <li key={message.id} className="flex items-center gap-3 py-3">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{message.name}</span>
                    <span className="block truncate text-sm text-secondary">{message.email}</span>
                  </span>
                  {!message.read && (
                    <span className="rounded-full bg-accent-warm px-3 py-1 text-xs font-bold text-ink">New</span>
                  )}
                  <span className="whitespace-nowrap text-xs text-muted">
                    {message.createdAt.toLocaleDateString("en-GB")}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="mt-6 rounded-3xl border border-line bg-white p-5 sm:p-7" aria-label="Techstack">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Wrench className="size-5 text-muted" aria-hidden="true" /> Techstack
          </h2>
          <Link href="/dashboard/techstack" className="text-sm font-medium underline underline-offset-4">
            Manage skills
          </Link>
        </div>
        {techGroups.size === 0 ? (
          <p className="mt-4 text-secondary">No published skills yet.</p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[...techGroups.entries()].map(([group, labels]) => (
              <div key={group} className="rounded-2xl bg-subtle p-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                  {group} ({labels.length})
                </p>
                <p className="mt-2 flex flex-wrap gap-1.5">
                  {labels.map((label) => (
                    <span key={label} className="rounded-full bg-white px-2.5 py-1 text-xs font-medium">
                      {label}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
