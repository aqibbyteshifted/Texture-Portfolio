import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqList } from "@/components/features/FaqList";
import { faqs, priceExtremes } from "@/data/content";
import { getI18n } from "@/i18n/server";
import { effectiveRate, maxRate } from "@/lib/rates";

/** The home page shows only the questions flagged `home` in data/content.ts. The /faq page (`all`) shows every one. */
export async function FaqSection({ all = false }: { all?: boolean }) {
  const { t } = await getI18n();
  const { cheapest, priciest } = priceExtremes;
  const shown = all ? faqs : faqs.filter((f) => f.home);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: shown.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const items = shown.map((f) => ({
    ...f,
    question: t(f.question),
    answer:
      f.id === "f1"
        ? t("Our turnkey rates range from PKR {min} / sq ft for {minName} up to PKR {max} / sq ft for {maxName}. This rate is all-inclusive, covering base preparation, imported materials, skilled karigar labor, and final protective sealing. See each finish's page for its exact rate.", {
            min: effectiveRate(cheapest),
            max: maxRate(priciest),
            minName: t(cheapest.name),
            maxName: t(priciest.name),
          })
        : t(f.answer),
  }));
  return (
    <section id="faq" className="border-y border-line bg-sunken/60 py-16 sm:py-24">
      <div className="container-page max-w-3xl">
        <SectionHeading
          as={all ? "h1" : "h2"}
          align="center"
          eyebrow={t("Common Queries")}
          title={t("Wall Texture Questions & Answers")}
          description={t("Transparent guidelines on texture longevity, square foot calculations, and application technicalities.")}
        />
        <div className="mt-10">
          {all && <h2 className="sr-only">{t("All questions")}</h2>}
          <FaqList items={items} />
        </div>
        {!all && (
          <p className="mt-8 text-center">
            <Link href="/faq" className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700">
              {t("View all questions")} <ArrowRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
            </Link>
          </p>
        )}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </section>
  );
}
