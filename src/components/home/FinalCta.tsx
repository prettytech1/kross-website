import { bookingHref, whatsappHref } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { LineReveal, Reveal } from "@/components/ui/Reveal";

export function FinalCta() {
  const wa = whatsappHref();
  return (
    <section className="grain relative overflow-hidden bg-ink py-[clamp(7rem,16vw,14rem)]" aria-label="Start a project">
      {/* Two blades crossing behind the type */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[10%] top-[-30%] h-[160%] w-[22%] rotate-45 bg-gradient-to-b from-magenta/0 via-magenta/70 to-magenta/0 opacity-60 blur-[1px]" />
        <div className="absolute right-[18%] top-[-30%] h-[160%] w-[10%] -rotate-45 bg-gradient-to-b from-violet-2/0 via-violet-2/80 to-violet-2/0" />
      </div>

      <div className="wrap relative z-10">
        <LineReveal
          className="t-display text-mega"
          lines={[
            "Your next big idea",
            <span key="2">
              deserves the <span className="text-magenta">right partner.</span>
            </span>,
          ]}
        />
        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-5">
            <p className="t-lede text-white/75">
              Let&rsquo;s turn your business challenges and ambitious ideas into meaningful digital solutions.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap gap-3 lg:col-span-6 lg:col-start-7 lg:justify-end">
            <Button href={wa || bookingHref()} className="!h-14 !px-8">
              Let&rsquo;s talk about your project
            </Button>
            <Button href="/contact" variant="ghost" className="!h-14">
              Send a project brief
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
