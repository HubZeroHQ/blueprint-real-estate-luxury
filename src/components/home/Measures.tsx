import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/shared/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { revealDelay } from "@/utils/motion";
import { measures } from "@/content/home";

/**
 * The practice, in four numbers.
 *
 * Placed after the chapters so the argument they make in words is closed with
 * evidence. Each group is a term and its descriptions in document order; the
 * figure is lifted above its label visually, where the eye expects it.
 */
export function Measures() {
  return (
    <Section surface="bone" spacing="tight">
      <Container>
        <dl className="grid gap-x-10 gap-y-14 border-t border-line pt-14 sm:grid-cols-2 lg:grid-cols-4">
          {measures.map((measure, index) => (
            <Reveal
              key={measure.label}
              style={revealDelay(index)}
              className="flex flex-col gap-4"
            >
              <dt
                className="order-2 text-label uppercase text-accent"
                style={{ letterSpacing: "var(--tracking-label)" }}
              >
                {measure.label}
              </dt>

              <dd className="order-1 font-display text-[clamp(3rem,5vw,4.5rem)] font-light leading-none tracking-[var(--tracking-display)] text-primary">
                <CountUp value={measure.value} suffix={measure.suffix} />
              </dd>

              <dd className="order-3 max-w-[24ch] text-small leading-relaxed text-secondary">
                {measure.detail}
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
