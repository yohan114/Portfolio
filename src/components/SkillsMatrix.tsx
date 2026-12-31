import { portfolioData } from "@/data/portfolio";

const GROUP_TOP_ACCENTS = [
  "bg-accent-erp",
  "bg-accent-experience",
  "bg-accent-projects",
  "bg-accent-skills",
];

export function SkillsMatrix() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-wash-cobalt scroll-mt-20 border-b border-border/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-accent-skills">Capabilities</p>
          <h2
            id="skills-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {skills.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {skills.subtitle}
          </p>
        </div>

        {/* Clean 4-Column Typographic Skills Grid with unified palette accents */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.groups.map((group, idx) => (
            <div
              key={group.id}
              id={`skill-group-${group.id}`}
              className="overflow-hidden rounded-2xl border border-border/70 bg-card transition-colors hover:border-accent-skills/45"
            >
              <div
                aria-hidden="true"
                className={`h-0.5 w-full opacity-80 ${
                  GROUP_TOP_ACCENTS[idx % GROUP_TOP_ACCENTS.length]
                }`}
              />
              <div className="p-6">
                <h3 className="text-sm font-semibold tracking-tight text-foreground">
                  {group.title}
                </h3>

                <ul className="mt-4 space-y-2.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-sm leading-snug text-muted-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
