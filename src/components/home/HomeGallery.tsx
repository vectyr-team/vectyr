import { useEffect, useRef, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogClose } from "@/components/ui/dialog";
import vital from "@/assets/gallery/vital.jpg.asset.json";
import tillson from "@/assets/gallery/tillson.jpg.asset.json";
import rxrehab from "@/assets/gallery/rxrehab.jpg.asset.json";
import caribbean from "@/assets/gallery/caribbean.jpg.asset.json";
import ehi from "@/assets/gallery/ehi.jpg.asset.json";
import scratch from "@/assets/gallery/scratch.jpg.asset.json";
import justmeats from "@/assets/gallery/justmeats.jpg.asset.json";
import adventure from "@/assets/gallery/adventure.jpg.asset.json";
import tdooz from "@/assets/gallery/tdooz.jpg.asset.json";
import effortless from "@/assets/gallery/effortless.jpg.asset.json";
import jrnl from "@/assets/gallery/jrnl.jpg.asset.json";
import cover from "@/assets/gallery/cover.jpg.asset.json";

const IMAGES = [
  { asset: vital, alt: "Vital Wealth and Retirement brand" },
  { asset: tillson, alt: "Tillson Industrial Mechanics brand" },
  { asset: rxrehab, alt: "Rx Rehab Physical Therapy brand" },
  { asset: caribbean, alt: "Caribbean Window Designs brand" },
  { asset: ehi, alt: "Energy Home Improvements brand" },
  { asset: scratch, alt: "Scratch Burger brand" },
  { asset: justmeats, alt: "Just Meats brand" },
  { asset: adventure, alt: "Adventure Sports Storage brand" },
  { asset: tdooz, alt: "tdooz brand" },
  { asset: effortless, alt: "effortlessAPI brand" },
  { asset: jrnl, alt: "JRNL brand" },
  { asset: cover, alt: "A collage of brands Vectyr has built" },
];

