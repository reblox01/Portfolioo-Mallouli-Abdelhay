import { getLocale, getTranslations } from "next-intl/server";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon, Layers01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/atoms/Container";
import { ProjectShowcaseCard } from "@/components/molecules/ProjectShowcaseCard";
import { ScrambleText } from "@/components/atoms/ScrambleText";
import { Link } from "@/i18n/navigation";
import { getPublicFeaturedProjects, getPublicProjects } from "@/lib/content-db";

/**
 * Work gallery wall. Recordmee masonry of real website surfaces on a
 * Refs style dark stage, Lummi bold headline treatment, Component
 * Gallery museum labels on every tile. Hero above stays untouched;
 * this section is the first scene after it.
 *
 * Varied spans and tile heights keep the wall from reading as a plain
 * card grid: wide, narrow, narrow, wide, with heights stepping down
 * and back up like a gallery hang.
 */
const SPANS = [
  "sm:col-span-7 lg:col-span-8 [--tile:clamp(15rem,72vw,21rem)] lg:[--tile:26rem]",
  "sm:col-span-7 lg:col-span-6 [--tile:clamp(15rem,72vw,21rem)] lg:[--tile:20rem] lg:mt-14",
  "sm:col-span-7 lg:col-span-6 [--tile:clamp(15rem,72vw,21rem)] lg:[--tile:20rem]",
  "sm:col-span-7 lg:col-span-8 [--tile:clamp(15rem,72vw,21rem)] lg:[--tile:26rem] lg:-mt-14",
] as const;

const SIZES = [
  "(min-width: 1024px) 58vw, (min-width: 640px) 50vw, 100vw",
  "(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw",
  "(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw",
  "(min-width: 1024px) 58vw, (min-width: 640px) 50vw, 100vw",
] as const;

export async function ProjectShowcase() {
  const locale = await getLocale();
  const t = await getTranslations("showcase");
  const featured = await getPublicFeaturedProjects(locale);
  const allProjects = await getPublicProjects(locale);
  const categories = [...new Set(featured.flatMap((p) => p.categories))].slice(0, 6);

  return (
    <section id="work" className="relative overflow-hidden bg-surface-dark text-white">
      {/* Grid paper, Component Gallery style, on the dark stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55] [background-image:linear-gradient(#ffffff0d_1px,transparent_1px),linear-gradient(90deg,#ffffff0d_1px,transparent_1px)] [background-size:56px_56px]"
      />
      {/* Cyan stage glow, existing accent only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] max-w-none -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
      />
      <Container className="relative z-10 py-section-sm md:py-section">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2 font-mono text-micro tracking-[0.25em] text-primary uppercase">
              <HugeiconsIcon icon={Layers01Icon} size={15} strokeWidth={1.8} aria-hidden="true" />
              {t("kicker")} · SCENE 01
            </p>
            <h2
              data-gsap="split"
              className="mt-3 text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] font-extrabold tracking-[-0.04em] lowercase"
            >
              {t("bold")}
            </h2>
            <p className="mt-4 max-w-xl text-body leading-relaxed text-white/70">
              {t("sub")}
            </p>
          </div>
          <div className="flex max-w-sm flex-wrap gap-2">
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-white/20 px-3 py-1.5 font-mono text-micro text-white/75"
              >
                {category}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-14 lg:gap-6">
          {featured.slice(0, 4).map((project, index) => (
            <div
              key={project.slug}
              className={
                featured.length === 1
                  ? "col-span-1 sm:col-span-14 [--tile:clamp(18rem,55vw,32rem)]"
                  : SPANS[index % SPANS.length]
              }
            >
              <ProjectShowcaseCard
                project={project}
                index={index}
                sizes={featured.length === 1 ? "(min-width: 1024px) 90vw, 100vw" : SIZES[index % SIZES.length]}
              />
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
          <p className="font-mono text-micro tracking-widest text-white/50 uppercase">
            {t("heading")} · {allProjects.length}
          </p>
          <Link
            prefetch={false}
            href="/projects"
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-ink transition-transform duration-200 motion-safe:hover:-translate-y-0.5 max-sm:w-full max-sm:justify-center"
          >
            <ScrambleText text={t("viewAll", { count: allProjects.length })} />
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
