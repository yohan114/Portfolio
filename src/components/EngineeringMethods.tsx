import { portfolioData } from "@/data/portfolio";

export function EngineeringMethods() {
  const { engineeringMethods } = portfolioData;

  return (
    <section
      id="methods"
      aria-labelledby="methods-heading"
      className="section-wash-emerald scroll-mt-20 border-b border-border/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-accent-experience">
            Engineering in Practice
          </p>
          <h2
            id="methods-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {engineeringMethods.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {engineeringMethods.subtitle}
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {engineeringMethods.items.map((method) => (
            <li
              key={method.id}
              id={`method-${method.id}`}
              className="rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-accent-experience/45"
            >
              <p className="text-xs font-medium text-accent-experience">
                {method.area}
              </p>
              <h3 className="mt-2 text-base font-semibold tracking-tight text-foreground">
                {method.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {method.summary}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
