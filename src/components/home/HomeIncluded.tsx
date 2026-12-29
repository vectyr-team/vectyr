import type { CSSProperties, ReactNode } from "react";
import highlevelLogo from "@/assets/highlevel-logo.png";
import { Ghost } from "./HomeUi";

const ITEMS = [
  {
    t: "The most powerful CRM, included.",
    d: "Every retainer comes with your own HighLevel account, the most powerful CRM out there. Your lead pipeline, booking calendar and follow-ups live in one place, and you get full access. Want extra workflows, newsletters or campaigns run in it? We can take those on too.",
  },
  {
    t: "Reports you can read in a minute",
    d: "Monthly analytics on the SEO and website plans, and weekly performance reports on Meta Ad Lead Gen.",
  },
];

const PIPELINE = [
  { stage: "New lead", leads: [["Maria G.", "AC tune-up"], ["Tom B.", "Drain repair"]] },
  { stage: "Contacted", leads: [["Lena P.", "Bath remodel"]] },
  { stage: "Booked", leads: [["Dave R.", "Roof estimate"], ["Sam K.", "Panel upgrade"]] },
];

const WEEK = [
  { day: "Mon", slot: "10:30 AC tune-up" },
  { day: "Tue" },
  { day: "Wed", slot: "2:00 Panel upgrade" },
  { day: "Thu", slot: "9:00 Roof estimate", pulse: true },
  { day: "Fri" },
];

const BARS = [21, 25, 23, 30, 32, 38];
const STATS = [
  ["Leads", "112"],
  ["Answered", "100%"],
  ["Cost per lead", "$18"],
];

const label = "font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-slate";

// One flat product surface per visual: rows and hairlines inside, never cards.
const Panel = ({
  children,
  className = "",
  decorative = true,
}: {
  children: ReactNode;
  className?: string;
  decorative?: boolean;
}) => (
  <div
    aria-hidden={decorative || undefined}
    data-home-motion="block"
    className={"rounded-[10px] border border-hairline bg-paper shadow-[0_20px_48px_-24px_hsl(var(--void)/0.35)] overflow-hidden select-none " + className}
  >
    {children}
  </div>
);

