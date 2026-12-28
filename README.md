# Sohail Koutari - Portfolio

Personal portfolio of Sohail Koutari, cybersecurity engineer in Casablanca,
Morocco, building secure AI agent systems and full-stack products.

- Website: https://sohailkoutari.com
- GitHub: https://github.com/reblox01
- LinkedIn: https://www.linkedin.com/in/sohail-koutari

Based on the portfolio template by Abdelhay Mallouli, forked with thanks.
Design and layout are his; all content, projects and the admin dashboard
are Sohail's.

## Stack

- Next.js 16, React 19, TypeScript, Tailwind CSS 4, framer-motion
- next-intl, bilingual English and German (`/` and `/de`)
- Admin dashboard at `/dashboard` with Clerk auth and Prisma + PostgreSQL

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The public site renders from built-in seed
content when no database is configured, so it works with zero env vars.

## Admin dashboard setup

The dashboard manages projects, experience, education, certifications,
techstack/skills, contact info, admin profile, site settings and page SEO,
plus a contact messages inbox and visitor counts. It copies the control
model of Sohail's current portfolio admin.

1. Database: Neon project `sohail-portfolio-v2` (Postgres 17,
   aws-eu-central-1), database `sohail_portfolio`. Copy the pooled and
   direct connection strings from the Neon console into your env vars.
   Never commit them.
2. Auth: create a Clerk app at https://dashboard.clerk.com and copy the
   publishable and secret keys.
3. Copy `.env.example` to `.env.local` and fill in `DATABASE_URL` (pooled),
   `DIRECT_URL` (unpooled, for migrations), Clerk keys, `ADMIN_USER_ID`
   (your Clerk user id) and `ADMIN_EMAILS`. Only that user may open
   `/dashboard`; every dashboard page and every mutating action checks
   the guard server-side.
4. Create the tables and seed Sohail's content:

```bash
npx prisma migrate deploy
npm run db:seed
```

5. Sign in at `/sign-in`, then open `/dashboard`.

On Vercel, set the same env vars in the project settings (Neon console to
Vercel env vars, never through chat or git), then run the migration and
seed once against the Neon database.

When `DATABASE_URL` is set, public pages read published content from the
database and revalidate after admin changes. Drafts stay hidden, deletions
disappear from the public site immediately, and the seed only fills empty
tables on first setup, so re-running it never resurrects deleted records. When the database or Clerk env is absent, the
public site falls back to the built-in Sohail content and `/dashboard`
shows a setup-needed page instead of crashing.

Not copied from the old admin, on purpose: AI settings, chat, SMTP config,
integrations marketplace and notifications. They were unused surface area;
the contact inbox and visitor counts cover the useful parts.

## Checks

```bash
npm run lint
npm run build
```
