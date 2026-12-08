import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/icons";
import { whyUs } from "@/data/site";
import { getI18n } from "@/i18n/server";

export async function WhyUs() {
  const { t } = await getI18n();
  return (
    <section id="why-us" className="container-page py-16 sm:py-24">
      <SectionHeading
        align="center"
        eyebrow={t("Contractor Excellence")}
        title={t("Wall Textures Built for Pakistan's Climate")}
        description={t("Why discerning architects, prominent DHA builders, and luxury homeowners trust Zain & Co with their monumental walls.")}
      />

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {whyUs.map((item, i) => (
          <li key={item.title}>
            <Reveal delay={(i % 3) * 80} className="h-full">
              <div className="h-full rounded-card border border-line bg-surface p-6 shadow-card transition-shadow hover:shadow-lift">
                <span className="grid size-12 place-items-center rounded-lg bg-brand-50 text-brand-500">
                  <Icon name={item.icon} className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{t(item.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t(item.description)}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

    </section>
  );
}
