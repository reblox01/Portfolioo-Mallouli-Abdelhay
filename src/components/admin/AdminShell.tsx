import Link from "next/link";
import {
  Award, BarChart3, Briefcase, FolderGit2, GraduationCap, Inbox,
  LayoutDashboard, Mail, Search, Settings, ShieldCheck, User, Wrench,
} from "lucide-react";
import { ADMIN_SECTIONS, SINGLETON_SECTIONS } from "@/lib/admin-sections";

const ICONS: Record<string, typeof FolderGit2> = {
  projects: FolderGit2, experience: Briefcase, education: GraduationCap,
  certifications: Award, techstack: Wrench, seo: Search,
  contact: Mail, profile: User, settings: Settings,
};

export function AdminShell({
  children, email, active,
}: {
  children: React.ReactNode; email: string | null; active?: string;
}) {
  const link = (slug: string, title: string) => {
    const Icon = ICONS[slug] ?? LayoutDashboard;
    const isActive = active === slug;
    return (
      <Link
        key={slug}
        href={`/dashboard/${slug}`}
        className={`flex min-h-11 items-center gap-2.5 rounded-xl px-3 text-sm transition-colors ${
          isActive ? "bg-primary font-semibold text-ink" : "text-white/75 hover:bg-white/10 hover:text-white"
        }`}
      >
        <Icon className="size-4 shrink-0" aria-hidden="true" />
        {title}
      </Link>
    );
  };
  return (
    <div className="min-h-screen bg-canvas text-ink lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="bg-surface-dark p-4 text-white lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:p-5">
        <Link href="/dashboard" className="flex items-center gap-2.5 px-1 py-2">
          <span className="grid size-9 place-items-center rounded-lg bg-primary font-extrabold text-ink">SK</span>
          <span className="min-w-0">
            <span className="block truncate font-semibold">Sohail Koutari</span>
            <span className="block truncate text-xs text-white/60">{email ?? "Admin"}</span>
          </span>
        </Link>
        <nav aria-label="Dashboard" className="mt-4 flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          <Link
            href="/dashboard"
            className={`flex min-h-11 shrink-0 items-center gap-2.5 rounded-xl px-3 text-sm ${
              !active ? "bg-primary font-semibold text-ink" : "text-white/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            <LayoutDashboard className="size-4" aria-hidden="true" /> Overview
          </Link>
          {ADMIN_SECTIONS.map((section) => link(section.slug, section.title))}
          <Link
            href="/dashboard/messages"
            className={`flex min-h-11 shrink-0 items-center gap-2.5 rounded-xl px-3 text-sm ${
              active === "messages" ? "bg-primary font-semibold text-ink" : "text-white/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Inbox className="size-4" aria-hidden="true" /> Messages
          </Link>
          {SINGLETON_SECTIONS.map((section) => link(section.slug, section.title))}
        </nav>
        <p className="mt-6 hidden items-center gap-2 px-2 text-xs text-white/50 lg:flex">
          <ShieldCheck className="size-4" aria-hidden="true" />
          Guarded by ADMIN_USER_ID / ADMIN_EMAILS
        </p>
        <p className="mt-2 hidden items-center gap-2 px-2 text-xs text-white/50 lg:flex">
          <BarChart3 className="size-4" aria-hidden="true" />
          <Link href="/" className="underline underline-offset-4 hover:text-white">View public site</Link>
        </p>
      </aside>
      <main className="mx-auto w-full max-w-5xl p-4 sm:p-6 lg:p-10">{children}</main>
    </div>
  );
}

export function SetupNeeded({ missing }: { missing: string[] }) {
  return (
    <main className="grid min-h-screen place-items-center bg-canvas p-4 text-ink">
      <div className="w-full max-w-xl rounded-3xl bg-surface-dark p-6 text-white sm:p-10">
        <span className="grid size-11 place-items-center rounded-xl bg-primary font-extrabold text-ink">SK</span>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight">Admin dashboard setup needed</h1>
        <p className="mt-3 leading-relaxed text-white/75">
          The public site is running on built-in content. To enable the
          dashboard, set these environment variables, run the Prisma
          migration and seed, then sign in:
        </p>
        <ul className="mt-4 space-y-2">
          {missing.map((name) => (
            <li key={name} className="rounded-lg bg-white/10 px-3 py-2 font-mono text-sm">{name}</li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-white/60">
          See <span className="font-mono">.env.example</span> and the README
          admin section. Neon project: sohail-portfolio-v2.
        </p>
        <Link href="/" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-primary px-5 font-semibold text-ink">
          Back to public site
        </Link>
      </div>
    </main>
  );
}

export function Unauthorised() {
  return (
    <main className="grid min-h-screen place-items-center bg-canvas p-4 text-ink">
      <div className="w-full max-w-xl rounded-3xl bg-surface-dark p-6 text-white sm:p-10">
        <span className="grid size-11 place-items-center rounded-xl bg-primary font-extrabold text-ink">SK</span>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight">Admin access only</h1>
        <p className="mt-3 leading-relaxed text-white/75">
          This dashboard belongs to Sohail Koutari. Signing in is not
          enough: the account must match the configured admin user or email.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/sign-in" className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 font-semibold text-ink">
            Sign in
          </Link>
          <Link href="/" className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-white">
            Back to public site
          </Link>
        </div>
      </div>
    </main>
  );
}
