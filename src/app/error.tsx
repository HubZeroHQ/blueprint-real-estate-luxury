"use client";

import { useEffect } from "react";
import Link from "next/link";

import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { site } from "@/config/site";
import { logger } from "@/lib/logger";

interface ErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

/**
 * The error boundary.
 *
 * It is a real page: correct heading level, a keyboard-reachable recovery
 * action, an honest explanation, and a way to reach a person if retrying does
 * not help. The digest is shown when one exists, because it is the only thing
 * that makes a report actionable.
 */
export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    logger.error("Unhandled error rendering a route", error);
  }, [error]);

  return (
    <Page>
      <Section surface="ink" className="flex min-h-[80svh] items-center pt-32">
        <Container>
          <Eyebrow rule>Something went wrong</Eyebrow>

          <Heading as="h1" size="display" className="mt-8 max-w-2xl">
            This page did not finish loading
          </Heading>

          <p className="mt-8 max-w-lg text-lead font-light leading-relaxed text-secondary">
            The fault is ours rather than yours. Trying again usually resolves
            it; if it does not, we would be glad to hear about it.
          </p>

          {error.digest ? (
            <p className="mt-6 text-small text-muted">
              Reference {error.digest}
            </p>
          ) : null}

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Button onClick={reset}>Try again</Button>

            <Button href="/" variant="outline">
              Return home
            </Button>

            <Link
              href="/contact"
              className="text-small text-secondary underline underline-offset-4 hover:text-primary"
            >
              Or email {site.contact.email}
            </Link>
          </div>
        </Container>
      </Section>
    </Page>
  );
}
