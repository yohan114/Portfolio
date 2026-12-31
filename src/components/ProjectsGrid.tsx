"use client";

import Image from "next/image";
import { useState } from "react";
import { Building2, Code2, Cog, Images, Maximize2 } from "lucide-react";
import { ImageLightbox } from "@/components/ImageLightbox";
import {
  portfolioData,
  type MediaSlide,
  type ProjectFilter,
} from "@/data/portfolio";

function filterSlug(filter: ProjectFilter): string {
  return filter
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function ProjectsGrid() {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [lightboxState, setLightboxState] = useState<{
    slides: MediaSlide[];
    index: number;
    contextLabel: string;
  } | null>(null);

  const filteredItems =
    activeFilter === "All"
      ? projects.items
      : projects.items.filter((item) => item.category === activeFilter);

  const countForFilter = (filter: ProjectFilter) =>
    filter === "All"
      ? projects.items.length
      : projects.items.filter((item) => item.category === filter).length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-b border-border/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              {projects.sectionCode}
            </p>
            <h2
              id="projects-heading"
              className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              {projects.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {projects.subtitle}
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="group"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-2"
          >
            {projects.filters.map((filter) => {
              const isActive = activeFilter === filter;
              const count = countForFilter(filter);

              return (
                <button
                  key={filter}
                  type="button"
                  id={`project-filter-${filterSlug(filter)}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`tabular-nums-mono text-[11px] ${
                      isActive
                        ? "text-primary-foreground/80"
                        : "text-muted-foreground"
                    }`}
                  >
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Filter Status Line */}
        <div className="mt-8 flex items-center justify-between border-b border-border/70 pb-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          <span>FILTER: {activeFilter}</span>
          <span className="tabular-nums-mono">
            SHOWING {filteredItems.length} OF {projects.items.length} PROJECTS
          </span>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {filteredItems.map((project) => {
            const isSoftware = project.category === "Software & ERP";
            const CategoryIcon = isSoftware ? Code2 : Cog;
            const gallery = project.gallery ?? [];
            const cover = gallery[0];

            return (
              <article
                key={project.id}
                id={`project-card-${project.id}`}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card/95 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/55 hover:shadow-md"
              >
                {/* Hover top accent hairline */}
                <div
                  aria-hidden="true"
                  className="h-0.5 w-full bg-transparent transition-colors duration-200 group-hover:bg-primary"
                />

                {/* Verified Sanitized Visual Preview */}
                {cover && (
                  <div className="border-b border-border bg-secondary/50">
                    <button
                      type="button"
                      id={`project-preview-${project.id}`}
                      onClick={() =>
                        setLightboxState({
                          slides: gallery,
                          index: 0,
                          contextLabel: `${project.code} // ${project.organization}`,
                        })
                      }
                      aria-label={`Inspect visuals for ${project.title}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden p-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-md bg-background/80">
                        <Image
                          src={cover.src}
                          alt={cover.alt}
                          fill
                          sizes="(max-width: 768px) 92vw, 540px"
                          className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>

                      <span className="pointer-events-none absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded bg-black/80 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-xs">
                        {gallery.length > 1 ? (
                          <>
                            <Images className="size-3 text-amber-400" />
                            <span>{gallery.length} VIEWS &middot; INSPECT</span>
                          </>
                        ) : (
                          <>
                            <Maximize2 className="size-3 text-amber-400" />
                            <span>INSPECT</span>
                          </>
                        )}
                      </span>
                    </button>

                    {/* Quick Jump Slide Chips for Multi-Slide CAD/IoT Projects */}
                    {gallery.length > 1 && (
                      <div className="flex flex-wrap gap-1.5 border-t border-border/70 bg-card/70 px-4 py-2.5">
                        {gallery.map((slide, idx) => (
                          <button
                            key={slide.src}
                            type="button"
                            onClick={() =>
                              setLightboxState({
                                slides: gallery,
                                index: idx,
                                contextLabel: `${project.code} // ${project.organization}`,
                              })
                            }
                            className="rounded border border-border bg-background/80 px-2 py-0.5 font-mono text-[10px] text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary cursor-pointer"
                          >
                            {String(idx + 1).padStart(2, "0")} {slide.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  {/* Top Metadata Strip: Code, Discipline, Impact Metric */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                      <span className="font-semibold text-foreground/80">
                        {project.code}
                      </span>
                      <span aria-hidden="true" className="text-border">
                        /
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CategoryIcon className="size-3.5 text-primary" />
                        <span>{project.category}</span>
                      </span>
                    </div>

                    <span className="inline-flex items-center rounded border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                      {project.impactMetric}
                    </span>
                  </div>

                  {/* Title & Organization */}
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-xl">
                    {project.title}
                  </h3>

                  <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                    <Building2 className="size-3.5 shrink-0 text-muted-foreground/80" />
                    <span>{project.organization}</span>
                  </p>

                  {/* Summary */}
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>

                  {/* Tech & Metric Badges */}
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-border bg-secondary/75 px-2.5 py-1 font-mono text-[11px] text-foreground/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Concise Archive Scope Strip (18 Documented Systems) */}
        <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card/85 p-5 sm:p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              {projects.archiveNote.heading}
            </h3>
            <span className="font-mono text-[11px] text-muted-foreground">
              316+ DOCUMENTED SCREENS &amp; BLUEPRINTS
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {projects.archiveNote.summary}
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {projects.archiveNote.domains.map((domain) => (
              <div
                key={domain.label}
                className="rounded-lg border border-border bg-background/75 p-3.5"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-semibold text-foreground">
                    {domain.label}
                  </span>
                  <span className="text-primary">{domain.count}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {domain.highlights}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Project Visual Lightbox */}
      {lightboxState && (
        <ImageLightbox
          slides={lightboxState.slides}
          activeIndex={lightboxState.index}
          onClose={() => setLightboxState(null)}
          onNavigate={(nextIndex) =>
            setLightboxState((prev) =>
              prev ? { ...prev, index: nextIndex } : null
            )
          }
          contextLabel={lightboxState.contextLabel}
        />
      )}
    </section>
  );
}
