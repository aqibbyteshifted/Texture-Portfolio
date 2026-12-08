import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { getI18n } from "@/i18n/server";
import { waMessages, whatsappLink } from "@/lib/whatsapp";
import type { Texture } from "@/types";

/** Photos of the finish's sample boards; renders nothing until `samples` is filled in textures.ts. */
export async function SampleBoards({ texture }: { texture: Texture }) {
  if (!texture.samples?.length) return null;
  const { t } = await getI18n();
  const name = t(texture.name);

  return (
    <section className="container-page pb-16 sm:pb-20">
      <SectionHeading
        eyebrow={t("Sample Boards")}
        title={t("{name} samples", { name })}
        description={t("Photos of our own sample panels. Colours can look different on your screen, so confirm the shade on a physical sample.")}
        action={
          <Button href={whatsappLink(waMessages.sample(texture.name))} variant="whatsapp">
            <WhatsAppIcon className="size-5" /> {t("Request 1x1 ft Sample Board")}
          </Button>
        }
      />
      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {texture.samples.map((src, i) => {
          const label = t("Sample {n}", { n: i + 1 });
          return (
            <li key={src}>
              <a href={src} target="_blank" rel="noopener" className="group block overflow-hidden rounded-card border border-line bg-surface shadow-card">
                <span className="relative block aspect-[3/4] overflow-hidden">
                  <Image src={src} alt={`${texture.name}: ${label}`} fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </span>
                <span className="block px-3 py-2 text-sm font-bold">{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
