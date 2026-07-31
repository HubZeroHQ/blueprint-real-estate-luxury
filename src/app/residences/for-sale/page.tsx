import { ResidenceCollectionPage } from "@/components/residences/ResidenceCollectionPage";
import { residenceCollections } from "@/content/collections";
import { createMetadata } from "@/seo/createMetadata";

const collection = residenceCollections.forSale;

export const metadata = createMetadata({
  title: collection.metaTitle,
  description: collection.metaDescription,
  keywords: collection.keywords,
  canonical: collection.path,
  image: collection.hero.src,
  imageAlt: collection.hero.alt,
});

export default function ResidencesForSalePage() {
  return (
    <ResidenceCollectionPage
      collection={collection}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Residences", href: residenceCollections.all.path },
        { label: "For sale", href: collection.path },
      ]}
    />
  );
}
