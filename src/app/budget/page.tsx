import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BudgetPlanner } from "@/components/features/BudgetPlanner";
import { getI18n } from "@/i18n/server";

export const metadata: Metadata = {
  title: "Budget Planner: What Can My Budget Cover?",
  description: "Enter your budget and see how many square feet of each wall texture it covers, with live Zain & Co rates.",
  alternates: { canonical: "/budget" },
};

export default async function Page() {
  const { t } = await getI18n();
  return (
    <div className="container-page max-w-3xl py-12 sm:py-16">
      <SectionHeading as="h1" eyebrow={t("Help & Tools")} title={t("Budget Planner")} description={t("Start from what you can spend. See how many square feet each finish covers.")} />
      <div className="mt-10">
        <BudgetPlanner />
      </div>
    </div>
  );
}
