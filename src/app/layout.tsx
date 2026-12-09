import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Noto_Naskh_Arabic, Noto_Nastaliq_Urdu } from "next/font/google";
import { Suspense } from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Analytics } from "@/components/layout/Analytics";
import { ReferralCapture } from "@/components/layout/ReferralCapture";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EstimatePrompt } from "@/components/layout/EstimatePrompt";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { site } from "@/data/site";
import { priceRange } from "@/data/textures";
import { dirOf } from "@/i18n/config";
import { LocaleProvider } from "@/i18n/client";
import { getI18n } from "@/i18n/server";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  axes: ["opsz"],
});
// Urdu: Naskh for readable UI text, Nastaliq for large headings. Not preloaded, so English visitors never download them.
const naskh = Noto_Naskh_Arabic({ subsets: ["arabic"], variable: "--font-naskh", display: "swap", preload: false });
const nastaliq = Noto_Nastaliq_Urdu({ subsets: ["arabic"], variable: "--font-nastaliq", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Wall Texture Islamabad, Rawalpindi, Lahore, Karachi | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "wall texture Islamabad",
    "wall texture Rawalpindi",
    "wall texture Lahore",
    "wall texture Karachi",
    "rockwall texture Lahore",
    "Italian travertine plaster",
    "color crete microcement",
    "stucco Antico",
    "exterior facade finishes DHA",
    "Bahria Town wall texture",
  ],
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: site.name,
    title: `Wall Texture Islamabad, Rawalpindi, Lahore, Karachi | ${site.name}`,
    description: site.description,
    images: [{ url: "/images/proj-dha-villa42.jpg", width: 1200, height: 630, alt: "Textured villa facade" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.group,
  description: site.description,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  image: `${site.url}/images/proj-dha-villa42.jpg`,
  logo: `${site.url}/images/logo.jpg`,
  priceRange: `PKR ${priceRange.min} - PKR ${priceRange.max} / sq ft`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Car Chowk, near High Court Bar",
    addressLocality: "Rawalpindi",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "19:00",
  },
  employee: { "@type": "Person", name: site.ceo, jobTitle: "CEO & Owner" },
  areaServed: ["Islamabad", "Rawalpindi", "Lahore", "Karachi", "Faisalabad", "Multan"],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale, t } = await getI18n();
  return (
    <html
      lang={locale}
      dir={dirOf(locale)}
      className={`${geist.variable} ${bricolage.variable} ${naskh.variable} ${nastaliq.variable}`}
    >
      <body className="min-h-dvh" suppressHydrationWarning>
        <LocaleProvider locale={locale}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[100] focus:rounded-md focus:bg-brand-500 focus:px-4 focus:py-2 focus:text-white"
          >
            {t("Skip to content")}
          </a>
          <AnnouncementBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
          <EstimatePrompt />
          <Analytics />
          <Suspense fallback={null}>
            <ReferralCapture />
          </Suspense>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        </LocaleProvider>
      </body>
    </html>
  );
}
