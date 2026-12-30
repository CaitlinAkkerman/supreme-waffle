import { useEffect, useRef, useState, type CSSProperties } from "react";

const STORAGE_KEY = "gate-passed";

type Bubble = {
  text: string;
  left: string;
  top: string;
  dx: string;
  dy: string;
  dur: string;
  ring: string;
};

// Fixed positions (not random) so the server and the browser draw the exact same page.
const bubbles: Bubble[] = [
  {
    text: "um…",
    left: "10%",
    top: "50%",
    dx: "26px",
    dy: "-22px",
    dur: "5.5s",
    ring: "border-neon",
  },
  {
    text: "so…",
    left: "68%",
    top: "46%",
    dx: "-30px",
    dy: "18px",
    dur: "6.5s",
    ring: "border-acid",
  },
  {
    text: "anyway",
    left: "38%",
    top: "64%",
    dx: "22px",
    dy: "24px",
    dur: "5s",
    ring: "border-pastel-mint",
  },
  {
    text: "nice weather",
    left: "76%",
    top: "70%",
    dx: "-24px",
    dy: "-26px",
    dur: "7s",
    ring: "border-pastel-lilac",
  },
  {
    text: "…",
    left: "16%",
    top: "74%",
    dx: "30px",
    dy: "-18px",
    dur: "6s",
    ring: "border-pastel-pink",
  },
];

type Status = "locked" | "leaving" | "open";

export function EntryGate() {
  const [status, setStatus] = useState<Status>("locked");
  const [popped, setPopped] = useState<number[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const won = popped.length === bubbles.length;

  // Returning visitors skip straight in. Everyone else gets the game.
  useEffect(() => {
    let passed = false;
    try {
      passed = localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      /* storage blocked: just show the game */
    }
    if (passed) setStatus("open");
    else headingRef.current?.focus();
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  // While the gate is up, freeze scrolling and make the page behind it unreachable by keyboard.
  useEffect(() => {
    const locked = status !== "open";
    document.body.style.overflow = locked ? "hidden" : "";
    document
      .querySelectorAll("header, main, footer")
      .forEach((el) => el.toggleAttribute("inert", locked));
    return () => {
      document.body.style.overflow = "";
      document
        .querySelectorAll("header, main, footer")
        .forEach((el) => el.removeAttribute("inert"));
    };
  }, [status]);

  function enter(delay: number) {
    timers.current.push(
      setTimeout(() => {
        try {
          localStorage.setItem(STORAGE_KEY, "1");
        } catch {
          /* ignore */
        }
        setStatus("leaving");
        timers.current.push(setTimeout(() => setStatus("open"), 500));
      }, delay),
    );
  }

  function pop(index: number) {
    if (popped.includes(index) || status !== "locked") return;
    const next = [...popped, index];
    setPopped(next);
    if (next.length === bubbles.length) enter(900);
  }

  if (status === "open") return null;

  return (
    <>
      {/* Without JavaScript the game can't run, so never block the page. */}
      <noscript>
        <style>{"#entry-gate{display:none!important}"}</style>
      </noscript>
      <div
        id="entry-gate"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gate-title"
        className={`fixed inset-0 z-[100] flex flex-col items-center bg-background/95 px-6 pt-[10vh] backdrop-blur-md transition-opacity duration-500 ${
          status === "leaving" ? "opacity-0" : "opacity-100"
        }`}
      >
        <h2
          id="gate-title"
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-center text-3xl text-trip outline-none sm:text-5xl"
        >
          {won ? "Silence broken." : "Well... before you enter."}
        </h2>
        <p className="mt-3 text-center text-muted-foreground">
          {won ? "Welcome in." : "Quick one. Pop all the awkward silences."}
        </p>
        <p aria-live="polite" className="mt-3 text-lg font-bold text-acid">
          {popped.length} / {bubbles.length} popped
        </p>

        {bubbles.map((b, i) => (
          <button
            key={b.text}
            type="button"
            onClick={() => pop(i)}
            aria-label={`Pop: ${b.text}`}
            disabled={popped.includes(i)}
            style={
              {
                left: b.left,
                top: b.top,
                "--dx": b.dx,
                "--dy": b.dy,
                "--dur": b.dur,
              } as CSSProperties
            }
            className={`${b.ring} ${
              popped.includes(i) ? "pointer-events-none scale-0 opacity-0" : "animate-gate-float"
            } absolute flex size-20 items-center justify-center rounded-full border-2 bg-card px-2 text-center text-xs font-bold leading-tight transition duration-300 transition duration-300`}
          >
            {b.text}
          </button>
        ))}

        <button
          type="button"
          onClick={() => enter(0)}
          className="absolute bottom-[6vh] text-sm text-muted-foreground underline underline-offset-4 hover:text-primary"
        >
          I'm too awkward for games. Just let me in.
        </button>
      </div>
    </>
  );
}