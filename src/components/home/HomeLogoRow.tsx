import { useEffect, useRef } from "react";
import vital from "@/assets/logos/vital.png.asset.json";
import tillson from "@/assets/logos/tillson.png.asset.json";
import rxrehab from "@/assets/logos/rxrehab.png.asset.json";
import caribbean from "@/assets/logos/caribbean.png.asset.json";
import ehi from "@/assets/logos/ehi.png.asset.json";
import spearpoint from "@/assets/logos/spearpoint.png.asset.json";
import brt from "@/assets/logos/brt.png.asset.json";
import scratch from "@/assets/logos/scratch.png.asset.json";
import tdooz from "@/assets/logos/tdooz.png.asset.json";
import eapi from "@/assets/logos/eapi.png.asset.json";
import adventure from "@/assets/logos/adventure.png.asset.json";
import strata from "@/assets/logos/strata.png.asset.json";
import align from "@/assets/logos/align.png.asset.json";
import benefits from "@/assets/logos/benefits.png.asset.json";
import bloom from "@/assets/logos/bloom.png.asset.json";
import bobmiller from "@/assets/logos/bobmiller.png.asset.json";
import element from "@/assets/logos/element.png.asset.json";
import ev from "@/assets/logos/ev.png.asset.json";
import fern from "@/assets/logos/fern.png.asset.json";
import fn from "@/assets/logos/fn.png.asset.json";
import fp from "@/assets/logos/fp.png.asset.json";
import g2 from "@/assets/logos/g2.png.asset.json";
import grit from "@/assets/logos/grit.png.asset.json";
import healthius from "@/assets/logos/healthius.png.asset.json";
import hn from "@/assets/logos/hn.png.asset.json";
import hometown from "@/assets/logos/hometown.png.asset.json";
import iaz from "@/assets/logos/iaz.png.asset.json";
import lcc from "@/assets/logos/lcc.png.asset.json";
import lr from "@/assets/logos/lr.png.asset.json";
import mc from "@/assets/logos/mc.png.asset.json";
import mt from "@/assets/logos/mt.png.asset.json";
import ngenx from "@/assets/logos/ngenx.png.asset.json";
import nonas from "@/assets/logos/nonas.png.asset.json";
import noshit from "@/assets/logos/noshit.png.asset.json";
import onsite from "@/assets/logos/onsite.png.asset.json";
import photomob from "@/assets/logos/photomob.png.asset.json";
import powerit from "@/assets/logos/powerit.png.asset.json";
import progenix from "@/assets/logos/progenix.png.asset.json";
import qonfab from "@/assets/logos/qonfab.png.asset.json";
import quake from "@/assets/logos/quake.png.asset.json";
import quickfresh from "@/assets/logos/quickfresh.png.asset.json";
import sorenson from "@/assets/logos/sorenson.png.asset.json";
import sylvan from "@/assets/logos/sylvan.png.asset.json";
import synductor from "@/assets/logos/synductor.png.asset.json";
import timelytutor from "@/assets/logos/timelytutor.png.asset.json";
import toprecruit from "@/assets/logos/toprecruit.png.asset.json";
import v2e from "@/assets/logos/v2e.png.asset.json";
import wicked from "@/assets/logos/wicked.png.asset.json";

const LOGOS = [
  { asset: vital, alt: "Vital Wealth and Retirement logo", width: 600, height: 166 },
  { asset: tillson, alt: "Tillson Industrial Mechanics logo", width: 600, height: 119 },
  { asset: rxrehab, alt: "Rx Rehab Physical Therapy logo", width: 600, height: 95 },
  { asset: caribbean, alt: "Caribbean Window Designs logo", width: 600, height: 149 },
  { asset: ehi, alt: "Energy Home Improvements logo", width: 600, height: 136 },
  { asset: spearpoint, alt: "Spearpoint logo", width: 600, height: 109 },
  { asset: brt, alt: "Battle Ready Tech logo", width: 600, height: 270 },
  { asset: scratch, alt: "Scratch Burger logo", width: 600, height: 154 },
  { asset: tdooz, alt: "tdooz logo", width: 600, height: 178 },
  { asset: eapi, alt: "effortlessAPI logo", width: 600, height: 137 },
  { asset: adventure, alt: "Adventure Sports Storage logo", width: 600, height: 305 },
  { asset: strata, alt: "Strata Construction logo", width: 600, height: 146 },
  { asset: align, alt: "Align logo", width: 600, height: 276 },
  { asset: benefits, alt: "Benefits Roadmap logo", width: 600, height: 191 },
  { asset: bloom, alt: "Bloom Financial logo", width: 600, height: 250 },
  { asset: bobmiller, alt: "Bob Miller Middle School logo", width: 600, height: 191 },
  { asset: element, alt: "Element Real Estate Brokers logo", width: 600, height: 174 },
  { asset: ev, alt: "Energy Ventures logo", width: 600, height: 148 },
  { asset: fern, alt: "Fern Thatcher Co. logo", width: 600, height: 166 },
  { asset: fn, alt: "Faith Nation logo", width: 600, height: 274 },
  { asset: fp, alt: "Future Prospects logo", width: 600, height: 220 },
  { asset: g2, alt: "G2 Arms logo", width: 600, height: 144 },
  { asset: grit, alt: "Grit logo", width: 600, height: 369 },
  { asset: healthius, alt: "Healthius logo", width: 600, height: 119 },
  { asset: hn, alt: "HealthNews logo", width: 600, height: 97 },
  { asset: hometown, alt: "Hometown Leatherworks logo", width: 600, height: 134 },
  { asset: iaz, alt: "I Am Zambia logo", width: 584, height: 600 },
  { asset: lcc, alt: "Life Christian Church logo", width: 600, height: 172 },
  { asset: lr, alt: "Liberty Roundtable logo", width: 600, height: 187 },
  { asset: mc, alt: "Munchies Coffee logo", width: 600, height: 156 },
  { asset: mt, alt: "myTourney logo", width: 600, height: 108 },
  { asset: ngenx, alt: "NGENX logo", width: 600, height: 178 },
  { asset: nonas, alt: "Nonna Sanza logo", width: 600, height: 115 },
  { asset: noshit, alt: "No Sh!t logo", width: 600, height: 321 },
  { asset: onsite, alt: "On-Site Wedding and Event Sitters logo", width: 600, height: 239 },
  { asset: photomob, alt: "Photomob logo", width: 600, height: 156 },
  { asset: powerit, alt: "Powerit logo", width: 600, height: 184 },
  { asset: progenix, alt: "Progenix logo", width: 600, height: 133 },
  { asset: qonfab, alt: "Qonfab logo", width: 600, height: 181 },
  { asset: quake, alt: "Quake logo", width: 600, height: 211 },
  { asset: quickfresh, alt: "QuickFresh logo", width: 600, height: 108 },
  { asset: sorenson, alt: "Sorenson Pediatric Dentistry logo", width: 600, height: 140 },
  { asset: sylvan, alt: "Sylvan Technologies logo", width: 600, height: 248 },
  { asset: synductor, alt: "Synductor logo", width: 600, height: 168 },
  { asset: timelytutor, alt: "Timely Tutor logo", width: 600, height: 182 },
  { asset: toprecruit, alt: "Top Recruit logo", width: 600, height: 491 },
  { asset: v2e, alt: "V2E logo", width: 600, height: 236 },
  { asset: wicked, alt: "Wicked Racks logo", width: 600, height: 120 },
];

