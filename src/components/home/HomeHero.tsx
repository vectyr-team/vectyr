import { useEffect, useRef, type MouseEvent } from "react";
import heroOwner from "@/assets/home-hero-owner.webp.asset.json";
import orangeStripes from "@/assets/orange-cropped.png.asset.json";
import { BOOK_URL } from "@/lib/home-plans";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Cta, Ghost, Tick } from "./HomeUi";

const TRADES = [
  "HVAC",
  "Plumbing",
  "Electrical",
  "Roofing",
  "Remodeling",
  "Landscaping",
  "Windows and blinds",
  "Physical therapy",
];

// Auto-scrolling trades row for small screens. Pauses when offscreen; swipeable under reduced motion.
const Marquee = () => {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const track = trackRef.current;
    if (!el || !track || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => track.classList.toggle("paused", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const row = (hidden: boolean) => (
    <span className="flex shrink-0 gap-x-8 pr-8" aria-hidden={hidden || undefined}>
      {TRADES.map((t) => (
        <span key={t} className="whitespace-nowrap">
          {t}
        </span>
      ))}
    </span>
  );
  return (
    <div ref={ref} className="relative lg:hidden overflow-hidden home-marquee-wrapper py-4 home-tag text-slate-deep">
      <div ref={trackRef} className="home-marquee px-4 sm:px-6">
        {row(false)}
        {row(true)}
      </div>
      <div aria-hidden className="home-marquee-edge absolute inset-y-0 left-0 w-8 pointer-events-none" />
      <div aria-hidden className="home-marquee-edge absolute inset-y-0 right-0 w-8 pointer-events-none" />
    </div>
  );
};

const scrollToPlans = (e: MouseEvent<HTMLAnchorElement>) => {
  const target = document.getElementById("plans");
  if (!target) return;
  e.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  window.history.replaceState(null, "", "#plans");
};

const HomeHero = () => {
  const visualRef = useScrollAnimation<HTMLElement>();
  return (
  <section className="relative overflow-hidden bg-gradient-to-t from-mist to-paper text-void pt-16 lg:pt-[68px] lg:min-h-[100svh] flex flex-col">
    {/* Brand corner stripe, bottom-right only */}
    <img
      src={orangeStripes.url}
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 w-[30%] max-w-[706px] h-auto hidden md:block"
    />
    <div className="relative flex-1 w-full max-w-[1300px] mx-auto px-4 sm:px-6 pt-10 pb-12 sm:py-20 lg:py-32 grid lg:grid-cols-12 gap-x-16 xl:gap-x-24 gap-y-10 sm:gap-y-14 items-center content-center">
      <div className="lg:col-span-6">
        <h1 className="font-headline !font-extrabold tracking-[-0.03em] !leading-[0.98] text-void text-[40px] sm:text-[60px] xl:text-[72px]">
          We fill your calendar with booked jobs.
        </h1>
        <p className="mt-5 sm:mt-8 text-[17px] sm:text-xl text-coal max-w-[520px]">
          We run your ads, your local search and your website, then answer every lead so it lands on your
          schedule. One team does all of it, with your brand built in underneath.
        </p>
        <div className="mt-7 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 px-2 sm:px-0">
          <Cta href={BOOK_URL} className="w-full sm:w-auto">
            Book a discovery call
          </Cta>
          <Ghost href="#plans" light onClick={scrollToPlans} className="w-full sm:w-auto">
            See plans and pricing
          </Ghost>
        </div>
      </div>
      <div className="lg:col-span-6 relative">
        <figure ref={visualRef} className="home-hero-visual relative">
          <img
            src={heroOwner.url}
            alt="A business owner smiling on the phone at his desk, with a full week of jobs on his calendar screen"
            width={1643}
            height={1080}
            className="home-hero-rise w-full aspect-[3/2] object-cover rounded-[10px] border border-hairline shadow-[0_24px_60px_-24px_hsl(var(--void)/0.45)]"
          />
          <div
            className="home-hero-booking-rise absolute left-3 sm:-left-8 bottom-3 sm:bottom-10 flex items-center gap-3 rounded-[8px] bg-paper text-void pl-3 pr-4 sm:pr-5 py-2.5 sm:py-3 shadow-[0_16px_40px_-12px_hsl(0_0%_0%/0.6)]"
          >
            <span className="grid place-items-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-flame text-paper shrink-0">
              <Tick className="w-5 h-5 text-paper" />
            </span>
            <span className="leading-tight">
              <span className="block text-[15px] font-bold">New job booked</span>
              <span className="block text-[12px] sm:text-[13px] text-slate">Free roof estimate · Thu 9:00 AM</span>
            </span>
          </div>
        </figure>
      </div>
    </div>
    <div className="relative border-t border-paper/60">
      <div aria-hidden className="absolute inset-0 bg-paper/75 backdrop-blur-md pointer-events-none" />
      {/* Phones and tablets: an auto-scrolling row. All text stays visible; it only moves sideways. */}
      <Marquee />
      <div className="relative hidden lg:flex max-w-[1300px] mx-auto px-6 py-5 flex-wrap gap-x-10 gap-y-2 home-tag text-slate-deep">
        {TRADES.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  </section>
  );
};

export default HomeHero;
