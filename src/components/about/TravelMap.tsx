import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Dices } from "lucide-react";
import { Section } from "./Section";
import { defaultVisited, mapStates, quips } from "./data";

type Status = "none" | "visited" | "wishlist";

const STORAGE_KEY = "caitlin-map";
const ROWS = 9;
const COLS = 11;

const tileClass: Record<Status, string> = {
  visited:
    "border-pastel-pink bg-pastel-pink/25 text-pastel-pink shadow-[0_0_10px_-2px_var(--pastel-pink)]",
  wishlist: "border-acid bg-acid/20 text-acid shadow-[0_0_10px_-2px_var(--acid)]",
  none: "border-border bg-muted/40 text-muted-foreground",
};

const nextStatus: Record<Status, Status> = {
  none: "visited",
  visited: "wishlist",
  wishlist: "none",
};

function defaultStatuses(): Record<string, Status> {
  const out: Record<string, Status> = {};
  for (const s of mapStates) out[s.a] = defaultVisited.includes(s.a) ? "visited" : "none";
  return out;
}

const isStatus = (v: unknown): v is Status => v === "none" || v === "visited" || v === "wishlist";

function nameOf(abbr: string) {
  return mapStates.find((s) => s.a === abbr)?.n ?? abbr;
}

export function TravelMap() {
  const [statuses, setStatuses] = useState<Record<string, Status>>(defaultStatuses);
  const [loaded, setLoaded] = useState(false);
  const [tip, setTip] = useState<{ a: string; x: number; y: number } | null>(null);
  const [tripMsg, setTripMsg] = useState("");
  const [picked, setPicked] = useState<string | null>(null);
  const pickTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Load saved clicks after mount (keeps server and first client render identical).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Record<string, unknown>;
        setStatuses((prev) => {
          const merged = { ...prev };
          for (const key of Object.keys(prev)) if (isStatus(saved[key])) merged[key] = saved[key];
          return merged;
        });
      }
    } catch {
      /* ignore bad or blocked storage */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(statuses));
    } catch {
      /* ignore */
    }
  }, [statuses, loaded]);

  useEffect(() => () => clearTimeout(pickTimer.current), []);

  // Touch screens have no hover, so tooltips fade after a few seconds there.
  useEffect(() => {
    if (!tip || !window.matchMedia("(hover: none)").matches) return;
    const t = setTimeout(() => setTip(null), 3000);
    return () => clearTimeout(t);
  }, [tip?.a]); // eslint-disable-line react-hooks/exhaustive-deps

  const visitedCount = Object.values(statuses).filter((s) => s === "visited").length;

  function cycle(abbr: string) {
    setStatuses((prev) => ({ ...prev, [abbr]: nextStatus[prev[abbr] ?? "none"] }));
  }

  function showTip(abbr: string, e: MouseEvent) {
    setTip({ a: abbr, x: e.clientX, y: e.clientY });
  }

  function tipText(abbr: string) {
    const status = statuses[abbr];
    if (status === "visited") return quips[abbr] ?? "Been there. Have the gas receipts.";
    if (status === "wishlist") return "On the list. Gas money pending.";
    if (abbr === "HI" || abbr === "AK") return "Not a road trip. Probably.";
    return "Not yet. Give me time and a tank of gas.";
  }

  function pickNextTrip() {
    const wishlist = mapStates.filter((s) => statuses[s.a] === "wishlist");
    const unvisited = mapStates.filter((s) => statuses[s.a] === "none");
    const pool = wishlist.length ? wishlist : unvisited;

    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!pick) {
      setTripMsg("You have been everywhere. Show-off.");
      setPicked(null);
      return;
    }

    const lines = [
      `Next stop: ${pick.n}. Pack snacks.`,
      `The universe says ${pick.n}. Your wallet disagrees.`,
      `${pick.n}. Bring a charger and questionable financial judgment.`,
      `Pointing at ${pick.n}. No further questions.`,
    ];
    const isFar = pick.a === "HI" || pick.a === "AK";
    setTripMsg(
      isFar
        ? `${pick.n}. Not exactly a road trip, but bold.`
        : (lines[Math.floor(Math.random() * lines.length)] ?? ""),
    );

    setPicked(pick.a);
    clearTimeout(pickTimer.current);
    pickTimer.current = setTimeout(() => setPicked(null), 2600);
  }

  const lookup = new Map(mapStates.map((s) => [`${s.r}-${s.c}`, s]));
  const cells = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const s = lookup.get(`${r}-${c}`);
      if (!s) {
        cells.push(<div key={`${r}-${c}`} aria-hidden />);
        continue;
      }
      const status = statuses[s.a] ?? "none";
      cells.push(
        <button
          key={s.a}
          type="button"
          id={`tile-${s.a}`}
          aria-label={`${s.n}: ${status === "none" ? "not visited" : status}`}
          onClick={() => cycle(s.a)}
          onMouseEnter={(e) => showTip(s.a, e)}
          onMouseMove={(e) => showTip(s.a, e)}
          onMouseLeave={() => setTip(null)}
          className={`${tileClass[status]} ${
            picked === s.a ? "animate-trip-pulse relative z-10" : ""
          } flex aspect-square items-center justify-center rounded-md border text-[10px] font-extrabold transition hover:scale-110 sm:text-xs`}
        >
          {s.a}
        </button>,
      );
    }
  }

  const flipTip = tip && typeof window !== "undefined" && tip.x > window.innerWidth - 240;

  return (
    <Section
      id="map"
      emoji="✈️"
      title="Oh the Places You'll Go..."
      titleClass="text-pastel-mint"
      lede="a map of where I've been and where I'd like to go"
      hint="Click a state to mark visited → wishlist → unvisited."
    >
      <div className="rounded-3xl border border-border bg-card p-5 backdrop-blur sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <span className="flex items-center gap-2">
              <span className="size-3.5 rounded bg-pastel-pink shadow-[0_0_8px_var(--pastel-pink)]" />{" "}
              Where I've Been
            </span>
            <span className="flex items-center gap-2">
              <span className="size-3.5 rounded bg-acid shadow-[0_0_8px_var(--acid)]" /> Where I'd
              Like to Go
            </span>
            <span className="flex items-center gap-2">
              <span className="size-3.5 rounded border border-border bg-muted/40" /> Everything In
              Between
            </span>
          </div>
          <span className="text-xs text-muted-foreground">{visitedCount} / 51 visited</span>
        </div>

        <button
          type="button"
          onClick={pickNextTrip}
          className="bg-trip shadow-glow inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold text-primary-foreground"
        >
          <Dices className="size-4" /> Pick my next trip
        </button>
        <p aria-live="polite" className="mb-4 mt-3 min-h-6 text-sm font-bold text-acid">
          {tripMsg}
        </p>

        <div className="mx-auto grid max-w-xl grid-cols-11 gap-1">{cells}</div>
      </div>

      {tip && (
        <div
          role="tooltip"
          className="pointer-events-none fixed z-50 max-w-[220px] rounded-xl border border-border bg-popover px-3 py-2 text-xs leading-snug shadow-lg"
          style={{ left: flipTip ? tip.x - 234 : tip.x + 14, top: tip.y + 16 }}
        >
          <strong className="text-acid">{nameOf(tip.a)}</strong>
          <br />
          {tipText(tip.a)}
        </div>
      )}
    </Section>
  );
}
