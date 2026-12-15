import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, ExternalLink, FileClock } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { CtaBand } from "@/components/shared/CtaBand";
import { JsonLd } from "@/components/shared/JsonLd";
import { ProjectCover } from "@/components/illustrations/ProjectCover";
import { ProjectGrid } from "@/components/projects/ProjectCard";
import {
  ENGAGEMENT_NOTES,
  getProject,
  getRelatedProjects,
  projects,
} from "@/content/projects";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.name}: ${p.engagement}`,
    description: p.summary,
    path: `/projects/${p.slug}`,
  });
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="border-t border-line pt-10 first:border-t-0 first:pt-0"
    >
      <h2 id={id} className="text-[1.7rem] font-semibold">
        {title}
      </h2>
      <div className="mt-4 text-[1.05rem] leading-relaxed">{children}</div>
    </section>
  );
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const related = getRelatedProjects(p);
  const hasCaseStudy = Boolean(
    p.overview ||
    p.challenge ||
    p.workCompleted?.length ||
    p.results?.length ||
    p.gallery?.length,
  );

  const facts: [string, React.ReactNode][] = [
    ...(p.client ? [["Client", p.client] as [string, React.ReactNode]] : []),
    ["Industry", p.industry],
    [
      "Type of work",
      <>
        <span className="text-teal">{p.engagement}</span>
        <span className="mt-1 block text-[0.85rem] text-fog">
          {ENGAGEMENT_NOTES[p.engagement]}
        </span>
      </>,
    ],
    ...(p.role ? [["My role", p.role] as [string, React.ReactNode]] : []),
    ...(p.year ? [["Year", p.year] as [string, React.ReactNode]] : []),
    ["Scope", p.scope.join(", ")],
    ...(p.technologies?.length
      ? [
          ["Technologies", p.technologies.join(", ")] as [
            string,
            React.ReactNode,
          ],
        ]
      : []),
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: p.name,
          description: p.summary,
          url: `${site.url}/projects/${p.slug}`,
          genre: p.engagement,
          about: p.industry,
          creator: { "@id": `${site.url}/#person` },
          ...(p.year && { dateCreated: p.year }),
          ...(p.image && { image: `${site.url}${p.image}` }),
        }}
      />
      <PageHeader
        crumbs={[
          { label: "Projects", href: "/projects" },
          { label: p.name, href: `/projects/${p.slug}` },
        ]}
        kicker={p.engagement}
        title={p.name}
        lede={p.summary}
      />

      <div className="container-site py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-panel border border-line">
            {p.image ? (
              <Image
                src={p.image}
                alt={`${p.name} preview`}
                fill
                priority
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover"
              />
            ) : (
              <div aria-hidden="true" className="h-full w-full">
                <ProjectCover project={p} />
              </div>
            )}
          </div>
          <aside aria-label="Project facts" className="lg:self-start">
            {p.logo && (
              <div className="mb-4 flex h-20 items-center justify-center rounded-panel border border-line bg-white p-4">
                <Image
                  src={p.logo}
                  alt={`${p.name} logo`}
                  width={240}
                  height={80}
                  className="max-h-full w-auto object-contain"
                />
              </div>
            )}
            <dl className="divide-y divide-line overflow-hidden rounded-panel border border-line bg-ink-700/50">
              {facts.map(([k, v]) => (
                <div key={k} className="px-6 py-4">
                  <dt className="text-[0.82rem] text-fog">{k}</dt>
                  <dd className="mt-1 text-[0.98rem] text-paper">{v}</dd>
                </div>
              ))}
            </dl>
            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-[0.92rem] font-medium text-teal hover:text-paper"
              >
                Visit the live site
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
          </aside>
        </div>

        <div className="mt-14 max-w-3xl">
          <div className="space-y-10">
            {p.overview && (
              <Section id="overview" title="Overview">
                <p>{p.overview}</p>
              </Section>
            )}
            {p.challenge && (
              <Section id="challenge" title="The challenge">
                <p>{p.challenge}</p>
              </Section>
            )}
            {p.workCompleted && p.workCompleted.length > 0 && (
              <Section id="work" title="Work completed">
                <ul className="space-y-3">
                  {p.workCompleted.map((w) => (
                    <li key={w} className="flex gap-3">
                      <Check
                        aria-hidden="true"
                        className="mt-1.5 h-4 w-4 shrink-0 text-teal"
                      />
                      {w}
                    </li>
                  ))}
                </ul>
              </Section>
            )}
            {p.results && p.results.length > 0 && (
              <Section id="results" title="Results">
                <dl className="grid gap-4 sm:grid-cols-2">
                  {p.results.map((r) => (
                    <div
                      key={r.label}
                      className="rounded-card border border-line bg-ink-700/50 p-5"
                    >
                      <dt className="font-display text-[1.15rem] font-semibold text-paper">
                        {r.label}
                      </dt>
                      <dd className="mt-1.5 text-[0.95rem]">{r.detail}</dd>
                    </div>
                  ))}
                </dl>
              </Section>
            )}
            {p.gallery && p.gallery.length > 0 && (
              <Section id="gallery" title="Gallery">
                <ul className="grid gap-4 sm:grid-cols-2">
                  {p.gallery.map((g) => (
                    <li
                      key={g.src}
                      className="overflow-hidden rounded-card border border-line"
                    >
                      <Image
                        src={g.src}
                        alt={g.alt}
                        width={g.width}
                        height={g.height}
                        sizes="(min-width: 640px) 50vw, 100vw"
                        className="h-auto w-full"
                      />
                    </li>
                  ))}
                </ul>
              </Section>
            )}
            {!hasCaseStudy && (
              <div className="flex gap-4 rounded-card border border-dashed border-line p-6">
                <FileClock
                  aria-hidden="true"
                  className="mt-0.5 h-6 w-6 shrink-0 text-teal"
                />
                <div>
                  <h2 className="text-[1.15rem] font-semibold">
                    Full case study in preparation
                  </h2>
                  <p className="mt-1.5 leading-relaxed">
                    A detailed write-up with screenshots is being prepared for
                    this project. Until then, the summary and scope above
                    describe the work. Questions about it are welcome through
                    the contact page.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section
          aria-labelledby="related-title"
          className="border-t border-line py-16 md:py-20"
        >
          <div className="container-site">
            <h2 id="related-title" className="text-[1.9rem] font-semibold">
              More projects
            </h2>
            <div className="mt-8">
              <ProjectGrid items={related} />
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
