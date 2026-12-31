import { portfolioData } from "@/data/portfolio";

export function ExperienceTimeline() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-wash-emerald scroll-mt-20 border-b border-border/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-accent-experience">
            Background
          </p>
          <h2
            id="experience-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {experience.title}
          </h2>
        </div>

        {/* Clean Asymmetric Work History Rows */}
        <div className="mt-12 divide-y divide-border/60">
          {experience.workHistory.map((item) => (
            <article
              key={item.id}
              id={`exp-${item.id}`}
              className="grid gap-4 py-8 first:pt-0 last:pb-0 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <p className="tabular-nums-mono text-xs text-muted-foreground">
                  {item.period}
                </p>
                <p className="mt-1.5 text-sm font-medium text-foreground">
                  {item.organization}
                </p>
              </div>

              <div className="md:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                    {item.role}
                  </h3>
                  {item.current && (
                    <span className="rounded-full bg-accent-experience/15 px-2.5 py-0.5 text-[11px] font-medium text-accent-experience">
                      Current
                    </span>
                  )}
                </div>

                <ul className="mt-3.5 space-y-2.5">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="text-sm leading-relaxed text-muted-foreground"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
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
          ))}
        </div>

        {/* Education */}
        <div className="mt-16 border-t border-border/60 pt-14">
          <h3 className="text-sm font-semibold text-foreground">Education</h3>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {experience.education.map((edu) => (
              <article
                key={edu.id}
                id={`edu-${edu.id}`}
                className="rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-accent-experience/40"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-accent-experience">
                    {edu.shortInstitution}
                  </span>
                  <span className="tabular-nums-mono text-muted-foreground">
                    {edu.period} &middot; {edu.status}
                  </span>
                </div>
                <h4 className="mt-2.5 text-base font-semibold tracking-tight text-foreground">
                  {edu.degree}
                </h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  {edu.institution}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-14 border-t border-border/60 pt-14">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-foreground">
              Certifications
            </h3>
            <span className="text-xs text-accent-experience font-medium">
              {experience.certifications.length} credentials
            </span>
          </div>

          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {experience.certifications.map((cert) => (
              <li
                key={cert.id}
                id={cert.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-border/60 bg-card px-4 py-3.5 transition-colors hover:border-accent-experience/35"
              >
                <span className="text-sm font-medium text-foreground">
                  {cert.name}
                </span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {cert.issuer}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
