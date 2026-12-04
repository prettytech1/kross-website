import { MessageCircle, Mail, Phone, CalendarDays } from "lucide-react";
import { site, whatsappHref, bookingHref } from "@/content/site";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { DevNote } from "@/components/ui/DevNote";
import { LineReveal, Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact — Start a Project",
  description:
    "Tell Kross Innovation Technology about your project. Send an enquiry, message us on WhatsApp or book a consultation.",
  path: "/contact",
});

const steps = [
  "Send your enquiry — the form opens WhatsApp with your details filled in.",
  "We reply to arrange a short discovery call about your goals and budget.",
  "You receive a clear recommendation, scope and quotation.",
];

export default function ContactPage() {
  const wa = whatsappHref();
  const booking = site.contact.bookingUrl;

  return (
    <>
      {/* Split composition: dark statement + light form */}
      <section className="grid min-h-[100svh] lg:grid-cols-12">
        <div className="grain relative overflow-hidden bg-ink px-[var(--gutter)] pb-16 pt-36 lg:col-span-5 lg:pb-20 lg:pt-44">
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-1/4 -right-1/3 h-full w-2/3 -skew-x-[45deg] bg-gradient-to-t from-violet/70 to-transparent"
          />
          <div className="relative z-10 flex h-full flex-col">
            <Eyebrow>Contact</Eyebrow>
            <LineReveal
              as="h1"
              animateOnMount
              label="Let's talk about your project."
              className="t-display text-title mt-8"
              lines={["Let’s talk", "about your", <span key="3" className="text-magenta">project.</span>]}
            />

            <Reveal delay={0.4}>
              <ol className="mt-12 space-y-5">
                {steps.map((s, i) => (
                  <li key={s} className="grid grid-cols-[2rem_1fr] text-white/70">
                    <span className="t-eyebrow pt-1 text-magenta">0{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </Reveal>

            <div className="mt-auto pt-14">
              <p className="t-eyebrow text-lavender/50">Prefer to reach us directly?</p>
              <ul className="mt-5 space-y-4">
                <li>
                  {wa ? (
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                      <span className="flex size-12 items-center justify-center bg-magenta text-ink">
                        <MessageCircle className="size-5" />
                      </span>
                      <span>
                        <span className="t-heading block text-[1.125rem] group-hover:text-magenta">Chat on WhatsApp</span>
                        <span className="text-[0.875rem] text-white/55">{site.contact.phone}</span>
                      </span>
                    </a>
                  ) : (
                    <DevNote>WhatsApp number in src/content/site.ts</DevNote>
                  )}
                </li>
                <li>
                  <a
                    href={bookingHref("Hello Kross, I'd like to book a consultation call. When are you available?")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4"
                  >
                    <span className="flex size-12 items-center justify-center border border-white/25">
                      <CalendarDays className="size-5" />
                    </span>
                    <span>
                      <span className="t-heading block text-[1.125rem] group-hover:text-magenta">Book a consultation</span>
                      <span className="text-[0.875rem] text-white/55">
                        {booking ? "Pick a time that suits you" : "Request a call time on WhatsApp"}
                      </span>
                    </span>
                  </a>
                </li>
                {site.contact.email ? (
                  <li>
                    <a href={`mailto:${site.contact.email}`} className="flex items-center gap-4 text-white/80 hover:text-magenta">
                      <Mail className="size-4" /> {site.contact.email}
                    </a>
                  </li>
                ) : (
                  <li><DevNote>email</DevNote></li>
                )}
                {site.contact.phone ? (
                  <li>
                    <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-4 text-white/80 hover:text-magenta">
                      <Phone className="size-4" /> {site.contact.phone}
                    </a>
                  </li>
                ) : (
                  <li><DevNote>phone</DevNote></li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div id="enquiry" className="scroll-mt-20 bg-paper px-[var(--gutter)] py-16 text-ink lg:col-span-7 lg:py-44 lg:pl-16 xl:pl-24">
          <div className="max-w-2xl">
            <h2 className="t-heading text-[1.75rem]">Project enquiry</h2>
            <p className="mt-3 text-smoke">
              A few details help us give you a useful first response. Submitting opens WhatsApp with your enquiry ready
              to send.
            </p>
            <div className="relative mt-12">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
