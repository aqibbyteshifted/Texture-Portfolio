import { CircleAlert, CircleCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { textureGuides } from "@/data/textureGuides";
import { getI18n } from "@/i18n/server";
import type { Texture } from "@/types";

/** Long-form content of a finish page. The article text is English; headings follow the visitor's language. */
export async function TextureGuideSections({ texture }: { texture: Texture }) {
  const guide = textureGuides[texture.slug];
  if (!guide) return null;
  const { t } = await getI18n();
  const name = t(texture.name);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <section className="container-page pb-16 sm:pb-20">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <SectionHeading eyebrow={t("Finish Guide")} title={t("What is {name}?", { name })} />
          <div dir="ltr" lang="en" className="mt-5 grid gap-4 leading-relaxed text-ink-soft">
            {guide.overview.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="self-start rounded-card border border-line bg-surface p-6 shadow-card">
          <h3 className="text-lg font-bold">{t("What it is made of")}</h3>
          <ul dir="ltr" lang="en" className="mt-4 grid gap-3">
            {guide.madeOf.map((m) => (
              <li key={m} className="flex gap-2.5 text-sm text-ink-soft">
                <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-500" /> {m}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h2 className="mt-14 text-2xl font-extrabold">{t("How we apply it")}</h2>
      <ol dir="ltr" lang="en" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {guide.steps.map(([title, text], i) => (
          <li key={title} className="rounded-card border border-line bg-surface p-5 shadow-card">
            <span className="grid size-8 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-600 tnum">{i + 1}</span>
            <h3 className="mt-3 font-bold">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        {[
          { heading: t("Know before you choose"), items: guide.limits, Mark: CircleAlert },
          { heading: t("Care & maintenance"), items: guide.care, Mark: CircleCheck },
        ].map(({ heading, items, Mark }) => (
          <div key={heading}>
            <h2 className="text-2xl font-extrabold">{heading}</h2>
            <ul dir="ltr" lang="en" className="mt-5 grid gap-3">
              {items.map((x) => (
                <li key={x} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                  <Mark aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-500" /> {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-14 rounded-card border border-line bg-sunken/60 p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold">{t("What affects the final price")}</h2>
        <p className="mt-2 text-sm text-ink-soft">{t("The rate shown on this page is the starting point. Your final price is confirmed after the site survey, and depends on:")}</p>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {[
            t("The condition of the wall and any repair needed first"),
            t("The exact measured area"),
            t("The design and how detailed it is"),
            t("The colour and shade you choose"),
            t("The project location"),
          ].map((x) => (
            <li key={x} className="flex gap-2.5 text-sm text-ink-soft">
              <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-500" /> {x}
            </li>
          ))}
        </ul>
      </div>

      <h2 className="mt-14 text-2xl font-extrabold">{t("{name}: common questions", { name })}</h2>
      <div dir="ltr" lang="en" className="mt-5 grid gap-3">
        {guide.faqs.map((f) => (
          <details key={f.q} className="rounded-xl border border-line bg-surface p-5">
            <summary className="cursor-pointer font-bold">{f.q}</summary>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </section>
  );
}
