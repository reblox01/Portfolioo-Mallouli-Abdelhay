import type { Metadata } from "next";
import { getPublicPageSeo, getPublicProjects } from "@/lib/content-db";
import { ProjectGrid } from "@/components/organisms/ProjectGrid";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageShell } from "@/components/layout/PageShell";
import { PageHeader } from "@/components/atoms/Container";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/pageMetadata";
import { SITE } from "@/data/content";
import { localisedPath, routing } from "@/i18n/routing";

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
  const t = await getTranslations({ locale, namespace: "projects" });
  const seo = await getPublicPageSeo("/projects", locale);

  return pageMetadata(
    "/projects",
    locale,
    seo?.title || t("metaTitle"),
    seo?.description || t("metaDescription"),
  );
}

/** /projects — searchable archive. */
export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("projects");
  const publicProjects = await getPublicProjects(locale);
  const projects = publicProjects.map((project) => ({
    slug: project.slug, title: project.title, url: project.url,
    year: project.year, tagline: project.tagline, status: project.status,
    categories: project.categories, stack: project.stack,
    stackExtras: project.stackExtras, poster: project.poster,
    cover: project.cover ?? project.gallery?.[0],
    categoryLabels: project.categories as string[],
  }));

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: t("title"),
            itemListElement: projects.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: project.title,
              url: SITE.url + localisedPath("/projects/" + project.slug, locale),
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <PageHeader className="pt-20 sm:pt-24 md:pt-28">
        <Link prefetch={false} href="/#work" className="group inline-flex min-h-11 items-center gap-2 text-meta text-ink">
          <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden="true" />
          <span className="link-underline">{t("back")}</span>
        </Link>
        <ProjectGrid projects={projects} />
      </PageHeader>
    </PageShell>
  );
}
