import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles, topics } from "@/content/insights";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal, Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/Button";

const fmt = (d: string) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export function InsightsPreview() {
  const latest = articles.slice(0, 3);

  return (
    <section className="section-pad border-t border-ink/10 bg-white text-ink" aria-label="Insights">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow index="07" tone="light">
              Insights
            </Eyebrow>
            <LineReveal className="t-display text-title mt-8" lines={["Thoughts that move", "business forward."]} />
          </div>
          <div className="lg:col-span-3 lg:col-start-10 lg:pb-2">
            <TextLink href="/insights" className="text-magenta-deep">
              All insights
            </TextLink>
          </div>
        </div>

        {latest.length > 0 ? (
          <ul className="mt-16 grid gap-10 md:grid-cols-3">
            {latest.map((a) => (
              <li key={a.slug} className="border-t border-ink/15 pt-6">
                <Link href={`/insights/${a.slug}`} className="group block">
                  <p className="t-eyebrow flex gap-3 text-smoke">
                    <span className="text-magenta-deep">{a.category}</span>
                    <span>{a.readingMinutes} min read</span>
                  </p>
                  <h3 className="t-heading mt-4 text-[1.5rem] group-hover:text-magenta-deep">{a.title}</h3>
                  <p className="mt-3 text-smoke">{a.excerpt}</p>
                  <time className="t-eyebrow mt-5 block text-smoke" dateTime={a.date}>
                    {fmt(a.date)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="t-lede">
                Our first articles are in preparation — practical writing on technology, growth and brand for
                business owners and decision-makers.
              </p>
              <p className="mt-4 text-smoke">Is there a question you&rsquo;d like us to answer? Tell us and we&rsquo;ll consider it.</p>
              <div className="mt-6">
                <TextLink href="/contact" className="text-magenta-deep">
                  Suggest a topic
                </TextLink>
              </div>
            </Reveal>
            <ul className="lg:col-span-7 lg:col-start-6" aria-label="Editorial topics">
              {topics.map((t, i) => (
                <li key={t} className="border-t border-ink/12 last:border-b">
                  <Link
                    href={`/insights#${t.toLowerCase().replace(/\s+/g, "-")}`}
                    className="group flex items-center justify-between py-4"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="t-eyebrow w-6 text-smoke">{String(i + 1).padStart(2, "0")}</span>
                      <span className="t-heading text-[clamp(1.15rem,2.2vw,1.75rem)] transition-[color,transform] duration-500 group-hover:translate-x-2 group-hover:text-magenta-deep">
                        {t}
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden className="size-4 text-smoke transition-colors group-hover:text-magenta-deep" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
