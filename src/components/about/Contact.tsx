import { useEffect, useRef, useState } from "react";
import { Section } from "./Section";
import { EMAIL, contactLinks } from "./data";

const dodgeMessages = ["Too slow 😏", "Almost... 😬"];

function SayHiButton() {
  const ref = useRef<HTMLAnchorElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [dodges, setDodges] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [tamed, setTamed] = useState(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Runs on pointer-enter: the button jumps away twice, then gives in.
  function dodge() {
    if (dodges >= 2) return;

    let dx = Math.random() * 160 - 80 + (Math.random() < 0.5 ? -50 : 50);
    const dy = Math.random() * 60 - 30;

    // Keep the button on screen.
    const rect = ref.current?.getBoundingClientRect();
    if (rect) {
      const shift = dx - pos.x;
      if (rect.left + shift < 8 || rect.right + shift > window.innerWidth - 8) dx = -dx;
    }

    setPos({ x: dx, y: dy });
    const next = dodges + 1;
    setDodges(next);
    if (next >= 2) timer.current = setTimeout(() => setTamed(true), 900);
  }

  const label = tamed
    ? "Okay fine. Say hi 💌"
    : dodges === 0
      ? "Say hi 👋"
      : dodgeMessages[dodges - 1];

  return (
    <a
      ref={ref}
      href={`mailto:${EMAIL}`}
      onPointerEnter={dodge}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      className={`inline-block rounded-full px-7 py-3 text-sm font-bold text-primary-foreground transition-transform duration-300 ${
        tamed ? "bg-pastel-mint" : "bg-trip shadow-glow"
      }`}
    >
      {label}
    </a>
  );
}

export function Contact() {
  return (
    <Section
      id="contact"
      emoji="💬"
      title="Don't be shy, say Hi!"
      titleClass="text-trip"
      lede="I'm surprisingly responsive for someone who claims to have absolutely terrible time management."
    >
      <div className="mb-8 min-h-16">
        <SayHiButton />
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {contactLinks.map(({ icon: Icon, label, href, external }) => (
          <li key={href}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-sm font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:border-primary [overflow-wrap:anywhere]"
            >
              <Icon className="size-5 shrink-0 text-pastel-mint" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
