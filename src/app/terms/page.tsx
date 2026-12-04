import { site } from "@/content/site";
import { LegalPage } from "@/components/ui/LegalPage";
import { DevNote } from "@/components/ui/DevNote";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description: "Terms governing use of the Kross Innovation Technology website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <p>
        These terms govern your use of this website, operated by {site.name}. By using the site you agree to them.{" "}
        <DevNote>effective date · registered business name</DevNote>
      </p>
      <h2>Use of this website</h2>
      <p>
        You may browse and share content from this website for personal and business reference. You may not copy,
        reproduce or redistribute our content, designs or code without written permission.
      </p>
      <h2>Portfolio content</h2>
      <p>
        Work shown in our portfolio is presented with the permission of the relevant clients or is labelled as
        concept work. Trademarks and brand names belong to their respective owners.{" "}
        <DevNote>confirm client permission for each portfolio item</DevNote>
      </p>
      <h2>Enquiries and proposals</h2>
      <p>
        Submitting an enquiry does not create a contract. Any engagement is governed by a separate written proposal
        or agreement, which sets out scope, timelines, fees and payment terms.
      </p>
      <h2>Accuracy and liability</h2>
      <p>
        We aim to keep this website accurate and available but do not guarantee it. To the extent permitted by law,
        we are not liable for losses arising from use of the website.
      </p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>
    </LegalPage>
  );
}
