import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid } from "@/components/features/ProjectGrid";
import { allProjects } from "@/data/projects";
import { getI18n } from "@/i18n/server";

export const metadata: Metadata = {
  title: "Our Wall Texture Work",
  description:
    "Photos of Zain & Co work: Travertine, Rockwall, Color Crete and Microcement on house elevations, boundary walls, buildings and floors.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const { t } = await getI18n();
  return (
    <div className="container-page py-12 sm:py-16">
      <SectionHeading
        as="h1"
        eyebrow={t("Execution Portfolio")}
        title={t("Our Projects")}
        description={t("Photos from our own sites. Open any one to see the finish used and get a quote for a similar wall.")}
      />
      <div className="mt-10">
        <h2 className="sr-only">{t("Our wall texture work")}</h2>
        <ProjectGrid projects={allProjects} />
      </div>
    </div>
  );
}
