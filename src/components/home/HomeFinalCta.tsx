import facets from "@/assets/home-facets-dark.webp.asset.json";
import orangeStripes from "@/assets/orange-cropped.png.asset.json";
import steve from "@/assets/steve-reed.webp.asset.json";
import { BOOK_URL, PHONE_HREF } from "@/lib/home-plans";
import { Bg, Cta, Ghost } from "./HomeUi";

const HomeFinalCta = () => (
  <section className="relative overflow-hidden bg-void">
    <Bg src={facets.url} wash="bg-gradient-to-r from-void via-void/80 to-void/40" />
    <img
      data-home-motion="stripes"
      src={orangeStripes.url}
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 w-[30%] max-w-[706px] h-auto hidden md:block"
    />
    <div className="relative max-w-[1300px] mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32 grid lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-7">
        <h2 className="font-headline !font-extrabold tracking-[-0.03em] !leading-[0.98] text-paper text-[40px] sm:text-[72px]">
          Let’s find your leaks.
        </h2>
        <p className="mt-6 text-lg text-mist/85 max-w-[540px]">
          Tell Steve where your calls come from today. In one call you’ll know which plan fills the gaps, what it
          costs and what changes for your phone.
        </p>
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 px-2 sm:px-0">
          <Cta href={BOOK_URL} className="w-full sm:w-auto">
            Book a discovery call
          </Cta>
          <Ghost href={PHONE_HREF} className="w-full sm:w-auto">
            Call (512) 879-1233
          </Ghost>
        </div>
      </div>
      <figure className="lg:col-span-5 flex lg:justify-end items-center gap-5">
        <img
          data-home-motion="photo"
          src={steve.url}
          alt="Steve Reed in a Brand or Die cap"
          width={325}
          height={326}
          loading="lazy"
          className="w-28 h-28 sm:w-56 sm:h-56 rounded-full border-4 border-mist shrink-0 object-cover"
        />
        <figcaption className="lg:hidden xl:block">
          <div className="font-headline font-bold text-xl text-paper">Steve Reed</div>
          <div className="home-tag text-steel mt-1">Founder, Vectyr</div>
        </figcaption>
      </figure>
    </div>
  </section>
);

export default HomeFinalCta;
