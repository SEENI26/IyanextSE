import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/client", "/client-login", "/api"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
