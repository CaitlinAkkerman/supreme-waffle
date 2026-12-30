import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { EntryGate } from "@/components/about/EntryGate";

function Page() {
  return (
    <>
      <EntryGate />
      <header>header</header>
      <main>main</main>
      <footer>footer</footer>
    </>
  );
}

const popAll = () => {
  for (const bubble of screen.getAllByRole("button", { name: /^Pop:/ })) fireEvent.click(bubble);
};

beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  document.body.innerHTML = "";
  document.body.style.overflow = "";
});

describe("EntryGate", () => {
  it("starts locked: shows the game and blocks the page behind it", () => {
    render(<Page />);
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(screen.getByText("0 / 5 popped")).toBeTruthy();
    expect(screen.getByRole("main").hasAttribute("inert")).toBe(true);
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("lets you in after popping every bubble", () => {
    render(<Page />);
    popAll();
    expect(screen.getByText("5 / 5 popped")).toBeTruthy();
    expect(screen.getByText("Silence broken.")).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("main").hasAttribute("inert")).toBe(false);
    expect(document.body.style.overflow).toBe("");
    expect(localStorage.getItem("gate-passed")).toBe("1");
  });

  it("counts each bubble once, even if clicked repeatedly", () => {
    render(<Page />);
    const first = screen.getByRole("button", { name: "Pop: um…" });
    fireEvent.click(first);
    fireEvent.click(first);
    expect(screen.getByText("1 / 5 popped")).toBeTruthy();
  });

  it("has an always-available way in without playing", () => {
    render(<Page />);
    fireEvent.click(screen.getByRole("button", { name: /Just let me in/ }));
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("main").hasAttribute("inert")).toBe(false);
  });

  it("skips the game for a visitor who already got in", () => {
    localStorage.setItem("gate-passed", "1");
    render(<Page />);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("main").hasAttribute("inert")).toBe(false);
  });

  it("still works if the browser blocks storage", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    render(<Page />);
    expect(screen.getByRole("dialog")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Just let me in/ }));
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByRole("dialog")).toBeNull();
    vi.restoreAllMocks();
  });

  it("server page and browser page match (no hydration warnings)", async () => {
    const errors: string[] = [];
    const spy = vi.spyOn(console, "error").mockImplementation((...a) => {
      errors.push(a.map(String).join(" "));
    });
    const container = document.createElement("div");
    container.innerHTML = renderToString(<Page />);
    document.body.appendChild(container);
    expect(container.querySelector("#entry-gate")).toBeTruthy();

    await act(async () => {
      hydrateRoot(container, <Page />);
    });

    expect(errors.filter((e) => /hydrat|did not match|mismatch/i.test(e))).toEqual([]);
    spy.mockRestore();
  });
});