import { Heading } from "@/components/ui/Heading";
import type { ArticleBlock } from "@/types/content";

interface ArticleBodyProps {
  blocks: ArticleBlock[];
}

/**
 * Long-form typography.
 *
 * Articles are stored as typed blocks rather than as a string of markup, so
 * every heading in the Journal lands at the same level in the document
 * outline, every quotation is a real `blockquote`, and no editor can
 * accidentally introduce a style the design system does not define.
 */
export function ArticleBody({ blocks }: ArticleBodyProps) {
  return (
    <div className="flex flex-col gap-8">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            return (
              <Heading
                key={index}
                as="h2"
                size="heading"
                className="mt-8 first:mt-0"
              >
                {block.text}
              </Heading>
            );

          case "quote":
            return (
              <figure
                key={index}
                className="my-4 border-l border-accent pl-8"
              >
                <blockquote className="font-display text-subheading font-light leading-snug text-primary">
                  {block.text}
                </blockquote>

                {block.attribution ? (
                  <figcaption className="mt-4 text-small text-muted">
                    {block.attribution}
                  </figcaption>
                ) : null}
              </figure>
            );

          case "list":
            return (
              <ul key={index} className="flex flex-col gap-4">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="border-t border-line pt-4 text-body leading-relaxed text-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            );

          default:
            return (
              <p
                key={index}
                className="text-body leading-[var(--leading-body)] text-secondary"
              >
                {block.text}
              </p>
            );
        }
      })}
    </div>
  );
}
