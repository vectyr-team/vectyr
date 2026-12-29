import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import HomeGallery from "@/components/home/HomeGallery";

afterEach(cleanup);
describe("brand work lightbox", () => {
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
