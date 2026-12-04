"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { process } from "@/content/company";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal } from "@/components/ui/Reveal";

/**
 * A single line draws through the five stages as you scroll.
 * Horizontal on desktop, vertical on mobile. Each node lights as the line reaches it.
 */
export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });

  return (
    <section className="section-pad bg-paper text-ink" aria-label="Our process">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow index="06" tone="light">
              How we work
            </Eyebrow>
            <LineReveal className="t-display text-mega mt-8" lines={["From vision", "to execution."]} />
          </div>
          <p className="text-smoke lg:col-span-4 lg:col-start-9 lg:pb-3">
            Five stages, the same on every project. You always know where we are, what comes next and what we need
            from you.
          </p>
        </div>

        <div ref={ref} className="relative mt-16 lg:mt-28">
          {/* Track — desktop */}
          <div aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-ink/15 lg:block" />
          <motion.div
            aria-hidden
            className="absolute left-0 right-0 top-[7px] hidden h-[2px] origin-left bg-magenta lg:block"
            style={{ scaleX: scrollYProgress }}
          />
          {/* Track — mobile */}
          <div aria-hidden className="absolute bottom-0 left-[7px] top-0 w-px bg-ink/15 lg:hidden" />
          <motion.div
            aria-hidden
            className="absolute bottom-0 left-[7px] top-0 w-[2px] origin-top bg-magenta lg:hidden"
            style={{ scaleY: scrollYProgress }}
          />

          <ol className="grid gap-12 lg:grid-cols-5 lg:gap-8">
            {process.map((step, i) => (
              <Stage key={step.name} i={i} total={process.length} progress={scrollYProgress} {...step} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Stage({
  i,
  total,
  name,
  text,
  progress,
}: {
  i: number;
  total: number;
  name: string;
  text: string;
  progress: MotionValue<number>;
}) {
  const at = i / (total - 1);
  const lit = useTransform(progress, [Math.max(0, at - 0.02), at + 0.02], [0, 1]);
  const color = useTransform(lit, [0, 1], ["#0B0A12", "#A3009E"]);
  const fill = useTransform(lit, [0, 1], ["#F5F3F8", "#E807F3"]);

  return (
    <li className="relative pl-10 lg:pl-0 lg:pt-14">
      <motion.span
        aria-hidden
        className="absolute left-0 top-1 block size-4 rotate-45 border-2 border-ink bg-paper lg:top-0"
        style={{ backgroundColor: fill, borderColor: color }}
      />
      <p className="t-eyebrow text-smoke">Stage {String(i + 1).padStart(2, "0")}</p>
      <motion.h3 className="t-heading mt-3 text-[1.75rem] lg:text-[clamp(1.4rem,2vw,2rem)]" style={{ color }}>
        {name}
      </motion.h3>
      <p className="mt-3 max-w-xs text-smoke">{text}</p>
    </li>
  );
}
