import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getService } from "@/content/services";
import { projects } from "@/content/projects";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ServiceGlyph } from "@/components/home/ServiceGlyph";
import { JsonLd, absoluteUrl, pageMetadata } from "@/lib/seo";
import { site, whatsappHref } from "@/content/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.title, description: s.lede, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const related = projects.filter((p) => p.services.includes(s.slug)).slice(0, 4);
  const others = services.filter((o) => o.slug !== s.slug);
  const wa = whatsappHref(`Hello Kross, I'm interested in ${s.title}. Can we talk about my project?`) || "/contact";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.lede,
          serviceType: s.offerings,
          provider: { "@type": "Organization", name: site.name, url: absoluteUrl("/") },
          url: absoluteUrl(`/services/${s.slug}`),
        }}
      />
      <PageHero
        eyebrow="Service"
        index={s.index}
        lines={s.title.split(" & ").map((part, i, arr) => (i < arr.length - 1 ? `${part} &` : part))}
        label={s.title}
        intro={s.lede}
        aside={
          <div className="mt-8">
            <Button href={wa}>{s.cta}</Button>
          </div>
        }
      />

      {/* Problems — light, editorial */}
      <section className="section-pad bg-paper text-ink" aria-label="Problems we solve">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow tone="light" index="A">The problem</Eyebrow>
            <h2 className="t-display text-title mt-6">Sound familiar?</h2>
          </div>
          <ul className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {s.problems.map((p) => (
              <li key={p} className="bg-paper p-6 lg:p-8">
                <span aria-hidden className="block h-[2px] w-6 bg-magenta" />
                <p className="mt-5 text-[1.0625rem] leading-snug">{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What's included + who for */}
      <section className="section-pad grain relative bg-ink" aria-label="What's included">
        <div className="wrap relative z-10 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] max-w-md">
              <ServiceGlyph type={s.glyph} />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow index="B">What&rsquo;s included</Eyebrow>
            <ul className="mt-8">
              {s.offerings.map((o, i) => (
                <li key={o} className="flex items-baseline gap-5 border-t border-white/10 py-4 last:border-b">
                  <span className="t-eyebrow text-lavender/45">{String(i + 1).padStart(2, "0")}</span>
                  <span className="t-heading text-[1.125rem] lg:text-[1.375rem]">{o}</span>
                </li>
              ))}
            </ul>
            <div className="mt-16">
              <Eyebrow index="C">Who it&rsquo;s for</Eyebrow>
              <ul className="mt-6 space-y-3 text-white/75">
                {s.whoFor.map((w) => (
                  <li key={w} className="flex gap-3">
                    <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-magenta" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section-pad bg-white text-ink" aria-label="How we deliver">
        <div className="wrap">
          <Eyebrow tone="light" index="D">How we deliver</Eyebrow>
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {s.approach.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.06}>
                <div className="border-t-2 border-ink pt-6">
                  <p className="t-serif text-[2.5rem] leading-none text-magenta-deep">{i + 1}</p>
                  <h3 className="t-heading mt-5 text-[1.25rem]">{a.title}</h3>
                  <p className="mt-3 text-smoke">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-ink/10 bg-white pb-24 text-ink" aria-label="Related work">
          <div className="wrap">
            <Eyebrow tone="light">Related work</Eyebrow>
            <ul className="mt-8 flex flex-wrap gap-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`} className="inline-flex border border-ink/15 px-4 py-2.5 text-[0.9375rem] transition-colors hover:border-magenta-deep hover:text-magenta-deep">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* CTA + other services */}
      <section className="grain relative bg-ink py-24 lg:py-32" aria-label="Next steps">
        <div className="wrap relative z-10 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="t-display text-title">Ready when you are.</h2>
            <p className="t-lede mt-6 max-w-lg text-white/70">
              Tell us where the business is now and where you want it to be. We&rsquo;ll come back with a clear
              recommendation.
            </p>
            <div className="mt-10">
              <Button href={wa}>{s.cta}</Button>
            </div>
          </div>
          <nav aria-label="Other services" className="lg:col-span-4 lg:col-start-9">
            <p className="t-eyebrow text-lavender/55">Other services</p>
            <ul className="mt-5">
              {others.map((o) => (
                <li key={o.slug} className="border-t border-white/10 last:border-b">
                  <Link href={`/services/${o.slug}`} className="flex items-baseline gap-4 py-4 transition-colors hover:text-magenta">
                    <span className="t-eyebrow text-lavender/45">{o.index}</span>
                    <span className="t-heading text-[1.0625rem]">{o.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
