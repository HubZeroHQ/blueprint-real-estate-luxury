import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  Breadcrumbs,
  breadcrumbEntries,
} from "@/components/shared/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { breadcrumbJsonLd } from "@/seo/jsonLd";
import type { LegalDocument } from "@/content/legal";
import { formatDate } from "@/utils/format";

interface LegalPageProps {
  document: LegalDocument;
  path: string;
}

/**
 * Legal pages get the same care as everything else.
 *
 * They open on ink like every other route, they are set at a readable
 * measure, and their headings sit in the document outline correctly — a
 * visitor who arrives here from a footer link should not feel they have left
 * the site.
 */
export function LegalPage({ document, path }: LegalPageProps) {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: document.title, href: path },
  ];

  return (
    <Page>
      <JsonLd data={breadcrumbJsonLd(breadcrumbEntries(breadcrumbs))} />

      <section
        data-surface="ink"
        className="pb-[var(--space-section-tight)] pt-40 md:pt-44"
      >
        <Container size="narrow">
          <Breadcrumbs items={breadcrumbs} className="mb-12" />

          <Eyebrow rule>Legal</Eyebrow>

          <Heading as="h1" size="display" className="mt-7">
            {document.title}
          </Heading>

          <p className="mt-8 text-small text-muted">
            Last updated{" "}
            <time dateTime={document.updated}>
              {formatDate(document.updated)}
            </time>
          </p>
        </Container>
      </section>

      <Section surface="bone">
        <Container size="narrow">
          <div className="flex flex-col gap-6 text-body leading-relaxed text-secondary">
            {document.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-16 flex flex-col gap-16">
            {document.sections.map((section) => (
              <section key={section.title} className="flex flex-col gap-5">
                <Heading as="h2" size="subheading">
                  {section.title}
                </Heading>

                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-body leading-relaxed text-secondary"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.list ? (
                  <ul className="flex flex-col">
                    {section.list.map((item) => (
                      <li
                        key={item}
                        className="border-b border-line py-4 text-small leading-relaxed text-secondary first:border-t"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </Page>
  );
}
