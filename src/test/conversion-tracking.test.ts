import { beforeEach, describe, expect, it, vi } from "vitest";
import { installConversionTracking } from "@/lib/conversion-tracking";

type W = Window & {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
  __vectyrConversionTracking?: { installed: boolean; bookingSent: boolean };
};
const w = window as W;
let gtag: ReturnType<typeof vi.fn>;

// jsdom cannot navigate, so stop links from trying after tracking has run.
document.addEventListener("click", event => event.preventDefault());

beforeEach(() => {
  document.body.innerHTML = "";
  gtag = vi.fn();
  w.gtag = gtag;
  delete w.dataLayer;
  installConversionTracking();
  w.__vectyrConversionTracking!.bookingSent = false;
});

const click = (selector: string) =>
  document.querySelector(selector)!.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
const events = (name: string) => gtag.mock.calls.filter(call => call[0] === "event" && call[1] === name);
const booked = (origin: string, data: unknown = ["msgsndr-booking-complete", { fingerprint: "f1", calendarId: "cal_1" }]) =>
  window.dispatchEvent(new MessageEvent("message", { origin, data }));

describe("conversion tracking", () => {
  it("counts a Book a discovery call link once, with its address and section", () => {
    document.body.innerHTML = `<section><h2>  Ready when   you are. </h2>
      <a href="https://vectyr.com/call"><span id="inner">Book a  Discovery call</span> <svg aria-hidden="true"></svg></a></section>`;
    click("#inner");
    expect(events("book_call_click")).toHaveLength(1);
    expect(events("book_call_click")[0][2]).toEqual({
      link_url: "https://vectyr.com/call",
      link_text: "Book a Discovery call",
      page_location: window.location.href,
      page_path: window.location.pathname,
      section: "Ready when you are.",
    });
  });

  it("uses the section id when there is one, and the tag name when there is no heading", () => {
    document.body.innerHTML = `<section id="pricing"><h2>Plans</h2><button id="a">Book a discovery call</button></section>
      <footer><a id="b" href="/call">Book a discovery call</a></footer>`;
    click("#a");
    click("#b");
    const sent = events("book_call_click").map(call => call[2]);
    expect(sent[0]).toMatchObject({ section: "pricing", link_url: "" });
    expect(sent[1]).toMatchObject({ section: "footer", link_url: new URL("/call", window.location.href).href });
  });

  it("counts the plan builder's Book a call about this plan button", () => {
    document.body.innerHTML = `<a id="plan" href="https://vectyr.com/call?services=meta-ads">Book a call about this plan</a>`;
    click("#plan");
    expect(events("book_call_click")).toHaveLength(1);
    expect(events("book_call_click")[0][2]).toMatchObject({
      link_url: "https://vectyr.com/call?services=meta-ads",
      link_text: "Book a call about this plan",
      section: "",
    });
  });

  it("does not count Discovery navigation links", () => {
    document.body.innerHTML = `<header><a id="n1" href="/call">Discovery</a><a id="n2" href="/call">Discovery Call</a></header>`;
    click("#n1");
    click("#n2");
    expect(gtag).not.toHaveBeenCalled();
  });

  it("counts a click on the Vectyr phone number", () => {
    document.body.innerHTML = `<footer id="contact"><a id="p1" href="tel:+15128791233"><span>(512) 879-1233</span></a>
      <a id="p2" href="tel:(512) 879-1233">Call</a></footer>`;
    click("#p1 span");
    click("#p2");
    expect(events("phone_click")).toHaveLength(2);
    expect(events("phone_click")[0][2]).toEqual({
      link_url: "tel:+15128791233",
      page_location: window.location.href,
      page_path: window.location.pathname,
      section: "contact",
    });
  });

  it("does not count a different phone number", () => {
    document.body.innerHTML = `<a id="other" href="tel:+15125550100">Call</a>`;
    click("#other");
    expect(gtag).not.toHaveBeenCalled();
  });

  it("counts a completed booking once, even when the calendar reports it twice", () => {
    booked("https://links.vectyr.com");
    booked("https://links.vectyr.com", JSON.stringify(["msgsndr-booking-complete", { calendarId: "cal_1" }]));
    expect(events("book_call_complete")).toHaveLength(1);
    expect(events("book_call_complete")[0][2]).toEqual({
      calendar_id: "cal_1",
      page_location: window.location.href,
      page_path: window.location.pathname,
    });
  });

  it("accepts the booking message as a JSON string", () => {
    booked("https://links.vectyr.com", JSON.stringify(["msgsndr-booking-complete", { calendarId: "cal_2" }]));
    expect(events("book_call_complete")[0][2]).toMatchObject({ calendar_id: "cal_2" });
  });

  it("ignores the booking message from any other origin, and other messages", () => {
    booked("https://evil.example.com");
    booked("https://links.vectyr.com.evil.example.com");
    booked("http://links.vectyr.com");
    booked("https://links.vectyr.com", ["something-else", {}]);
    booked("https://links.vectyr.com", "not json");
    expect(gtag).not.toHaveBeenCalled();
  });

  it("does not double count when installed twice", () => {
    installConversionTracking();
    installConversionTracking();
    document.body.innerHTML = `<a id="cta" href="/call">Book a discovery call</a><a id="tel" href="tel:5128791233">Call</a>`;
    click("#cta");
    click("#tel");
    booked("https://links.vectyr.com");
    expect(events("book_call_click")).toHaveLength(1);
    expect(events("phone_click")).toHaveLength(1);
    expect(events("book_call_complete")).toHaveLength(1);
  });

  it("queues the event the way gtag does when gtag is missing, and never throws", () => {
    delete w.gtag;
    document.body.innerHTML = `<a id="cta" href="/call">Book a discovery call</a>`;
    expect(() => click("#cta")).not.toThrow();
    expect(w.dataLayer).toHaveLength(1);
    const queued = w.dataLayer![0] as ArrayLike<unknown>;
    expect(Array.isArray(queued)).toBe(false);
    expect(Array.from(queued).slice(0, 2)).toEqual(["event", "book_call_click"]);

    w.gtag = () => { throw new Error("blocked"); };
    expect(() => click("#cta")).not.toThrow();
  });
});
