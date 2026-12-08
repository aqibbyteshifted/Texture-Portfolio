import { formatNumber } from "@/lib/format";
import type { Texture } from "@/types";

/** Used for a finish with no `warrantyYears` of its own. */
export const DEFAULT_WARRANTY_YEARS = 3;
/** `warrantyYears` value for a lifetime warranty. Larger than any number of years, so comparisons still work. */
export const LIFETIME = Number.POSITIVE_INFINITY;

/** The per-sq-ft rate a customer actually pays: the offer price when there is one, else the regular rate. */
export const effectiveRate = (t: Texture) => t.offerRate ?? t.rate;

export const hasOffer = (t: Texture) => t.offerRate !== undefined && t.offerRate < t.rate;

/** True when the price depends on the system chosen and is shown as "from X to Y". */
export const hasRange = (t: Texture) => t.rateMax !== undefined && t.rateMax > effectiveRate(t);

/** Highest rate a customer could be quoted (equals the effective rate unless the finish has a range). */
export const maxRate = (t: Texture) => (hasRange(t) ? (t.rateMax as number) : effectiveRate(t));

export const warrantyOf = (t: Texture) => t.warrantyYears ?? DEFAULT_WARRANTY_YEARS;

type Translate = (key: string, vars?: Record<string, string | number>) => string;

/** "12-Year Written Warranty" / "Lifetime Written Warranty" */
export const warrantyTitle = (t: Translate, years: number) =>
  years === LIFETIME ? t("Lifetime Written Warranty") : t("{n}-Year Written Warranty", { n: years });

/** "12 years" / "Lifetime" */
export const warrantyPeriod = (t: Translate, years: number) => (years === LIFETIME ? t("Lifetime") : t("{n} years", { n: years }));

/** Plain-text price for places that cannot render markup (select options, WhatsApp messages). */
export function rateText(t: Texture) {
  return hasRange(t) ? `PKR ${formatNumber(effectiveRate(t))}–${formatNumber(t.rateMax as number)}` : `PKR ${effectiveRate(t)}`;
}
