import type { Metadata } from "next";
import { site } from "@/content/site";

type MetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
};

/** Consistent per-page metadata: title, description, canonical, Open Graph, Twitter. */
export function pageMetadata({ title, description, path, image = "/og.jpg" }: MetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: path,
      images: [{ url: image, width: 1200, height: 630, alt: site.name }],
      locale: "en_NG",
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

export function organizationJsonLd() {
  const sameAs = site.socials.map((s) => s.href);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: site.shortName,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/brand/kross-lockup.png"),
    slogan: site.tagline,
    description: site.description,
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
