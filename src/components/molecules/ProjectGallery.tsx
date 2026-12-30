"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import type { Project } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { TECH_LABELS } from "@/lib/tech-labels";
import { cn } from "@/lib/utils";
import { ProjectCover } from "./ProjectCover";
import { ScrambleText } from "@/components/atoms/ScrambleText";

export interface ProjectGalleryLabels {
  all: string;
  filterLabel: string;
  viewProject: string;
  development: string;
  scene: string;
  empty: string;
}

/**
 * Powerful work scenes, his libraries combined: Refs cinematic stage,
 * Recordmee real surfaces, Component Gallery museum labels, Awesmos
 * card arc tilt, Hover scramble. Giant outlined title behind every
 * real cover, sticky filter + scene progress, alternating scenes.
 * Filter is real state over the DB/static projects passed in.
 */
export function ProjectGallery({
  projects,
  labels,
}: {
  projects: Project[];
  labels: ProjectGalleryLabels;
}) {
  const [filter, setFilter] = useState<string>("all");
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) =>
      p.categories.forEach((c) => counts.set(c, (counts.get(c) ?? 0) + 1)),
    );
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [projects]);

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((p) => p.categories.includes(filter as Project["categories"][number])),
    [filter, projects],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const scenes = root.querySelectorAll<HTMLElement>("[data-scene-index]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.sceneIndex ?? 0));
          }
        });
      },
      { rootMargin: "-38% 0px -45% 0px", threshold: 0 },
    );
    scenes.forEach((scene) => observer.observe(scene));
    window.dispatchEvent(new Event("resize"));
    return () => observer.disconnect();
  }, [filter]);

  const tilt = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
  };
  const untilt = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <div ref={rootRef}>
      {/* Sticky control bar: real filter + scene progress */}
      <div className="sticky top-24 z-30 mt-10 flex items-center gap-3 rounded-full border border-white/15 bg-black/70 p-2 shadow-2xl backdrop-blur-xl">
        <div
          role="group"
          aria-label={labels.filterLabel}
          className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <button
            type="button"
            onClick={() => { setFilter("all"); setActive(0); }}
            aria-pressed={filter === "all"}
            className={cn(
              "min-h-11 shrink-0 cursor-pointer rounded-full px-4 font-mono text-micro tracking-wide whitespace-nowrap transition-colors",
              filter === "all"
                ? "bg-primary font-bold text-ink"
                : "text-white/70 hover:bg-white/10 hover:text-white",
            )}
          >
            {labels.all} · {projects.length}
          </button>
          {categories.map(([category, count]) => (
            <button
              key={category}
              type="button"
              onClick={() => { setFilter(category); setActive(0); }}
              aria-pressed={filter === category}
              className={cn(
                "min-h-11 shrink-0 cursor-pointer rounded-full px-4 font-mono text-micro tracking-wide whitespace-nowrap transition-colors",
                filter === category
                  ? "bg-primary font-bold text-ink"
                  : "text-white/70 hover:bg-white/10 hover:text-white",
              )}
            >
              {category} · {count}
            </button>
          ))}
        </div>
        <div className="hidden shrink-0 items-center gap-3 pr-3 sm:flex" aria-live="polite">
          <span className="font-mono text-micro tracking-widest text-primary">
            {String(Math.min(active + 1, visible.length)).padStart(2, "0")} /{" "}
            {String(visible.length).padStart(2, "0")}
          </span>
          <span className="h-1 w-20 overflow-hidden rounded-full bg-white/15">
            <span
              className="block h-full rounded-full bg-primary transition-[width] duration-500"
              style={{
                width: `${visible.length ? ((active + 1) / visible.length) * 100 : 0}%`,
              }}
            />
          </span>
        </div>
      </div>

      {visible.length === 0 && (
        <p className="py-20 text-center text-white/60">{labels.empty}</p>
      )}

      <div>
        {visible.map((project, index) => {
          const flip = index % 2 === 1;
          const scene = String(index + 1).padStart(2, "0");
          return (
            <article
              key={`${filter}-${project.slug}`}
              data-scene-index={index}
              className="scene-enter group relative border-b border-white/10 py-14 last:border-b-0 md:py-20"
              style={{ animationDelay: `${Math.min(index, 4) * 70}ms` }}
            >
              {/* Giant outlined title behind the artwork */}
              <span
                aria-hidden="true"
                data-gsap="scene-title"
                className={cn(
                  "pointer-events-none absolute top-2 z-0 max-w-full truncate text-[19vw] leading-none font-extrabold tracking-[-0.05em] whitespace-nowrap text-transparent uppercase select-none lg:text-[11.5rem]",
                  flip ? "right-0" : "left-0",
                )}
                style={{ WebkitTextStroke: "1.5px rgb(255 255 255 / 0.16)" }}
              >
                {project.title}
              </span>

              <div className="relative z-10 grid items-center gap-8 pt-16 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pt-24">
                <div className={cn("lg:col-span-4", flip && "lg:order-2")}>
                  <p className="font-mono text-micro tracking-[0.3em] text-primary uppercase">
                    {labels.scene} {scene} · {project.year}
                    {project.status ? ` · ${project.status}` : ""}
                  </p>
                  <h3 className="mt-3 text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.95] font-extrabold tracking-[-0.04em] [overflow-wrap:anywhere]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-meta text-white/60 italic [font-family:Georgia,'Times_New_Roman',serif]">
                    {project.categories.join(", ")}
                  </p>
                  <p className="mt-4 max-w-md text-body leading-relaxed text-white/75">
                    {project.tagline}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {[
                      ...project.stack.slice(0, 4).map((key) => TECH_LABELS[key] ?? key),
                      ...(project.stackExtras ?? []).slice(0, 2),
                    ].map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/20 px-3 py-1.5 font-mono text-micro text-white/75 transition-colors group-hover:border-primary/60"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div aria-hidden="true" className="mt-6 flex overflow-hidden rounded-full border border-white/15">
                    {["#062a33", "#0a5a6e", "#00d4ff", "#7ce7ff", "#f4f2ec"].map((swatch) => (
                      <span key={swatch} className="h-2.5 flex-1" style={{ backgroundColor: swatch }} />
                    ))}
                  </div>
                  <Link
                    prefetch={false}
                    href={`/projects/${project.slug}`}
                    className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-ink transition-all duration-200 motion-safe:hover:-translate-y-0.5 hover:bg-primary"
                  >
                    <ScrambleText text={labels.viewProject} />
                    <HugeiconsIcon icon={ArrowUpRight01Icon} size={18} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>

                <div className={cn("lg:col-span-8", flip && "lg:order-1")}>
                  <Link
                    prefetch={false}
                    href={`/projects/${project.slug}`}
                    aria-label={`${labels.viewProject}: ${project.title}`}
                    onPointerMove={tilt}
                    onPointerLeave={untilt}
                    className="relative block overflow-hidden rounded-3xl border border-white/15 bg-[#111110] shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9)] transition-transform duration-300 ease-out [transform:perspective(1100px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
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
                        {labels.scene} {scene}
                      </span>
                    </span>
                    <span className="relative block aspect-[16/10] overflow-hidden bg-surface-dark sm:aspect-[16/9]">
                      <span className="absolute inset-0 block transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035]">
                        <ProjectCover
                          project={project}
                          sizes="(min-width: 1024px) 62vw, 100vw"
                          format="showcase"
                          eager={index === 0}
                        />
                      </span>
                      {project.status === "In Development" && (
                        <span className="absolute bottom-3 left-3 rounded-full border border-white/25 bg-black/85 px-3 py-1.5 text-xs text-white">
                          {labels.development}
                        </span>
                      )}
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
