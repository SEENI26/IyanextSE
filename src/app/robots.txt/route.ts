import { site } from "@/content/site";

export function GET() {
  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /client",
    "Disallow: /client-login",
    "Disallow: /api",
    "",
    "Content-Signal: search=yes, ai-train=no, ai-input=yes",
    "",
    `Sitemap: ${site.url}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
