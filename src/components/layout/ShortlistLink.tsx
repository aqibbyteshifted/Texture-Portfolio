"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useT } from "@/i18n/client";
import { useShortlist } from "@/lib/shortlist";

/** Header shortcut to the shortlist. Hidden until the visitor has saved something. */
export function ShortlistLink() {
  const t = useT();
  const { slugs } = useShortlist();
  if (slugs.length === 0) return null;
  return (
    <Link
      href="/shortlist"
      aria-label={t("My shortlist ({n})", { n: slugs.length })}
      className="relative ms-auto grid size-11 shrink-0 place-items-center rounded-lg border border-line-strong bg-surface text-rose-600 hover:bg-sunken xl:ms-0"
    >
      <Heart aria-hidden="true" className="size-5 fill-current" />
      <span className="absolute -end-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-brand-500 px-1 text-[11px] font-bold text-white tnum">{slugs.length}</span>
    </Link>
  );
}
