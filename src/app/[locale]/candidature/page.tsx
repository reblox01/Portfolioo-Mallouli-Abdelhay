import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, Download } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/pageMetadata";
import { routing } from "@/i18n/routing";
import { PageShell } from "@/components/layout/PageShell";
import { PageHeader } from "@/components/atoms/Container";
import { ButtonLink } from "@/components/atoms/Button";
import { Reveal } from "@/components/motion/Reveal";
import { CopyEmail } from "@/components/molecules/CopyEmail";
import { LANGUAGES } from "@/data/career";
import {
  getPublicExperience,
  getPublicPageSeo,
  getPublicProfile,
} from "@/lib/content-db";

// Public content can come from the admin DB, so render per request.
// Without a DB this still renders the built-in Sohail content.
export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "candidature" });
  const seo = await getPublicPageSeo("/candidature", locale);

  // Shared directly with employers. Keep crawlers able to read the noindex directive.
  return {
    ...pageMetadata(
      "/candidature",
      locale,
      seo?.title || t("metaTitle"),
      seo?.description || t("metaDescription"),
    ),
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  };
}

/**
 * /candidature — application pitch.
 *
 * A single reading column rather than the earlier split-screen: a recruiter
 * scanning this wants one uninterrupted line of argument, and a pinned
 * portrait alongside it competes for attention without adding information.
 */
export default async function CandidaturePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("candidature");
  const tCareer = await getTranslations("career");
  const pitch = t.raw("pitch") as string[];
  const [profile, experience] = await Promise.all([
    getPublicProfile(locale),
    getPublicExperience(locale),
  ]);

  return (
    <PageShell>
      <PageHeader width="reading" className="pt-24 sm:pt-28 md:pt-32">
        <Reveal>
          <Link
            href="/"
            className="group inline-flex min-h-11 items-center gap-2 text-sm text-secondary transition-colors hover:text-ink"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span className="link-underline">{t("back")}</span>
          </Link>
        </Reveal>

        {/* Header */}
        <Reveal delay={0.05}>
          <h1 data-gsap="split" className="mt-6 text-balance text-[clamp(1.75rem,8.75vw,2rem)] font-medium leading-[1.1] tracking-[-0.035em] text-ink sm:text-display-lg">
            {t("headline")}
          </h1>

          <p className="mt-6 text-pretty text-body leading-[1.7] sm:text-lead text-secondary">
            {t("intro")}
          </p>
        </Reveal>

        {/* Actions */}
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={profile.contact.resumeHref} size="lg" className="max-[360px]:pr-3 max-[360px]:text-sm">
              <Download className="h-4 w-4" aria-hidden="true" />
              {t("downloadResume")}
            </ButtonLink>
          </div>
        </Reveal>

        {/* Pitch */}
        <Reveal delay={0.15}>
          <section className="mt-12 border-t border-line pt-7 md:mt-16 md:pt-10">
            <h2 data-gsap="split" className="content-title">{t("whatIBring")}</h2>
            <ul className="mt-5 space-y-5">
              {pitch.map((point) => (
                <li
                  key={point}
                  className="flex gap-4 text-pretty text-body leading-[1.7] sm:text-lead text-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.8125rem] h-px w-4 shrink-0 bg-line-strong"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* Experience */}
        <Reveal delay={0.2}>
          <section className="mt-12 border-t border-line pt-7 md:mt-16 md:pt-10">
            <h2 data-gsap="split" className="content-title">{t("experience")}</h2>

            <ol className="mt-5 space-y-10">
              {experience.map((job) => (
                  <li key={job.key}>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <h3 className="text-lead font-medium text-ink">
                        {job.role}
                      </h3>
                      <span className="shrink-0 font-mono text-xs text-muted">
                        {job.period}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-secondary">
                      {[job.company, job.location].filter(Boolean).join(" · ")}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {job.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="flex gap-3 text-pretty text-body leading-[1.65] text-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.6875rem] h-px w-3 shrink-0 bg-line-strong"
                          />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
            </ol>
          </section>
        </Reveal>

        {/* Languages */}
        <Reveal delay={0.25}>
          <section className="mt-12 border-t border-line pt-7 md:mt-16 md:pt-10">
            <h2 data-gsap="split" className="content-title">{t("languages")}</h2>
            <ul className="mt-8">
              {LANGUAGES.map((lang) => (
                <li
                  key={lang.id}
                  className="flex items-baseline justify-between gap-4 border-b border-line py-4 last:border-b-0"
                >
                  <span className="text-body text-ink">
                    {tCareer(`languages.${lang.id}.name`)}
                  </span>
                  <span className="text-right text-sm text-muted">
                    {tCareer(`languages.${lang.id}.level`)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* Close */}
        <Reveal delay={0.3}>
          <section className="mt-12 border-t border-line pt-7 md:mt-16 md:pt-10">
            <h2 data-gsap="split" className="content-title text-ink">
              {t("close")}
            </h2>
            <p className="mt-3 text-pretty text-body leading-[1.7] text-secondary">
              {t("availability", {
                modes: t("modes").toLowerCase(),
              })}
            </p>
            <div className="mt-7">
              <CopyEmail email={profile.contact.email} />
            </div>
          </section>
        </Reveal>
      </PageHeader>
    </PageShell>
  );
}
