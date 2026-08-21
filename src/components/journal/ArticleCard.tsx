import Image from "next/image";
import Link from "next/link";

import { Heading } from "@/components/ui/Heading";
import { getAdvisor } from "@/content";
import type { Article } from "@/types/content";
import { formatDate } from "@/utils/format";
import { cn } from "@/utils/cn";

interface ArticleCardProps {
  article: Article;
  emphasis?: "default" | "feature";
  sizes?: string;
  /**
   * The card's place in the document outline. A card sits at h3 beneath a
   * labelled section, and at h2 where the grid is the page's own content
   * directly beneath its title — which is a decision only the page can make.
   */
  headingLevel?: "h2" | "h3";
}

export function ArticleCard({
  article,
  emphasis = "default",
  headingLevel = "h3",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: ArticleCardProps) {
  const author = getAdvisor(article.author);

  return (
    <article className="group">
      <Link
        href={`/journal/${article.slug}`}
        className={cn(
          "block",
          emphasis === "feature" &&
            "lg:grid lg:grid-cols-[minmax(0,1.75fr)_minmax(18rem,0.65fr)] lg:items-end lg:gap-14"
        )}
      >
        <div
          className={
            emphasis === "feature"
              ? "editorial-media relative aspect-16/9 overflow-hidden bg-surface-sunken"
              : "editorial-media relative aspect-3/2 overflow-hidden bg-surface-sunken"
          }
        >
          <Image
            src={article.hero.src}
            alt={article.hero.alt}
            fill
            sizes={sizes}
            className="object-cover"
          />
        </div>

        <div
          className={cn(
            "mt-6 flex flex-col gap-3",
            emphasis === "feature" && "lg:mb-4 lg:mt-0"
          )}
        >
          <div
            className="flex flex-wrap items-center gap-x-4 gap-y-1 text-label uppercase text-muted"
          >
            <span className="text-accent">{article.category}</span>
            <span aria-hidden>—</span>
            <time dateTime={article.publishedAt}>
              {formatDate(article.publishedAt)}
            </time>
          </div>

          <Heading
            as={headingLevel}
            size={emphasis === "feature" ? "heading" : "subheading"}
            className="max-w-xl transition-colors duration-[var(--duration-fast)] group-hover:text-secondary"
          >
            {article.title}
          </Heading>

          <p className="max-w-md text-small leading-relaxed text-secondary">
            {article.excerpt}
          </p>

          <p className="mt-1 text-small text-muted">
            {author.name} · {article.readingMinutes} minute read
          </p>
        </div>
      </Link>
    </article>
  );
}
