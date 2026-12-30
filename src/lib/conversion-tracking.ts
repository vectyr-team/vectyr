// GA4 conversion events for the public site: booking button clicks, phone
// clicks and completed bookings from the embedded calendar. Everything here
// is wrapped so tracking can never break the page.

type TrackingState = { installed: boolean; bookingSent: boolean };
type TrackingWindow = Window & {
  __vectyrConversionTracking?: TrackingState;
  gtag?: unknown;
  dataLayer?: unknown[];
};

const BOOK_LABELS = ["book a discovery call", "book a call about this plan"];
const PHONE_DIGITS = "5128791233";
const BOOKING_ORIGINS = ["https://links.vectyr.com", "https://api.leadconnectorhq.com", "https://msgsndr.com"];
const BOOKING_MESSAGE = "msgsndr-booking-complete";

function send(name: string, params: Record<string, string>) {
  const w = window as TrackingWindow;
  if (typeof w.gtag === "function") {
    (w.gtag as (...args: unknown[]) => void)("event", name, params);
    return;
  }
  const layer = (w.dataLayer = w.dataLayer || []);
  // gtag.js expects the Arguments object itself, not an array.
  (function (..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    layer.push(arguments);
  })("event", name, params);
}

const normalize = (text: string | null | undefined) => (text || "").replace(/\s+/g, " ").trim();

function sectionName(el: Element): string {
  const box = el.closest("section, header, footer");
  if (!box) return "";
  if (box.id) return box.id;
  const heading = normalize(box.querySelector("h1, h2, h3")?.textContent);
  if (heading) return heading.slice(0, 60);
  return box.tagName.toLowerCase();
}

const page = () => ({ page_location: window.location.href, page_path: window.location.pathname });

function onClick(event: Event) {
  try {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const control = target.closest("a, button");
    if (!control) return;

    const label = normalize(control.textContent);
    if (BOOK_LABELS.includes(label.toLowerCase())) {
      send("book_call_click", {
        link_url: control instanceof HTMLAnchorElement ? control.href : "",
        link_text: label,
        ...page(),
        section: sectionName(control),
      });
    }

    const link = target.closest("a");
    const href = link?.getAttribute("href") || "";
    if (link && /^tel:/i.test(href.trim())) {
      const digits = href.replace(/\D/g, "");
      if (digits === PHONE_DIGITS || digits === "1" + PHONE_DIGITS) {
        send("phone_click", { link_url: link.href, ...page(), section: sectionName(link) });
      }
    }
  } catch {
    // Tracking must never break the site.
  }
}

function onMessage(event: MessageEvent) {
  try {
    const state = (window as TrackingWindow).__vectyrConversionTracking;
    if (!state || state.bookingSent) return;
    if (!BOOKING_ORIGINS.includes(event.origin)) return;

    let data: unknown = event.data;
    if (typeof data === "string") {
      try {
        data = JSON.parse(data);
      } catch {
        return;
      }
    }
    if (!Array.isArray(data) || data[0] !== BOOKING_MESSAGE) return;

    state.bookingSent = true;
    const details = data[1] as { calendarId?: unknown } | null | undefined;
    const calendarId = details && typeof details === "object" ? details.calendarId : "";
    send("book_call_complete", { calendar_id: calendarId == null ? "" : String(calendarId), ...page() });
  } catch {
    // Tracking must never break the site.
  }
}

export function installConversionTracking() {
  try {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    const w = window as TrackingWindow;
    if (w.__vectyrConversionTracking?.installed) return;
    w.__vectyrConversionTracking = { installed: true, bookingSent: false };
    document.addEventListener("click", onClick, true);
    window.addEventListener("message", onMessage);
  } catch {
    // Tracking must never break the site.
  }
}
