import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { getTranslations } from "next-intl/server";
import type { Project } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ProjectCover } from "./ProjectCover";
import { ScrambleText } from "@/components/atoms/ScrambleText";

/**
 * Gallery tile, Recordmee wall meets Component Gallery museum label:
 * browser chrome with the real URL on top, the real cover as artwork,
 * then an editorial label card (serif title, italic descriptor,
 * description, category and year chips). Awesmos card-arc lift and a
 * sticker-peel corner on hover. Cover honesty is unchanged: real
 * screenshots where they exist, generated covers stay generated.
 */
export async function ProjectShowcaseCard({
  project,
  className,
  sizes,
  index = 0,
}: {
  project: Project;
  className?: string;
  sizes: string;
  index?: number;
}) {
  const t = await getTranslations("showcase");
  const status = await getTranslations("caseStudy");
  const scene = String(index + 1).padStart(2, "0");

  return (
    <Link
      prefetch={false}
      data-gsap="reveal"
      href={`/projects/${project.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#111110] text-white shadow-2xl transition-transform duration-300 ease-out [transform-origin:50%_110%] motion-safe:hover:-translate-y-2 motion-safe:hover:rotate-[-0.6deg] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
        className,
      )}
    >
      {/* Sticker peel corner, Awesmos style */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 z-20 size-0 bg-[linear-gradient(225deg,transparent_49%,#ffffff2e_50%,#f0efec_52%)] transition-all duration-300 group-hover:size-14"
      />
      {/* Browser chrome with the real address */}
      <span className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
        <span className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/25" />
          <span className="size-2.5 rounded-full bg-white/25" />
          <span className="size-2.5 rounded-full bg-primary" />
        </span>
        <span className="truncate font-mono text-micro text-white/55">
          {project.url ?? project.slug}
        </span>
        <span className="ml-auto shrink-0 font-mono text-micro tracking-widest text-primary">
          SCENE {scene}
        </span>
      </span>

      <span className="relative block h-[var(--tile)] overflow-hidden bg-surface-dark [content-visibility:auto]">
        <span className="absolute inset-0 block transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]">
          <ProjectCover project={project} sizes={sizes} format="showcase" />
        </span>
        {project.status === "In Development" && (
          <span className="absolute bottom-3 left-3 rounded-full border border-white/25 bg-black/85 px-3 py-1.5 text-xs text-white">
            {status("development")}
          </span>
        )}
      </span>

      {/* Museum label */}
      <span className="flex flex-1 flex-col bg-[#f4f2ec] p-5 text-ink sm:p-6">
        <span className="flex items-start justify-between gap-4">
          <span className="text-2xl leading-tight font-medium tracking-tight [font-family:Georgia,'Times_New_Roman',serif] [overflow-wrap:anywhere]">
            {project.title}
          </span>
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-200 group-hover:bg-primary">
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={18} strokeWidth={1.8} aria-hidden="true" />
          </span>
        </span>
        <span className="mt-1 text-meta text-secondary italic [font-family:Georgia,'Times_New_Roman',serif]">
          {project.categories.join(", ")}
        </span>
        <span className="mt-2.5 line-clamp-2 max-w-md text-body leading-relaxed opacity-85">
          {project.tagline}
        </span>
        <span className="mt-4 flex flex-wrap items-center gap-2 pt-1">
          <span className="rounded-full border border-line-strong px-2.5 py-1 font-mono text-micro">
            {project.year}
          </span>
          {project.status && (
            <span className="rounded-full border border-line-strong px-2.5 py-1 font-mono text-micro">
              {project.status}
            </span>
          )}
          <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-micro text-white">
            design.md
          </span>
          <span className="ml-auto text-meta font-semibold">
            <ScrambleText text={t("viewProject")} />
          </span>
        </span>
      </span>
    </Link>
  );
}
