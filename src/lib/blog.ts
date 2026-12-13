import { BLOG_CATEGORIES, posts, type CategorySlug, type Post } from "@/content/blog";

/** Drafts are visible only outside production, so they can be reviewed locally. */
export const SHOW_DRAFTS = process.env.NODE_ENV !== "production";

export type PostWithMeta = Post & { readingMinutes: number; categoryName: string };

const WORDS_PER_MINUTE = 220;

export function readingMinutes(markdown: string) {
  const words = markdown.replace(/```[\s\S]*?```/g, " code ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function categoryName(slug: CategorySlug) {
  return BLOG_CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

function withMeta(p: Post): PostWithMeta {
  return { ...p, readingMinutes: readingMinutes(p.body), categoryName: categoryName(p.category) };
}

function byDateDesc(a: Post, b: Post) {
  return (b.publishedAt ?? "9999").localeCompare(a.publishedAt ?? "9999");
}

/** Posts a visitor may open: published, plus drafts in development. */
export function getVisiblePosts(): PostWithMeta[] {
  return posts.filter((p) => p.status === "published" || SHOW_DRAFTS).sort(byDateDesc).map(withMeta);
}

export function getPublishedPosts(): PostWithMeta[] {
  return posts.filter((p) => p.status === "published").sort(byDateDesc).map(withMeta);
}

/** Planned (draft) posts, shown as non-linked "coming soon" topics in production. */
export function getUpcomingPosts(): PostWithMeta[] {
  return posts.filter((p) => p.status === "draft").map(withMeta);
}

export function getPost(slug: string): PostWithMeta | null {
  const p = posts.find((x) => x.slug === slug);
  if (!p) return null;
  if (p.status !== "published" && !SHOW_DRAFTS) return null;
  return withMeta(p);
}

export function getRelatedPosts(post: Post, limit = 3): PostWithMeta[] {
  const pool = getVisiblePosts().filter((p) => p.slug !== post.slug);
  const score = (p: Post) => (p.category === post.category ? 2 : 0) + p.tags.filter((t) => post.tags.includes(t)).length;
  return pool.sort((a, b) => score(b) - score(a)).slice(0, limit);
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