const HomeLogoRow = () => {
  const rowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    let visible = !("IntersectionObserver" in window);
    let hovered = fine.matches && el.matches(":hover");
    let pressed = false;
    let touching = false;
    let disposed = false;
    let position = el.scrollLeft;
    let frame = 0;
    let previous = 0;
    let resumeAt = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const wrap = (value: number) => {
      const half = el.scrollWidth / 2;
      return half > el.clientWidth ? ((value % half) + half) % half : value;
    };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; previous = 0; };
    const tick = (now: number) => {
      if (previous) position = wrap(position - (now - previous) * 0.03);
      previous = now;
      el.scrollLeft = position;
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      stop(); clearTimeout(timer);
      if (disposed || reduced.matches || !visible || document.hidden || hovered || pressed || touching) return;
      const remaining = resumeAt - performance.now();
      if (remaining > 0) { timer = setTimeout(sync, remaining); return; }
      position = wrap(el.scrollLeft);
      frame = requestAnimationFrame(tick);
    };
    const pause = () => { resumeAt = performance.now() + 1500; sync(); };
    const enter = () => { if (fine.matches) { hovered = true; pause(); } };
    const leave = () => { hovered = false; pause(); };
    const down = () => { pressed = true; pause(); };
    const up = () => { if (pressed) { pressed = false; pause(); } };
    const touchStart = () => { touching = true; pause(); };
    const touchEnd = (event: TouchEvent) => { if (touching) { touching = event.touches.length > 0; pause(); } };
    const scroll = () => {
      if (reduced.matches) return;
      const half = el.scrollWidth / 2;
      if (half > el.clientWidth && (el.scrollLeft < 0 || el.scrollLeft >= half)) el.scrollLeft = wrap(el.scrollLeft);
      else if (half > el.clientWidth && el.scrollLeft === 0 && (pressed || touching)) el.scrollLeft = half - 1;
      if (pressed || touching || performance.now() < resumeAt) { position = el.scrollLeft; pause(); }
    };
    const change = () => { if (reduced.matches) el.scrollLeft = position = 0; sync(); };
    const observer = "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }) : undefined;
    observer?.observe(el);
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    el.addEventListener("pointerdown", down, { passive: true });
    el.addEventListener("touchstart", touchStart, { passive: true });
    el.addEventListener("wheel", pause, { passive: true });
    el.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("touchend", touchEnd, { passive: true });
    window.addEventListener("touchcancel", touchEnd, { passive: true });
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", change);
    sync();
    return () => {
      disposed = true; stop(); clearTimeout(timer); observer?.disconnect();
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("touchstart", touchStart);
      el.removeEventListener("wheel", pause);
      el.removeEventListener("scroll", scroll);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("touchend", touchEnd);
      window.removeEventListener("touchcancel", touchEnd);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", change);
    };
  }, []);
  return (
    <div className="relative">
      <div ref={rowRef} role="region" aria-label="Brands we've worked with" className="home-logo-scroll">
        <div className="home-gallery-track">
          {[false, true].map(duplicate => (
            <div key={String(duplicate)} className="home-logo-set" aria-hidden={duplicate || undefined}>
              {LOGOS.map(({ asset, alt, width, height }) => <img key={alt} src={asset.url} alt={alt} width={width} height={height} loading="lazy" decoding="async" draggable={false} />)}
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden className="home-gallery-edge home-gallery-edge-left" />
      <div aria-hidden className="home-gallery-edge home-gallery-edge-right" />
    </div>
  );
};
export default HomeLogoRow;
