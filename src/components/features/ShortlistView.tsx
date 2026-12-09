"use client";

import Link from "next/link";
import { Columns3, Heart, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Rate } from "@/components/ui/Rate";
import { WhatsAppIcon } from "@/components/ui/icons";
import { TextureImage } from "@/components/ui/TextureImage";
import { useT } from "@/i18n/client";
import { quoteHref } from "@/lib/quoteLink";
import { rateText, warrantyOf, warrantyPeriod } from "@/lib/rates";
import { useShortlist } from "@/lib/shortlist";
import { waMessages, whatsappLink } from "@/lib/whatsapp";

export function ShortlistView() {
  const t = useT();
  const { textures, toggle, clear } = useShortlist();

  if (textures.length === 0) {
    return (
      <div className="rounded-card border border-line bg-surface p-10 text-center shadow-card">
        <Heart aria-hidden="true" className="mx-auto size-10 text-ink-muted" />
        <p className="mt-4 text-lg font-bold">{t("Your shortlist is empty")}</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-ink-soft">{t("Tap the heart on any finish to save it here, then send the whole list to us or to your family on WhatsApp.")}</p>
        <Button href="/textures" className="mt-6">{t("Browse finishes")}</Button>
      </div>
    );
  }

  const message = waMessages.shortlist(textures.map((x) => `${x.name} (${rateText(x)} / sq ft)`));

  return (
    <div>
      <ul className="grid gap-4">
        {textures.map((x) => (
          <li key={x.slug} className="flex gap-4 rounded-card border border-line bg-surface p-3 shadow-card sm:p-4">
            <Link href={`/textures/${x.slug}`} className="relative block aspect-square w-24 shrink-0 overflow-hidden rounded-lg sm:w-32" aria-hidden="true" tabIndex={-1}>
              <TextureImage src={x.image} alt={x.name} swatch={x.swatch} sizes="128px" />
            </Link>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-lg font-bold">
                  <Link href={`/textures/${x.slug}`} className="hover:text-brand-600">{t(x.name)}</Link>
                </h2>
                <button type="button" onClick={() => toggle(x.slug)} aria-label={t("Remove {name}", { name: t(x.name) })} className="grid size-8 shrink-0 place-items-center rounded-full text-ink-muted hover:bg-sunken">
                  <X aria-hidden="true" className="size-4" />
                </button>
              </div>
              <p className="mt-1 text-sm text-brand-600"><Rate texture={x} /></p>
              <p className="mt-1 text-xs text-ink-soft">{t("Warranty")}: {warrantyPeriod(t, warrantyOf(x))}</p>
              <Link href={quoteHref({ texture: x.slug })} className="mt-3 inline-block text-[13px] font-bold text-brand-600 hover:text-brand-700">
                {t("Get a quote for this finish")}
              </Link>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Button href={whatsappLink(message)} variant="whatsapp" size="lg">
          <WhatsAppIcon className="size-5" /> {t("Send my list on WhatsApp")}
        </Button>
        {textures.length >= 2 && (
          <Button href={`/compare?t=${textures.slice(0, 3).map((x) => x.slug).join(",")}`} variant="secondary" size="lg">
            <Columns3 aria-hidden="true" className="size-4" /> {t("Compare side by side")}
          </Button>
        )}
      </div>
      <button type="button" onClick={clear} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-ink">
        <Trash2 aria-hidden="true" className="size-4" /> {t("Clear my shortlist")}
      </button>
      <p className="mt-3 text-xs text-ink-muted">{t("Your list is saved only on this device.")}</p>
    </div>
  );
}
