import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { LineReveal, Reveal } from "./Reveal";

/** Opening band for inner pages. `aside` fills the right column for page-specific rhythm. */
export function PageHero({
  eyebrow,
  index,
  lines,
  label,
  intro,
  aside,
}: {
  eyebrow: string;
  index?: string;
  lines: ReactNode[];
  label: string;
  intro?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="grain relative overflow-hidden bg-ink pb-16 pt-36 lg:pb-24 lg:pt-48">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(225deg,rgba(70,32,122,0.45)_0%,transparent_50%)]"
      />
      <div className="wrap relative z-10 grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
          <LineReveal as="h1" animateOnMount delay={0.1} label={label} className="t-display text-mega mt-8" lines={lines} />
        </div>
        {(intro || aside) && (
          <Reveal delay={0.4} className="lg:col-span-4">
            {intro && <div className="t-lede text-white/70">{intro}</div>}
            {aside}
          </Reveal>
        )}
      </div>
    </section>
  );
}
