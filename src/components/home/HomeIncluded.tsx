const ITEMS = [
  {
    t: "Your own HighLevel account",
    d: "Your lead pipeline and booking calendar in one place, with full access. Want extra workflows, newsletters or campaigns run in it? We can take those on too.",
  },
  {
    t: "Reports you can read in a minute",
    d: "Monthly analytics on the SEO and website plans, and weekly performance reports on Meta Ad Lead Gen.",
  },
];

const HomeIncluded = () => (
  <section className="relative bg-paper text-void overflow-hidden">
    <div className="relative max-w-[1300px] mx-auto px-4 sm:px-6 py-16 sm:py-24 grid lg:grid-cols-12 gap-8 sm:gap-10">
      <h2 className="lg:col-span-4 font-headline !font-extrabold tracking-[-0.03em] !leading-[1.02] text-[36px] sm:text-[44px]">
        Every active retainer comes with this.
      </h2>
      <dl className="lg:col-span-8 grid sm:grid-cols-2 gap-10">
        {ITEMS.map((it, index) => (
          <div data-home-motion="block" style={{ animationDelay: `${index * 90}ms` }} key={it.t}>
            <dt className="text-xl font-bold leading-snug">
              <span data-home-motion="rule" aria-hidden="true" className="block h-[2px] bg-flame mb-4" />
              {it.t}
            </dt>
            <dd className="mt-2 text-coal">{it.d}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default HomeIncluded;
