import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Wordmark } from "@/components/brand/Wordmark";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import {
  footerNavigation,
  legalNavigation,
  primaryAction,
} from "@/config/navigation";
import { site } from "@/config/site";
import { telHref } from "@/utils/format";

/**
 * The footer closes the journey the same way a viewing ends: with the name of
 * the practice, the two places you can find it, and one clear invitation.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer data-surface="ink" className="border-t border-line">
      <Container className="py-[var(--space-section-tight)]">
        <div className="grid gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
          <div className="flex flex-col gap-8">
            <Wordmark height="1.35rem" />

            <Heading as="p" size="heading" className="max-w-md text-balance">
              {site.tagline}
            </Heading>

            <p className="max-w-md text-small text-secondary">
              {site.description}
            </p>

            <div>
              <Button href={primaryAction.href} variant="outline">
                {primaryAction.label}
              </Button>
            </div>
          </div>

          <div className="grid gap-12 sm:grid-cols-2">
            {footerNavigation.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <Eyebrow className="mb-6">{group.title}</Eyebrow>

                <ul className="flex flex-col gap-3">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-small text-secondary hover:text-primary"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-20 grid gap-12 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {site.offices.map((office) => (
            <div key={office.id} className="flex flex-col gap-3">
              <Eyebrow>{office.name}</Eyebrow>

              <address className="not-italic text-small leading-relaxed text-secondary">
                {office.street}
                <br />
                {office.locality}
                <br />
                {office.region}
                <br />
                {office.postalCode}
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
            </div>
          ))}

          <div className="flex flex-col gap-3">
            <Eyebrow>Enquiries</Eyebrow>

            <a
              href={`mailto:${site.contact.email}`}
              className="text-small text-secondary hover:text-primary"
            >
              {site.contact.email}
            </a>

            <a
              href={`mailto:${site.contact.pressEmail}`}
              className="text-small text-secondary hover:text-primary"
            >
              {site.contact.pressEmail}
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <Eyebrow>Follow</Eyebrow>

            <ul className="flex flex-col gap-1">
              {site.social.map((channel) => (
                <li key={channel.href}>
                  <a
                    href={channel.href}
                    rel="noreferrer noopener"
                    target="_blank"
                    className="text-small text-secondary hover:text-primary"
                  >
                    {channel.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-line pt-8 text-small text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalEntity.registeredName}. Registered in England,
            number {site.legalEntity.registrationNumber}.
          </p>

          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {legalNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}

            <li>
              <a
                href={site.author.url}
                rel="noreferrer noopener"
                target="_blank"
                className="hover:text-primary"
              >
                {site.attribution.label}
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
