import type {
  Advisor,
  Article,
  Availability,
  Neighbourhood,
  Residence,
} from "@/types/content";

import { advisors } from "./advisors";
import { orbit } from "./home";
import { articles } from "./journal";
import { neighbourhoods } from "./neighbourhoods";
import { residences } from "./residences";

export { advisors, articles, neighbourhoods, residences };

/**
 * Content access.
 *
 * Every collection is indexed by slug, and each is given whichever of the two
 * lookups it is actually asked for. The difference between them is
 * deliberate:
 *
 *   find — the slug came from a URL and may legitimately not exist, so the
 *          caller is expected to handle a miss with `notFound()`
 *   get  — the slug came from our own content, where a miss is a mistake in
 *          this repository rather than a bad request
 *
 * The integrity checks at the foot of this module guarantee that every `get`
 * in the blueprint resolves, so a broken cross-reference fails the build
 * instead of reaching a visitor.
 */
function indexBySlug<T extends { slug: string }>(items: T[], label: string) {
  const bySlug = new Map(items.map((item) => [item.slug, item]));

  return {
    find: (slug: string): T | undefined => bySlug.get(slug),
    get: (slug: string): T => {
      const item = bySlug.get(slug);

      if (!item) {
        throw new Error(`Unknown ${label}: "${slug}".`);
      }

      return item;
    },
  };
}

const residenceIndex = indexBySlug(residences, "residence");
const neighbourhoodIndex = indexBySlug(neighbourhoods, "neighbourhood");
const advisorIndex = indexBySlug(advisors, "advisor");
const articleIndex = indexBySlug(articles, "article");

export const findResidence = residenceIndex.find;

export const findNeighbourhood = neighbourhoodIndex.find;
export const getNeighbourhood = neighbourhoodIndex.get;

export const findAdvisor = advisorIndex.find;
export const getAdvisor = advisorIndex.get;

export const findArticle = articleIndex.find;

/**
 * Listing order.
 *
 * Available residences come before reserved ones, and within each group the
 * most recently completed comes first. A reserved house is still worth
 * showing — it is evidence of what the practice builds — but it should never
 * outrank something a visitor can actually buy.
 */
const availabilityRank: Record<Availability, number> = {
  "for-sale": 0,
  seasonal: 1,
  reserved: 2,
};

export function sortResidences(items: Residence[]): Residence[] {
  return [...items].sort((a, b) => {
    const rank = availabilityRank[a.availability] - availabilityRank[b.availability];

    return rank === 0 ? b.yearCompleted - a.yearCompleted : rank;
  });
}

export function residencesByAvailability(
  availability: Availability | Availability[]
): Residence[] {
  const wanted = Array.isArray(availability) ? availability : [availability];

  return sortResidences(
    residences.filter((residence) => wanted.includes(residence.availability))
  );
}

export function residencesInNeighbourhood(slug: string): Residence[] {
  return sortResidences(
    residences.filter((residence) => residence.neighbourhood === slug)
  );
}

export function residencesForAdvisor(slug: string): Residence[] {
  return sortResidences(
    residences.filter((residence) => residence.advisor === slug)
  );
}

/**
 * Related residences: the same stretch of coast first, then anything else
 * available, so the panel is never short on a small portfolio.
 */
export function relatedResidences(
  residence: Residence,
  limit = 2
): Residence[] {
  const sameNeighbourhood = residencesInNeighbourhood(
    residence.neighbourhood
  ).filter((item) => item.slug !== residence.slug);

  const elsewhere = sortResidences(residences).filter(
    (item) =>
      item.slug !== residence.slug &&
      item.neighbourhood !== residence.neighbourhood
  );

  return [...sameNeighbourhood, ...elsewhere].slice(0, limit);
}

export function sortedArticles(): Article[] {
  return [...articles].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function articlesByAuthor(slug: string): Article[] {
  return sortedArticles().filter((article) => article.author === slug);
}

export function advisorsForNeighbourhood(slug: string): Advisor[] {
  return advisors.filter((advisor) => advisor.neighbourhoods.includes(slug));
}

export function neighbourhoodsWithCounts(): Array<
  Neighbourhood & { residenceCount: number }
> {
  return neighbourhoods.map((neighbourhood) => ({
    ...neighbourhood,
    residenceCount: residencesInNeighbourhood(neighbourhood.slug).length,
  }));
}

/**
 * Content integrity.
 *
 * Cross-references between residences, neighbourhoods, advisors and articles
 * are plain strings, which is what keeps the content editable without a
 * database. Checking them once at module load is what stops a typo becoming
 * a runtime error on a page a visitor happens to reach.
 */
for (const residence of residences) {
  neighbourhoodIndex.get(residence.neighbourhood);
  advisorIndex.get(residence.advisor);
}

for (const advisor of advisors) {
  for (const slug of advisor.neighbourhoods) {
    neighbourhoodIndex.get(slug);
  }
}

for (const article of articles) {
  advisorIndex.get(article.author);
}

/**
 * The home page's signature sequence names its residence by slug and links to
 * it. Checking it here means that renaming a residence cannot leave the
 * sequence pointing at a page that no longer exists.
 */
residenceIndex.get(orbit.residence);