const HomeGallery = () => {
  const rowRef = useRef<HTMLDivElement>(null);
  const clickedRef = useRef<HTMLButtonElement | null>(null);
  const swipeRef = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const open = active !== null;
  const move = (direction: number) => setActive(index => index === null ? null : (index + direction + IMAGES.length) % IMAGES.length);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let visible = !("IntersectionObserver" in window);
    let hovered = finePointer.matches && el.matches(":hover");
    let focused = !!el.querySelector(":focus-visible");
    let pressed = false;
    let touching = false;
    let mouseDrag: { startX: number; lastX: number } | null = null;
    let dragged = false;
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
      if (previous) position = wrap(position + (now - previous) * 0.03);
      previous = now;
      el.scrollLeft = position;
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      stop();
      clearTimeout(timer);
      if (disposed || open || reduced.matches || !visible || document.hidden || hovered || focused || pressed || touching) return;
      const remaining = resumeAt - performance.now();
      if (remaining > 0) { timer = setTimeout(sync, remaining); return; }
      position = wrap(el.scrollLeft);
      frame = requestAnimationFrame(tick);
    };
    const pause = () => { resumeAt = performance.now() + 1500; sync(); };
    const enter = () => { if (finePointer.matches) { hovered = true; pause(); } };
    const leave = () => { hovered = false; focused = false; pause(); };
    const focus = () => { focused = !!el.querySelector(":focus-visible"); pause(); };
    const blur = (event: FocusEvent) => { focused = el.contains(event.relatedTarget as Node) && (event.relatedTarget as Element)?.matches(":focus-visible"); pause(); };
    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      pressed = true;
      dragged = false;
      mouseDrag = event.pointerType === "mouse" ? { startX: event.clientX, lastX: event.clientX } : null;
      pause();
    };
    const drag = (event: PointerEvent) => {
      if (!mouseDrag || !pressed) return;
      if (!dragged && Math.abs(event.clientX - mouseDrag.startX) < 6) return;
      dragged = true;
      el.classList.add("home-gallery-dragging");
      const next = el.scrollLeft + mouseDrag.lastX - event.clientX;
      el.scrollLeft = reduced.matches ? next : wrap(next);
      mouseDrag.lastX = event.clientX;
      position = el.scrollLeft;
      pause();
    };
    const up = () => {
      mouseDrag = null;
      el.classList.remove("home-gallery-dragging");
      if (pressed) { pressed = false; pause(); }
    };
    const click = (event: MouseEvent) => {
      if (dragged && event.detail > 0) { event.preventDefault(); event.stopPropagation(); dragged = false; }
    };
    const touchStart = () => { touching = true; pause(); };
    const touchEnd = (event: TouchEvent) => { if (touching) { touching = event.touches.length > 0; pause(); } };
    const scroll = () => {
      if (reduced.matches) return;
      const half = el.scrollWidth / 2;
      if (half > el.clientWidth && (el.scrollLeft < 0 || el.scrollLeft >= half)) el.scrollLeft = Math.max(1, wrap(el.scrollLeft));
      else if (half > el.clientWidth && el.scrollLeft === 0 && (pressed || touching)) el.scrollLeft = half - 1;
      if (pressed || touching || performance.now() < resumeAt) { position = el.scrollLeft; pause(); }
    };
    const change = () => { if (reduced.matches) el.scrollLeft = position = 0; sync(); };
    const observer = "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }) : undefined;
    observer?.observe(el);
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    el.addEventListener("focusin", focus);
    el.addEventListener("focusout", blur);
    el.addEventListener("pointerdown", down, { passive: true });
    el.addEventListener("click", click, true);
    el.addEventListener("touchstart", touchStart, { passive: true });
    el.addEventListener("wheel", pause, { passive: true });
    el.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointermove", drag, { passive: true });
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
      el.removeEventListener("focusin", focus);
      el.removeEventListener("focusout", blur);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("click", click, true);
      el.classList.remove("home-gallery-dragging");
      el.removeEventListener("touchstart", touchStart);
      el.removeEventListener("wheel", pause);
      el.removeEventListener("scroll", scroll);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointermove", drag);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("touchend", touchEnd);
      window.removeEventListener("touchcancel", touchEnd);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", change);
    };
  }, [open]);

  const row = (duplicate: boolean) => (
    <div className="home-gallery-set" aria-hidden={duplicate || undefined}>
      {IMAGES.map(({ asset, alt }, index) => (
        <button key={alt} type="button" aria-label={`Open ${alt}`} tabIndex={duplicate ? -1 : 0}
          className="home-gallery-card" onClick={event => { clickedRef.current = event.currentTarget; setActive(index); }}>
          <img src={asset.url} alt={alt} width={1200} height={900} loading="lazy" decoding="async" draggable={false} className="w-full h-full object-cover" />
        </button>
      ))}
    </div>
  );
  return (
    <section aria-labelledby="home-gallery-title" className="bg-paper bg-gradient-to-b from-muted to-paper text-void py-16 sm:py-24">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6">
        <h2 id="home-gallery-title" className="font-headline !font-extrabold tracking-[-0.03em] !leading-[1.02] text-[36px] sm:text-[44px] text-balance">Brands we've built.</h2>
      </div>
      <div className="relative mt-8 sm:mt-12">
        <div ref={rowRef} role="region" aria-label="Brand work gallery" className="home-gallery-scroll">
          <div className="home-gallery-track">{row(false)}{row(true)}</div>
        </div>
        <div aria-hidden className="home-gallery-edge home-gallery-edge-left" />
        <div aria-hidden className="home-gallery-edge home-gallery-edge-right" />
      </div>
      <Dialog open={open} onOpenChange={value => { if (!value) setActive(null); }}>
        <DialogPortal>
          <DialogOverlay className="!animate-none bg-void/90" />
          <DialogPrimitive.Content aria-describedby={undefined} className="home-gallery-dialog fixed z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[1200px] text-paper outline-none"
            onCloseAutoFocus={event => { event.preventDefault(); clickedRef.current?.focus({ preventScroll: true }); }}
            onKeyDown={event => {
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1); }
            }}>
            <DialogTitle className="sr-only">Brand work lightbox</DialogTitle>
            {active !== null && <img src={IMAGES[active].asset.url} alt={IMAGES[active].alt} width={1200} height={900} className="w-full max-h-[calc(85vh-80px)] object-contain rounded-[10px]"
              onTouchStart={event => { const t = event.touches[0]; swipeRef.current = { x: t.clientX, y: t.clientY }; }}
              onTouchEnd={event => {
                const start = swipeRef.current; swipeRef.current = null;
                const end = event.changedTouches[0];
                if (start && end && Math.abs(end.clientX - start.x) > 40 && Math.abs(end.clientX - start.x) > Math.abs(end.clientY - start.y)) move(end.clientX < start.x ? 1 : -1);
              }} />}
            <div className="flex items-center justify-center gap-6 mt-4 font-body">
              <button type="button" aria-label="Previous image" className="p-2 rounded-full border border-paper/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-flame" onClick={() => move(-1)}><ChevronLeft aria-hidden className="h-6 w-6" /></button>
              <span aria-live="polite" className="text-sm tabular-nums">{(active ?? 0) + 1} / {IMAGES.length}</span>
              <button type="button" aria-label="Next image" className="p-2 rounded-full border border-paper/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-flame" onClick={() => move(1)}><ChevronRight aria-hidden className="h-6 w-6" /></button>
            </div>
            <DialogClose aria-label="Close" className="absolute right-0 -top-11 p-2 rounded-full bg-void text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-flame"><X aria-hidden className="h-6 w-6" /></DialogClose>
          </DialogPrimitive.Content>
        </DialogPortal>
      </Dialog>
    </section>
  );
};
export default HomeGallery;
