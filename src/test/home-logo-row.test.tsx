import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import HomeLogoRow from "@/components/home/HomeLogoRow";

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
function setup(reduced = false) {
  vi.useFakeTimers();
  vi.spyOn(window, "matchMedia").mockImplementation(query => ({
    matches: query.includes("reduced-motion") ? reduced : true,
    media: query, addEventListener: vi.fn(), removeEventListener: vi.fn(),
  } as unknown as MediaQueryList));
  vi.stubGlobal("IntersectionObserver", class {
    constructor(private callback: IntersectionObserverCallback) {}
    observe(target: Element) { this.callback([{ isIntersecting: true, target } as IntersectionObserverEntry], this as unknown as IntersectionObserver); }
    disconnect() {}
  });
  const frame = vi.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
  const view = render(<HomeLogoRow />);
  const row = screen.getByRole("region", { name: "Brands we've worked with" }).querySelectorAll<HTMLDivElement>(".home-logo-scroll")[0];
  Object.defineProperty(row, "scrollWidth", { value: 20000 });
  Object.defineProperty(row, "clientWidth", { value: 1280 });
  return { row, frame, view };
}
describe("brand logo row", () => {
  it("shows all 48 noninteractive logos with actual size attributes and matching hidden duplicates", () => {
    const { row } = setup();
    const logos = screen.getAllByRole("img");
    expect(logos).toHaveLength(48);
    expect(new Set(logos.map(logo => logo.getAttribute("alt"))).size).toBe(48);
    for (const logo of logos) {
      const width = logo.getAttribute("alt") === "I Am Zambia logo" ? "584" : logo.getAttribute("alt") === "Powerit logo" ? "526" : "600";
      expect(logo).toHaveAttribute("width", width);
      expect(Number(logo.getAttribute("height"))).toBeGreaterThan(0);
      expect(logo).not.toHaveAttribute("tabindex");
      expect(logo.closest("a,button")).toBeNull();
    }
    const region = screen.getByRole("region", { name: "Brands we've worked with" });
    expect(region.querySelectorAll(".home-logo-scroll")).toHaveLength(2);
    for (const strip of region.querySelectorAll(".home-logo-scroll")) {
      expect(strip.querySelector('.home-logo-set:not([aria-hidden])')?.querySelectorAll("img")).toHaveLength(24);
      expect(strip.querySelector('[aria-hidden="true"]')?.querySelectorAll("img")).toHaveLength(24);
      const order = (selector: string) => Array.from(strip.querySelectorAll(`${selector} img`)).map(img => img.getAttribute("alt"));
      expect(order('[aria-hidden="true"]')).toEqual(order('.home-logo-set:not([aria-hidden])'));
    }
  });
  it("shuffles on a new mount but keeps the order stable on rerenders", () => {
    const random = vi.spyOn(Math, "random").mockReturnValue(0);
    const { view } = setup();
    const order = () => screen.getAllByRole("img").map(img => img.getAttribute("alt"));
    const first = order();
    const calls = random.mock.calls.length;
    view.rerender(<HomeLogoRow />);
    expect(order()).toEqual(first);
    expect(random).toHaveBeenCalledTimes(calls);
    view.unmount();
    random.mockReturnValue(0.999);
    render(<HomeLogoRow />);
    expect(order()).not.toEqual(first);
    expect([...order()].sort()).toEqual([...first].sort());
  });
  it("moves right and keeps moving during hover, pointer, touch and wheel input", () => {
    const { row, frame } = setup();
    const tick = frame.mock.calls[0][0];
    const cancel = vi.spyOn(window, "cancelAnimationFrame");
    cancel.mockClear();
    tick(1000); tick(2000);
    expect(row.scrollLeft).toBe(9970);
    fireEvent.mouseEnter(row);
    fireEvent.pointerDown(row);
    fireEvent.touchStart(row);
    fireEvent.wheel(row, { deltaX: 140 });
    expect(cancel).not.toHaveBeenCalled();
    tick(3000);
    expect(row.scrollLeft).toBe(9940);
    fireEvent.touchEnd(window, { touches: [] });
    fireEvent.mouseLeave(row);
    expect(cancel).not.toHaveBeenCalled();
  });
  it("does not auto-scroll with reduced motion", () => {
    const { row, frame } = setup(true);
    vi.advanceTimersByTime(3000);
    expect(frame).not.toHaveBeenCalled();
    expect(row.scrollLeft).toBe(0);
  });
  it("moves the bottom row left, opposite the top row", () => {
    const { frame } = setup();
    const bottom = screen.getByRole("region", { name: "Brands we've worked with" }).querySelectorAll<HTMLDivElement>(".home-logo-scroll")[1];
    Object.defineProperty(bottom, "scrollWidth", { value: 20000 });
    Object.defineProperty(bottom, "clientWidth", { value: 1280 });
    const tick = frame.mock.calls.at(-1)![0];
    tick(1000); tick(2000);
    expect(bottom.scrollLeft).toBe(30);
    tick(3000);
    expect(bottom.scrollLeft).toBe(60);
  });
  it("pauses while the tab is hidden and resumes when visible", () => {
    const { frame } = setup();
    const hidden = vi.spyOn(document, "hidden", "get");
    hidden.mockReturnValue(true);
    frame.mockClear();
    fireEvent(document, new Event("visibilitychange"));
    expect(frame).not.toHaveBeenCalled();
    hidden.mockReturnValue(false);
    fireEvent(document, new Event("visibilitychange"));
    expect(frame).toHaveBeenCalledTimes(2);
  });
  it("pauses offscreen and resumes when the row comes into view", () => {
    let notify: IntersectionObserverCallback;
    vi.stubGlobal("IntersectionObserver", class {
      constructor(callback: IntersectionObserverCallback) { notify = callback; }
      observe() {}
      disconnect() {}
    });
    const frame = vi.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
    render(<HomeLogoRow />);
    const row = screen.getByRole("region", { name: "Brands we've worked with" });
    expect(frame).not.toHaveBeenCalled();
    notify!([{ isIntersecting: true, target: row } as unknown as IntersectionObserverEntry], {} as IntersectionObserver);
    expect(frame).toHaveBeenCalledTimes(1);
    frame.mockClear();
    notify!([{ isIntersecting: false, target: row } as unknown as IntersectionObserverEntry], {} as IntersectionObserver);
    expect(frame).not.toHaveBeenCalled();
  });
});