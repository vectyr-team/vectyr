export type PlanId = "seo" | "meta" | "web";

export interface Plan {
  id: PlanId;
  tag: string;
  name: string;
  price: number;
  unit: string;
  term: string;
  pitch: string;
  items: string[];
}

export const BOOK_URL = "https://vectyr.com/call";
export const PHONE_HREF = "tel:+15128791233";

export const PLANS: Plan[] = [
  {
    id: "seo",
    tag: "Get found",
    name: "Local SEO + AEO",
    price: 995,
    unit: "a month",
    term: "6 month minimum",
    pitch: "Show up when people nearby search Google, check the map or ask an AI assistant who to call.",
    items: [
      "Local SEO and AI search (AEO) optimization",
      "Yext Listings Sync across 70+ directories",
      "Google Business Profile management",
      "Automated Google review requests",
      "Monthly analytics report",
    ],
  },
  {
    id: "meta",
    tag: "Get calls",
    name: "Meta Ad Lead Gen",
    price: 1495,
    unit: "a month, plus your ad spend",
    term: "Month to month",
    pitch: "Ads in front of the right neighbors, and a system that answers every lead, day or night.",
    items: [
      "Full Meta Ads campaign build",
      "Ongoing ad creative, testing and optimization",
      "AI follow-up automation",
      "AI-powered 24/7 call answering and instant texting",
      "AI-powered missed-call text back",
      "Dedicated local phone number",
      "Conversion landing pages as needed",
      "Weekly performance report",
    ],
  },
  {
    id: "web",
    tag: "Get chosen",
    name: "Custom Website",
    price: 995,
    unit: "a month, $0 upfront",
    term: "6 month minimum",
    pitch: "A site built to turn visitors into calls, with your whole brand system behind it and no build fee.",
    items: [
      "Custom conversion website, $0 upfront",
      "Hosting and maintenance",
      "New pages and new content",
      "Adjustments and redesigns as needed",
      "Full BrandHelix brand system",
      "Monthly analytics report",
    ],
  },
];

export const money = (n: number) => "$" + n.toLocaleString("en-US");

/** Monthly total for the picked plans: two plans take $250 off, three take $500 off. */
export function planSummary(picked: PlanId[]) {
  const chosen = PLANS.filter((s) => picked.includes(s.id));
  const list = chosen.reduce((a, s) => a + s.price, 0);
  const off = chosen.length === 3 ? 500 : chosen.length === 2 ? 250 : 0;
  const total = list - off;
  const term =
    picked.includes("web") || picked.includes("seo")
      ? "6 month minimum"
      : chosen.length
        ? "Month to month"
        : "";
  const next =
    chosen.length === 1
      ? "Add a second plan and save $250 every month."
      : chosen.length === 2
        ? "Add the third and save $500 every month."
        : chosen.length === 3
          ? "All three. Every hole plugged."
          : "Pick plans to see your monthly price.";
  return { chosen, list, off, total, term, next };
}

export type BrandOptionId = "none" | "brand-refresh" | "rebrand" | "new-brand";

export interface BrandOption {
  id: BrandOptionId;
  name: string;
  price: number;
}

/** Optional one-time brand work. Never part of the monthly total. */
export const BRAND_OPTIONS: BrandOption[] = [
  { id: "none", name: "No brand work", price: 0 },
  { id: "brand-refresh", name: "Brand refresh", price: 5500 },
  { id: "rebrand", name: "Rebrand", price: 6500 },
  { id: "new-brand", name: "New brand", price: 7500 },
];

/** "Brand refresh, $5,500 one-time", or just the name for "No brand work". */
export const brandLabel = (b: BrandOption) => (b.id === "none" ? b.name : `${b.name}, ${money(b.price)} one-time`);

/**
 * Discovery call link carrying the visitor's plan choices. The booking form only prefills when
 * values match its option labels exactly, so names are sent (encoded), with unencoded commas between services.
 */
export function buildCallUrl(picked: PlanId[], brand: BrandOptionId = "none") {
  const { chosen, total } = planSummary(picked);
  const params: string[] = [];
  if (chosen.length) params.push("services=" + chosen.map((s) => encodeURIComponent(s.name)).join(","));
  const brandOption = BRAND_OPTIONS.find((b) => b.id === brand);
  if (brandOption && brandOption.id !== "none") params.push("brand_option=" + encodeURIComponent(brandOption.name));
  if (chosen.length) params.push("plan_total=" + total);
  return params.length ? `${BOOK_URL}?${params.join("&")}` : BOOK_URL;
}
