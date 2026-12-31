import { ArrowRight, Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const KPI_ACCENTS = [
  "text-accent-erp",
  "text-accent-projects",
  "text-accent-experience",
  "text-accent-erp",
];

export function Hero() {
  const { profile, hero, contact } = portfolioData;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="section-wash-amber border-b border-border/60"
    >
      <div className="mx-auto max-w-5xl px-5 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:pt-20">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-accent-erp">
            {profile.currentRoleSummary} &middot; {contact.location}
          </p>

          <h1
            id="hero-heading"
            className="mt-3.5 text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.35rem]"
          >
            {profile.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg sm:leading-relaxed">
            {profile.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={hero.primaryCta.href}
              id="hero-cta-erp"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={hero.secondaryCta.href}
              download="Yohan_Madusanka_CV.pdf"
              id="hero-cta-cv"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Download className="size-4 text-muted-foreground" />
              <span>{hero.secondaryCta.label}</span>
            </a>
          </div>
        </div>

        {/* Clean Minimal 4-KPI Row — sized to sit cleanly above the fold */}
        <div
          aria-label="Key operational metrics"
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border/60 pt-8 sm:mt-14 lg:grid-cols-4"
        >
          {hero.kpis.map((kpi, idx) => (
            <div key={kpi.id} id={`kpi-${kpi.id}`}>
              <p
                className={`tabular-nums-mono whitespace-nowrap text-2xl font-semibold tracking-tight sm:text-3xl ${
                  KPI_ACCENTS[idx % KPI_ACCENTS.length]
                }`}
              >
                {kpi.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {kpi.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {kpi.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
