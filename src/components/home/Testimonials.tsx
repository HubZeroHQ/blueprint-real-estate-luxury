import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/shared/Reveal";
import { revealDelay } from "@/utils/motion";
import { testimonials } from "@/content/home";

/**
 * What buyers say, set as three short passages rather than as a carousel.
 *
 * A carousel would hide two thirds of the evidence behind an interaction
 * nobody performs, and would introduce automatic movement into a page whose
 * motion is otherwise entirely under the visitor's control.
 */
export function Testimonials() {
  return (
    <Section surface="ink">
      <Container>
        <Eyebrow rule>In their words</Eyebrow>

        <ul className="mt-16 grid gap-x-12 gap-y-16 lg:grid-cols-12">
          {testimonials.map((testimonial, index) => (
            <li
              key={testimonial.id}
              className={index === 0 ? "lg:col-span-5" : index === 1 ? "lg:col-span-4 lg:col-start-8 lg:pt-24" : "lg:col-span-5 lg:col-start-3 lg:row-start-2"}
            >
              <Reveal style={revealDelay(index)} className="h-full">
                <figure className="flex h-full flex-col gap-8 border-t border-line pt-8">
                  <blockquote className="font-display text-subheading font-light leading-snug text-primary">
                    {testimonial.quote}
                  </blockquote>

                  <figcaption className="mt-auto text-small text-secondary">
                    <span className="block text-primary">
                      {testimonial.name}
                    </span>
                    <span className="block text-muted">
                      {testimonial.context}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
