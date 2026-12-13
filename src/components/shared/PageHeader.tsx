import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";
import { site } from "@/content/site";

export type Crumb = { label: string; href: string };

/**
 * Inner-page opener: breadcrumb trail (with BreadcrumbList structured data),
 * kicker, H1 and lede. Shares the hero's grid backdrop at lower strength.
 */
export function PageHeader({
  crumbs,
  kicker,
  title,
  lede,
  children,
  titleId,
}: {
  titleId?: string;
  crumbs: Crumb[];
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  const trail = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <header className="relative isolate overflow-hidden border-b border-line">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_70%_90%_at_30%_0%,black,transparent)]" />
      <div aria-hidden="true" className="absolute -top-24 -right-10 -z-10 h-80 w-40 skew-x-[-28deg] bg-gradient-to-b from-teal/20 to-transparent" />
      <div aria-hidden="true" className="absolute -top-24 right-28 -z-10 h-64 w-10 skew-x-[-28deg] bg-gradient-to-b from-green/20 to-transparent" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: `${site.url}${c.href === "/" ? "" : c.href}`,
          })),
        }}
      />
      <div className="container-site pt-10 pb-14 md:pt-14 md:pb-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-[0.85rem] text-fog">
            {trail.map((c, i) => (
              <li key={c.href} className="flex items-center gap-1.5">
                {i < trail.length - 1 ? (
                  <>
                    <Link href={c.href} className="hover:text-teal">
                      {c.label}
                    </Link>
                    <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <span aria-current="page" className="text-mist">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="mt-10 kicker">
          {kicker}
        </p>
        <h1 id={titleId} className="mt-4 max-w-4xl text-[2.4rem] leading-[1.04] font-semibold tracking-[-0.03em] sm:text-[3.2rem] lg:text-[3.8rem]">{title}</h1>
        {lede && <p className="mt-5 max-w-2xl text-[1.08rem] leading-relaxed sm:text-[1.15rem]">{lede}</p>}
        {children}
      </div>
    </header>
  );
}
