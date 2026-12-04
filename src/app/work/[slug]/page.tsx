import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, getProject, domainOf } from "@/content/projects";
import { getService } from "@/content/services";
import { whatsappHref } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { DevNote } from "@/components/ui/DevNote";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal, Reveal } from "@/components/ui/Reveal";
import { StatusLabel } from "@/components/work/StatusLabel";
import { BrowserFrame } from "@/components/work/BrowserFrame";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.name} — ${p.category}`,
    description: p.summary ?? `${p.name}: ${p.category.toLowerCase()} by Kross Innovation Technology.`,
    path: `/work/${p.slug}`,
    image: p.cover?.src,
  });
}

const story = [
  ["background", "Client & background"],
  ["challenge", "Challenge"],
  ["strategy", "Strategy"],
  ["solution", "Solution"],
] as const;

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const hasStory = story.some(([k]) => p[k]);
  const isSite = p.kind === "website";
  const wa = whatsappHref(
    isSite
      ? `Hello Kross, I saw the ${p.name} website you built. I'd like something like it for my business.`
      : `Hello Kross, I saw your ${p.name} work and I'd like to discuss a project.`,
  );

  return (
    <>
      {/* Header */}
      <section className="grain relative overflow-hidden bg-ink pb-14 pt-36 lg:pt-44">
        <div className="wrap relative z-10">
          <Link href="/work" className="t-eyebrow inline-flex items-center gap-2 text-lavender/60 hover:text-white">
            <ArrowLeft className="size-3.5" /> All work
          </Link>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="t-eyebrow text-magenta">{p.category}</p>
              <LineReveal
                as="h1"
                animateOnMount
                label={p.name}
                className={`t-display mt-6 [overflow-wrap:anywhere] ${p.name.length > 12 ? "text-[clamp(1.6rem,3.9vw,4rem)]" : "text-mega"}`}
                lines={[p.name]}
              />
              {p.summary && <p className="t-lede mt-8 max-w-2xl text-white/70">{p.summary}</p>}
            </div>
            <dl className="grid grid-cols-2 gap-6 text-[0.9375rem] lg:col-span-4 lg:col-start-9">
              {p.sector && (
                <div>
                  <dt className="t-eyebrow text-lavender/50">Sector</dt>
                  <dd className="mt-2">{p.sector}</dd>
                </div>
              )}
              {p.location && (
                <div>
                  <dt className="t-eyebrow text-lavender/50">Location</dt>
                  <dd className="mt-2">{p.location}</dd>
                </div>
              )}
              <div className="col-span-2">
                <dt className="t-eyebrow text-lavender/50">Services</dt>
                <dd className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  {p.services.map((s) => (
                    <Link key={s} href={`/services/${s}`} className="underline-offset-4 hover:text-magenta hover:underline">
                      {getService(s)!.title}
                    </Link>
                  ))}
                </dd>
              </div>
              <div className="col-span-2 flex flex-wrap items-center gap-3">
                <StatusLabel status={p.status} />
                {p.url && (
                  <Button href={p.url} variant="ghost" className="!h-11">
                    Visit {domainOf(p.url)}
                  </Button>
                )}
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Hero media */}
      {p.cover && (
        <section className="bg-ink pb-20" aria-label="Project imagery">
          <div className="wrap">
            {isSite ? (
              <BrowserFrame image={p.cover} url={p.url} sizes="(min-width: 1520px) 1440px, 100vw" priority />
            ) : (
              <div className="relative mx-auto max-w-4xl overflow-hidden bg-ink-3">
                <Image
                  src={p.cover.src}
                  alt={p.cover.alt}
                  width={p.cover.width}
                  height={p.cover.height}
                  priority
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="h-auto w-full"
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* What we built */}
      {(p.features?.length || hasStory || p.technologies?.length || p.deliverables?.length) ? (
        <section className="section-pad bg-paper text-ink" aria-label="Case study">
          <div className="wrap grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow tone="light">{isSite ? "What the site does" : "Project overview"}</Eyebrow>
            </div>
            <div className="space-y-14 lg:col-span-7 lg:col-start-6">
              {p.features?.length ? (
                <ul>
                  {p.features.map((f, i) => (
                    <li key={f} className="flex items-baseline gap-5 border-t border-ink/12 py-4 last:border-b">
                      <span className="t-eyebrow text-magenta-deep">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[1.125rem]">{f}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {story.map(([key, title]) =>
                p[key] ? (
                  <Reveal key={key}>
                    <h2 className="t-heading text-[1.5rem]">{title}</h2>
                    <p className="mt-4 text-smoke">{p[key]}</p>
                  </Reveal>
                ) : null,
              )}
              {!hasStory && isSite && (
                <div><DevNote>add background · challenge · strategy · solution in src/content/projects.ts</DevNote></div>
              )}
            </div>
          </div>
        </section>
      ) : null}

      {/* Verified results */}
      {p.results && (
        <section className="grain relative bg-ink py-20 lg:py-28" aria-label="Results">
          <div className="wrap relative z-10">
            <Eyebrow>Results</Eyebrow>
            <ul className="mt-10">
              {p.results.map((r) => (
                <li key={r.label} className="grid gap-2 border-t border-white/10 py-6 last:border-b sm:grid-cols-12 sm:items-baseline">
                  <span className="t-display text-[clamp(2rem,4vw,3.25rem)] tabular-nums sm:col-span-4">{r.value}</span>
                  <span className="text-white/65 sm:col-span-8">{r.label}</span>
                </li>
              ))}
            </ul>
            {p.resultsNote && <p className="mt-6 max-w-2xl text-[0.8125rem] text-white/45">{p.resultsNote}</p>}
          </div>
        </section>
      )}

      {/* Gallery */}
      {p.gallery?.length ? (
        <section className={`${p.results ? "bg-ink pb-24" : "bg-ink py-20 lg:py-28"}`} aria-label="Gallery">
          <div className={`wrap grid items-start gap-6 ${isSite ? "md:grid-cols-2" : "grid-cols-2 lg:grid-cols-4"}`}>
            {p.gallery.map((g) =>
              isSite ? (
                <BrowserFrame key={g.src} image={g} url={p.url} sizes="(min-width: 768px) 48vw, 100vw" />
              ) : (
                <div key={g.src} className="overflow-hidden rounded-[1.25rem] bg-ink-3 p-1.5 ring-1 ring-white/10">
                  <Image src={g.src} alt={g.alt} width={g.width} height={g.height} sizes="(min-width:1024px) 24vw, 48vw" className="h-auto w-full rounded-[0.9rem]" />
                </div>
              ),
            )}
          </div>
          {p.url && (
            <div className="wrap mt-10">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="t-eyebrow inline-flex items-center gap-1.5 text-magenta hover:text-white"
              >
                See it live at {domainOf(p.url)} <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          )}
        </section>
      ) : null}

      {/* Conversion */}
      <section className="bg-magenta text-ink" aria-label="Start a project">
        <div className="wrap flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
          <h2 className="t-display text-[clamp(1.75rem,4vw,3.25rem)] leading-[0.95]">
            Want results like {isSite ? "this" : "these"}?
          </h2>
          <Button href={wa || "/contact"} variant="dark" className="!h-14 self-start lg:self-auto">
            Talk to us on WhatsApp
          </Button>
        </div>
      </section>

      {/* Next project */}
      <Link href={`/work/${next.slug}`} className="group block border-t border-white/10 bg-ink py-20 lg:py-28" data-cursor="Next">
        <div className="wrap">
          <p className="t-eyebrow text-lavender/55">Next project</p>
          <p className="t-display text-mega mt-6 transition-colors [overflow-wrap:anywhere] group-hover:text-magenta">{next.name}</p>
        </div>
      </Link>
    </>
  );
}
