import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqList } from "@/components/features/FaqList";
import { faqs, priceExtremes } from "@/data/content";
import { getI18n } from "@/i18n/server";
import { effectiveRate, maxRate } from "@/lib/rates";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export async function FaqSection() {
  const { t } = await getI18n();
  const { cheapest, priciest } = priceExtremes;
  const items = faqs.map((f) => ({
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
          align="center"
          eyebrow={t("Common Queries")}
          title={t("Wall Texture Questions & Answers")}
          description={t("Transparent guidelines on texture longevity, square foot calculations, and application technicalities.")}
        />
        <div className="mt-10">
          <FaqList items={items} />
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </section>
  );
}
