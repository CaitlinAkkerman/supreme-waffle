import { useEffect, useRef, useState } from "react";
import { Section } from "./Section";
import { traits, type Trait } from "./data";

function TraitRow({ trait, grown }: { trait: Trait; grown: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      className="block w-full py-2 text-left"
    >
      <span className="flex justify-between text-sm font-bold">
        <span>{trait.name}</span>
        <span className="text-muted-foreground">{trait.score}</span>
      </span>
      <span className="mt-1.5 block h-2.5 overflow-hidden rounded-full bg-muted">
        <span
          className={`${trait.bar} block h-full rounded-full transition-[width] duration-1000 ease-out`}
          style={{ width: grown ? `${trait.score}%` : "0%" }}
        />
      </span>
      <span
        className={`block overflow-hidden text-sm italic text-muted-foreground transition-all duration-300 ${
          open ? "mt-2 max-h-24 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {trait.excuse}
      </span>
    </button>
  );
}

export function Flaws() {
  const ref = useRef<HTMLDivElement>(null);
  const [grown, setGrown] = useState(false);

  // Fill the bars the first time the card scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window.IntersectionObserver !== "function") {
      setGrown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setGrown(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Section
      id="flaws"
      emoji="🪞"
      title="Self-Awareness (Allegedly)"
      titleClass="text-neon"
      lede="I know exactly who I am, as these numbers show. Knowing and fixing are two different departments, and only one of them is open. Click a trait to hear why."

    >
      <div ref={ref} className="rounded-3xl border border-border bg-card p-6 backdrop-blur">
        {traits.map((t) => (
          <TraitRow key={t.name} trait={t} grown={grown} />
        ))}
      </div>
    </Section>
  );
}
