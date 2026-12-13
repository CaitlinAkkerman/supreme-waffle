import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Contact } from "@/components/about/Contact";
import { Flaws } from "@/components/about/Flaws";
import { traits } from "@/components/about/data";
import { Hero } from "@/components/about/Hero";
import { Skills } from "@/components/about/Skills";
import { TravelMap } from "@/components/about/TravelMap";

beforeEach(() => {
  localStorage.clear();
  // jsdom has no IntersectionObserver; the component falls back to showing the bars.
  vi.stubGlobal("IntersectionObserver", undefined);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("Hero: Make it less awkward", () => {
  it("escalates through four steps, then resets", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Well...This is Awkward.");

    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

    click("Make it less awkward");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("Awk-Awkward");
    expect(screen.getByText("Okay, that made it worse.")).toBeTruthy();

    click("Try again");
    click("Please stop me");
    click("One more time?");
    expect(screen.getByText("I will now stand here quietly.")).toBeTruthy();

    click("Start over");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Well...This is Awkward.");
    expect(screen.getByRole("button", { name: "Make it less awkward" })).toBeTruthy();
  });
});

describe("Skills: click to flip", () => {
  it("shows the honest review, then flips back", () => {
    render(<Skills />);
    expect(screen.getAllByRole("button")).toHaveLength(9);

    const card = screen.getByRole("button", { name: "Time Management" });
    fireEvent.click(card);
    expect(screen.getByText("Allegedly exists.")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Time Management: Allegedly exists/ }));
    expect(screen.queryByText("Allegedly exists.")).toBeNull();
  });
});

describe("Flaws: click for an excuse", () => {
  it("renders every trait and toggles its excuse", () => {
    render(<Flaws />);
    const [row] = screen.getAllByRole("button");
    if (!row) throw new Error("Expected at least one trait");
    expect(row.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(row);
    expect(row.getAttribute("aria-expanded")).toBe("true");
    const first = traits[0];
    expect(first?.excuse).toBeTruthy(); // every trait needs an excuse
    expect(screen.getAllByText(first?.excuse ?? "").length).toBeGreaterThan(0);
  });
});

describe("TravelMap", () => {
  it("starts with 12 visited states and cycles a state on click", () => {
    render(<TravelMap />);
    expect(screen.getByText("12 / 51 visited")).toBeTruthy();

    const ca = screen.getByRole("button", { name: "California: not visited" });
    fireEvent.click(ca);
    expect(screen.getByText("13 / 51 visited")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "California: visited" }));
    expect(screen.getByText("12 / 51 visited")).toBeTruthy();
    expect(screen.getByRole("button", { name: "California: wishlist" })).toBeTruthy();
  });

  it("remembers clicks in localStorage and restores them", () => {
    const { unmount } = render(<TravelMap />);
    fireEvent.click(screen.getByRole("button", { name: "Utah: not visited" }));
    expect(JSON.parse(localStorage.getItem("caitlin-map") ?? "{}").UT).toBe("visited");
    unmount();

    render(<TravelMap />);
    expect(screen.getByText("13 / 51 visited")).toBeTruthy();
  });

  it("shows a state-specific tooltip on hover", () => {
    render(<TravelMap />);
    fireEvent.mouseEnter(screen.getByRole("button", { name: "Montana: visited" }), {
      clientX: 40,
      clientY: 40,
    });
    expect(screen.getByRole("tooltip").textContent).toContain("Home base");
  });

  it("picks the next trip from the wishlist first", () => {
    render(<TravelMap />);
    const ca = screen.getByRole("button", { name: "California: not visited" });
    fireEvent.click(ca);
    fireEvent.click(screen.getByRole("button", { name: "California: visited" })); // -> wishlist
    fireEvent.click(screen.getByRole("button", { name: /Pick my next trip/ }));
    expect(document.querySelector('[aria-live="polite"]')?.textContent).toContain("California");
  });
});

describe("Contact: the dodging Say hi button", () => {
  it("dodges twice, then gives in", () => {
    vi.useFakeTimers();
    render(<Contact />);
    const link = () => screen.getByRole("link", { name: /Say hi|Too slow|Almost|Okay fine/ });

    expect(link().textContent).toBe("Say hi 👋");
    fireEvent.pointerEnter(link());
    expect(link().textContent).toContain("Too slow");
    fireEvent.pointerEnter(link());
    expect(link().textContent).toContain("Almost");

    fireEvent.pointerEnter(link()); // third time: no more dodging
    expect(link().textContent).toContain("Almost");

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(link().textContent).toContain("Okay fine");
    expect(link().getAttribute("href")).toBe("mailto:akkermancaitlin@gmail.com");
  });
});
