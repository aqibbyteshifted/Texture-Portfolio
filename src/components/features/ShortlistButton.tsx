"use client";

import { Heart } from "lucide-react";
import { useT } from "@/i18n/client";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { useShortlist } from "@/lib/shortlist";

/** Heart toggle that saves a finish to the visitor's shortlist. `label` adds text next to the icon. */
export function ShortlistButton({ slug, label = false, className }: { slug: string; label?: boolean; className?: string }) {
  const t = useT();
  const { has, toggle } = useShortlist();
  const saved = has(slug);
  const text = saved ? t("Saved to shortlist") : t("Save to shortlist");
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={label ? undefined : text}
      onClick={() => {
        toggle(slug);
        if (!saved) track("shortlist_add", { texture: slug });
      }}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full text-sm font-semibold transition-colors",
        label ? "border border-line-strong bg-surface px-4 py-2 hover:bg-sunken" : "size-9 justify-center hover:bg-sunken",
        saved ? "text-rose-600" : "text-ink-soft",
        className,
      )}
    >
      <Heart aria-hidden="true" className={cn("size-5", saved && "fill-current")} />
      {label && text}
    </button>
  );
}
