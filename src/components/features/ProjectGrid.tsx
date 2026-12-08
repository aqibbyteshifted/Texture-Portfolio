"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, MapPin } from "lucide-react";
import { useT } from "@/i18n/client";
import { cn } from "@/lib/cn";
import type { Project } from "@/types";

interface Props {
  projects: Project[];
  /** "work": image-led cards (home). "spec": adds contract-scope footer (product page). */
  variant?: "work" | "spec";
}

export function ProjectGrid({ projects, variant = "work", }: Props) {
  const t = useT();
  const options = useMemo(() => {
    const values = projects.flatMap((p) => p.textures);
    return ["All", ...Array.from(new Set(values))];
  }, [projects]);
  const [active, setActive] = useState("All");

  const visible = projects.filter(
    (p) => active === "All" || p.textures.includes(active),
  );

  return (
    <div>
      {options.length > 2 && (
        <div role="group" aria-label={t("Filter projects")} className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={active === o}
              onClick={() => setActive(o)}
              className={cn(
                "h-9 shrink-0 rounded-full border px-4 text-[13px] font-semibold transition-colors",
                active === o
                  ? "border-ink bg-ink text-white"
                  : "border-line-strong bg-surface text-ink-soft hover:bg-sunken",
              )}
            >
              {t(o)}
            </button>
          ))}
        </div>
      )}

      <ul className={cn("grid gap-5 sm:grid-cols-2 lg:grid-cols-3", options.length > 2 && "mt-6")}>
        {visible.map((p) => (
          <li key={p.id} className="group relative overflow-hidden rounded-card border border-line bg-surface shadow-card transition-shadow hover:shadow-lift">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={p.image}
                alt={[t(p.title), p.location].filter(Boolean).join(", ")}
                fill
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              {p.badge && (
                <span className="absolute start-3 bottom-3 rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                  {t(p.badge)}
                </span>
              )}
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between gap-3 text-xs text-ink-muted">
                <span className="flex items-center gap-1 font-semibold text-brand-600">
                  {p.location ? (
                    <>
                      <MapPin aria-hidden="true" className="size-3.5" /> {p.location}
                    </>
                  ) : (
                    p.textures.map((c) => t(c)).join(" + ")
                  )}
                </span>
                <span className="flex items-center gap-1">
                  {variant === "spec" && p.completed ? (
                    <>
                      <CalendarCheck aria-hidden="true" className="size-3.5" /> {t("Completed {date}", { date: p.completed })}
                    </>
                  ) : (
                    t(p.type)
                  )}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-ink">
                <Link href={`/projects/${p.slug}`} className="hover:text-brand-600 after:absolute after:inset-0 after:content-['']">
                  {t(p.title)}
                </Link>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{t(p.description)}</p>
              {variant === "spec" && (
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs">
                  <span className="text-ink-muted">{t("Contract Scope")}</span>
                  <span className="flex items-center gap-1 font-semibold text-ink">
                    {t(p.scope)} <ArrowUpRight aria-hidden="true" className="size-3.5 text-brand-500 rtl:-scale-x-100" />
                  </span>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
