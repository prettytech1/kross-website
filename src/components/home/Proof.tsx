import Image from "next/image";
import Link from "next/link";
import { adsProject } from "@/content/projects";
import { whatsappHref } from "@/content/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal, Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

/** Headline figures taken from the Ads Manager screenshots — keep in sync with src/content/projects.ts. */
const figures = [
  { value: "$0.016", unit: "per conversation", note: "1,300 messaging conversations from $20.90" },
  { value: "52", unit: "sales in one day", note: "Website purchases across three campaigns, $0.50–$0.85 each" },
  { value: "22,333", unit: "people reached", note: "For $33.26 — $1.49 per 1,000" },
];

export function Proof() {
  const shots = adsProject.gallery ?? [];
  return (
    <section className="section-pad relative overflow-hidden bg-paper text-ink" aria-label="Advertising results">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow index="04" tone="light">
              Results
            </Eyebrow>
            <LineReveal
              className="t-display text-mega mt-8"
              lines={["Proof,", <span key="2" className="t-serif normal-case text-magenta-deep">not promises.</span>]}
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:pb-3">
            <p className="text-smoke">
              Real Facebook and Instagram campaigns we have run, straight from Meta Ads Manager. Small budgets, measured
              by what came back: conversations, sales and reach.
            </p>
          </Reveal>
        </div>

        {/* Headline figures */}
        <dl className="mt-14 grid gap-px border-y border-ink/15 bg-ink/10 sm:grid-cols-3 lg:mt-20">
          {figures.map((f, i) => (
            <Reveal key={f.value} delay={i * 0.08} className="bg-paper py-8 sm:px-8 sm:first:pl-0">
              <dt className="sr-only">{f.unit}</dt>
              <dd>
                <span className="t-display block text-[clamp(2.75rem,6vw,5rem)] tabular-nums">{f.value}</span>
                <span className="t-eyebrow mt-3 block text-magenta-deep">{f.unit}</span>
                <span className="mt-2 block text-[0.9375rem] text-smoke">{f.note}</span>
              </dd>
            </Reveal>
          ))}
        </dl>

        {/* Screenshots */}
        <ul className="mt-14 grid grid-cols-2 items-start gap-4 sm:gap-6 lg:mt-20 lg:grid-cols-4">
          {shots.map((s, i) => (
            <li key={s.src} className={i % 2 ? "lg:mt-16" : ""}>
              <Reveal delay={i * 0.06}>
                <figure>
                  <div className="overflow-hidden rounded-[1.25rem] bg-ink p-1.5 shadow-[0_30px_60px_-30px_rgba(11,10,18,0.5)]">
                    <Image
                      src={s.src}
                      alt={s.alt}
                      width={s.width}
                      height={s.height}
                      sizes="(min-width: 1024px) 24vw, 48vw"
                      className="h-auto w-full rounded-[0.9rem]"
                    />
                  </div>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[0.8125rem] text-smoke">
          Screenshots from Meta Ads Manager. Results depend on product, offer and market; we&rsquo;ll tell you what is
          realistic for yours before you spend.
        </p>

        <div className="mt-12 flex flex-wrap gap-3">
          <Button href={whatsappHref("Hi Kross, I saw your ad results and I'd like help running ads for my business.")} variant="dark">
            Get ads that sell
          </Button>
          <Link
            href={`/work/${adsProject.slug}`}
            className="inline-flex h-[3.25rem] items-center px-2 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-magenta-deep underline-offset-4 hover:underline"
          >
            See every campaign
          </Link>
        </div>
      </div>
    </section>
  );
}
