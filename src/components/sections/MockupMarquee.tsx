import { Camera } from "lucide-react";
import { getI18n } from "@/i18n/server";
import { msg } from "@/i18n/config";
import { whatsappLink } from "@/lib/whatsapp";

const text = msg("Share a photo of your wall, and we'll show our textures on your own surface with custom mock-ups.");
const cta = msg("Send photo on WhatsApp");

/** Copies per half. Each half has to be wider than the widest screen so the loop has no gap. */
const COPIES = 3;

/**
 * Scrolling invitation to send a wall photo. The whole strip opens WhatsApp. It pauses on hover/focus and
 * stands still for visitors who ask for reduced motion. Only one copy is exposed to screen readers.
 */
export async function MockupMarquee() {
  const { t, locale } = await getI18n();

  const half = (second: boolean) => (
    <span aria-hidden={second || undefined} className="flex shrink-0 motion-reduce:data-[second=true]:hidden motion-reduce:shrink" data-second={second}>
      {Array.from({ length: COPIES }, (_, i) => (
        <span
          key={i}
          aria-hidden={i > 0 || undefined}
          dir={locale === "ur" ? "rtl" : "ltr"}
          className={`flex items-center gap-3 px-6 whitespace-nowrap motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:text-center motion-reduce:whitespace-normal ${i > 0 ? "motion-reduce:hidden" : ""}`}
        >
          <Camera aria-hidden="true" className="size-4 shrink-0 text-gold-500" />
          {t(text)}
          <span className="font-bold text-gold-300 underline underline-offset-4">{t(cta)}</span>
        </span>
      ))}
    </span>
  );

  return (
    <a
      dir="ltr"
      href={whatsappLink("Salam Zain & Co, I want to share a photo of my wall. Please send me texture mock-ups on it.")}
      target="_blank"
      rel="noopener noreferrer"
      className="no-print group block overflow-hidden border-y border-gold-500/30 bg-ink py-3 text-sm font-medium text-white"
    >
      {/* The track is always left-to-right so the maths of the loop holds; Urdu just scrolls the other way. */}
      <span
        dir="ltr"
        className={`flex w-max animate-marquee group-hover:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:justify-center ${locale === "ur" ? "[animation-direction:reverse]" : ""}`}
      >
        {half(false)}
        {half(true)}
      </span>
    </a>
  );
}
