import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCover } from "@/components/illustrations/ProjectCover";
import type { Project } from "@/content/projects";
import { Reveal } from "@/components/ui/Reveal";

export function ProjectCard({ project, wide = false, headingLevel = 3 }: { project: Project; wide?: boolean; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article data-spotlight data-tilt className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line/70 bg-field shadow-[0_1px_2px_rgb(10_19_36/0.05),0_22px_44px_-28px_rgb(10_19_36/0.25)] transition-[border-color,transform,translate] duration-400 ease-brand motion-safe:hover:-translate-y-1 hover:border-teal/50">
      <div className={`relative overflow-hidden border-b border-line ${wide ? "aspect-[16/10] md:aspect-[16/6] lg:aspect-[16/10]" : "aspect-[16/10]"}`}>
        {project.image ? (
          <Image src={project.image} alt={`${project.name} preview`} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover outline-1 -outline-offset-1 outline-black/10" />
        ) : (
          <div aria-hidden="true" className="h-full w-full">
            <ProjectCover project={project} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <ul aria-label="Project details" className="flex flex-wrap gap-2">
          <li className="rounded-chip border border-teal/40 px-2.5 py-1 text-[0.72rem] font-medium text-teal">{project.engagement}</li>
          <li className="rounded-chip border border-line px-2.5 py-1 text-[0.72rem] font-medium text-mist">{project.industry}</li>
        </ul>
        <H className="mt-4 flex items-start justify-between gap-4 text-[1.3rem] font-semibold">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 focus-visible:after:rounded-card focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-teal">
            {project.name}
          </Link>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 h-5 w-5 shrink-0 text-mist transition-[color,transform,translate] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal"
          />
        </H>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-mist">{project.summary}</p>
        <p className="mt-auto pt-5 text-[0.82rem] text-fog">
          <span className="sr-only">Scope: </span>
          {project.scope.join(", ")}
        </p>
      </div>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-card ring-teal group-has-[a:focus-visible]:ring-2" />
    </article>
  );
}

/** Grid that lets an odd last card span the row on 2-column tablet layouts. */
export function ProjectGrid({ items, headingLevel = 3 }: { items: Project[]; headingLevel?: 2 | 3 }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((p, i) => {
        const wide = items.length % 2 === 1 && i === items.length - 1;
        return (
          <Reveal as="li" key={p.slug} delay={i * 0.08} className={wide ? "md:col-span-2 lg:col-span-1" : "h-full"}>
            <ProjectCard project={p} wide={wide} headingLevel={headingLevel} />
          </Reveal>
        );
      })}
    </ul>
  );
}
