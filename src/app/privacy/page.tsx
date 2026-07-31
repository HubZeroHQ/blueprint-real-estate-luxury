import { LegalPage } from "@/components/shared/LegalPage";
import { privacy } from "@/content/legal";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: privacy.title,
  description: privacy.description,
  canonical: "/privacy",
});

export default function PrivacyPage() {
  return <LegalPage document={privacy} path="/privacy" />;
}
