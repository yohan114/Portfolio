import { ArrowDownRight, FileDown, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { profile, hero, contact } = portfolioData;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border/80 bg-gradient-to-b from-primary/[0.04] via-transparent to-transparent"
    >
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        {/* Top Engineering Spec Header */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border/80 pb-4 font-mono text-xs uppercase tracking-widest">
          <span className="font-semibold text-primary">{profile.name}</span>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
            <MapPin className="size-3.5 text-primary/80" />
            {contact.location}
          </span>
          <span aria-hidden="true" className="hidden text-border sm:inline">
            /
          </span>
          <span className="hidden text-muted-foreground sm:inline">
            FLEET MAINTENANCE &amp; INDUSTRIAL SOFTWARE
          </span>
        </div>

        {/* Main Asymmetric Editorial Grid */}
        <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left: Headline, Value Pitch & Primary CTAs */}
          <div className="lg:col-span-8">
            <h1
              id="hero-heading"
              className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.35rem]"
            >
              {profile.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={hero.primaryCta.href}
                id="hero-cta-erp"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={hero.secondaryCta.href}
                download="Yohan_Madusanka_CV.pdf"
                id="hero-cta-cv"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:border-primary/60 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <FileDown className="size-4 text-primary" />
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>
          </div>

          {/* Right: Compact Engineering Profile Spec Sheet */}
          <aside
            aria-label="Engineering profile summary"
            className="overflow-hidden rounded-lg border border-border bg-card/95 shadow-sm lg:col-span-4"
          >
            <div className="h-0.5 w-full bg-primary" />
            <div className="flex items-center justify-between border-b border-border px-4 py-3 font-mono text-[11px] uppercase tracking-wider">
              <span className="text-muted-foreground">PROFILE // SPEC</span>
              <span className="font-semibold text-primary">PRODUCTION</span>
            </div>

            <dl className="divide-y divide-border text-sm">
              <div className="px-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Current Role
                </dt>
                <dd className="mt-1 font-medium text-foreground">
                  Assistant Mechanical Engineer
                </dd>
                <dd className="text-xs text-muted-foreground">
                  Edward and Christie Group
                </dd>
              </div>

              <div className="px-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Dual Qualification
                </dt>
                <dd className="mt-1 text-xs font-medium text-foreground">
                  {profile.educationSummary}
                </dd>
              </div>

              <div className="px-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  In-House ERP Suite
                </dt>
                <dd className="mt-1 font-mono text-xs text-foreground">
                  WorkshopOne &middot; Fuel V2 &middot; Hose Billing
                </dd>
              </div>

              <div className="px-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Process Discipline
                </dt>
                <dd className="mt-1 text-xs text-muted-foreground">
                  Lean Six Sigma &middot; DMAIC &middot; Poka-Yoke &middot; FMEA
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        {/* 4 KPI Stat Cards */}
        <div
          aria-label="Key operational metrics"
          className="mt-12 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-4"
        >
          {hero.kpis.map((kpi) => (
            <div
              key={kpi.id}
              id={`kpi-${kpi.id}`}
              className="group relative overflow-hidden rounded-lg border border-border bg-card/95 p-4 transition-colors hover:border-primary/50 sm:p-5"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 bg-transparent transition-colors group-hover:bg-primary"
              />
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {kpi.code}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-xs bg-primary/70"
                />
              </div>

              <p className="tabular-nums-mono mt-2.5 whitespace-nowrap text-xl font-semibold tracking-tight text-primary sm:text-2xl lg:text-[1.85rem]">
                {kpi.value}
              </p>

              <p className="mt-1.5 text-xs font-semibold leading-snug text-foreground sm:text-sm">
                {kpi.label}
              </p>

              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {kpi.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
