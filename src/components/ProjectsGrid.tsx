"use client";

import Image from "next/image";
import { useState } from "react";
import { Images, Maximize2 } from "lucide-react";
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

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-wash-sky scroll-mt-20 border-b border-border/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        {/* Clean Header + Sky-Blue Segmented Filter Pills */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-accent-projects">
              Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {projects.title}
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by discipline"
            className="inline-flex w-fit flex-wrap gap-1 rounded-full border border-border/60 bg-secondary/70 p-1"
          >
            {projects.filters.map((filter) => {
              const isActive = activeFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  id={`project-filter-${filterSlug(filter)}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm cursor-pointer ${
                    isActive
                      ? "bg-accent-projects/15 text-accent-projects ring-1 ring-accent-projects/40 shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-Column Project Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredItems.map((project) => {
            const gallery = project.gallery ?? [];
            const cover = gallery[0];

            return (
              <article
                key={project.id}
                id={`project-card-${project.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-all duration-200 hover:border-accent-projects/45 hover:shadow-md"
              >
                {/* Visual Preview */}
                {cover && (
                  <button
                    type="button"
                    id={`project-preview-${project.id}`}
                    onClick={() =>
                      setLightboxState({
                        slides: gallery,
                        index: 0,
                        contextLabel: project.organization,
                      })
                    }
                    aria-label={`Inspect visuals for ${project.title}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border/60 bg-secondary/40 p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-lg bg-background/80">
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        sizes="(max-width: 768px) 92vw, 480px"
                        className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>

                    <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                      {gallery.length > 1 ? (
                        <>
                          <Images className="size-3 text-sky-400" />
                          <span>{gallery.length} views</span>
                        </>
                      ) : (
                        <>
                          <Maximize2 className="size-3 text-sky-400" />
                          <span>Preview</span>
                        </>
                      )}
                    </span>
                  </button>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-muted-foreground">
                      {project.organization}
                    </span>
                    <span className="rounded-full bg-accent-projects/12 px-2.5 py-0.5 font-medium text-accent-projects">
                      {project.impactMetric}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent-projects">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-secondary px-2.5 py-0.5 text-xs text-muted-foreground"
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

        {/* Clean Archive Summary Footnote */}
        <div className="mt-10 rounded-2xl border border-border/60 bg-card/60 p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-sm font-semibold text-foreground">
              Broader Engineering &amp; Software Archive
            </h3>
            <span className="text-xs text-muted-foreground">
              18 documented systems &middot; 316+ screens
            </span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projects.archiveNote.domains.map((domain) => (
              <div key={domain.label}>
                <p className="text-xs font-medium text-foreground">
                  {domain.label}{" "}
                  <span className="text-accent-projects">
                    &middot; {domain.count}
                  </span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {domain.highlights}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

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
