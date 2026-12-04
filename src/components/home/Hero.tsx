import { site, whatsappHref } from "@/content/site";
import { websiteProjects } from "@/content/projects";
import { Button } from "@/components/ui/Button";
import { LineReveal, Reveal } from "@/components/ui/Reveal";
import { KrossPlanes } from "./KrossPlanes";

export function Hero() {
  return (
    <section className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-ink">
      {/* Directional light from the upper right — a wash, not a glow orb */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(225deg,rgba(70,32,122,0.55)_0%,rgba(43,16,70,0.25)_28%,transparent_58%)]"
      />

      {/* The K-blade composition */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-38%] top-[6%] h-[62%] w-[95%] opacity-55 sm:right-[-22%] sm:opacity-70 lg:right-[-4%] lg:top-[4%] lg:h-[92%] lg:w-[54%] lg:opacity-100"
      >
        <KrossPlanes className="h-full w-full" />
      </div>

      <div className="wrap relative z-10 flex flex-1 flex-col justify-end pb-10 pt-32 lg:pb-14 lg:pt-40">
        <Reveal y={12}>
          <p className="t-eyebrow mb-8 flex items-center gap-3 text-lavender/70 lg:mb-10">
            <span className="h-px w-10 bg-magenta" aria-hidden />
            Kross Innovation Technology
          </p>
        </Reveal>

        <LineReveal
          as="h1"
          animateOnMount
          delay={0.15}
          label="We build. We brand. We scale."
          className="t-display text-hero"
          lines={[
            <span key="1">
              <span className="text-lavender/45">We </span>Build<span className="text-magenta">.</span>
            </span>,
            <span key="2" className="pl-[0.4em] sm:pl-[0.8em]">
              <span className="text-lavender/45">We </span>Brand<span className="text-magenta">.</span>
            </span>,
            <span key="3" className="pl-[0.8em] sm:pl-[1.6em]">
              <span className="text-lavender/45">We </span>Scale<span className="text-magenta">.</span>
            </span>,
          ]}
        />

        <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 lg:mt-16 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal delay={0.7} className="lg:col-span-5">
            <p className="t-lede max-w-xl text-white/75">
              We combine technology, creativity and strategy to help ambitious businesses build smarter digital
              experiences, transform operations and unlock new opportunities for growth.
            </p>
          </Reveal>
          <Reveal delay={0.85} className="flex flex-wrap gap-3 lg:col-span-5 lg:col-start-6">
            <Button href={whatsappHref()}>Book a consultation</Button>
            <Button href="#work" variant="ghost">
              Explore our work
            </Button>
          </Reveal>
          <Reveal delay={1} className="hidden lg:col-span-2 lg:col-start-11 xl:block">
            <ul className="t-eyebrow space-y-1.5 text-right text-lavender/55">
              {site.supporting.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Proof strip — every figure is verifiable on this site */}
        <Reveal delay={1.1}>
          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 sm:grid-cols-4 lg:mt-12">
            {[
              [String(websiteProjects.length), "live websites shipped"],
              ["1,300", "ad conversations from $20.90"],
              ["52", "website sales in a day from ads"],
              ["Abuja · Lagos", "serving clients worldwide"],
            ].map(([v, l]) => (
              <li key={l}>
                <span className="t-heading block text-[1.375rem] text-white sm:text-[1.625rem]">{v}</span>
                <span className="mt-1 block text-[0.8125rem] leading-snug text-white/55">{l}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
