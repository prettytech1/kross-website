import Link from "next/link";
import { site, whatsappHref } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "@/components/brand/Logo";
import { DevNote } from "@/components/ui/DevNote";

export function Footer() {
  const wa = whatsappHref();
  const { email, phone } = site.contact;

  return (
    <footer className="grain relative overflow-hidden border-t border-white/[0.07] bg-ink text-white">
      <div className="wrap relative z-10 pt-20 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo size="md" />
            <p className="mt-8 max-w-sm text-white/65">
              Technology, creativity and strategy for businesses that intend to grow. We build, we brand, we scale.
            </p>
            <p className="t-eyebrow mt-6 text-lavender/50">{site.markets}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="t-eyebrow text-lavender/50">Company</h2>
              <ul className="mt-5 space-y-3 text-[0.9375rem]">
                {site.nav.slice(1).map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="text-white/75 transition-colors hover:text-magenta">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="t-eyebrow text-lavender/50">Services</h2>
              <ul className="mt-5 space-y-3 text-[0.9375rem]">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="text-white/75 transition-colors hover:text-magenta">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="t-eyebrow text-lavender/50">Contact</h2>
              <ul className="mt-5 space-y-3 text-[0.9375rem]">
                {email ? (
                  <li>
                    <a href={`mailto:${email}`} className="text-white/75 hover:text-magenta">
                      {email}
                    </a>
                  </li>
                ) : (
                  <li><DevNote>email in src/content/site.ts</DevNote></li>
                )}
                {phone ? (
                  <li>
                    <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-white/75 hover:text-magenta">
                      {phone}
                    </a>
                  </li>
                ) : (
                  <li><DevNote>phone</DevNote></li>
                )}
                {wa ? (
                  <li>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-magenta">
                      WhatsApp
                    </a>
                  </li>
                ) : (
                  <li><DevNote>WhatsApp number</DevNote></li>
                )}
                <li>
                  <Link href="/contact" className="text-white/75 hover:text-magenta">
                    Enquiry form
                  </Link>
                </li>
              </ul>
              {site.socials.length > 0 ? (
                <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
                  {site.socials.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="t-eyebrow text-white/60 hover:text-magenta">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-8"><DevNote>social links</DevNote></div>
              )}
            </div>
          </nav>
        </div>

        {/* Tagline as the closing typographic statement */}
        <p
          aria-label={site.tagline}
          className="t-display mt-24 select-none text-[clamp(2.4rem,9.6vw,8.5rem)] leading-[0.86] lg:mt-32"
        >
          <span aria-hidden className="block">
            Innovate<span className="text-magenta">.</span>
          </span>
          <span aria-hidden className="block pl-[8%] text-white/25">
            Transform<span className="text-magenta">.</span>
          </span>
          <span aria-hidden className="block pl-[22%]">
            Elevate<span className="text-magenta">.</span>
          </span>
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 py-8 text-[0.8125rem] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">Terms of Service</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
