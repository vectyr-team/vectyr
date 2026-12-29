import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { Arrow, Bg, Cta, Ghost } from "@/components/home/HomeUi";
import { useHomeGraphicMotion } from "@/hooks/use-home-graphic-motion";
import { usePageMeta } from "@/hooks/use-seo-data";
import { BOOK_URL, PHONE_HREF } from "@/lib/home-plans";
import steveTall from "@/assets/steve-tall.jpg";
import cakeJerkyCpp from "@/assets/cake-jerky-cpp.jpg.asset.json";
import facets from "@/assets/home-facets-dark.webp.asset.json";
import orangeStripes from "@/assets/orange-cropped.png.asset.json";
import heroStripe from "@/assets/orange-stripe.svg.asset.json";

const PRINCIPLES = [
  {
    title: "We don't take clients we can't get behind",
    body: "Not for cash flow. Not for a referral relationship. Not under pressure from a slow month. If we can't genuinely care about what you're building, we are not the right partner, and we'll say so directly. The wrong client relationship is worse for both sides than no relationship at all.",
  },
  {
    title: "We don't sell design without strategy",
    body: "If the positioning isn't solid, the logo doesn't get made. Clients who want to start with execution are not our clients. The order of operations is non-negotiable because it's the only order that produces work that actually holds up when the market pushes back on it.",
  },
  {
    title: "We tell you what you need to hear",
    body: "We tell clients what they need to hear, not what they came in wanting to hear. If their positioning is weak, we surface it. If their target customer is wrong, we say so. Comfortable lies produce expensive problems. Uncomfortable truths produce results, and that is the only version of this relationship worth having.",
  },
  {
    title: "No templates. Everything built from the actual business",
    body: "Every client's Brand Genome is extracted from the actual reality of their business: their market position, their customer psychology, their competitive landscape, their culture. Nothing is assumed. Nothing is reused. The system was built for you, which means it couldn't belong to any other company, because it came from inside yours.",
  },
  {
    title: "You approve every dollar",
    body: "We set ad budgets with you before anything runs, ad spend goes on your own card, and you get reports you can read in a minute.",
  },
];

