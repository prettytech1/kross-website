import type { ReactNode } from "react";
import { DevNote } from "./DevNote";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <section className="grain relative bg-ink pb-14 pt-36 lg:pt-44">
        <div className="wrap relative z-10">
          <p className="t-eyebrow text-lavender/60">Legal</p>
          <h1 className="t-display text-title mt-6">{title}</h1>
          <div className="mt-6">
            <DevNote>have this reviewed by a lawyer before launch</DevNote>
          </div>
        </div>
      </section>
      <section className="bg-paper py-16 text-ink lg:py-24">
        <div className="wrap">
          <div className="max-w-3xl space-y-6 text-[1.0625rem] leading-relaxed text-ink/85 [&_h2]:t-heading [&_h2]:pt-6 [&_h2]:text-[1.375rem] [&_h2]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
