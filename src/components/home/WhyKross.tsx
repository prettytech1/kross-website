import { differentiators } from "@/content/company";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal, Reveal } from "@/components/ui/Reveal";

export function WhyKross() {
  return (
    <section className="grain section-pad relative bg-ink text-white" aria-label="Why Kross">
      <div className="wrap relative z-10 grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow index="05">
              Why Kross
            </Eyebrow>
            <LineReveal
              className="t-display text-title mt-8"
              lines={["Why businesses", "choose Kross."]}
            />
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-md text-white/60">
                We are a focused team, and we work that way on purpose: the people who plan your project are the
                people who build it.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7">
          {differentiators.map((d, i) => (
            <li key={d.title} className="group relative border-t border-white/10 py-8 last:border-b lg:py-10">
              <span
                aria-hidden
                className="absolute left-0 top-[-1px] h-[2px] w-0 bg-magenta transition-[width] duration-700 ease-[var(--ease-out-expo)] group-hover:w-full"
              />
              <Reveal delay={i * 0.04}>
                <div className="grid grid-cols-[3rem_1fr] gap-x-4 sm:grid-cols-[4rem_1fr]">
                  <span className="t-serif text-[2rem] leading-none text-magenta">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="t-heading text-[1.25rem] sm:text-[1.5rem]">{d.title}</h3>
                    <p className="mt-3 max-w-lg text-white/60">{d.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
