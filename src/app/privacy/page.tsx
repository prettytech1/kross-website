import { site } from "@/content/site";
import { LegalPage } from "@/components/ui/LegalPage";
import { DevNote } from "@/components/ui/DevNote";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Kross Innovation Technology collects, uses and protects personal information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains how {site.name} (&ldquo;Kross&rdquo;, &ldquo;we&rdquo;) handles personal information
        collected through this website. <DevNote>effective date</DevNote>
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you submit through our enquiry form: name, business name, email, phone number, service of interest, budget range, project description and preferred contact method.</li>
        <li>Messages you send us by email or WhatsApp.</li>
        <li>If analytics is enabled, anonymised usage data such as pages visited and device type.</li>
      </ul>
      <h2>How we use it</h2>
      <p>
        We use your information to respond to your enquiry, prepare proposals and deliver services you engage us
        for. We do not sell personal information.
      </p>
      <h2>Service providers</h2>
      <p>
        We use trusted providers to operate this website and handle enquiries, including website hosting, email
        delivery and, if enabled, website analytics. They process data only on our instructions.
      </p>
      <h2>Retention</h2>
      <p>We keep enquiry information only as long as needed for the purposes above or as required by law.</p>
      <h2>Your rights</h2>
      <p>
        Under the Nigeria Data Protection Act 2023 and other applicable laws, you may request access to, correction
        of or deletion of your personal information, and object to certain processing.
      </p>
      <h2>Contact</h2>
      <p>
        For privacy requests, contact us{" "}
        {site.contact.email ? <a className="underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a> : <>via the <a className="underline" href="/contact">contact page</a></>}.
      </p>
    </LegalPage>
  );
}
