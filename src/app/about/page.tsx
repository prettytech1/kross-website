import { disciplines, differentiators, process } from "@/content/company";
import { PageHero } from "@/components/ui/PageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal, Reveal } from "@/components/ui/Reveal";
import { DevNote } from "@/components/ui/DevNote";
import { FinalCta } from "@/components/home/FinalCta";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Kross Innovation Technology combines technology, creativity and strategy to help businesses build stronger digital foundations and grow.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Kross"
        lines={["Innovate.", "Transform.", <span key="3" className="text-magenta">Elevate.</span>]}
        label="Innovate. Transform. Elevate."
        intro="We help businesses solve operational, technological and growth challenges — and build digital foundations that last."
      />

      {/* Philosophy — long-form, editorial */}
      <section className="section-pad bg-paper text-ink" aria-label="Our philosophy">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow tone="light" index="01">Philosophy</Eyebrow>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <LineReveal
              className="t-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.05]"
              lines={["Technology, creativity and strategy", "are stronger together than apart."]}
            />
            <Reveal delay={0.1}>
              <p className="t-lede mt-10 text-ink">
                Kross was built on a simple observation: businesses rarely have a single problem. A website that
                doesn&rsquo;t convert is often a positioning problem. A slow operation is often a systems problem.
                Marketing that doesn&rsquo;t pay back is often a product or message problem.
              </p>
              <p className="mt-6 text-smoke">
                So we work across the whole picture — software development, artificial intelligence and automation,
                digital marketing, branding and media — and choose the combination that solves the problem in front
                of you. Our role is a strategic partner in your digital transformation, not a supplier of isolated
                deliverables.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Disciplines */}
      <section className="section-pad grain relative bg-ink" aria-label="Disciplines">
        <div className="wrap relative z-10">
          <Eyebrow index="02">Three disciplines</Eyebrow>
          <div className="mt-12 grid gap-px bg-white/10 md:grid-cols-3">
            {disciplines.map((d) => (
              <div key={d.name} className="bg-ink p-8 lg:p-12">
                <h2 className="t-display text-[clamp(1.75rem,3vw,2.75rem)]">{d.name}</h2>
                <p className="mt-6 text-white/65">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we work with */}
      <section className="section-pad bg-white text-ink" aria-label="Who we work with">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow tone="light" index="03">Who we work with</Eyebrow>
            <h2 className="t-display text-title mt-8">Ambitious businesses, at every stage.</h2>
            <p className="mt-6 text-smoke">
              Serving businesses in Abuja, Lagos and across Nigeria — and clients internationally.
            </p>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {[
              "Startups and entrepreneurs",
              "Small and medium-sized businesses",
              "Established companies",
              "Hospitality and property businesses",
              "Professional service providers",
              "E-commerce businesses",
              "Organisations seeking digital transformation",
              "International businesses",
            ].map((w) => (
              <li key={w} className="border-t border-ink/12 py-4 text-[1.0625rem]">
                {w}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we work, compact */}
      <section className="section-pad bg-paper text-ink" aria-label="How we work">
        <div className="wrap">
          <Eyebrow tone="light" index="04">How we work</Eyebrow>
          <ol className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {process.map((p, i) => (
              <li key={p.name} className="t-display text-[clamp(1.5rem,3.5vw,3rem)]">
                <span className={i === process.length - 1 ? "text-magenta-deep" : ""}>{p.name}</span>
                {i < process.length - 1 && <span className="ml-10 text-ink/20" aria-hidden>/</span>}
              </li>
            ))}
          </ol>
          <ul className="mt-16 grid gap-8 md:grid-cols-3">
            {differentiators.slice(0, 3).map((d) => (
              <li key={d.title} className="border-t-2 border-ink pt-5">
                <h3 className="t-heading text-[1.125rem]">{d.title}</h3>
                <p className="mt-2 text-smoke">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Team — no invented people */}
      <section className="grain relative bg-ink py-20" aria-label="Team">
        <div className="wrap relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Eyebrow index="05">The team</Eyebrow>
            <p className="t-lede mt-6 text-white/75">
              A focused team of developers, strategists and creatives. The people who plan your project are the
              people who deliver it.
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <DevNote>team names, roles and photos — add when ready</DevNote>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
