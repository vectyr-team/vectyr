import { useState } from "react";
import {
  BRAND_OPTIONS,
  PLANS,
  brandLabel,
  buildCallUrl,
  money,
  planSummary,
  type BrandOptionId,
  type PlanId,
} from "@/lib/home-plans";
import { Big, Cta, Tick } from "./HomeUi";

interface PickProps {
  picked: PlanId[];
  toggle: (id: PlanId) => void;
}

const Plans = ({ picked, toggle }: PickProps) => (
  <div className="grid md:grid-cols-3 gap-px bg-hairline border border-hairline rounded-[10px] overflow-hidden shadow-[0_20px_48px_-24px_hsl(var(--void)/0.35)]">
    {PLANS.map((s) => {
      const on = picked.includes(s.id);
      const lead = s.id === "meta";
      return (
        <article key={s.id} className={"flex flex-col p-6 sm:p-8 " + (lead ? "bg-frost" : "bg-paper")}>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-headline tracking-[-0.03em] text-[24px] !leading-tight text-void">{s.name}</h3>
          </div>
          <p className="mt-3 text-coal">
            <b className="text-void font-semibold">{s.tag}.</b> {s.pitch}
          </p>
          <div className="mt-6 sm:mt-8 font-headline font-extrabold tracking-[-0.03em] text-[48px] sm:text-[56px] leading-none tabular-nums text-void">
            <Big n={s.price} />
          </div>
          <div className="mt-3 text-[13px] text-slate xl:whitespace-nowrap">
            {s.unit}, {s.term.charAt(0).toLowerCase() + s.term.slice(1)}
          </div>
          <ul className="mt-8 space-y-3 flex-1">
            {s.items.map((it) => (
              <li key={it} className="flex gap-3 text-[15px] leading-snug text-coal">
                <Tick /> <span>{it}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => toggle(s.id)}
            aria-pressed={on}
            className={
              "home-btn mt-10 inline-flex items-center justify-center gap-2 rounded-[6px] px-5 min-h-[52px] font-bold " +
              (on ? "bg-flame text-paper" : "border-2 border-void/25 text-void hover:border-void")
            }
          >
            {on ? (
              <>
                <Tick className="w-5 h-5 text-paper" /> In your plan
              </>
            ) : (
              "Add to my plan"
            )}
          </button>
        </article>
      );
    })}
  </div>
);

interface BuilderProps extends PickProps {
  brand: BrandOptionId;
  setBrand: (id: BrandOptionId) => void;
}

const Builder = ({ picked, toggle, brand, setBrand }: BuilderProps) => {
  const { chosen, list, off, total, term, next } = planSummary(picked);
  const brandChoice = BRAND_OPTIONS.find((b) => b.id === brand);
  return (
    <div id="build" className="mt-14 sm:mt-20 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
      <div className="lg:col-span-5">
        <h3 className="font-headline !font-extrabold tracking-[-0.03em] text-[34px] sm:text-[44px] !leading-[1.02] text-void">
          Build your plan.
        </h3>
        <p className="mt-3 text-coal max-w-[420px]">
          Any two plans take $250 off every month. All three take $500 off.
        </p>
        <div className="mt-8 space-y-3">
          {PLANS.map((s) => {
            const on = picked.includes(s.id);
            return (
              <label
                key={s.id}
                htmlFor={"pick-" + s.id}
                className={
                  "flex items-center gap-4 rounded-[6px] border-2 px-5 py-4 cursor-pointer transition-colors " +
                  (on ? "border-flame bg-paper" : "border-hairline bg-paper/60 hover:border-iron")
                }
              >
                <input
                  id={"pick-" + s.id}
                  type="checkbox"
                  checked={on}
                  onChange={() => toggle(s.id)}
                  className="w-5 h-5 accent-flame"
                />
                <span className="flex-1 font-semibold text-void">{s.name}</span>
                <span className="font-bold tabular-nums text-void">{money(s.price)}</span>
              </label>
            );
          })}
        </div>
        <fieldset className="mt-8">
          <legend className="font-semibold text-void">Add brand work (optional)</legend>
          <div className="mt-3 space-y-3">
            {BRAND_OPTIONS.map((b) => {
              const on = brand === b.id;
              return (
                <label
                  key={b.id}
                  htmlFor={"brand-" + b.id}
                  className={
                    "flex items-center gap-4 min-h-[44px] rounded-[6px] border-2 px-5 py-4 cursor-pointer transition-colors " +
                    (on ? "border-flame bg-paper" : "border-hairline bg-paper/60 hover:border-iron")
                  }
                >
                  <input
                    id={"brand-" + b.id}
                    type="radio"
                    name="brand-option"
                    value={b.id}
                    checked={on}
                    onChange={() => setBrand(b.id)}
                    className="w-5 h-5 accent-flame"
                  />
                  <span className="flex-1 font-semibold text-void">{brandLabel(b)}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>
      <div className="lg:col-span-7 lg:border-l lg:border-hairline lg:pl-16">
        <div className="text-[15px] text-slate">Your monthly retainer</div>
        <div className="mt-4 flex items-baseline gap-5 flex-wrap">
          <span
            className="font-headline font-extrabold tracking-[-0.03em] text-[64px] sm:text-[112px] leading-[0.9] tabular-nums text-void"
            aria-live="polite"
          >
            <Big n={total} />
          </span>
          {off > 0 && <span className="text-2xl text-iron line-through tabular-nums">{money(list)}</span>}
        </div>
        <div className="mt-4 text-lg">
          {off > 0 ? (
            <span className="text-flame-deep font-semibold">You save {money(off)} every month</span>
          ) : (
            <span className="text-coal">{next}</span>
          )}
        </div>
        {off > 0 && <div className="mt-1 text-coal">{next}</div>}
        <dl className="mt-8 space-y-3 text-[15px] border-t border-hairline pt-6">
          {term && (
            <div className="flex justify-between gap-6">
              <dt className="text-iron">Commitment</dt>
              <dd className="text-right text-void">{term}</dd>
            </div>
          )}
          {picked.includes("meta") && (
            <div className="flex justify-between gap-6">
              <dt className="text-iron">Ad spend</dt>
              <dd className="text-right text-void">Paid by you, directly to Meta</dd>
            </div>
          )}
          {chosen.length > 0 && (
            <div className="flex justify-between gap-6">
              <dt className="text-iron">Always included</dt>
              <dd className="text-right text-void">HighLevel account and reporting</dd>
            </div>
          )}
          {brandChoice && brandChoice.id !== "none" && (
            <div className="flex justify-between gap-6">
              <dt className="text-iron">Brand work</dt>
              <dd className="text-right text-void">{brandLabel(brandChoice)}</dd>
            </div>
          )}
        </dl>
        <Cta href={buildCallUrl(picked, brand)} className="mt-10 w-full sm:w-auto">
          {chosen.length ? "Book a call about this plan" : "Book a discovery call"}
        </Cta>
      </div>
    </div>
  );
};

const HomePricing = () => {
  const [picked, setPicked] = useState<PlanId[]>(["meta"]);
  const [brand, setBrand] = useState<BrandOptionId>("none");
  const toggle = (id: PlanId) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  return (
    <section id="plans" className="relative overflow-hidden bg-mist text-void scroll-mt-16 lg:scroll-mt-[68px]">
      <div className="relative max-w-[1300px] mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
          <h2 className="font-headline !font-extrabold tracking-[-0.03em] !leading-[1] text-void text-[40px] sm:text-[60px] max-w-[760px]">
            Three plans. Each one plugs a different hole.
          </h2>
          <p className="text-lg text-coal max-w-[340px]">
            Start with one, or stack two or three and save up to $500 a month.
          </p>
        </div>
        <Plans picked={picked} toggle={toggle} />
        <Builder picked={picked} toggle={toggle} brand={brand} setBrand={setBrand} />
      </div>
    </section>
  );
};

export default HomePricing;
