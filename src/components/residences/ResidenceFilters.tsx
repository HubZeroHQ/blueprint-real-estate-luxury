"use client";

import { useId, useMemo, useState } from "react";

import { ResidenceCard } from "./ResidenceCard";
import { availabilityLabels } from "./AvailabilityTag";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Select } from "@/components/ui/Select";
import { fieldClass, labelClass } from "@/components/ui/field";
import type { Availability, Neighbourhood, Residence } from "@/types/content";
import { cn } from "@/utils/cn";

type AvailabilityFilter = Availability | "all";

interface ResidenceFiltersProps {
  residences: Residence[];
  neighbourhoods: Neighbourhood[];
  /** Fixes the availability filter on the collection pages that imply one. */
  lockedAvailability?: Availability;
}

const bedroomOptions = [
  { value: 0, label: "Any" },
  { value: 3, label: "3 or more" },
  { value: 4, label: "4 or more" },
  { value: 5, label: "5 or more" },
];

/**
 * Property search.
 *
 * Filtering happens in the browser against a portfolio of nine, because that
 * is what the portfolio is — pretending a practice of this size needs a
 * server-side search index would be dishonest engineering as much as
 * dishonest content.
 *
 * The empty state is the part that matters. Four filters over nine residences
 * reach zero results easily and legitimately, so the no-matches case is
 * designed rather than left to render an empty grid.
 */
export function ResidenceFilters({
  residences,
  neighbourhoods,
  lockedAvailability,
}: ResidenceFiltersProps) {
  const fieldId = useId();

  const [query, setQuery] = useState("");
  const [availability, setAvailability] = useState<AvailabilityFilter>(
    lockedAvailability ?? "all"
  );
  const [neighbourhood, setNeighbourhood] = useState("all");
  const [bedrooms, setBedrooms] = useState(0);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return residences.filter((residence) => {
      if (availability !== "all" && residence.availability !== availability) {
        return false;
      }

      if (
        neighbourhood !== "all" &&
        residence.neighbourhood !== neighbourhood
      ) {
        return false;
      }

      if (residence.bedrooms < bedrooms) {
        return false;
      }

      if (needle.length === 0) {
        return true;
      }

      return `${residence.name} ${residence.subtitle} ${residence.summary}`
        .toLowerCase()
        .includes(needle);
    });
  }, [availability, bedrooms, neighbourhood, query, residences]);

  const filtersApplied =
    query.trim().length > 0 ||
    neighbourhood !== "all" ||
    bedrooms !== 0 ||
    (lockedAvailability === undefined && availability !== "all");

  const clear = () => {
    setQuery("");
    setAvailability(lockedAvailability ?? "all");
    setNeighbourhood("all");
    setBedrooms(0);
  };

  return (
    <div>
      <form
        role="search"
        aria-label="Filter residences"
        onSubmit={(event) => event.preventDefault()}
        className="grid gap-x-10 gap-y-8 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div>
          <label className={labelClass} htmlFor={`${fieldId}-query`}>
            Search
          </label>

          <input
            id={`${fieldId}-query`}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Name or description"
            className={cn(fieldClass, "pr-0")}
          />
        </div>

        {lockedAvailability ? null : (
          <Select
            id={`${fieldId}-availability`}
            label="Availability"
            value={availability}
            onChange={(event) =>
              setAvailability(event.target.value as AvailabilityFilter)
            }
          >
            <option value="all">All residences</option>

            {(Object.keys(availabilityLabels) as Availability[]).map(
              (value) => (
                <option key={value} value={value}>
                  {availabilityLabels[value]}
                </option>
              )
            )}
          </Select>
        )}

        <Select
          id={`${fieldId}-neighbourhood`}
          label="Neighbourhood"
          value={neighbourhood}
          onChange={(event) => setNeighbourhood(event.target.value)}
        >
          <option value="all">Anywhere on the coast</option>

          {neighbourhoods.map((place) => (
            <option key={place.slug} value={place.slug}>
              {place.name}
            </option>
          ))}
        </Select>

        <Select
          id={`${fieldId}-bedrooms`}
          label="Bedrooms"
          value={bedrooms}
          onChange={(event) => setBedrooms(Number(event.target.value))}
        >
          {bedroomOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </form>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
        <p aria-live="polite" className="text-small text-secondary">
          {filtered.length === residences.length
            ? `${residences.length} residences`
            : `${filtered.length} of ${residences.length} residences`}
        </p>

        {filtersApplied ? (
          <Button variant="quiet" size="sm" onClick={clear}>
            Clear filters
          </Button>
        ) : null}
      </div>

      {filtered.length > 0 ? (
        <ul className="mt-12 grid gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((residence) => (
            <li key={residence.slug}>
              <ResidenceCard residence={residence} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-16 border-t border-line pt-16">
          <Heading as="p" size="heading" className="max-w-lg">
            Nothing on the coast matches that at the moment.
          </Heading>

          <p className="mt-6 max-w-md text-small leading-relaxed text-secondary">
            Velora completes four to six houses a year, so the portfolio is
            deliberately short. Around half of what we sell is placed privately
            before it is listed — if you tell us what you are looking for, we
            will tell you what is being built.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button variant="outline" onClick={clear}>
              Clear filters
            </Button>

            <Button href="/contact">Register your requirements</Button>
          </div>
        </div>
      )}
    </div>
  );
}