const AccountVisual = () => (
  <Panel decorative={false}>
    {/* HighLevel logo exactly as provided: full color on white, with clear space on every side. */}
    <div className="p-5 sm:p-6 border-b border-hairline">
      <img
        src={highlevelLogo}
        alt="HighLevel"
        width={3472}
        height={781}
        draggable={false}
        decoding="async"
        className="block h-5 sm:h-6 w-auto"
      />
    </div>
    <div aria-hidden="true" className="grid sm:grid-cols-[minmax(0,1fr)_216px]">
    <div className="grid grid-cols-3 divide-x divide-hairline">
      {PIPELINE.map((col) => (
        <div key={col.stage} className="min-w-0">
          <div className={"flex items-center justify-between gap-2 px-3 sm:px-4 py-3.5 sm:py-4 border-b border-hairline " + label}>
            <span className="truncate">{col.stage}</span>
            <span className="text-slate">{col.leads.length}</span>
          </div>
          <ul className="divide-y divide-hairline">
            {col.leads.map(([name, job]) => (
              <li key={name} className="px-3 sm:px-4 py-4 sm:py-5">
                <div className="text-[13px] sm:text-[14px] font-semibold leading-tight text-void">{name}</div>
                <div className="mt-1 text-[12px] sm:text-[13px] leading-tight text-slate">{job}</div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="border-t sm:border-t-0 sm:border-l border-hairline">
      <div className={"px-4 py-3.5 sm:py-4 border-b border-hairline " + label}>This week</div>
      <ul className="divide-y divide-hairline">
        {WEEK.map((d) => (
          <li key={d.day} className="flex items-center gap-3 px-4 h-[46px] sm:h-[62px]">
            <span className={"w-8 flex-none " + label}>{d.day}</span>
            {d.slot ? (
              <span
                data-home-motion={d.pulse ? "pulse" : undefined}
                className="rounded-[4px] bg-flame px-2 py-1 text-[12px] font-semibold leading-none text-void whitespace-nowrap"
              >
                {d.slot}
              </span>
            ) : (
              <span className="text-[12px] text-slate">Open</span>
            )}
          </li>
        ))}
      </ul>
    </div>
    </div>
  </Panel>
);

const ReportVisual = () => {
  const max = Math.max(...BARS);
  return (
    <Panel className="p-5 sm:p-7">
      <div className={label}>Sample monthly report</div>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div className="flex items-baseline gap-3">
          <span className="font-headline font-bold tracking-[-0.03em] text-[64px] sm:text-[80px] leading-[0.9] tabular-nums text-void">
            38
          </span>
          <span className="text-lg sm:text-xl font-semibold text-void">booked calls</span>
        </div>
        <div className="flex items-center gap-1.5 text-[14px] font-semibold text-success">
          <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 10V2M2.5 5.5 6 2l3.5 3.5" />
          </svg>
          +24% vs last month
        </div>
      </div>
      <svg data-home-motion="chart" viewBox="0 0 600 150" className="mt-6 block w-full h-auto border-b border-hairline">
        {BARS.map((v, i) => {
          const h = Math.round((v / max) * 140);
          return (
            <rect
              key={i}
              className={"home-bar " + (i === BARS.length - 1 ? "fill-flame" : "fill-hairline")}
              style={{ "--i": i } as CSSProperties}
              x={i * 100 + 14}
              y={150 - h}
              width={72}
              height={h}
              rx={4}
            />
          );
        })}
      </svg>
      <div className={"mt-2 grid grid-cols-6 text-center " + label}>
        {BARS.map((_, i) => (
          <span key={i}>W{i + 1}</span>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-3 divide-x divide-hairline border-t border-hairline pt-4">
        {STATS.map(([k, v], i) => (
          <div key={k} className={i === 0 ? "pr-3" : "px-3 sm:px-5"}>
            <div className="text-[12px] sm:text-[13px] leading-tight text-slate">{k}</div>
            <div className="mt-1 text-[18px] sm:text-[20px] font-semibold leading-tight tabular-nums text-void">{v}</div>
          </div>
        ))}
      </div>
    </Panel>
  );
};

const VISUALS = [<AccountVisual key="account" />, <ReportVisual key="report" />];

const HomeIncluded = () => (
  <section className="relative bg-frost text-void overflow-hidden">
    <div className="relative max-w-[1300px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <h2 className="font-headline tracking-[-0.03em] !leading-[1.02] text-[36px] sm:text-[48px] text-void max-w-[640px]">
        Every active retainer comes with this.
      </h2>
      <div className="mt-12 sm:mt-16 space-y-14 sm:space-y-20">
        {ITEMS.map((it, index) => {
          const lead = index === 0;
          return (
            <div key={it.t} className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div className={lead ? "lg:col-span-5" : "lg:col-span-6 lg:order-2"}>
                <h3
                  className={
                    "font-headline tracking-[-0.02em] text-void " +
                    (lead ? "text-[30px] sm:text-[40px] !leading-[1.05]" : "text-[26px] sm:text-[32px]")
                  }
                >
                  {it.t}
                </h3>
                <p className="mt-3 text-lg text-coal max-w-[480px]">{it.d}</p>
                {lead && (
                  <Ghost
                    href="https://www.gohighlevel.com/?fp_ref=txoi1"
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    aria-label="Learn more about HighLevel (opens in a new tab)"
                    light
                    className="mt-7 w-full sm:w-auto"
                  >
                    Learn more
                  </Ghost>
                )}
                {lead && (
                  <p className="mt-3 text-[14px] leading-snug text-slate">
                    We may earn a commission if you sign up through this link.
                  </p>
                )}
              </div>
              <div className={"min-w-0 " + (lead ? "lg:col-span-7" : "lg:col-span-6 lg:order-1")}>{VISUALS[index]}</div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default HomeIncluded;
