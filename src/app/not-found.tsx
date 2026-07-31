import Link from "next/link";

import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { navigation } from "@/config/navigation";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Page not found",
  description:
    "The page you were looking for is not here. Everything Velora Properties currently represents is listed under Residences.",
});

/**
 * A residence that has since been reserved, or a link that lost a character,
 * should still land somewhere useful. This page offers the whole navigation
 * rather than a single "go home" button, because the visitor was almost
 * certainly looking for one of these five things.
 */
export default function NotFound() {
  return (
    <Page>
      <Section surface="ink" className="flex min-h-[80svh] items-center pt-32">
        <Container>
          <Eyebrow rule>404</Eyebrow>

          <Heading as="h1" size="display" className="mt-8 max-w-2xl">
            That page is not on this coast
          </Heading>

          <p className="mt-8 max-w-lg text-lead font-light leading-relaxed text-secondary">
            It may have been a residence that has since been reserved, or a
            link that lost a character on the way. Everything currently
            represented is listed under Residences.
          </p>

          <div className="mt-12 flex flex-wrap gap-4">
            <Button href="/residences">View the residences</Button>

            <Button href="/" variant="outline">
              Return home
            </Button>
          </div>

          <nav aria-label="Site" className="mt-20 border-t border-line pt-10">
            <ul className="flex flex-wrap gap-x-10 gap-y-4">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-label uppercase text-secondary hover:text-primary"
                    style={{ letterSpacing: "var(--tracking-label)" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </Section>
    </Page>
  );
}
