import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/home/FinalCta";
import { ServiceGlyph } from "@/components/home/ServiceGlyph";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Web and software development, AI and automation, digital marketing and advertising, branding, media and PR — delivered by one team, built around your business objectives.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        lines={["Four disciplines.", <span key="2">One <span className="text-magenta">objective.</span></span>]}
        label="Four disciplines. One objective."
        intro="Whether you need a platform built, a process automated, demand generated or a brand defined, the work starts with the same question: what does your business need to achieve?"
      />

      <section className="bg-ink pb-24 lg:pb-36" aria-label="Service lines">
        <div className="wrap">
          {services.map((s, i) => (
            <Reveal key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group grid gap-8 border-t border-white/10 py-12 lg:grid-cols-12 lg:items-center lg:py-16"
              >
                <span className="t-eyebrow text-magenta lg:col-span-1">{s.index}</span>
                <div className={`lg:col-span-6 ${i % 2 ? "lg:order-last lg:col-start-7" : ""}`}>
                  <h2 className="t-heading text-[clamp(1.75rem,3.6vw,3.25rem)] transition-colors group-hover:text-magenta">
                    {s.title}
                  </h2>
                  <p className="mt-4 max-w-lg text-white/65">{s.lede}</p>
                  <p className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">
                    View service <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </p>
                </div>
                <div className={`aspect-[4/3] max-w-sm lg:col-span-4 ${i % 2 ? "lg:col-start-2" : "lg:col-start-9"}`}>
                  <ServiceGlyph type={s.glyph} />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
