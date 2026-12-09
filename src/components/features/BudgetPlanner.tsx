"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { locationOptions, outstationNote } from "@/data/site";
import { textures } from "@/data/textures";
import { useT } from "@/i18n/client";
import { formatNumber } from "@/lib/format";
import { ADDON_PRICES } from "@/lib/pricing";
import { quoteHref } from "@/lib/quoteLink";
import { effectiveRate, hasRange, maxRate } from "@/lib/rates";

const field =
  "h-11 w-full rounded-control border border-line-strong bg-surface px-3 text-sm text-ink focus:border-brand-500 focus:shadow-[0_0_0_3px_rgba(154,116,31,0.15)] focus:outline-none";

type Zone = "any" | "exterior" | "interior";

/** Budget first: how many sq ft of each finish a budget covers. Uses the same rates and add-on prices as the estimators. */
export function BudgetPlanner() {
  const t = useT();
  const uid = useId();
  const [budget, setBudget] = useState("300000");
  const [zone, setZone] = useState<Zone>("any");
  const [location, setLocation] = useState<string>(locationOptions[0].value);
  const [scaffold, setScaffold] = useState(false);
  const [primer, setPrimer] = useState(false);

  const loc = locationOptions.find((l) => l.value === location) ?? locationOptions[0];
  const amount = Math.max(0, Number(budget) || 0);

  const rows = useMemo(() => {
    const addons = (scaffold ? ADDON_PRICES.scaffold : 0) + (primer ? ADDON_PRICES.primer : 0);
    // the logistics surcharge applies on top of work + add-ons, so divide it out of the budget first
    const forWork = amount / (1 + loc.surcharge) - addons;
    return textures
      .filter((x) => zone === "any" || x.zones.includes(zone))
      .map((x) => {
        const most = forWork > 0 ? Math.floor(forWork / effectiveRate(x)) : 0;
        const least = hasRange(x) && forWork > 0 ? Math.floor(forWork / maxRate(x)) : most;
        return { texture: x, most, least };
      })
      .sort((a, b) => b.most - a.most);
  }, [amount, zone, loc.surcharge, scaffold, primer]);

  return (
    <div>
      <div className="grid gap-4 rounded-card border border-line bg-surface p-5 shadow-card sm:grid-cols-2 sm:p-6">
        <div>
          <label htmlFor={`${uid}-b`} className="mb-1.5 block text-xs font-semibold text-ink-soft uppercase">{t("Your budget (PKR)")}</label>
          <input id={`${uid}-b`} type="number" inputMode="numeric" min={0} value={budget} onChange={(e) => setBudget(e.target.value)} className={`${field} font-semibold tnum`} />
        </div>
        <div>
          <label htmlFor={`${uid}-z`} className="mb-1.5 block text-xs font-semibold text-ink-soft uppercase">{t("Where")}</label>
          <select id={`${uid}-z`} value={zone} onChange={(e) => setZone(e.target.value as Zone)} className={field}>
            <option value="any">{t("Inside or outside")}</option>
            <option value="exterior">{t("Outside walls")}</option>
            <option value="interior">{t("Inside walls")}</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-l`} className="mb-1.5 block text-xs font-semibold text-ink-soft uppercase">{t("Project location")}</label>
          <select id={`${uid}-l`} value={location} onChange={(e) => setLocation(e.target.value)} className={field}>
            {locationOptions.map((l) => (
              <option key={l.value} value={l.value}>{t(l.label)}</option>
            ))}
          </select>
          {loc.surcharge > 0 && <p className="mt-1.5 text-xs text-ink-muted">{t("Includes a {pct}% logistics charge for this location.", { pct: Math.round(loc.surcharge * 100) })}</p>}
        </div>
        <fieldset className="sm:col-span-2">
          <legend className="mb-1.5 text-xs font-semibold text-ink-soft uppercase">{t("Set aside for add-ons")}</legend>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" checked={scaffold} onChange={(e) => setScaffold(e.target.checked)} className="size-4 accent-brand-500" /> {t("Scaffolding")} (PKR {formatNumber(ADDON_PRICES.scaffold)})</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={primer} onChange={(e) => setPrimer(e.target.checked)} className="size-4 accent-brand-500" /> {t("Primer")} (PKR {formatNumber(ADDON_PRICES.primer)})</label>
          </div>
        </fieldset>
      </div>

      <h2 className="mt-10 text-xl font-extrabold">{t("What your budget covers")}</h2>
      <ul className="mt-4 grid gap-3">
        {rows.map(({ texture, most, least }) => (
          <li key={texture.slug} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-xl border border-line bg-surface px-4 py-3 shadow-card">
            <div className="min-w-0">
              <Link href={`/textures/${texture.slug}`} className="font-bold hover:text-brand-600">{t(texture.name)}</Link>
              <p className="text-xs text-ink-muted">{t("PKR {rate} per sq ft", { rate: formatNumber(effectiveRate(texture)) })}{hasRange(texture) ? ` – ${formatNumber(maxRate(texture))}` : ""}</p>
            </div>
            <div className="flex items-center gap-4">
              <p dir="ltr" className="text-end font-extrabold text-brand-600 tnum">
                {most > 0 ? (least !== most ? `${formatNumber(least)} – ${formatNumber(most)}` : formatNumber(most)) : "0"} <span className="text-xs font-medium text-ink-muted">{t("sq ft")}</span>
              </p>
              {most > 0 && (
                <Link href={quoteHref({ texture: texture.slug, area: most, unit: "sqft", location })} className="text-[13px] font-bold text-brand-600 hover:text-brand-700">{t("Get quote")}</Link>
              )}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-ink-muted">{t("An indicative guide from our current rates. The final price is confirmed after the site survey.")}</p>
      {loc.city === "other" && <p className="mt-2 text-xs text-ink-muted">{t(outstationNote)}</p>}
      <Button href="/quote" size="lg" className="mt-6">{t("Get Free Quote")}</Button>
    </div>
  );
}
