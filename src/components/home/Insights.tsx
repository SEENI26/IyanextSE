import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArticleCard, UpcomingCard } from "@/components/blog/ArticleCard";
import { getUpcomingPosts, getVisiblePosts } from "@/lib/blog";

export function Insights() {
  const visible = getVisiblePosts().slice(0, 3);
  const upcoming = visible.length === 0 ? getUpcomingPosts().slice(0, 3) : [];
  if (visible.length === 0 && upcoming.length === 0) return null;

  return (
    <section id="insights" aria-labelledby="insights-title" className="py-20 md:py-28">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            id="insights-title"
            kicker="Insights"
            title="Practical guides for business owners"
            lede="Practical notes on websites, automation and software quality, written for business owners and developers."
            action={
              <ButtonLink href="/blog" variant="outline">
                Explore all articles
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </ButtonLink>
            }
          />
        </Reveal>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {visible.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.08} className="h-full">
              <ArticleCard post={p} />
            </Reveal>
          ))}
          {upcoming.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(visible.length + i) * 0.08} className="h-full">
              <UpcomingCard post={p} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
