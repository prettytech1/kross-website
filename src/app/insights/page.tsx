import { articles, topics } from "@/content/insights";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights",
  description:
    "Practical thinking on technology, AI, digital transformation, marketing, branding, automation and business growth from Kross Innovation Technology.",
  path: "/insights",
});

const fmt = (d: string) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        lines={["Thoughts that move", <span key="2">business <span className="t-serif normal-case text-magenta">forward.</span></span>]}
        label="Thoughts that move business forward."
        intro="Clear, practical writing for business owners and decision-makers — no jargon for its own sake."
      />

      <section className="section-pad bg-paper text-ink" aria-label="Topics">
        <div className="wrap">
          {topics.map((t) => {
            const list = articles.filter((a) => a.category === t);
            return (
              <div
                key={t}
                id={t.toLowerCase().replace(/\s+/g, "-")}
                className="grid scroll-mt-28 gap-6 border-t border-ink/12 py-10 last:border-b lg:grid-cols-12"
              >
                <h2 className="t-heading text-[clamp(1.5rem,3vw,2.5rem)] lg:col-span-5">{t}</h2>
                <div className="lg:col-span-6 lg:col-start-7">
                  {list.length ? (
                    <ul className="space-y-6">
                      {list.map((a) => (
                        <li key={a.slug}>
                          <p className="t-eyebrow text-smoke">
                            <time dateTime={a.date}>{fmt(a.date)}</time> · {a.readingMinutes} min read · {a.author}
                          </p>
                          <p className="t-heading mt-2 text-[1.25rem]">{a.title}</p>
                          <p className="mt-2 text-smoke">{a.excerpt}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-smoke">Articles in preparation.</p>
                  )}
                </div>
              </div>
            );
          })}

          <div className="mt-16 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="t-lede max-w-lg">Have a question you&rsquo;d like us to write about?</p>
            <Button href="/contact" variant="dark">
              Suggest a topic
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
