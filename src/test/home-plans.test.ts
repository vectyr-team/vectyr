import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import HomePricing from "@/components/home/HomePricing";
import { BRAND_OPTIONS, PLANS, brandLabel, buildCallUrl, planSummary } from "@/lib/home-plans";

describe("home plan builder", () => {
  it("starts empty and keeps card and checkbox selections synchronized", () => {
    render(createElement(MemoryRouter, null, createElement(HomePricing)));
    try {
      expect(screen.getAllByRole("button", { name: "Add to my plan" })).toHaveLength(3);
      screen.getAllByRole("checkbox").forEach((checkbox) => expect(checkbox).not.toBeChecked());
      expect(screen.getByText("Pick plans to see your monthly price.")).toBeInTheDocument();
      expect(screen.getByText("0")).toBeInTheDocument();
      expect(screen.queryByText("Commitment")).not.toBeInTheDocument();
      expect(screen.queryByText("Ad spend")).not.toBeInTheDocument();
      expect(screen.queryByText("Always included")).not.toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Book a discovery call" })).toHaveAttribute("href", "https://vectyr.com/call");
      fireEvent.click(screen.getAllByRole("button", { name: "Add to my plan" })[1]);
      expect(screen.getByRole("checkbox", { name: /Meta Ad Lead Gen/ })).toBeChecked();
      expect(screen.getByRole("button", { name: "In your plan" })).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByRole("link", { name: "Book a call about this plan" })).toHaveAttribute("href", buildCallUrl(["meta"]));
      expect(screen.queryByText("Commitment")).not.toBeInTheDocument();
      expect(screen.queryByText("Ad spend")).not.toBeInTheDocument();
      expect(screen.queryByText("Always included")).not.toBeInTheDocument();
      fireEvent.click(screen.getByRole("checkbox", { name: /Meta Ad Lead Gen/ }));
      expect(screen.getAllByRole("button", { name: "Add to my plan" })).toHaveLength(3);
      expect(screen.getByRole("link", { name: "Book a discovery call" })).toHaveAttribute("href", "https://vectyr.com/call");
    } finally {
      cleanup();
    }
  });

  it("charges the listed monthly prices", () => {
    const price = (id: string) => PLANS.find((p) => p.id === id)?.price;
    expect(price("seo")).toBe(995);
    expect(price("meta")).toBe(1495);
    expect(price("web")).toBe(995);
  });

  it("gives no discount for one plan", () => {
    const s = planSummary(["meta"]);
    expect(s.off).toBe(0);
    expect(s.total).toBe(1495);
  });

  it("takes $250 off two plans", () => {
    const s = planSummary(["seo", "meta"]);
    expect(s.off).toBe(250);
    expect(s.total).toBe(995 + 1495 - 250);
  });

  it("takes $500 off three plans", () => {
    const s = planSummary(["seo", "meta", "web"]);
    expect(s.off).toBe(500);
    expect(s.total).toBe(995 + 1495 + 995 - 500);
  });

  it("shows a 6 month minimum when SEO or Website is picked", () => {
    expect(planSummary(["seo"]).term).toBe("6 month minimum");
    expect(planSummary(["web"]).term).toBe("6 month minimum");
    expect(planSummary(["meta", "web"]).term).toBe("6 month minimum");
  });

  it("is month to month for Meta alone and blank with nothing picked", () => {
    expect(planSummary(["meta"]).term).toBe("Month to month");
    expect(planSummary([]).term).toBe("");
    expect(planSummary([]).total).toBe(0);
  });
});

describe("discovery call link from the plan builder", () => {
  it("is the plain link with nothing picked", () => {
    expect(buildCallUrl([], "none")).toBe("https://vectyr.com/call");
  });

  it("carries one plan and its total, without a brand option", () => {
    expect(buildCallUrl(["meta"], "none")).toBe("https://vectyr.com/call?services=Meta%20Ad%20Lead%20Gen&plan_total=1495");
  });

  it("carries two plans in order with a brand option and the discounted total", () => {
    expect(buildCallUrl(["meta", "seo"], "rebrand")).toBe(
      "https://vectyr.com/call?services=Local%20SEO%20%2B%20AEO,Meta%20Ad%20Lead%20Gen&brand_option=Rebrand&plan_total=2240",
    );
  });

  it("carries all three plans with the $500 discount", () => {
    expect(buildCallUrl(["web", "seo", "meta"], "none")).toBe(
      "https://vectyr.com/call?services=Local%20SEO%20%2B%20AEO,Meta%20Ad%20Lead%20Gen,Custom%20Website&plan_total=2985",
    );
  });

  it("decodes back to the booking form's exact option labels, keeping the plus sign", () => {
    const url = buildCallUrl(["seo", "meta"], "brand-refresh");
    expect(url).toContain("%2B");
    expect(url).not.toContain("+");
    const params = new URL(url).searchParams;
    expect(params.get("services")).toBe("Local SEO + AEO,Meta Ad Lead Gen");
    expect(params.get("services")!.split(",")[0]).toBe("Local SEO + AEO");
    expect(params.get("brand_option")).toBe("Brand refresh");
    expect(params.get("plan_total")).toBe("2240");
  });

  it("carries only the brand option when no plan is picked", () => {
    expect(buildCallUrl([], "new-brand")).toBe("https://vectyr.com/call?brand_option=New%20brand");
  });

  it("labels brand options with their one-time prices", () => {
    expect(BRAND_OPTIONS.map(brandLabel)).toEqual([
      "No brand work",
      "Brand refresh, $5,500 one-time",
      "Rebrand, $6,500 one-time",
      "New brand, $7,500 one-time",
    ]);
  });
});
