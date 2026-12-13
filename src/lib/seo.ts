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
  const images = [{
    url: type === "article" || path.startsWith("/projects/")
      ? `${path}/opengraph-image`
      : "/opengraph-image.png",
    alt: type === "article" || path.startsWith("/projects/") ? title : "IYANEXT logo",
  }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { images, type, url: path, title: `${title} | ${site.name}`, description, siteName: site.name, locale: site.locale },
    twitter: { images, card: "summary_large_image", title: `${title} | ${site.name}`, description },
  };
}
