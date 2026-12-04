import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { websiteProjects, creativeProjects, domainOf, type Project } from "@/content/projects";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal, Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { BrowserFrame } from "@/components/work/BrowserFrame";
import { StatusLabel } from "@/components/work/StatusLabel";

function SiteTile({ project, sizes, priority = false }: { project: Project; sizes: string; priority?: boolean }) {
  return (
    <article className="group">
      <Link href={`/work/${project.slug}`} className="block" data-cursor="View" aria-label={`${project.name} case study`}>
        <BrowserFrame image={project.cover!} url={project.url} sizes={sizes} priority={priority} />
      </Link>
      <div className="mt-5 flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div className="min-w-0">
          <h3 className="t-heading text-[1.25rem] sm:text-[1.5rem]">
            <Link href={`/work/${project.slug}`} className="transition-colors hover:text-magenta">
              {project.name}
            </Link>
          </h3>
          <p className="mt-1.5 text-[0.875rem] text-white/55">
            {project.category}
            {project.location ? ` · ${project.location}` : ""}
          </p>
        </div>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-magenta hover:text-white"
        >
          Visit {domainOf(project.url!)} <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </article>
  );
}

export function SelectedWork() {
  const [a, b, c, d, ...rest] = websiteProjects;

  return (
    <section id="work" className="grain section-pad relative overflow-hidden bg-ink-2" aria-label="Selected work">
      <div className="wrap relative z-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow index="03">Selected work</Eyebrow>
            <LineReveal
              className="t-display text-mega mt-8"
              lines={["Our work speaks", <span key="2">through what <span className="t-serif normal-case text-magenta">we create.</span></span>]}
            />
          </div>
          <Reveal className="lg:col-span-3 lg:col-start-10 lg:pb-3">
            <p className="text-white/65">
              {websiteProjects.length} websites live today — beauty, food, hospitality, fashion, fintech, video
              and facility services. Open any of them and judge the work yourself.
            </p>
          </Reveal>
        </div>

        {/* Websites — real screenshots, real links */}
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12 lg:mt-24 lg:gap-y-24">
          <Reveal className="md:col-span-7">
            <SiteTile project={a} sizes="(min-width: 768px) 58vw, 100vw" priority />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5 md:mt-32">
            <SiteTile project={b} sizes="(min-width: 768px) 40vw, 100vw" />
          </Reveal>
          <Reveal className="md:col-span-5">
            <SiteTile project={c} sizes="(min-width: 768px) 40vw, 100vw" />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-7 md:mt-20">
            <SiteTile project={d} sizes="(min-width: 768px) 58vw, 100vw" />
          </Reveal>
        </div>

        {/* Remaining sites as a compact strip */}
        <ul className="mt-20 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-28 lg:grid-cols-3">
          {rest.map((p) => (
            <li key={p.slug}>
              <SiteTile project={p} sizes="(min-width: 1024px) 31vw, (min-width: 640px) 50vw, 100vw" />
            </li>
          ))}
        </ul>

        {/* Brand & campaign creative */}
        <div className="mt-24 border-t border-white/10 pt-12 lg:mt-32">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="t-heading text-[1.5rem] sm:text-[2rem]">Campaign &amp; brand creative</h3>
            <Link href="/work#creative" className="t-eyebrow text-lavender/70 hover:text-magenta">
              All creative →
            </Link>
          </div>
          <ul className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]">
            {creativeProjects.map((p) => (
              <li key={p.slug} className="w-[62vw] shrink-0 snap-start sm:w-[34vw] lg:w-[19%]">
                <Link href={`/work/${p.slug}`} className="group block" data-cursor="View">
                  <div className="relative aspect-[4/5] overflow-hidden bg-ink-3">
                    <Image
                      src={p.cover!.src}
                      alt={p.cover!.alt}
                      fill
                      sizes="(min-width: 1024px) 19vw, 62vw"
                      className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="mt-3 text-[0.9375rem] text-white transition-colors group-hover:text-magenta">{p.name}</p>
                  <p className="text-[0.8125rem] text-white/50">{p.category}</p>
                  <div className="mt-2"><StatusLabel status={p.status} /></div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-3 lg:mt-20">
          <Button href="/work" variant="ghost">
            View all work
          </Button>
        </div>
      </div>
    </section>
  );
}
