import type { Metadata } from "next";
import { FaqSection } from "@/components/sections/FaqSection";

export const metadata: Metadata = {
  title: "Wall Texture FAQs: Rates, Warranty, Colours & Process",
  description: "Answers to the questions customers ask most about wall texture rates, warranty, colours, site visits and how Zain & Co works.",
  alternates: { canonical: "/faq" },
};

export default function Page() {
  return <FaqSection all />;
}
