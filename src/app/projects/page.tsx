import { PageHeader } from "@/components/shared/PageHeader";
import { CtaBand } from "@/components/shared/CtaBand";
import { JsonLd } from "@/components/shared/JsonLd";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";
import { ENGAGEMENT_NOTES, projects } from "@/content/projects";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Web Design & Digital Marketing Projects",
  description: "Selected IYANEXT work across education technology, retail and manufacturing: product work, marketing and website concepts.",
  path: "/projects",
});

export default function ProjectsPage() {
  const usedTypes = Array.from(new Set(projects.map((p) => p.engagement)));
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Projects",
          url: `${site.url}/projects`,
          hasPart: projects.map((p) => ({ "@type": "CreativeWork", name: p.name, url: `${site.url}/projects/${p.slug}` })),
        }}
      />
      <PageHeader
        crumbs={[{ label: "Projects", href: "/projects" }]}
        kicker="Portfolio"
        title="Selected work"
        lede="A closer look at ideas turned into digital experiences. Every project is labelled with the type of work I did, so you know exactly what each one shows."
      />
      <section aria-label="Project list" className="py-14 md:py-20">
        <div className="container-site">
          <ProjectExplorer projects={projects} />

          <aside aria-labelledby="labels-title" className="mt-16 rounded-card border border-line bg-ink-700/40 p-6 sm:p-8">
            <h2 id="labels-title" className="text-[1.05rem] font-semibold">
              What the labels mean
            </h2>
            <dl className="mt-4 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {usedTypes.map((t) => (
                <div key={t}>
                  <dt className="text-[0.9rem] font-medium text-teal">{t}</dt>
                  <dd className="mt-1 text-[0.92rem] leading-relaxed">{ENGAGEMENT_NOTES[t]}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>
      <CtaBand title="Want your project here next?" />
    </>
  );
}
