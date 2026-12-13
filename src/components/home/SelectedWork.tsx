import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectGrid } from "@/components/projects/ProjectCard";
import { projects } from "@/content/projects";

export function SelectedWork() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  return (
    <section id="work" aria-labelledby="work-title" className="py-20 md:py-28">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            id="work-title"
            kicker="Portfolio"
            title="Selected work"
            lede="A closer look at ideas turned into digital experiences. Each project is labelled with the kind of work I did on it."
            action={
              <ButtonLink href="/projects" variant="outline">
                View all projects
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </ButtonLink>
            }
          />
        </Reveal>
        <div className="mt-12">
          <ProjectGrid items={featured} />
        </div>
      </div>
    </section>
  );
}
