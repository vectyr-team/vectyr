import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import HomeGallery from "@/components/home/HomeGallery";

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });
describe("brand work lightbox", () => {
  it("drags the row without opening an image, and still opens images on a normal click", () => {
    render(<HomeGallery />);
    const gallery = screen.getByRole("region", { name: "Brand work gallery" });
    const card = screen.getByRole("button", { name: "Open Vital Wealth and Retirement brand" });
    Object.defineProperty(gallery, "scrollWidth", { value: 9600 });
    Object.defineProperty(gallery, "clientWidth", { value: 1280 });
    const pointer = (type: string, x: number) => {
      const event = new MouseEvent(type, { clientX: x, button: 0, bubbles: true });
      Object.defineProperty(event, "pointerType", { value: "mouse" });
      fireEvent(type === "pointerdown" ? card : window, event);
    };
    pointer("pointerdown", 300);
    pointer("pointermove", 180);
    expect(gallery.scrollLeft).toBe(120);
    pointer("pointerup", 180);
    fireEvent.click(card, { detail: 1 });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    pointer("pointerdown", 180);
    pointer("pointerup", 180);
    fireEvent.click(card, { detail: 1 });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
  it("resumes after the pointer leaves even when a gallery card still has focus", () => {
    vi.useFakeTimers();
    vi.spyOn(window, "matchMedia").mockImplementation(query => ({
      matches: query.includes("hover: hover"), media: query,
      addEventListener: vi.fn(), removeEventListener: vi.fn(),
    } as unknown as MediaQueryList));
    vi.stubGlobal("IntersectionObserver", class {
      constructor(private callback: IntersectionObserverCallback) {}
      observe(target: Element) { this.callback([{ isIntersecting: true, target } as IntersectionObserverEntry], this as unknown as IntersectionObserver); }
      disconnect() {}
    });
    const frame = vi.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
    render(<HomeGallery />);
    const gallery = screen.getByRole("region", { name: "Brand work gallery" });
    const card = screen.getByRole("button", { name: "Open Vital Wealth and Retirement brand" });
    fireEvent.mouseEnter(gallery);
    card.focus();
    frame.mockClear();
    vi.advanceTimersByTime(2000);
    expect(frame).not.toHaveBeenCalled();
    fireEvent.mouseLeave(gallery);
    vi.advanceTimersByTime(1500);
    expect(frame).toHaveBeenCalledTimes(1);
    expect(card).toHaveFocus();
    vi.unstubAllGlobals();
  });
  it("opens the chosen image and cycles through all twelve in order", () => {
    render(<HomeGallery />);
    fireEvent.click(screen.getByRole("button", { name: "Open Rx Rehab Physical Therapy brand" }));
    expect(screen.getByRole("dialog")).toContainElement(screen.getByRole("img", { name: "Rx Rehab Physical Therapy brand" }));
    expect(screen.getByText("3 / 12")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next image" }));
    expect(screen.getByText("4 / 12")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowLeft" });
    expect(screen.getByText("3 / 12")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Previous image" }));
    fireEvent.click(screen.getByRole("button", { name: "Previous image" }));
    fireEvent.click(screen.getByRole("button", { name: "Previous image" }));
    expect(screen.getByText("12 / 12")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next image" }));
    expect(screen.getByText("1 / 12")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^Close$/ }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
  it("uses horizontal touch swipes to navigate but ignores vertical swipes", () => {
    render(<HomeGallery />);
    fireEvent.click(screen.getByRole("button", { name: "Open Vital Wealth and Retirement brand" }));
    const image = screen.getByRole("dialog").querySelector("img")!;
    fireEvent.touchStart(image, { touches: [{ clientX: 250, clientY: 100 }], changedTouches: [{ clientX: 250, clientY: 100 }] });
    fireEvent.touchEnd(image, { changedTouches: [{ clientX: 150, clientY: 105 }] });
    expect(screen.getByText("2 / 12")).toBeInTheDocument();
    fireEvent.touchStart(image, { touches: [{ clientX: 150, clientY: 100 }], changedTouches: [{ clientX: 150, clientY: 100 }] });
    fireEvent.touchEnd(image, { changedTouches: [{ clientX: 160, clientY: 200 }] });
    expect(screen.getByText("2 / 12")).toBeInTheDocument();
  });
});
