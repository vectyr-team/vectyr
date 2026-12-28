import { Skeleton } from "@/components/ui/skeleton";
import { useTestimonials, type Testimonial } from "@/hooks/use-testimonials";

const initialsOf = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

const Photo = ({ r, size, text = "text-sm" }: { r: Testimonial; size: string; text?: string }) =>
  r.avatar_url ? (
    <img src={r.avatar_url} alt={r.name} loading="lazy" className={size + " rounded-full shrink-0 object-cover"} />
  ) : (
    <span
      className={size + " rounded-full shrink-0 grid place-items-center bg-coal text-mist font-semibold " + text}
      aria-hidden="true"
    >
      {initialsOf(r.name)}
    </span>
  );

const Person = ({ r }: { r: Testimonial }) => (
  <figcaption className="mt-5 flex items-center gap-3">
    <Photo r={r} size="w-12 h-12" />
    <span className="leading-tight">
      <span className="block font-semibold">{r.name}</span>
      {r.title && <span className="block text-[14px] text-slate mt-0.5">{r.title}</span>}
    </span>
  </figcaption>
);

const ProofSkeleton = () => (
  <div aria-hidden="true">
    <div className="mt-10 sm:mt-14 grid lg:grid-cols-12 gap-6 lg:gap-12 items-start border-t border-hairline pt-8 sm:pt-10">
      <div className="lg:col-span-3">
        <Skeleton className="w-20 h-20 sm:w-28 sm:h-28 lg:w-40 lg:h-40 rounded-full bg-hairline" />
        <Skeleton className="mt-4 h-5 w-40 bg-hairline" />
      </div>
      <div className="lg:col-span-9 space-y-4">
        <Skeleton className="h-6 w-56 bg-hairline" />
        <Skeleton className="h-8 w-full bg-hairline" />
        <Skeleton className="h-8 w-full bg-hairline" />
        <Skeleton className="h-8 w-2/3 bg-hairline" />
      </div>
    </div>
    <div className="mt-12 sm:mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
      {[0, 1, 2].map((i) => (
        <div key={i} className="border-t border-hairline pt-6 space-y-3">
          <Skeleton className="h-4 w-full bg-hairline" />
          <Skeleton className="h-4 w-full bg-hairline" />
          <Skeleton className="h-4 w-3/4 bg-hairline" />
          <div className="flex items-center gap-3 pt-3">
            <Skeleton className="w-12 h-12 rounded-full bg-hairline" />
            <Skeleton className="h-4 w-32 bg-hairline" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const HomeProof = () => {
  const { data, isLoading } = useTestimonials();
  const [lead, ...rest] = data ?? [];

  return (
    <section className="bg-mist text-void">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-headline !font-extrabold tracking-[-0.03em] !leading-[1.02] text-[36px] sm:text-[48px] max-w-[720px]">
            Owners say it better than we do.
          </h2>
          <p className="text-coal max-w-[320px]">
            Eleven reviews from the owners and founders we work with, word for word.
          </p>
        </div>

        {isLoading ? (
          <ProofSkeleton />
        ) : (
          <>
            {lead && (
              <figure className="mt-10 sm:mt-14 grid lg:grid-cols-12 gap-6 lg:gap-12 items-start border-t border-hairline pt-8 sm:pt-10">
                <div className="lg:col-span-3">
                  <Photo r={lead} size="w-20 h-20 sm:w-28 sm:h-28 lg:w-40 lg:h-40" text="text-2xl lg:text-4xl" />
                  <div className="mt-4 font-semibold text-lg">{lead.name}</div>
                  {lead.title && <div className="text-[14px] text-slate">{lead.title}</div>}
                </div>
                <div className="lg:col-span-9">
                  {lead.headline && (
                    <div className="font-headline font-bold text-[22px] text-flame-deep">{lead.headline}</div>
                  )}
                  <blockquote className="mt-3 font-headline font-semibold tracking-[-0.03em] text-[21px] sm:text-[34px] leading-[1.28]">
                    {lead.quote}
                  </blockquote>
                </div>
              </figure>
            )}

            <div className="mt-12 sm:mt-16 columns-1 md:columns-2 lg:columns-3 gap-10">
              {rest.map((r) => {
                const short = r.quote.length < 170;
                return (
                  <figure key={r.id} className="break-inside-avoid mb-10 sm:mb-12 border-t border-hairline pt-6">
                    {r.headline && <div className="font-bold text-flame-deep mb-2">{r.headline}</div>}
                    <blockquote
                      className={
                        short
                          ? "font-headline font-semibold tracking-[-0.03em] text-[21px] sm:text-[24px] leading-[1.25]"
                          : "text-[16px] leading-[1.65] text-coal"
                      }
                    >
                      “{r.quote}”
                    </blockquote>
                    <Person r={r} />
                  </figure>
                );
              })}
              <div className="break-inside-avoid rounded-[6px] border-2 border-dashed border-coal/40 p-6">
                <div className="font-bold text-flame-deep">Placeholder for Steve</div>
                <p className="mt-1 text-coal">
                  A tracked client result goes here, such as booked jobs per month or cost per lead, once one is
                  ready to publish.
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default HomeProof;
