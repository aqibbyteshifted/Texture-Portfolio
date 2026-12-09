import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShortlistView } from "@/components/features/ShortlistView";
import { getI18n } from "@/i18n/server";

export const metadata: Metadata = {
  title: "My Shortlist",
  description: "The wall finishes you saved, with live prices and warranty, ready to send to us on WhatsApp.",
  alternates: { canonical: "/shortlist" },
  robots: { index: false },
};

export default async function Page() {
  const { t } = await getI18n();
  return (
    <div className="container-page max-w-3xl py-12 sm:py-16">
      <SectionHeading as="h1" eyebrow={t("Help & Tools")} title={t("My Shortlist")} description={t("The finishes you saved, with today's prices.")} />
      <div className="mt-10">
        <ShortlistView />
      </div>
    </div>
  );
}
