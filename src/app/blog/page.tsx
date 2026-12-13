import { Suspense } from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { CtaBand } from "@/components/shared/CtaBand";
import { JsonLd } from "@/components/shared/JsonLd";
import { UpcomingCard } from "@/components/blog/ArticleCard";
import { BlogBrowser, BlogBrowserWithParams, type PostSummary } from "@/components/blog/BlogBrowser";
import { BLOG_CATEGORIES } from "@/content/blog";
import { site } from "@/content/site";
import { getPublishedPosts, getUpcomingPosts, getVisiblePosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Website Planning, AI Automation & QA Guides",
  description: "Practical articles on website development, AI and automation, digital marketing, software engineering and QA automation.",
  path: "/blog",
});

export default function BlogPage() {
  const visible = getVisiblePosts();
  const summaries: PostSummary[] = visible.map((p) => {
    const { body, ...rest } = p;
    void body; // article bodies stay on the server; the index only needs summaries
    return rest;
  });
  const categories = BLOG_CATEGORIES.map((c) => ({ slug: c.slug, name: c.name }));
  const upcoming = visible.length === 0 ? getUpcomingPosts() : [];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${site.name} Insights`,
          url: `${site.url}/blog`,
          publisher: { "@id": `${site.url}/#org` },
          blogPost: getPublishedPosts().map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `${site.url}/blog/${p.slug}`,
            datePublished: p.publishedAt,
          })),
        }}
      />
      <PageHeader
        crumbs={[{ label: "Insights", href: "/blog" }]}
        kicker="Insights"
        title="Practical guides for business owners"
        lede="Practical notes on websites, automation, marketing and software quality, written for business owners and developers."
      />

      <section aria-label="Articles" className="py-14 md:py-20">
        <div className="container-site">
          {visible.length > 0 ? (
            <Suspense fallback={<BlogBrowser posts={summaries} categories={categories} />}>
              <BlogBrowserWithParams posts={summaries} categories={categories} />
            </Suspense>
          ) : (
            <>
              <h2 className="text-[1.6rem] font-semibold">The first articles are on the way</h2>
              <p className="mt-2 max-w-xl">Here&rsquo;s what&rsquo;s being written now.</p>
              <ul className="mt-8 grid gap-6 md:grid-cols-3">
                {upcoming.map((p) => (
                  <li key={p.slug}>
                    <UpcomingCard post={p} />
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
      <CtaBand title="Have a question an article could answer?" body="Send it over. Good questions often become the next article, and you'll get a direct reply either way." action="Ask a question" />
    </>
  );
}