const About = () => {
  const graphicMotionRef = useHomeGraphicMotion();
  const pageMeta = usePageMeta("about");

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main ref={graphicMotionRef} className="home-2027 flex-1">
        <SEOHead {...pageMeta} />

        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-t from-mist to-paper text-void pt-16 lg:pt-[68px]">
          <img
            src={heroStripe.url}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 w-[55%] sm:w-[60%] max-w-none h-auto"
          />
          <div className="relative max-w-[1300px] mx-auto px-4 sm:px-6 pt-14 pb-32 sm:py-24 lg:py-32">
            <div className="max-w-[760px]">
              <h1 className="font-headline tracking-[-0.03em] !leading-[1.06] sm:!leading-[0.98] text-void text-[40px] sm:text-[60px] xl:text-[72px] text-balance">
                Your brand should book jobs.
              </h1>
              <p className="mt-6 sm:mt-8 text-[17px] sm:text-xl text-coal max-w-[600px]">
                Vectyr builds the brand, then runs the local search, ads and website that turn it into calls. Built
                for trades and local service businesses.
              </p>
              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 px-2 sm:px-0">
                <Cta href={BOOK_URL} className="w-full sm:w-auto">
                  Book a discovery call
                </Cta>
                <Ghost href="/#plans" light className="w-full sm:w-auto">
                  See plans and pricing
                </Ghost>
              </div>
            </div>
          </div>
        </section>

        {/* Founder */}
        <section className="bg-paper text-void">
          <div className="max-w-[1300px] mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <h2 className="font-headline tracking-[-0.03em] !leading-[1.02] text-void text-[36px] sm:text-[52px] text-balance">
                Brand first. Then the phone rings.
              </h2>
              <div className="mt-6 sm:mt-8 space-y-5 text-[17px] sm:text-lg text-coal max-w-[600px]">
                <p>
                  I've built brands for 22 years and websites since 2003. The pattern I kept seeing: great businesses
                  doing great work, and the phone still quiet.
                </p>
                <p>
                  So Vectyr does both halves. We build the brand with BrandHelix, then put it to work with local SEO,
                  Meta ads, a website that converts and a HighLevel account that catches every lead.
                </p>
                <p>
                  BrandHelix is our brand-powered AI. It holds your brand, your customer psychology and your strategy,
                  so every ad, page and reply sounds like you.
                </p>
              </div>
              <div className="mt-8 flex flex-col items-start gap-3">
                <a
                  href="https://stevesbrain.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-void underline decoration-hairline underline-offset-4 hover:text-flame hover:decoration-flame transition-colors"
                >
                  <span>Thirty minutes with Steve, no pitch</span>
                  <Arrow />
                </a>
                <a
                  href="https://www.linkedin.com/in/stevereedbrands/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-void underline decoration-hairline underline-offset-4 hover:text-flame hover:decoration-flame transition-colors"
                >
                  <span>Connect on LinkedIn</span>
                  <Arrow />
                </a>
              </div>
            </div>

            <figure className="lg:col-span-5 lg:pt-2 max-w-[440px]">
              <img
                data-home-motion="photo"
                src={steveTall}
                alt="Steve Reed, founder of Vectyr"
                width={907}
                height={1125}
                className="w-full h-auto rounded-[10px] border border-hairline shadow-[0_20px_48px_-24px_hsl(var(--void)/0.35)] object-cover"
              />
              <figcaption className="mt-4">
                <div className="font-headline font-bold text-lg text-void">Steve Reed</div>
                <div className="text-sm text-slate mt-0.5">Founder, Vectyr · Austin, TX</div>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Customer Perception Profile & Cake Jerky */}
        <section className="bg-frost text-void">
          <div className="max-w-[1300px] mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32">
            <h2 className="font-headline tracking-[-0.03em] !leading-[1.02] text-void text-[36px] sm:text-[52px] max-w-[760px] text-balance">
              The framework didn't come from a book. It became one.
            </h2>
            <div className="mt-10 sm:mt-14 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6">
                <img
                  data-home-motion="photo"
                  src={cakeJerkyCpp.url}
                  alt="Cake Jerky book alongside a laptop showing the BrandHelix Customer Perception Profile"
                  loading="lazy"
                  className="w-full h-auto rounded-[10px] border border-hairline shadow-[0_20px_48px_-24px_hsl(var(--void)/0.35)] object-cover"
                />
              </div>
              <div className="lg:col-span-6 space-y-5 text-[17px] sm:text-lg text-coal max-w-[560px]">
                <p>
                  The customer psychology that runs inside every BrandHelix brand has a name: the Customer Perception
                  Profile. Steve built it for real brand work with real clients and real stakes, then published it in{" "}
                  <em>Cake Jerky</em> because the results were too consistent to keep proprietary.
                </p>
                <p>
                  Six psychological elements that map why a customer actually buys, not just who they are on paper. It
                  is the reasoning layer BrandHelix runs on, and the reason a Vectyr brand sounds like it understands
                  the customer better than the customer expected to be understood.
                </p>
                <div className="pt-3 px-2 sm:px-0">
                  <Cta href="https://svc.lulu.com/?items=b4d324dc-629d-4849-90dd-234268a0ef32" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                    Buy Cake Jerky
                  </Cta>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How we work */}
        <section className="bg-paper text-void">
          <div className="max-w-[1300px] mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32">
            <div className="max-w-[680px]">
              <h2 className="font-headline tracking-[-0.03em] !leading-[1.02] text-void text-[36px] sm:text-[52px] text-balance">
                Lines we don't cross for revenue.
              </h2>
              <p className="mt-5 text-[17px] sm:text-lg text-coal">
                Every agency has values. Most of them are decorative. These are the ones that have actually cost us
                money, and we'd do it the same way again.
              </p>
            </div>

            <ul className="mt-12 sm:mt-14 grid md:grid-cols-2 gap-5 lg:gap-6">
              {PRINCIPLES.map((item, index) => {
                const isClosing = index === PRINCIPLES.length - 1;
                return (
                  <li
                    key={item.title}
                    data-home-motion="block"
                    style={{ animationDelay: `${index * 70}ms` }}
                    className={
                      "rounded-[10px] bg-frost border border-hairline p-7 sm:p-9 " +
                      (isClosing
                        ? "md:col-span-2 grid md:grid-cols-12 gap-4 md:gap-10 md:items-center"
                        : "flex flex-col")
                    }
                  >
                    <div className={"flex items-start gap-3.5" + (isClosing ? " md:col-span-5" : "")}>
                      <span
                        data-home-motion="accent"
                        aria-hidden="true"
                        className="home-skew shrink-0 inline-block w-[6px] h-[20px] bg-flame mt-1"
                      />
                      <h3 className="font-headline tracking-[-0.02em] !leading-[1.15] text-[22px] sm:text-[25px] text-void text-balance">
                        {item.title}
                      </h3>
                    </div>
                    <p
                      className={
                        "text-[15.5px] sm:text-[16px] leading-relaxed text-coal " +
                        (isClosing ? "md:col-span-7 pl-[20px] md:pl-0" : "mt-4 pl-[20px]")
                      }
                    >
                      {item.body}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="relative overflow-hidden bg-void">
          <Bg src={facets.url} wash="bg-gradient-to-r from-void via-void/80 to-void/40" />
          <img
            data-home-motion="stripes"
            src={orangeStripes.url}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 w-[30%] max-w-[706px] h-auto hidden md:block"
          />
          <div className="relative max-w-[1300px] mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32">
            <div className="max-w-[720px]">
              <h2 className="font-headline tracking-[-0.03em] !leading-[0.98] text-paper text-[40px] sm:text-[72px] text-balance">
                Let's get your phone ringing.
              </h2>
              <p className="mt-6 text-lg text-mist/85 max-w-[540px]">
                Tell Steve where your calls come from today. In one call you'll know which plan fills the gaps and what
                it costs.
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
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
