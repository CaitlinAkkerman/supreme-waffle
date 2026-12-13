import { ArrowRight } from "lucide-react";
import { Section } from "./Section";
import { PORTFOLIO_URL, projects } from "./data";

export function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      titleClass="text-neon"
      lede="Web apps I've dreamed up and shipped."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((p) => (
          <a
            key={p.name}
            href={PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group overflow-hidden rounded-3xl bg-trip p-[2px] transition hover:-translate-y-1 hover:shadow-glow"
          >
            <div className="h-full overflow-hidden rounded-[calc(1.5rem-2px)] bg-card-solid">

              <div className="p-5">
                <h3 className="font-display text-xl">{p.name}</h3>
                <p className="mt-2 text-sm text-card-foreground/85">{p.blurb}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border px-3 py-0.5 text-xs text-pastel-mint"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-8">
        <a
          href={PORTFOLIO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
        >
          See the full portfolio <ArrowRight className="size-4" />
        </a>
      </div>
    </Section>
  );
}
