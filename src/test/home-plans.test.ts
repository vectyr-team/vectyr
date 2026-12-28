import { describe, it, expect } from "vitest";
import { BRAND_OPTIONS, PLANS, brandLabel, buildCallUrl, planSummary } from "@/lib/home-plans";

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

describe("discovery call link from the plan builder", () => {
  it("is the plain link with nothing picked", () => {
    expect(buildCallUrl([], "none")).toBe("https://vectyr.com/call");
  });

  it("carries one plan and its total, without a brand option", () => {
    expect(buildCallUrl(["meta"], "none")).toBe("https://vectyr.com/call?services=meta-ads&plan_total=1495");
  });

  it("carries two plans in order with a brand option and the discounted total", () => {
    expect(buildCallUrl(["meta", "seo"], "rebrand")).toBe(
      "https://vectyr.com/call?services=local-seo-aeo,meta-ads&brand_option=rebrand&plan_total=2240",
    );
  });

  it("carries all three plans with the $500 discount", () => {
    expect(buildCallUrl(["web", "seo", "meta"], "none")).toBe(
      "https://vectyr.com/call?services=local-seo-aeo,meta-ads,custom-website&plan_total=2985",
    );
  });

  it("carries only the brand option when no plan is picked", () => {
    expect(buildCallUrl([], "new-brand")).toBe("https://vectyr.com/call?brand_option=new-brand");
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
