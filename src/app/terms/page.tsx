import { LegalPage } from "@/components/shared/LegalPage";
import { terms } from "@/content/legal";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: terms.title,
  description: terms.description,
  canonical: "/terms",
});

export default function TermsPage() {
  return <LegalPage document={terms} path="/terms" />;
}
