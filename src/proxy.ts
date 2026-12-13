import { NextResponse, type NextRequest } from "next/server";
import { posts } from "@/content/blog";
import { projects } from "@/content/projects";

/**
 * Real 404 status for unknown project and article slugs.
 *
 * With Cache Components the page shell streams with a 200 before the page's
 * own notFound() runs (the page still adds noindex). Checking slugs here,
 * before rendering starts, lets crawlers and analytics see a true 404 while
 * visitors still get the branded not-found page.
 *
 * Phase 8 will swap these in-memory lists for a cached lookup against the API.
 */
const projectSlugs = new Set(projects.map((p) => p.slug));
const showDrafts = process.env.NODE_ENV !== "production";
const postSlugs = new Set(posts.filter((p) => p.status === "published" || showDrafts).map((p) => p.slug));

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const known = section === "projects" ? projectSlugs : postSlugs;
  if (slug && !known.has(decodeURIComponent(slug))) {
    // An unmatched internal path renders app/not-found.tsx with a 404 status.
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  // Only the detail pages themselves (one segment), not their opengraph-image routes.
  matcher: ["/projects/:slug", "/blog/:slug"],
};
