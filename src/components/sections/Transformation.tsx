import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ProjectGrid } from "@/components/features/ProjectGrid";
import { homeProjects } from "@/data/projects";
import { getI18n } from "@/i18n/server";

export async function Transformation() {
  const { t } = await getI18n();
  return (
    <section id="work" className="border-y border-line bg-sunken/60 py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow={t("Our Work")}
          title={t("Recent Wall Texture Work")}
          description={t("Photos from our own sites: house elevations, boundary walls, buildings and floors.")}
        />

        <Reveal className="mt-10">
          <ProjectGrid projects={homeProjects} />
          <div className="mt-8 text-center">
            <Button href="/projects" variant="secondary">{t("See all our work")}</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
