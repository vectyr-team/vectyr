import { describe, it, expect } from "vitest";
import { mergePlanParams } from "@/lib/call-embed";

const FORM = "https://api.leadconnectorhq.com/widget/booking/abc123";

describe("passing plan details to the embedded form", () => {
  it("adds all three details and keeps commas unencoded", () => {
    expect(mergePlanParams(FORM, "?services=local-seo-aeo,meta-ads&brand_option=rebrand&plan_total=2240")).toBe(
      FORM + "?services=local-seo-aeo,meta-ads&brand_option=rebrand&plan_total=2240",
    );
  });

  it("keeps the query parameters the form address already has", () => {
    expect(mergePlanParams(FORM + "?theme=light&x=1", "?services=meta-ads&plan_total=1495")).toBe(
      FORM + "?theme=light&x=1&services=meta-ads&plan_total=1495",
    );
  });

  it("adds only the details present on the page", () => {
    expect(mergePlanParams(FORM, "?brand_option=new-brand&utm_source=news")).toBe(FORM + "?brand_option=new-brand");
  });

  it("does nothing when the page has none of them", () => {
    expect(mergePlanParams(FORM + "?theme=light", "")).toBe(FORM + "?theme=light");
    expect(mergePlanParams(FORM, "?utm_source=news")).toBe(FORM);
  });

  it("does not overwrite a detail the form address already sets, and keeps the hash", () => {
    expect(mergePlanParams(FORM + "?plan_total=1#top", "?plan_total=2240&services=meta-ads")).toBe(
      FORM + "?plan_total=1&services=meta-ads#top",
    );
  });

  it("encodes unsafe characters", () => {
    expect(mergePlanParams(FORM, "?services=a%26b%20c")).toBe(FORM + "?services=a%26b%20c");
  });
});
