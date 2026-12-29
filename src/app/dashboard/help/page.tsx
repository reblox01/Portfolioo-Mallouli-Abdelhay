import Link from "next/link";

export const dynamic = "force-dynamic";

const TOPICS: { title: string; body: string[] }[] = [
  {
    title: "Publishing workflow",
    body: [
      "Every content section works the same way: New creates a record, Edit changes it, the eye button flips published and draft, Delete asks for confirmation first.",
      "Published records appear on the public site immediately after saving. Drafts are hidden everywhere, including their detail page, which returns 404 while drafted.",
      "Sort order controls display order, lower numbers first. Featured projects join the home page showcase.",
      "Deleting is permanent. The seed only fills empty tables, so a deleted record never comes back on redeploy.",
    ],
  },
  {
    title: "English and French",
    body: [
      "Forms pair every English field with its French twin. Fill English first, then mirror it in French.",
      "If a French field is left empty, the public French page falls back to the English text instead of showing a blank.",
    ],
  },
  {
    title: "Image upload and hosting",
    body: [
      "Project covers and your profile photo have an upload field: drop an image, click to pick one, or paste a URL or local /public path.",
      "Uploads are hosted on Vercel Blob and need BLOB_READ_WRITE_TOKEN in the project environment. Without it the field explains the setup and URL paste keeps working.",
      "Allowed formats: PNG, JPEG, WebP, GIF and AVIF, up to 8 MB. SVG upload is blocked on purpose, use a local path for vector artwork.",
      "Replace uploads the new image then removes the old blob. Remove clears the field and deletes the blob. Saving the form is what publishes the change.",
    ],
  },
  {
    title: "Messages and visitors",
    body: [
      "Footer contact form submissions land in Messages. Mark them read, reply from your own mailbox with the Reply button, or delete them. Nothing is emailed from the dashboard.",
      "Visitors are counted with path and locale only, no personal data. The overview chart shows the last 30 days from those records.",
    ],
  },
  {
    title: "Access and safety",
    body: [
      "Signing in with Clerk is not enough: the account must match ADMIN_USER_ID or an email in ADMIN_EMAILS, and every save, delete, bulk action and upload rechecks that guard on the server.",
      "Keep sign-ups locked in Clerk once your account exists, and keep the admin email list to yourself only.",
    ],
  },
];

export default function HelpPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Help</h1>
      <p className="mt-2 max-w-2xl leading-relaxed text-secondary">
        How this dashboard controls the public site. Everything described
        here is wired and working, no placeholder panels.
      </p>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {TOPICS.map((topic) => (
          <section
            key={topic.title}
            className="rounded-3xl border border-line bg-white p-5 sm:p-7"
          >
            <h2 className="text-lg font-semibold">{topic.title}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-secondary">
              {topic.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
        <section className="rounded-3xl bg-surface-dark p-5 text-white sm:p-7">
          <h2 className="text-lg font-semibold">Quick links</h2>
          <ul className="mt-3 space-y-2 text-white/80">
            <li><Link href="/dashboard/projects/new" className="underline underline-offset-4 hover:text-white">Create a project</Link></li>
            <li><Link href="/dashboard/profile" className="underline underline-offset-4 hover:text-white">Update profile photo</Link></li>
            <li><Link href="/dashboard/messages?filter=unread" className="underline underline-offset-4 hover:text-white">Unread messages</Link></li>
            <li><Link href="/" className="underline underline-offset-4 hover:text-white">View public site</Link></li>
            <li><Link href="/fr" className="underline underline-offset-4 hover:text-white">View French site</Link></li>
          </ul>
        </section>
      </div>
    </>
  );
}
