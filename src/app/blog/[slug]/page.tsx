import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { CtaBand } from "@/components/shared/CtaBand";
import { JsonLd } from "@/components/shared/JsonLd";
import { LogoMark } from "@/components/brand/Logo";
import { ArticleArt, ArticleCard, PostMeta } from "@/components/blog/ArticleCard";
import { Prose } from "@/components/blog/Prose";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { posts } from "@/content/blog";
import { site } from "@/content/site";
import { formatDate, getPost, getRelatedPosts } from "@/lib/blog";
import { extractHeadings } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

/** All slugs are listed (Cache Components needs at least one); drafts 404 in production via getPost. */
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found", robots: { index: false } };
  const meta = pageMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}`, type: "article" });
  return {
    ...meta,
    keywords: post.tags,
    ...(post.status === "draft" && { robots: { index: false, follow: false } }),
    openGraph: {
      ...meta.openGraph,
      type: "article" as const,
      ...(post.publishedAt && { publishedTime: post.publishedAt }),
      ...(post.updatedAt && { modifiedTime: post.updatedAt }),
      section: post.categoryName,
      tags: post.tags,
    },
  };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${site.url}/blog/${post.slug}`;
  const headings = extractHeadings(post.body);
  const related = getRelatedPosts(post);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          url,
          mainEntityOfPage: url,
          articleSection: post.categoryName,
          keywords: post.tags.join(", "),
          wordCount: post.body.split(/\s+/).filter(Boolean).length,
          ...(post.publishedAt && { datePublished: post.publishedAt }),
          ...((post.updatedAt ?? post.publishedAt) && { dateModified: post.updatedAt ?? post.publishedAt }),
          image: `${url}/opengraph-image`,
          author: post.author === site.name
            ? { "@type": "Organization", name: site.name, url: site.url, "@id": `${site.url}/#org` }
            : { "@type": "Person", name: post.author, "@id": `${site.url}/#person` },
          publisher: { "@type": "Organization", name: site.name, "@id": `${site.url}/#org` },
        }}
      />

      {post.status === "draft" && (
        <div role="note" className="border-b border-warn/40 bg-warn/10">
          <p className="container-site flex items-center gap-2.5 py-3 text-[0.9rem] text-warn">
            <AlertTriangle aria-hidden="true" className="h-4 w-4 shrink-0" />
            Draft preview. This article is only visible in development and is hidden from the live site until published.
          </p>
        </div>
      )}

      <PageHeader
        crumbs={[
          { label: "Insights", href: "/blog" },
          { label: post.categoryName, href: `/blog?category=${post.category}` },
          { label: post.title, href: `/blog/${post.slug}` },
        ]}
        kicker={post.categoryName}
        title={post.title}
        lede={post.excerpt}
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9rem]">
          <span className="text-paper">By {post.author}</span>
          <PostMeta post={post} compact />
        </div>
      </PageHeader>

      <div className="container-site py-12 md:py-16">
        <div aria-hidden="true" className="aspect-[16/7] overflow-hidden rounded-panel border border-line md:aspect-[3/1]">
          <ArticleArt kind={post.art} large />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[14rem_minmax(0,46rem)] lg:justify-between xl:grid-cols-[16rem_minmax(0,46rem)_8rem]">
          <aside className="order-2 lg:order-1">
            <div className="space-y-10 lg:sticky lg:top-28">
              {headings.length > 1 && (
                <nav aria-labelledby="toc-title">
                  <h2 id="toc-title" className="text-[0.85rem] font-medium text-paper">
                    In this article
                  </h2>
                  <ol className="mt-3 space-y-2 border-l border-line text-[0.9rem]">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a href={`#${h.id}`} className="-ml-px block border-l border-transparent pl-4 hover:border-teal hover:text-teal">
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              <ShareButtons url={url} title={post.title} />
            </div>
          </aside>

          <article className="order-1 min-w-0 lg:order-2">
            <Prose markdown={post.body} />

            {post.tags.length > 0 && (
              <ul aria-label="Tags" className="mt-12 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <li key={t} className="rounded-chip border border-line px-2.5 py-1 text-[0.82rem]">
                    {t}
                  </li>
                ))}
              </ul>
            )}

            <section aria-label="About the author" className="mt-12 flex gap-5 rounded-panel border border-line bg-ink-700/50 p-6">
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line bg-ink-800">
                <LogoMark className="h-8 w-8" />
              </span>
              <div>
                <p className="font-display text-[1.1rem] font-semibold text-paper">{post.author}</p>
                {post.author !== site.name && <p className="text-[0.88rem] text-teal">{site.title}</p>}
                <p className="mt-2 text-[0.95rem] leading-relaxed">
                  {site.description}{" "}
                  <Link href="/about" className="text-teal hover:text-paper">
                    About IYANEXT
                  </Link>
                </p>
              </div>
            </section>

            {post.updatedAt && (
              <p className="mt-6 text-[0.85rem] text-fog">
                Last updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
              </p>
            )}

            <Link href="/blog" className="mt-10 inline-flex items-center gap-2 text-[0.92rem] font-medium text-teal hover:text-paper">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              All articles
            </Link>
          </article>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-line py-16 md:py-20">
          <div className="container-site">
            <h2 id="related-title" className="text-[1.9rem] font-semibold">
              Related articles
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <ArticleCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
