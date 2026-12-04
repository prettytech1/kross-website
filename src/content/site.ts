/**
 * SITE SETTINGS — edit this file to update company details everywhere.
 *
 * Anything left as an empty string is hidden on the live site.
 * While you run `npm run dev`, empty fields show a dashed "to add" marker
 * so you can see what still needs filling in.
 */

export const site = {
  name: "Kross Innovation Technology",
  shortName: "Kross",
  tagline: "Innovate. Transform. Elevate.",
  statement: "We build. We brand. We scale.",
  supporting: ["Smart Solutions.", "Digital Impact.", "Real Growth."],
  description:
    "Kross Innovation Technology helps businesses build, brand and scale — through web and software development, AI and automation, digital marketing, branding and media.",

  /** Your live domain, e.g. https://krossinnovation.com — set NEXT_PUBLIC_SITE_URL in .env.local / Vercel */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  /** Markets you serve (from the brief). This is not an office address. */
  markets: "Abuja · Lagos · Worldwide",

  contact: {
    /** e.g. "hello@krossinnovation.com" */
    email: "" as string,
    /** Display format, e.g. "+234 800 000 0000" */
    phone: "+234 701 057 2729" as string,
    /** International format, digits only, no "+" — e.g. "2348000000000" */
    whatsapp: "2347010572729" as string,
    /** Calendly / Cal.com link for consultation bookings, e.g. "https://cal.com/kross/consultation" */
    bookingUrl: "" as string,
  },

  /** Add only accounts that exist. Example: { label: "Instagram", href: "https://instagram.com/..." } */
  socials: [] as { label: string; href: string }[],

  copyrightYear: 2026,

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Our Work", href: "/work" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export function whatsappHref(message = "Hello Kross, I'd like to book a consultation about a project.") {
  if (!site.contact.whatsapp) return "";
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Consultation link: external booking tool if set, otherwise WhatsApp, otherwise the contact form. */
export function bookingHref(message?: string) {
  return site.contact.bookingUrl || whatsappHref(message) || "/contact#enquiry";
}
