import { describe, it, expect } from "vitest";
import { PLANS, planSummary } from "@/lib/home-plans";

describe("home plan builder", () => {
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
