import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, ClipboardCheck, Hammer, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CareGuide } from "@/components/features/CareGuide";
import { ClaimForm } from "@/components/features/ClaimForm";
import { WarrantyCard } from "@/components/features/WarrantyCard";
import { careTips } from "@/data/care";
import { warrantyCoverage } from "@/data/credentials";
import { textures } from "@/data/textures";
import { warrantyOf, warrantyPeriod } from "@/lib/rates";
import { getI18n } from "@/i18n/server";
import { msg } from "@/i18n/config";

export const metadata: Metadata = {
  title: "Written Warranty, Claims & Care Guide",
  description: "Zain & Co written warranty for every finish, from Sand Texture to lifetime cover: what it includes, how to claim and how to care for walls.",
  alternates: { canonical: "/warranty" },
};

const steps = [
  { icon: Send, title: msg("Submit your claim"), text: msg("Tell us what you see and where. Photos on WhatsApp help.") },
  { icon: ClipboardCheck, title: msg("We inspect"), text: msg("Our maintenance crew visits, usually within 48 hours, to assess the wall.") },
  { icon: Hammer, title: msg("We repair"), text: msg("Covered issues are re-troweled and sealed at no cost to you.") },
] as const;

export default async function WarrantyPage() {
  const { t } = await getI18n();
  const care = textures.map((x) => ({ slug: x.slug, name: x.name, tips: careTips(x) }));

  return (
    <>
      <section className="container-page grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            as="h1"
            eyebrow={t("Credentials & Warranty")}
            title={t("Our Written Warranty")}
            description={t("Every project comes with a stamped warranty card. Here is what it covers and how to claim.")}
          />
          <ul className="mt-6 grid gap-2.5">
            {warrantyCoverage.map((c) => (
              <li key={c} className="flex items-center gap-2.5 text-ink-soft">
                <BadgeCheck aria-hidden="true" className="size-5 shrink-0 text-brand-500" /> {t(c)}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-ink-muted">{t("The full terms are printed on your warranty card. Ask your site engineer if anything is unclear.")}</p>
        </div>
        <WarrantyCard />
      </section>

      <section id="periods" className="container-page pb-16">
        <h2 className="text-2xl font-extrabold">{t("Warranty period for each finish")}</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[...textures]
            .sort((a, b) => (warrantyOf(a) === warrantyOf(b) ? 0 : warrantyOf(a) > warrantyOf(b) ? -1 : 1))
            .map((x) => (
              <li key={x.slug}>
                <Link href={`/textures/${x.slug}`} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3 shadow-card hover:bg-sunken">
                  <span className="font-semibold">{t(x.name)}</span>
                  <span className="shrink-0 font-bold text-brand-600">{warrantyPeriod(t, warrantyOf(x))}</span>
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <section className="border-y border-line bg-sunken/60 py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading align="center" eyebrow={t("How it works")} title={t("Making a warranty claim")} />
          <ol className="mt-10 grid gap-5 sm:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-card border border-line bg-surface p-6 shadow-card">
                <span className="grid size-12 place-items-center rounded-full bg-brand-500 text-white">
                  <s.icon aria-hidden="true" className="size-5" />
                </span>
                <p className="mt-4 text-xs font-bold tracking-wider text-brand-600 uppercase">{t("Step {n}", { n: i + 1 })}</p>
                <h2 className="mt-1 text-lg font-bold">{t(s.title)}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t(s.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="claim" className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow={t("Warranty claim")} title={t("Report a problem")} description={t("Fill in the form and we will arrange an inspection. You can also send photos on WhatsApp after submitting.")} />
        </div>
        <div className="rounded-2xl border border-line bg-surface p-5 shadow-lift sm:p-8">
          <ClaimForm />
        </div>
      </section>

      <section id="care" className="container-page max-w-3xl pb-20">
        <SectionHeading align="center" eyebrow={t("Care guide")} title={t("Keeping each finish looking its best")} description={t("Simple habits that make your finish last. Pick your finish below.")} />
        <div className="mt-8">
          <CareGuide items={care} />
        </div>
      </section>
    </>
  );
}
