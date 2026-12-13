"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { ArticleArt, ArticleCard, PostMeta } from "@/components/blog/ArticleCard";
import type { PostWithMeta } from "@/lib/blog";

export type PostSummary = Omit<PostWithMeta, "body">;
type Category = { slug: string; name: string };

const PAGE_SIZE = 6;

function FeaturedPost({ post }: { post: PostSummary }) {
  return (
    <article data-spotlight className="group relative grid overflow-hidden rounded-panel border border-line bg-ink-700/40 transition-colors hover:border-teal/50 md:grid-cols-[1.1fr_1fr]">
      <div aria-hidden="true" className="aspect-[16/9] border-b border-line md:aspect-auto md:border-r md:border-b-0">
        <ArticleArt kind={post.art} large />
      </div>
      <div className="flex flex-col p-7 lg:p-10">
        <p className="flex items-center gap-3 text-[0.8rem] font-medium text-teal">
          <span className="rounded-chip bg-teal px-2 py-0.5 text-ink-900">Featured</span>
          {post.categoryName}
        </p>
        <h2 className="mt-3 text-[1.7rem] leading-tight font-semibold lg:text-[2rem]">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-teal">
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 text-[1.02rem] leading-relaxed">{post.excerpt}</p>
        <div className="mt-auto pt-8">
          <PostMeta post={post as PostWithMeta} />
        </div>
      </div>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-panel ring-teal group-has-[a:focus-visible]:ring-2" />
    </article>
  );
}

/** Reads ?category= once (Suspense boundary in the page), then keeps state locally. */
export function BlogBrowserWithParams(props: { posts: PostSummary[]; categories: Category[] }) {
  const params = useSearchParams();
  return <BlogBrowser {...props} initialCategory={params.get("category") ?? "all"} />;
}

export function BlogBrowser({
  posts,
  categories,
  initialCategory = "all",
}: {
  posts: PostSummary[];
  categories: Category[];
  initialCategory?: string;
}) {
  const [category, setCategory] = useState(categories.some((c) => c.slug === initialCategory) ? initialCategory : "all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  // Follow later URL changes too (e.g. picking a category from the nav while already on /blog).
  const [seenInitial, setSeenInitial] = useState(initialCategory);
  if (initialCategory !== seenInitial) {
    setSeenInitial(initialCategory);
    setCategory(categories.some((c) => c.slug === initialCategory) ? initialCategory : "all");
    setPage(1);
  }

  // Mirror the category into the URL so filtered views can be shared.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (category === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", category);
    window.history.replaceState(null, "", url);
  }, [category]);

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    posts.forEach((p) => m.set(p.category, (m.get(p.category) ?? 0) + 1));
    return m;
  }, [posts]);

  const q = query.trim().toLowerCase();
  const filtered = posts.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (!q || [p.title, p.excerpt, p.categoryName, ...p.tags].join(" ").toLowerCase().includes(q)),
  );

  const isDefaultView = category === "all" && !q;
  const featured = isDefaultView ? (filtered.find((p) => p.featured) ?? null) : null;
  const list = featured ? filtered.filter((p) => p.slug !== featured.slug) : filtered;
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const pageItems = list.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  function choose(slug: string) {
    setCategory(slug);
    setPage(1);
  }

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2">
          {[{ slug: "all", name: "All" }, ...categories].map((c) => {
            const n = c.slug === "all" ? posts.length : (counts.get(c.slug) ?? 0);
            const on = category === c.slug;
            return (
              <button
                key={c.slug}
                type="button"
                aria-pressed={on}
                onClick={() => choose(c.slug)}
                className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[0.88rem] font-medium transition-colors ${
                  on ? "border-teal bg-teal text-ink-900" : "border-line text-paper hover:border-teal/60"
                } ${n === 0 && !on ? "opacity-60" : ""}`}
              >
                {c.name}
                <span className={`text-[0.78rem] ${on ? "text-ink-900/70" : "text-fog"}`}>{n}</span>
              </button>
            );
          })}
        </div>
        <div className="relative w-full lg:w-72">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-fog" />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search articles"
            className="h-11 w-full rounded-control border border-line bg-ink-800/80 pr-10 pl-10 text-[0.95rem] text-paper outline-none placeholder:text-fog/80 focus:border-teal focus:ring-2 focus:ring-teal/25 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-fog hover:text-paper"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <p aria-live="polite" className="mt-6 text-[0.88rem] text-fog">
        {filtered.length === 0
          ? ""
          : `${filtered.length} ${filtered.length === 1 ? "article" : "articles"}${q ? ` matching “${query.trim()}”` : ""}`}
      </p>

      {featured && (
        <div className="mt-6">
          <FeaturedPost post={featured} />
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-card border border-dashed border-line p-10 text-center">
          <p className="font-display text-[1.25rem] font-semibold text-paper">No articles match</p>
          <p className="mt-2">Try another word, or show every category.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              choose("all");
            }}
            className="mt-5 text-[0.92rem] font-medium text-teal hover:text-paper"
          >
            Show all articles
          </button>
        </div>
      ) : (
        pageItems.length > 0 && (
          <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pageItems.map((p) => (
              <li key={p.slug}>
                <ArticleCard post={p as PostWithMeta} headingLevel={2} />
              </li>
            ))}
          </ul>
        )
      )}

      {pages > 1 && (
        <nav aria-label="Article pages" className="mt-12 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setPage(current - 1)}
            disabled={current === 1}
            aria-label="Previous page"
            className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-line text-paper hover:border-teal/60 disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              aria-current={n === current ? "page" : undefined}
              className={`inline-flex h-10 min-w-10 items-center justify-center rounded-control border px-3 text-[0.9rem] ${
                n === current ? "border-teal bg-teal text-ink-900" : "border-line text-paper hover:border-teal/60"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPage(current + 1)}
            disabled={current === pages}
            aria-label="Next page"
            className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-line text-paper hover:border-teal/60 disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      )}
    </div>
  );
}
