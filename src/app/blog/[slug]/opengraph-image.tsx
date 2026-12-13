import { posts } from "@/content/blog";
import { categoryName } from "@/lib/blog";
import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "IYANEXT article";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return renderOg({
    label: post ? categoryName(post.category) : "Insights",
    title: post?.title ?? "IYANEXT Insights",
    footer: post ? `By ${post.author}` : undefined,
  });
}
