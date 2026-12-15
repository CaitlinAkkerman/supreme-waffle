import { PORTFOLIO_URL } from "./data";

const links = [
  { href: "#skills", label: "Skills" },
  { href: "#flaws", label: "Flaws" },
  { href: "#map", label: "Map" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Say hi" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3">
        <a href="#top" className="font-display text-xl text-trip">
          CA
        </a>
        <nav
          aria-label="Sections"
          className="flex flex-wrap justify-end gap-x-5 gap-y-1 text-sm font-semibold text-muted-foreground"
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-primary">
              {l.label}
            </a>
          ))}
          <a
            href={PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary"
          >
            Portfolio ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
