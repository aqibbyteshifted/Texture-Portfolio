"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, X } from "lucide-react";
import { useT } from "@/i18n/client";
import { track } from "@/lib/analytics";

const DELAY_MS = 30_000;
const HIDE_DAYS = 7;
const DISMISSED_KEY = "zc:estimate-prompt-dismissed";
const SHOWN_KEY = "zc:estimate-prompt-shown";

/** Only on finish pages, where the visitor is already comparing prices. */
const eligible = (path: string) => path === "/textures" || path.startsWith("/textures/");

const dismissedRecently = () => {
  try {
    const at = Number(localStorage.getItem(DISMISSED_KEY));
    return at > 0 && Date.now() - at < HIDE_DAYS * 86_400_000;
  } catch {
    return false;
  }
};

/**
 * A small, non-blocking prompt (one per visit, silent for 7 days after it is closed) that points visitors on finish
 * pages to the price estimator. It sits above the mobile action bar and never covers the whole screen.
 */
export function EstimatePrompt() {
  const t = useT();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    if (!eligible(pathname)) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SHOWN_KEY) === "1";
    } catch {}
    if (seen || dismissedRecently()) return;
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SHOWN_KEY, "1");
      } catch {}
      setOpen(true);
      track("promo_view", { promo: "estimate_prompt" });
    }, DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    setOpen(false);
    try {
      localStorage.setItem(DISMISSED_KEY, String(Date.now()));
    } catch {}
  }

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-label={t("Get your wall price in one minute")}
      className="no-print fixed inset-x-3 bottom-[4.75rem] z-40 rounded-2xl border border-line bg-surface p-4 shadow-modal sm:max-w-sm lg:inset-x-auto lg:start-5 lg:bottom-6 lg:w-80"
    >
      <button type="button" onClick={close} aria-label={t("Close")} className="absolute end-2 top-2 grid size-8 place-items-center rounded-full text-ink-muted hover:bg-sunken">
        <X aria-hidden="true" className="size-4" />
      </button>
      <p className="pe-8 text-base font-extrabold">{t("Get your wall price in one minute")}</p>
      <p className="mt-1 text-sm text-ink-soft">{t("Enter your wall size and city to see a rate. The final price is confirmed at the site survey.")}</p>
      <Link
        href="/#estimate"
        onClick={() => {
          track("promo_click", { promo: "estimate_prompt" });
          close();
        }}
        className="mt-3 flex h-11 items-center justify-center gap-2 rounded-control bg-brand-500 text-sm font-semibold text-white hover:bg-brand-600"
      >
        <Calculator aria-hidden="true" className="size-4" /> {t("Calculate my price")}
      </Link>
    </div>
  );
}
