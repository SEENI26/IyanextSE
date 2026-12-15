import { site } from "@/content/site";

export function GET() {
  const card = {
    schema_version: "2025-06-18",
    name: site.name.toLowerCase(),
    title: `${site.name} website`,
    version: "1.0.0",
    description: site.description,
    endpoint: `${site.url}/`,
    transport: "http",
    protocol: "webmcp",
    capabilities: {
      tools: {
        listChanged: false,
      },
      resources: {
        listChanged: false,
      },
    },
    publisher: {
      name: site.name,
      url: site.url,
      email: site.contact.email,
    },
    documentation: `${site.url}/llms.txt`,
  };

  return Response.json(card, {
    headers: {
      "cache-control": "public, max-age=3600",
    },
  });
}
