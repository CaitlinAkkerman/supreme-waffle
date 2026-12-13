import { useState } from "react";
import { Section } from "./Section";
import { skills, type Skill } from "./data";

const borders = ["border-neon", "border-pastel-mint", "border-acid"];

function SkillCard({ skill, border }: { skill: Skill; border: string }) {
  // Each click flips the card; the count also re-triggers the flip animation.
  const [flips, setFlips] = useState(0);
  const flipped = flips % 2 === 1;

  return (
    <button
      type="button"
      onClick={() => setFlips((f) => f + 1)}
      aria-label={flipped ? `${skill.label}: ${skill.review}` : skill.label}
      className={`${border} ${flipped ? "bg-neon/25" : "bg-card"} flex min-h-28 items-center justify-center rounded-3xl border-2 p-4 text-center backdrop-blur transition hover:-translate-y-1`}
    >
      <span
        key={flips}
        className={`flex flex-col items-center gap-1.5 ${flips > 0 ? "animate-flip-in" : ""}`}
      >
        {flipped ? (
          <span className="text-sm font-bold leading-snug">{skill.review}</span>
        ) : (
          <>
            <span aria-hidden className="text-3xl leading-none">
              {skill.icon}
            </span>
            <span className="text-sm font-bold">{skill.label}</span>
          </>
        )}
      </span>
    </button>
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      emoji="😎"
      title="Habits and Skills"
      titleClass="text-acid"
      lede="Some are skills I've worked hard to build. Others are habits I've tried to change. Intrigued? Click a card to find out more."

    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {skills.map((s, i) => (
          <SkillCard
            key={s.label}
            skill={s}
            border={borders[i % borders.length] ?? "border-neon"}
          />
        ))}
      </div>
    </Section>
  );
}
