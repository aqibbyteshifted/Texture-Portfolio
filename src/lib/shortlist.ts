"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { getTexture } from "@/data/textures";
import type { Texture } from "@/types";

const KEY = "zc:shortlist";
const EVENT = "zc:shortlist-change";
const MAX = 12;

const subscribe = (notify: () => void) => {
  window.addEventListener(EVENT, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(EVENT, notify);
    window.removeEventListener("storage", notify);
  };
};

// The raw string is the snapshot: it stays identical until the list changes, which useSyncExternalStore requires.
const read = () => {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};

function write(slugs: string[]) {
  try {
    localStorage.setItem(KEY, slugs.join(","));
  } catch {
    /* private mode: the list simply is not remembered */
  }
  window.dispatchEvent(new Event(EVENT));
}

const parse = (raw: string) => raw.split(",").filter((s) => s && getTexture(s));

/** The visitor's saved finishes, kept on their own device only. */
export function useShortlist() {
  const raw = useSyncExternalStore(subscribe, read, () => "");
  const slugs = useMemo(() => parse(raw), [raw]);
  const textures = useMemo(() => slugs.map((s) => getTexture(s)).filter((x): x is Texture => Boolean(x)), [slugs]);

  const has = useCallback((slug: string) => slugs.includes(slug), [slugs]);
  const toggle = useCallback((slug: string) => {
    // read the stored list again so two quick taps cannot overwrite each other
    const current = parse(read());
    write(current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug].slice(-MAX));
  }, []);
  const clear = useCallback(() => write([]), []);

  return { slugs, textures, has, toggle, clear };
}
