import Link from "next/link";
import { Clock } from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { formatDate, type PostWithMeta } from "@/lib/blog";

const art: Record<PostWithMeta["art"], { bg: string; icon: "web" | "automation" | "qa" | "growth" | "software" }> = {
  web: { bg: "bg-[radial-gradient(80%_90%_at_100%_0%,rgb(46_230_201/0.28),transparent_70%),linear-gradient(135deg,#0c1424,#060b16)]", icon: "web" },
  automation: { bg: "bg-[radial-gradient(80%_90%_at_100%_0%,rgb(175_35_222/0.3),transparent_70%),linear-gradient(135deg,#0c1424,#060b16)]", icon: "automation" },
  qa: { bg: "bg-[radial-gradient(80%_90%_at_100%_0%,rgb(47_67_183/0.42),transparent_70%),linear-gradient(135deg,#0c1424,#060b16)]", icon: "qa" },
  growth: { bg: "bg-[radial-gradient(80%_90%_at_0%_100%,rgb(46_230_201/0.26),transparent_70%),linear-gradient(135deg,#0c1424,#060b16)]", icon: "growth" },
  software: { bg: "bg-[radial-gradient(80%_90%_at_0%_0%,rgb(79_90_230/0.36),transparent_70%),linear-gradient(135deg,#0c1424,#060b16)]", icon: "software" },
};

export function ArticleArt({ kind, large = false }: { kind: PostWithMeta["art"]; large?: boolean }) {
  const s = art[kind];
  return (
    <div className={`relative h-full w-full overflow-hidden ${s.bg}`}>
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-40" />
      <div aria-hidden="true" className="absolute -right-8 -bottom-10 h-48 w-24 skew-x-[-24deg] bg-gradient-to-t from-teal/40 to-transparent" />
      <div aria-hidden="true" className="absolute right-12 -bottom-10 h-32 w-8 skew-x-[-24deg] bg-gradient-to-t from-green/40 to-transparent" />
      <ServiceIcon name={s.icon} className={`absolute top-1/2 left-8 -translate-y-1/2 text-teal ${large ? "h-20 w-20 md:left-12" : "h-14 w-14"}`} />
    </div>
  );
}

export function PostMeta({ post, compact = false }: { post: PostWithMeta; compact?: boolean }) {
  return (
    <div className={`flex items-center gap-4 text-[0.82rem] text-fog ${compact ? "" : "justify-between"}`}>
      {post.status === "draft" ? (
        <span className="rounded-chip border border-warn/50 px-2 py-0.5 text-warn">Draft</span>
      ) : post.publishedAt ? (
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
      ) : null}
      <span className="inline-flex items-center gap-1.5">
        <Clock aria-hidden="true" className="h-3.5 w-3.5" />
        {post.readingMinutes} min read
      </span>
    </div>
  );
}

export function ArticleCard({ post, headingLevel = 3 }: { post: PostWithMeta; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article data-spotlight className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-ink-700/40 transition-colors duration-400 hover:border-teal/50">
      <div aria-hidden="true" className="aspect-[16/9] border-b border-line">
        <ArticleArt kind={post.art} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.8rem] font-medium text-teal">{post.categoryName}</p>
        <H className="mt-2 text-[1.2rem] leading-snug font-semibold">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-teal">
            {post.title}
          </Link>
        </H>
        <p className="mt-2.5 text-[0.95rem] leading-relaxed">{post.excerpt}</p>
        <div className="mt-auto pt-6">
          <PostMeta post={post} />
        </div>
      </div>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-card ring-teal group-has-[a:focus-visible]:ring-2" />
    </article>
  );
}

/** Non-linked card for a planned article (production, before publishing). */
export function UpcomingCard({ post }: { post: PostWithMeta }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-dashed border-line bg-ink-700/20">
      <div aria-hidden="true" className="aspect-[16/9] border-b border-line opacity-60">
        <ArticleArt kind={post.art} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.8rem] font-medium text-teal">{post.categoryName}</p>
        <h3 className="mt-2 text-[1.2rem] leading-snug font-semibold">{post.title}</h3>
        <p className="mt-2.5 text-[0.95rem] leading-relaxed">{post.excerpt}</p>
        <p className="mt-auto pt-6 text-[0.82rem] text-fog">
          <span className="rounded-chip border border-line px-2 py-0.5">Coming soon</span>
        </p>
      </div>
    </article>
  );
}
