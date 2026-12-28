/** Plan details the home page's plan builder passes to the discovery call page. */
export const PLAN_PARAMS = ["services", "brand_option", "plan_total"] as const;

/**
 * Copies the page's plan details onto an embedded form's address.
 * Keeps everything the address already has, adds only the details present on
 * the page, leaves commas unencoded, and returns the address untouched when
 * there is nothing to add.
 */
export function mergePlanParams(src: string, pageSearch: string): string {
  if (!src) return src;
  const page = new URLSearchParams(pageSearch);
  const hashAt = src.indexOf("#");
  const base = hashAt === -1 ? src : src.slice(0, hashAt);
  const hash = hashAt === -1 ? "" : src.slice(hashAt);
  const queryAt = base.indexOf("?");
  const existing = new URLSearchParams(queryAt === -1 ? "" : base.slice(queryAt + 1));

  const added: string[] = [];
  for (const key of PLAN_PARAMS) {
    const value = page.get(key);
    if (!value || existing.has(key)) continue;
    added.push(`${key}=${encodeURIComponent(value).replace(/%2C/gi, ",")}`);
  }
  if (!added.length) return src;

  const joiner = queryAt === -1 ? "?" : base.endsWith("?") || base.endsWith("&") ? "" : "&";
  return base + joiner + added.join("&") + hash;
}
