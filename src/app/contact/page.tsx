import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/shared/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { contact, faqs } from "@/content/contact";
import { residences, sortResidences } from "@/content";
import { site } from "@/config/site";
import { createMetadata } from "@/seo/createMetadata";
import { breadcrumbJsonLd, faqJsonLd } from "@/seo/jsonLd";
import { revealDelay } from "@/utils/motion";
import { telHref } from "@/utils/format";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Speak to Velora Properties about a viewing, the private register, a seasonal residence, or land on the Vellan Coast.",
  canonical: "/contact",
  image: contact.hero.src,
  imageAlt: contact.hero.alt,
  keywords: [
    "contact Velora Properties",
    "arrange a viewing Vellan Coast",
    "coastal property enquiry",
  ],
});

export default function ContactPage() {
  return (
    <Page>
      <JsonLd
        data={[
          faqJsonLd(faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />

      <PageHero
        eyebrow={contact.eyebrow}
        title={contact.title}
        lead={contact.lead}
        media={contact.hero}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
        size="compact"
      />

      <Section surface="bone">
        <Container>
          <div className="grid gap-20 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
            <div>
              <Eyebrow rule>Send an enquiry</Eyebrow>

              <div className="mt-12">
                <EnquiryForm residences={sortResidences(residences)} />
              </div>
            </div>

            <div className="flex flex-col gap-16">
              <div>
                <Eyebrow rule>What people ask us for</Eyebrow>

                <ul className="mt-10 flex flex-col">
                  {contact.enquiryTypes.map((type) => (
                    <li
                      key={type.id}
                      className="flex flex-col gap-2 border-b border-line py-5 first:border-t"
                    >
                      <span className="text-body text-primary">
                        {type.label}
                      </span>

                      <span className="text-small leading-relaxed text-secondary">
                        {type.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <Eyebrow rule>Offices</Eyebrow>

                <ul className="mt-10 flex flex-col gap-10">
                  {site.offices.map((office) => (
                    <li key={office.id} className="flex flex-col gap-3">
                      <p className="font-display text-subheading font-light text-primary">
                        {office.name}
                      </p>

                      <p
                        className="text-label uppercase text-muted"
                        style={{ letterSpacing: "var(--tracking-label)" }}
                      >
                        {office.role}
                      </p>

                      <address className="not-italic text-small leading-relaxed text-secondary">
                        {office.street}
                        <br />
                        {office.locality}
                        <br />
                        {office.region}
                        <br />
                        {office.postalCode}
                        <br />
                        {office.country}
                      </address>

                      <div className="flex flex-col gap-1 text-small">
                        <a
                          href={telHref(office.phone)}
                          className="text-secondary hover:text-primary"
                        >
                          {office.phone}
                        </a>

                        <a
                          href={`mailto:${office.email}`}
                          className="text-secondary hover:text-primary"
                        >
                          {office.email}
                        </a>
                      </div>

                      <p className="text-small text-muted">{office.hours}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="ink">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
            <div>
              <Eyebrow rule>Questions</Eyebrow>

              <Heading as="h2" size="title" className="mt-6 max-w-xs">
                The six we are asked most often
              </Heading>
            </div>

            <ul className="flex flex-col">
              {faqs.map((entry, index) => (
                <li key={entry.question}>
                  <Reveal
                    style={revealDelay(index, 60)}
                    className="flex flex-col gap-4 border-b border-line py-8 first:border-t"
                  >
                    <Heading as="h3" size="subheading" className="max-w-xl">
                      {entry.question}
                    </Heading>

                    <p className="max-w-2xl text-small leading-relaxed text-secondary">
                      {entry.answer}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
    </Page>
  );
}
