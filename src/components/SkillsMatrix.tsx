import { Compass, Database, Server, Wrench } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const groupIcons: Record<string, typeof Compass> = {
  "cad-design": Compass,
  "maintenance-lean": Wrench,
  "software-databases": Database,
  "tools-deployment": Server,
};

export function SkillsMatrix() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-b border-border/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            {skills.sectionCode}
          </p>
          <h2
            id="skills-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            {skills.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {skills.subtitle}
          </p>
        </div>

        {/* 4-Column Skills Matrix */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.groups.map((group) => {
            const Icon = groupIcons[group.id] ?? Wrench;

            return (
              <div
                key={group.id}
                id={`skill-group-${group.id}`}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card/95 shadow-sm transition-colors hover:border-primary/50"
              >
                <div
                  aria-hidden="true"
                  className="h-0.5 w-full bg-transparent transition-colors group-hover:bg-primary"
                />

                <div className="border-b border-border p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                      {group.code}
                    </span>
                    <Icon className="size-4 text-muted-foreground transition-colors group-hover:text-primary" />
                  </div>

                  <h3 className="mt-3 text-base font-semibold tracking-tight text-foreground">
                    {group.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {group.description}
                  </p>
                </div>

                <ul className="flex-1 divide-y divide-border/70 px-5 py-2">
                  {group.skills.map((skill, idx) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2.5 py-2.5 text-sm text-foreground/90"
                    >
                      <span className="tabular-nums-mono mt-0.5 shrink-0 font-mono text-[10px] text-muted-foreground">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-snug">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
