import { getProject, projects } from "@/content/projects";
import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "IYANEXT project";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  return renderOg({
    label: p ? `${p.engagement} · ${p.industry}` : "Projects",
    title: p?.name ?? "Selected work",
  });
}
