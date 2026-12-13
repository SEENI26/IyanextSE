import type { Metadata } from "next";
import { site } from "@/content/site";

/** Per-page metadata with canonical URL, Open Graph and Twitter card. */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, url: path, title: `${title} | ${site.name}`, description, siteName: site.name, locale: site.locale },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description },
  };
}
