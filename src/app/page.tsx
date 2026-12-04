import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { ServicesIndex } from "@/components/home/ServicesIndex";
import { WhyKross } from "@/components/home/WhyKross";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Proof } from "@/components/home/Proof";
import { Process } from "@/components/home/Process";
import { InsightsPreview } from "@/components/home/InsightsPreview";
import { FinalCta } from "@/components/home/FinalCta";
import { JsonLd, organizationJsonLd } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — We build. We brand. We scale.` },
  description:
    "Kross Innovation Technology is a technology and digital solutions partner for businesses in Abuja, Lagos and beyond: web and software development, AI and automation, digital marketing, branding and media.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Hero />
      <Intro />
      <ServicesIndex />
      <SelectedWork />
      <Proof />
      <WhyKross />
      <Process />
      <InsightsPreview />
      <FinalCta />
    </>
  );
}
