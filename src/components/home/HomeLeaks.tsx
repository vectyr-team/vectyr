import { MapPinOff, EyeOff, PhoneMissed, MonitorX } from "lucide-react";
import facets from "@/assets/home-facets-dark.webp.asset.json";
import { Bg } from "./HomeUi";

const LEAKS = [
  {
    icon: MapPinOff,
    n: "They can’t find you.",
    d: "You do great work, and the map pack has never heard of you. Neither has ChatGPT.",
  },
  {
    icon: EyeOff,
    n: "They never see you.",
    d: "Your competitor’s ad is in their feed tonight. Yours isn’t running.",
  },
  {
    icon: PhoneMissed,
    n: "The call hits voicemail.",
    d: "They called while you were on a roof. At 2:16 they called the next guy.",
  },
  {
    icon: MonitorX,
    n: "The website talks them out of it.",
    d: "Slow, vague and still wearing its 2016 haircut. Visitors bounce before they dial.",
  },
];

const HomeLeaks = () => (
  <section className="relative overflow-hidden bg-void">
    <Bg src={facets.url} className="opacity-50" wash="bg-void/60" />
    <div className="relative max-w-[1300px] mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32">
      <div className="grid lg:grid-cols-12 gap-x-10 gap-y-6 items-end">
        <h2 className="lg:col-span-7 font-headline !font-extrabold tracking-[-0.03em] !leading-[1] text-paper text-[40px] sm:text-[60px]">
          Where good leads <br className="hidden sm:block" />
          go to die.
        </h2>
        <p className="lg:col-span-5 text-lg text-mist/80 max-w-[440px] lg:pb-2">
          People near you are already looking for what you do. The jobs slip out through four holes, and we plug
          every one.
        </p>
      </div>
      <ol className="mt-10 lg:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {LEAKS.map((l, index) => (
          <li data-home-motion="block" style={{ animationDelay: `${index * 90}ms` }} key={l.n} className="flex flex-col rounded-[10px] bg-coal/70 backdrop-blur-sm p-6 lg:p-7">
            <l.icon data-home-motion="icon" aria-hidden="true" className="mb-5 h-8 w-8 shrink-0 text-primary" style={{ animationDelay: `${index * 70}ms` }} strokeWidth={1.75} />
            <h3 className="font-headline tracking-[-0.03em] text-[24px] text-paper">{l.n}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-mist/75">{l.d}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default HomeLeaks;
