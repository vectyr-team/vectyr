import facets from "@/assets/home-facets-dark.webp.asset.json";
import { BOOK_URL } from "@/lib/home-plans";
import { Bg, Big, Cta } from "./HomeUi";

const BUILDS = [
  {
    n: "Brand refresh",
    d: "Your brand mostly works but looks dated. We update the logo, fill out the color palette and tighten the rest.",
    p: 5500,
  },
  {
    n: "Rebrand",
    d: "The brand you have isn’t working. Wrong colors, wrong logo, dated look. We scrap it and start clean.",
    p: 6500,
  },
  {
    n: "New brand",
    d: "You’re starting a business or launching something new. We build the whole brand from scratch.",
    p: 7500,
  },
];

const HomeBrandLayer = () => (
  <section className="relative overflow-hidden bg-void">
    <Bg src={facets.url} className="opacity-50" wash="bg-void/60" />
    <div className="relative max-w-[1300px] mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32 grid lg:grid-cols-12 gap-x-14 gap-y-6">
      <div className="lg:col-span-6">
        <h2 className="font-headline !font-extrabold tracking-[-0.03em] text-[36px] sm:text-[52px] !leading-[1] text-paper">
          Brand design, refreshes and rebrands.
        </h2>
        <Cta href={BOOK_URL} className="mt-8 w-full sm:w-auto">
          Book a discovery call
        </Cta>
      </div>
      <div className="lg:col-span-6 lg:pt-2">
        <p className="text-xl font-semibold text-paper max-w-[540px]">
          We build the brand architecture first, then the look to match it.
        </p>
        <p className="mt-4 text-lg text-mist/85 max-w-[540px]">
          Every brand we make starts with the thinking behind it: who you serve, why they should pick you and how
          you should sound. We map that out, then design your logo, colors and voice on top of it, so you know the
          new look is right before anyone sees it.
        </p>
        <p className="mt-4 text-lg text-mist/85 max-w-[540px]">
          That brand architecture comes with every project at no extra cost, and every ad, page and listing we run
          for you pulls from it.
        </p>
      </div>
      <ul className="lg:col-span-12 mt-8 lg:mt-12 grid md:grid-cols-3 gap-4">
        {BUILDS.map((b, index) => (
          <li data-home-motion="block" style={{ animationDelay: `${index * 90}ms` }} key={b.n} className="rounded-[10px] bg-coal/70 backdrop-blur-sm p-6 lg:p-7">
            <div className="flex items-center gap-3 font-bold text-lg leading-snug text-paper">
              <span data-home-motion="accent" aria-hidden="true" className="home-skew shrink-0 inline-block w-[6px] h-[18px] bg-flame" />
              {b.n}
            </div>
            <div className="mt-4 font-headline font-extrabold tracking-[-0.03em] text-[44px] leading-none tabular-nums text-paper">
              <Big n={b.p} />
            </div>
            <div className="mt-1 text-[13px] text-steel">one-time, brand architecture included</div>
            <p className="mt-4 text-mist/75 text-[15px] max-w-[360px]">{b.d}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default HomeBrandLayer;
