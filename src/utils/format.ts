import { site } from "@/config/site";

/**
 * Editorial formatters.
 *
 * Every number, price, measurement and date a visitor reads passes through
 * this module. Centralising them is what keeps the blueprint editorially
 * consistent: there is exactly one currency convention, one measurement
 * system, and one date format, and no component can quietly introduce a
 * second.
 *
 * All formatters pin an explicit locale and, for dates, an explicit time
 * zone. They therefore produce identical output on the server and on the
 * client's first render regardless of where the visitor is — a hydration
 * requirement, not a stylistic preference.
 */

const { locale, currency } = site.editorial;

const priceFormatter = new Intl.NumberFormat(locale, {
  style: "currency",
  currency,
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat(locale, {
  maximumFractionDigits: 0,
});

const decimalFormatter = new Intl.NumberFormat(locale, {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const dateFormatter = new Intl.DateTimeFormat(locale, {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** Guide prices are whole pounds: "£6,750,000". */
export function formatPrice(amount: number): string {
  return priceFormatter.format(amount);
}

/** Seasonal residences quote a weekly rate: "£12,500 per week". */
export function formatWeeklyRate(amount: number): string {
  return `${priceFormatter.format(amount)} per week`;
}

/** Interior areas are square metres: "612 m²". */
export function formatArea(squareMetres: number): string {
  return `${numberFormatter.format(squareMetres)} m²`;
}

/** Land is hectares, to one decimal place: "1.4 hectares". */
export function formatLand(hectares: number): string {
  const value = decimalFormatter.format(hectares);

  return `${value} ${hectares === 1 ? "hectare" : "hectares"}`;
}

/** One date format across the entire blueprint: "14 March 2026". */
export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(isoDate));
}

/** Plain integers in running copy: "1,240". */
export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

const spelled = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
];

/**
 * Counts written into a sentence are spelled out; figures presented as data
 * are not. It is the convention the rest of the copy already follows, and
 * having it here is what lets a heading state a count read from the content
 * without the sentence reading like a spreadsheet.
 */
export function spellCount(value: number): string {
  return spelled[value] ?? formatNumber(value);
}

/**
 * Telephone numbers are written in international format everywhere they are
 * displayed; `tel:` links need the same number without separators.
 */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/\s+/g, "")}`;
}
