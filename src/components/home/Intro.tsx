import { disciplines } from "@/content/company";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal, Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/Button";

export function Intro() {
  return (
    <section className="section-pad relative bg-paper text-ink" aria-label="About Kross">
      <div className="wrap">
        <Eyebrow index="01" tone="light">
          Who we are
        </Eyebrow>

        <div className="mt-10 grid gap-14 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <LineReveal
              className="t-display text-mega"
              lines={[
                "More than",
                "technology.",
                <span key="s" className="t-serif block pt-3 text-[0.82em] normal-case leading-[0.95] text-violet-2">
                  A partner in transformation.
                </span>,
              ]}
            />
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pt-4">
            <Reveal>
              <p className="t-lede text-ink">
                Most businesses don&rsquo;t need more tools. They need the right ones — built well and tied to a clear
                commercial goal.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-smoke">
                Kross brings engineering, strategy and creative direction into one team. We look at how your business
                wins customers and runs day to day, then design the websites, systems, automations and brand work that
                move it forward.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-8">
              <TextLink href="/about" className="text-magenta-deep">
                About Kross
              </TextLink>
            </Reveal>
          </div>
        </div>

        {/* Three disciplines that cross — the idea behind the name */}
        <div className="relative mt-20 lg:mt-28">
          <svg
            aria-hidden
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="absolute inset-x-0 -top-10 hidden h-[120px] w-full text-ink/15 lg:block"
          >
            <path d="M0 110 L1200 10" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <path d="M0 10 L1200 110" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <circle cx="600" cy="60" r="5" className="fill-magenta" />
          </svg>
          <div className="grid gap-10 border-t border-ink/15 pt-10 md:grid-cols-3 md:gap-8">
            {disciplines.map((d, i) => (
              <Reveal key={d.name} delay={i * 0.08}>
                <div>
                  <p className="t-eyebrow text-magenta-deep">0{i + 1}</p>
                  <h3 className="t-heading mt-4 text-[1.75rem] lg:text-[2.25rem]">{d.name}</h3>
                  <p className="mt-3 max-w-xs text-smoke">{d.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="t-eyebrow mt-12 text-smoke">
            Where they cross<span className="text-magenta-deep"> — </span>Kross.
          </p>
        </div>
      </div>
    </section>
  );
}
