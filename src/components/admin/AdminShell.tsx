"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignOutButton } from "@clerk/nextjs";
import {
  Award, Briefcase, CircleHelp, ExternalLink, FolderGit2, GraduationCap,
  Inbox, LayoutDashboard, LogOut, Mail, Menu, Plus, Search, Settings,
  ShieldCheck, User, Wrench, X,
} from "lucide-react";
import { ADMIN_SECTIONS, SINGLETON_SECTIONS } from "@/lib/admin-sections";

/**
 * Dashboard shell modelled on Sohail's current portfolio admin: inset
 * dark sidebar with grouped navigation, site header actions, admin
 * identity and sign out at the foot, drawer on mobile.
 */

const ICONS: Record<string, typeof FolderGit2> = {
  projects: FolderGit2, experience: Briefcase, education: GraduationCap,
  certifications: Award, techstack: Wrench, seo: Search,
  contact: Mail, profile: User, settings: Settings,
};

export function AdminShell({
  children, email, unread = 0,
}: {
  children: React.ReactNode;
  email: string | null;
  unread?: number;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/dashboard"
      ? pathname === "/dashboard"
      : pathname === href || pathname.startsWith(href + "/");

  const navLink = (href: string, title: string, Icon: typeof FolderGit2, badge?: number) => (
    <Link
      key={href}
      href={href}
      onClick={() => setOpen(false)}
      aria-current={isActive(href) ? "page" : undefined}
      className={
        "flex min-h-11 items-center gap-2.5 rounded-xl px-3 text-sm transition-colors " +
        (isActive(href)
          ? "bg-primary font-semibold text-ink"
          : "text-white/75 hover:bg-white/10 hover:text-white")
      }
    >
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      <span className="flex-1 truncate">{title}</span>
      {badge !== undefined && badge > 0 && (
        <span className="rounded-full bg-accent-warm px-2 py-0.5 text-xs font-bold text-ink">
          {badge}
        </span>
      )}
    </Link>
  );

  const groupLabel = (label: string) => (
    <p className="px-3 pb-1.5 pt-5 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-white/40">
      {label}
    </p>
  );

  const sidebar = (
    <div className="flex h-full flex-col overflow-y-auto p-4 lg:p-5">
      <Link href="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2.5 px-1 py-1">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary font-extrabold text-ink">SK</span>
        <span className="min-w-0">
          <span className="block truncate font-semibold text-white">Sohail Koutari</span>
          <span className="block truncate text-xs text-white/60">{email ?? "Admin"}</span>
        </span>
      </Link>

      <nav aria-label="Dashboard" className="mt-2 flex flex-col">
        {groupLabel("Overview")}
        {navLink("/dashboard", "Dashboard", LayoutDashboard)}
        {groupLabel("Content")}
        {ADMIN_SECTIONS.map((section) =>
          navLink("/dashboard/" + section.slug, section.title, ICONS[section.slug] ?? LayoutDashboard),
        )}
        {groupLabel("Site")}
        {SINGLETON_SECTIONS.map((section) =>
          navLink("/dashboard/" + section.slug, section.title, ICONS[section.slug] ?? Settings),
        )}
        {groupLabel("Inbox")}
        {navLink("/dashboard/messages", "Messages", Inbox, unread)}
        {groupLabel("Support")}
        {navLink("/dashboard/help", "Help", CircleHelp)}
      </nav>

      <div className="mt-auto space-y-1 pt-8">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5 rounded-xl px-3 text-sm text-white/75 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ExternalLink className="size-4" aria-hidden="true" /> View public site
        </Link>
        <SignOutButton redirectUrl="/">
          <button
            type="button"
            className="flex min-h-11 w-full items-center gap-2.5 rounded-xl px-3 text-left text-sm text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LogOut className="size-4" aria-hidden="true" /> Sign out
          </button>
        </SignOutButton>
        <p className="flex items-center gap-2 px-3 pt-3 text-xs leading-relaxed text-white/45">
          <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
          Guarded by ADMIN_USER_ID / ADMIN_EMAILS
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas text-ink lg:grid lg:grid-cols-[272px_1fr]">
      {/* Desktop inset sidebar */}
      <aside className="sticky top-0 hidden h-screen p-3 pr-0 lg:block">
        <div className="h-full overflow-hidden rounded-3xl bg-surface-dark shadow-subtle">
          {sidebar}
        </div>
      </aside>

      {/* Mobile topbar + drawer */}
      <header className="sticky top-0 z-40 flex items-center gap-3 bg-surface-dark px-4 py-3 text-white lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open dashboard menu"
          className="grid size-11 place-items-center rounded-xl bg-white/10"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
        <span className="grid size-9 place-items-center rounded-lg bg-primary font-extrabold text-ink">SK</span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold">Admin dashboard</span>
          <span className="block truncate text-xs text-white/60">{email ?? "Sohail Koutari"}</span>
        </span>
        {unread > 0 && (
          <Link
            href="/dashboard/messages"
            aria-label={unread + " unread messages"}
            className="relative grid size-11 place-items-center rounded-xl bg-white/10"
          >
            <Inbox className="size-5" aria-hidden="true" />
            <span className="absolute -right-1 -top-1 rounded-full bg-accent-warm px-1.5 text-[0.625rem] font-bold text-ink">
              {unread}
            </span>
          </Link>
        )}
      </header>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Dashboard menu">
          <button
            type="button"
            aria-label="Close dashboard menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/60"
          />
          <aside className="absolute inset-y-0 left-0 w-[84vw] max-w-xs bg-surface-dark shadow-lift">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close dashboard menu"
              className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-xl bg-white/10 text-white"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="min-w-0">
        <div className="mx-auto hidden w-full max-w-6xl items-center justify-between gap-3 px-6 pt-6 lg:flex lg:px-10">
          <p className="text-sm text-secondary">
            Portfolio admin. Published changes go live immediately, drafts stay hidden.
          </p>
          <div className="flex gap-2">
            <Link
              href="/dashboard/projects/new"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-semibold text-white"
            >
              <Plus className="size-4" aria-hidden="true" /> New project
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong bg-white px-4 text-sm font-medium"
            >
              <ExternalLink className="size-4" aria-hidden="true" /> View site
            </Link>
          </div>
        </div>
        <main className="mx-auto w-full max-w-6xl p-4 sm:p-6 lg:p-10 lg:pt-6">{children}</main>
      </div>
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
