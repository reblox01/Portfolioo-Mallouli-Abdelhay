import { getLocale, getTranslations } from "next-intl/server";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon, Layers01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/atoms/Container";
import { ProjectGallery } from "@/components/molecules/ProjectGallery";
import { ScrambleText } from "@/components/atoms/ScrambleText";
import { Link } from "@/i18n/navigation";
import { getPublicProjects } from "@/lib/content-db";

/**
 * Work scenes. Refs cinematic dark stage, giant outlined titles,
 * real covers as artwork, sticky filter and scene progress.
 * Featured projects lead, the rest follow, all filterable.
 */
export async function ProjectShowcase() {
  const locale = await getLocale();
  const t = await getTranslations("showcase");
  const status = await getTranslations("caseStudy");
  const projects = await getPublicProjects(locale);
  const ordered = [
    ...projects.filter((p) => p.featured),
    ...projects.filter((p) => !p.featured),
  ];

  return (
    <section id="work" className="relative overflow-hidden bg-surface-dark text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55] [background-image:linear-gradient(#ffffff0d_1px,transparent_1px),linear-gradient(90deg,#ffffff0d_1px,transparent_1px)] [background-size:56px_56px]"
      />
      <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.16]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] max-w-none -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
      />
      <Container className="relative z-10 py-section-sm md:py-section">
        <div className="max-w-4xl">
          <p className="flex items-center gap-2 font-mono text-micro tracking-[0.25em] text-primary uppercase">
            <HugeiconsIcon icon={Layers01Icon} size={15} strokeWidth={1.8} aria-hidden="true" />
            {t("kicker")} · SCENE 01
          </p>
          <h2
            data-gsap="split"
            className="mt-3 text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.92] font-extrabold tracking-[-0.045em] lowercase"
          >
            {t("bold")}
          </h2>
          <p className="mt-4 max-w-xl text-body leading-relaxed text-white/70">
            {t("sub")}
          </p>
        </div>

        <ProjectGallery
          projects={ordered}
          labels={{
            all: t("all"),
            filterLabel: t("filterLabel"),
            viewProject: t("viewProject"),
            development: status("development"),
            scene: t("scene"),
            empty: t("empty"),
          }}
        />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
          <p className="font-mono text-micro tracking-widest text-white/50 uppercase">
            {t("heading")} · {projects.length}
          </p>
          <Link
            prefetch={false}
            href="/projects"
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-ink transition-transform duration-200 motion-safe:hover:-translate-y-0.5 max-sm:w-full max-sm:justify-center"
          >
            <ScrambleText text={t("viewAll", { count: projects.length })} />
            <HugeiconsIcon
              icon={ArrowUpRight01Icon}
              size={18}
              strokeWidth={2}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
