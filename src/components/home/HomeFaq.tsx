import { useState } from "react";
import { Plus } from "./HomeUi";

const FAQ = [
  {
    q: "Who pays for the ads?",
    a: "You pay Meta directly for ad spend, so every dollar of it goes to reaching customers. We link the ad account to your card, and spend can vary month to month. We always approve the budget with you before any campaign runs. Our monthly fee covers building, running, testing and improving the campaigns.",
  },
  {
    q: "Am I locked into a long contract?",
    a: "Meta Ad Lead Gen is month to month. Local SEO + AEO and the Custom Website plan each have a 6 month minimum. Search takes time to build, and we build the site and brand system for $0 upfront.",
  },
  {
    q: "What’s HighLevel, and do I get it?",
    a: "HighLevel is where your lead pipeline and booking calendar live. Every active retainer includes full account access. When you want more, like extra workflows, newsletters or campaigns, we can run those for you too.",
  },
  {
    q: "I already have a brand. Do I start over?",
    a: "Usually not. We can work with the brand you have in most cases. Meta ads and Local SEO + AEO sell what you already have, and our research may turn up new openings without touching the brand. A custom website is where we build new visual assets, so we may take a closer look then. If something needs work, we’ll talk through a refresh, a rebrand or a new brand and recommend what fits your budget and goals. We sort all of that out on the discovery call and in our research.",
  },
  {
    q: "Where do you work?",
    a: "We’re in the Austin area and like meeting in person around Cedar Park, Leander, Round Rock and North Austin. We also run accounts across the country, in places like Utah and Florida.",
  },
];

const HomeFaq = () => {
  const [open, setOpen] = useState(-1);
  return (
    <section className="bg-paper text-void">
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32">
        <h2 className="text-center font-headline !font-extrabold tracking-[-0.03em] !leading-[1.02] text-[36px] sm:text-[48px] text-void">
          Straight answers.
        </h2>
        <div className="mt-8 sm:mt-12 border-t border-hairline">
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="border-b border-hairline">
                <h3>
                  <button
                    type="button"
                    id={"faq-q" + i}
                    aria-expanded={on}
                    aria-controls={"faq-a" + i}
                    onClick={() => setOpen(on ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 sm:gap-6 py-5 sm:py-6 min-h-[56px] text-left font-body text-[17px] leading-[1.6] sm:text-lg font-semibold text-void"
                  >
                    {f.q}
                    <span
                      className={
                        "home-plus grid place-items-center w-10 h-10 rounded-full border-2 border-hairline text-flame shrink-0" +
                        (on ? " on" : "")
                      }
                      aria-hidden="true"
                    >
                      <Plus />
                    </span>
                  </button>
                </h3>
                <div
                  id={"faq-a" + i}
                  role="region"
                  aria-labelledby={"faq-q" + i}
                  className={"home-acc" + (on ? " open" : "")}
                >
                  <div>
                    <p className="pb-6 text-coal max-w-[640px]">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeFaq;
