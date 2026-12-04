"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { services, type Service } from "@/content/services";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal } from "@/components/ui/Reveal";
import { ServiceGlyph } from "./ServiceGlyph";

const ease = [0.16, 1, 0.3, 1] as const;

function Detail({ s }: { s: Service }) {
  return (
    <div>
      <div className="aspect-[4/3] w-full max-w-md">
        <ServiceGlyph key={s.slug} type={s.glyph} />
      </div>
      <p className="t-lede mt-6 text-white">{s.short}</p>
      <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 text-[0.9375rem] text-white/70 sm:grid-cols-2">
        {s.offerings.map((o) => (
          <li key={o} className="flex items-start gap-2.5">
            <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-magenta" />
            {o}
          </li>
        ))}
      </ul>
      <Link
        href={`/services/${s.slug}`}
        className="group mt-8 inline-flex items-center gap-2 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-magenta"
      >
        Explore {s.title}
        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

export function ServicesIndex() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section className="grain section-pad relative overflow-hidden bg-ink" aria-label="Services">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[20%] bottom-0 h-[70%] w-[60%] -skew-x-[45deg] bg-gradient-to-t from-violet/50 to-transparent"
      />
      <div className="wrap relative z-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Eyebrow index="02">What we do</Eyebrow>
            <LineReveal
              className="t-display text-mega mt-8"
              lines={["Solutions built", <span key="b">around your <span className="text-magenta">ambition.</span></span>]}
            />
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
          {/* Index list */}
          <ol className="lg:col-span-7" role="list">
            {services.map((s, i) => {
              const isActive = i === active;
              return (
                <li key={s.slug} className="border-t border-white/10 last:border-b">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => window.matchMedia("(min-width: 1024px)").matches && setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-expanded={isActive}
                    aria-controls={`svc-${s.slug}`}
                    className="group flex w-full items-center gap-5 py-7 text-left lg:gap-8 lg:py-9"
                  >
                    <span className={`t-eyebrow w-8 transition-colors ${isActive ? "text-magenta" : "text-lavender/45"}`}>
                      {s.index}
                    </span>
                    <span
                      className={`t-heading flex-1 text-[clamp(1.35rem,3.2vw,2.75rem)] transition-[color,transform] duration-500 ease-[var(--ease-out-expo)] ${
                        isActive ? "translate-x-2 text-white" : "text-white/40 group-hover:text-white/80"
                      }`}
                    >
                      {s.title}
                    </span>
                    <Plus
                      aria-hidden
                      className={`size-5 shrink-0 transition-transform duration-500 lg:hidden ${isActive ? "rotate-45 text-magenta" : "text-white/50"}`}
                    />
                    <span
                      aria-hidden
                      className={`hidden h-px bg-magenta transition-all duration-500 ease-[var(--ease-out-expo)] lg:block ${isActive ? "w-14" : "w-0"}`}
                    />
                  </button>

                  {/* Mobile / tablet: inline detail */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`svc-${s.slug}`}
                        className="overflow-hidden lg:hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease }}
                      >
                        <div className="pb-10 pl-13">
                          <Detail s={s} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>

          {/* Desktop: sticky detail panel */}
          <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
            <div className="sticky top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.slug}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease }}
                  aria-live="polite"
                >
                  <Detail s={current} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
