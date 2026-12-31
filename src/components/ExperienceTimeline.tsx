import { Award, Briefcase, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function ExperienceTimeline() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 border-b border-border/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            {experience.sectionCode}
          </p>
          <h2
            id="experience-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            {experience.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {experience.subtitle}
          </p>
        </div>

        {/* Work History Timeline */}
        <div className="mt-12">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <Briefcase className="size-4 text-primary" />
            <span>
              WORK HISTORY ({String(experience.workHistory.length).padStart(2, "0")})
            </span>
          </div>

          <ol className="relative mt-6 space-y-6 border-l border-border pl-6 sm:pl-8">
            {experience.workHistory.map((item) => (
              <li
                key={item.id}
                id={`exp-${item.id}`}
                className="relative"
              >
                {/* Timeline Node Marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] top-6 flex size-3.5 items-center justify-center rounded-xs border sm:-left-[39px] ${
                    item.current
                      ? "border-primary bg-primary"
                      : "border-border bg-card"
                  }`}
                />

                <div className="rounded-xl border border-border bg-card/95 p-5 shadow-sm transition-colors hover:border-primary/45 sm:p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                          {item.role}
                        </h3>
                        {item.current && (
                          <span className="rounded border border-primary/40 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                            CURRENT
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-medium text-primary">
                        {item.organization}
                      </p>
                    </div>

                    <span className="tabular-nums-mono shrink-0 font-mono text-xs text-muted-foreground">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-3 font-mono text-xs text-muted-foreground">
                    FOCUS // {item.focus}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-primary/80"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-border/80 pt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-border bg-secondary/70 px-2.5 py-0.5 font-mono text-[11px] text-foreground/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Education */}
        <div className="mt-14">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <GraduationCap className="size-4 text-primary" />
            <span>
              EDUCATION ({String(experience.education.length).padStart(2, "0")})
            </span>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {experience.education.map((edu) => (
              <article
                key={edu.id}
                id={`edu-${edu.id}`}
                className="flex flex-col rounded-xl border border-border bg-card/95 p-5 shadow-sm transition-colors hover:border-primary/45 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                    {edu.shortInstitution}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                    <span className="tabular-nums-mono">{edu.period}</span>
                    <span aria-hidden="true" className="text-border">
                      &middot;
                    </span>
                    <span className="uppercase text-foreground/80">
                      {edu.status}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 text-base font-semibold tracking-tight text-foreground sm:text-lg">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {edu.institution}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {edu.focus}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Certifications Ledger (7 Certifications) */}
        <div className="mt-14">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              <Award className="size-4 text-primary" />
              <span>
                CERTIFICATIONS (
                {String(experience.certifications.length).padStart(2, "0")})
              </span>
            </div>
            <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
              VERIFIED CONTINUOUS LEARNING
            </span>
          </div>

          <div className="mt-5 overflow-hidden rounded-xl border border-border bg-card/95 shadow-sm">
            <ul className="divide-y divide-border">
              {experience.certifications.map((cert, index) => (
                <li
                  key={cert.id}
                  id={cert.id}
                  className="flex flex-col gap-2 px-5 py-3.5 transition-colors hover:bg-secondary/50 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6"
                >
                  <div className="flex items-start gap-3 sm:items-center">
                    <span className="tabular-nums-mono mt-0.5 shrink-0 font-mono text-xs font-semibold text-primary sm:mt-0">
                      C-{String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {cert.name}
                    </span>
                  </div>

                  <span className="ml-9 w-fit shrink-0 rounded border border-border bg-secondary/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground sm:ml-0">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
