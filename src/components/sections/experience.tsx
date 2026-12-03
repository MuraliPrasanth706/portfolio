import { experience } from "@/data/resume";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";

/** Spelled out so the heading reads as prose rather than a figure. */
const NUMBER_WORDS = [
  "no",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
];

function spell(n: number) {
  return NUMBER_WORDS[n] ?? String(n);
}

function spellCapitalised(n: number) {
  const word = spell(n);
  return word.charAt(0).toUpperCase() + word.slice(1);
}

export function Experience() {
  /* Counted from the data so the heading can never drift out of date. */
  const companies = experience.length;
  const systems = experience.reduce((total, entry) => total + entry.projects.length, 0);
  const earliest = experience[experience.length - 1]?.duration.split(" — ")[0];

  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title={`${spellCapitalised(companies)} companies,`}
          accent={`${spell(systems)} systems.`}
          aside={earliest ? `${earliest} — Present` : undefined}
          className="mb-16"
        />

        <div className="flex flex-col gap-14">
          {experience.map((entry, i) => (
            <Reveal key={entry.company} delay={i * 0.08}>
              <article className="grid gap-6 sm:grid-cols-[10rem_1fr] sm:gap-12">
                <header className="flex flex-col gap-1.5 pt-1">
                  <span
                    className={
                      i === 0
                        ? "font-mono text-[0.6875rem] leading-relaxed tracking-[0.14em] text-primary uppercase"
                        : "font-mono text-[0.6875rem] leading-relaxed tracking-[0.14em] text-muted uppercase"
                    }
                  >
                    {entry.duration}
                  </span>
                  <span className="font-mono text-[0.625rem] tracking-[0.12em] text-dim uppercase">
                    {entry.location}
                  </span>
                </header>

                <div className="flex flex-col gap-7 border-t border-border-strong pt-6">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="font-display text-[1.75rem] leading-tight">
                      {entry.company}
                    </h3>
                    <span className="text-sm text-muted-foreground">{entry.role}</span>
                  </div>

                  {entry.projects.map((project) => (
                    <div key={project.name} className="flex flex-col gap-3">
                      <h4 className="text-base font-semibold">{project.name}</h4>
                      <ul className="flex flex-wrap gap-1.5">
                        {project.highlights.map((highlight) => (
                          <li key={highlight}>
                            <Badge>{highlight}</Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
