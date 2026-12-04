import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { websiteProjects, creativeProjects, adsProject, domainOf } from "@/content/projects";
import { PageHero } from "@/components/ui/PageHero";
import { BrowserFrame } from "@/components/work/BrowserFrame";
import { StatusLabel } from "@/components/work/StatusLabel";
import { FinalCta } from "@/components/home/FinalCta";
import { Proof } from "@/components/home/Proof";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Work",
  description:
    "Live websites, Meta ads results and campaign creative by Kross Innovation Technology — beauty, food, hospitality, fashion, fintech, video production and facility services.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        lines={["Work that", <span key="2">earns <span className="t-serif normal-case text-magenta">attention.</span></span>]}
        label="Work that earns attention."
        intro={`${websiteProjects.length} live websites, real ad results and campaign creative. Every website below is online — visit it.`}
      />

      {/* Websites */}
      <section className="grain relative bg-ink pb-24 lg:pb-36" aria-label="Websites">
        <div className="wrap relative z-10">
          <h2 className="t-eyebrow text-lavender/60">Websites &amp; platforms</h2>
          <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:gap-y-24">
            {websiteProjects.map((p, i) => (
              <li key={p.slug} className={`group ${i % 2 ? "md:mt-24" : ""}`}>
                <Link href={`/work/${p.slug}`} className="block" data-cursor="View" aria-label={`${p.name} case study`}>
                  <BrowserFrame image={p.cover!} url={p.url} sizes="(min-width: 768px) 46vw, 100vw" priority={i < 2} />
                </Link>
                <div className="mt-5 flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
                  <div className="min-w-0">
                    <h3 className="t-heading text-[1.375rem]">
                      <Link href={`/work/${p.slug}`} className="transition-colors hover:text-magenta">
                        {p.name}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-[0.875rem] text-white/55">
                      {p.category} · {p.sector}
                      {p.location ? ` · ${p.location}` : ""}
                    </p>
                  </div>
                  <StatusLabel status={p.status} />
                </div>
                <p className="mt-4 max-w-lg text-white/65">{p.summary}</p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  <Link href={`/work/${p.slug}`} className="t-eyebrow text-white hover:text-magenta">
                    Case study →
                  </Link>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="t-eyebrow inline-flex items-center gap-1 text-magenta hover:text-white"
                  >
                    {domainOf(p.url!)} <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Proof />

      {/* Creative */}
      <section id="creative" className="grain relative scroll-mt-20 bg-ink-2 py-24 lg:py-32" aria-label="Campaign and brand creative">
        <div className="wrap relative z-10">
          <h2 className="t-display text-title">Campaign &amp; brand creative.</h2>
          <p className="mt-4 max-w-xl text-white/60">Social campaigns, outdoor artwork and launch creative.</p>
          <ul className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
            {creativeProjects.map((p) => (
              <li key={p.slug} className="mb-8 break-inside-avoid">
                <Link href={`/work/${p.slug}`} className="group block" data-cursor="View">
                  <div className="overflow-hidden bg-ink-3">
                    <Image
                      src={p.cover!.src}
                      alt={p.cover!.alt}
                      width={p.cover!.width}
                      height={p.cover!.height}
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                      className="h-auto w-full transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="t-heading text-[1.125rem] transition-colors group-hover:text-magenta">{p.name}</h3>
                      <p className="text-[0.875rem] text-white/55">
                        {p.category} · {p.sector}
                      </p>
                    </div>
                    <StatusLabel status={p.status} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="sr-only">
            <Link href={`/work/${adsProject.slug}`}>Meta ads results</Link>
          </p>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
