import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { awkwardSteps, heroOriginal } from "./data";

export function Hero() {
  // 0 = original text; 1..4 = increasingly awkward; clicking at the last step resets.
  const [level, setLevel] = useState(0);
  const current = level === 0 ? heroOriginal : (awkwardSteps[level - 1] ?? heroOriginal);

  return (
    <section
      id="top"
      className="mx-auto grid max-w-5xl gap-10 px-6 pb-12 pt-12 md:grid-cols-[1.3fr_1fr] md:items-center"
    >
      <div>
        {/* The shake lives on a wrapper so it never fights the gradient animation on the heading. */}
        <div key={level} className={level > 0 ? "animate-shake" : ""}>
          <h1 className="font-display text-4xl leading-tight text-trip sm:text-6xl">
            {current.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
        </div>

        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-pastel-mint">
          <span aria-hidden className="size-2 animate-pulse rounded-full bg-acid" />
          {current.pill}
        </p>

        <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
          I'm <strong className="text-acid">Caitlin</strong>, and welcome to my hidden corner of the
          internet 🫧 I build apps that go nowhere, spend money I don’t have, and am late to
          literally everything.
          <br />
          If you thought this page belonged to someone stable, on time and has the secret to life,
          I'm so sorry to disappoint; but take a look around anyway. Since you're here, and all.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setLevel((l) => (l < awkwardSteps.length ? l + 1 : 0))}
            className="rounded-full border border-secondary px-6 py-2.5 text-sm font-bold text-secondary hover:bg-secondary/10"
          >
            {current.button}
          </button>
          <a
            href="#skills"
            className="bg-trip shadow-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold text-primary-foreground"
          >
            Keep going <ArrowDown className="size-4" />
          </a>
        </div>
      </div>

      <div className="mx-auto w-56 sm:w-64 md:w-full md:max-w-xs">
        <div className="bg-trip shadow-glow rotate-2 rounded-[2.5rem] p-1">
          <img
            src="/images/pic01.jpg"
            alt="Caitlin"
            width={525}
            height={900}
            className="aspect-[4/5] w-full rounded-[calc(2.5rem-4px)] object-cover object-[25%_25%]"
          />
        </div>
      </div>
    </section>
  );
}
