# iyanext.com search audit: SEO, AEO, GEO, AIO and SXO

Date: 22 December 2026. Scope: the nine public pages of https://iyanext.com, the server that delivers them, and the files crawlers read. No Search Console, analytics or server logs were available, so nothing here claims rankings, indexing or AI citations; those need measuring after launch.

## What crawlers received before this change

Checked on the live site with plain HTTP requests (no JavaScript), which is how most AI crawlers and the first pass of search crawlers read a page.

| Finding | Evidence | Severity |
|---|---|---|
| Every URL returned the same empty 934-byte page | `/services`, `/about` and `/` returned identical HTML with an empty `<div id="root">` | Critical |
| Every page had the same title and description | One `<title>` and `<meta name="description">` in the shared HTML | High |
| `robots.txt`, `sitemap.xml` and `llms.txt` returned the HTML page | All three returned `text/html`, 934 bytes | High |
| Unknown URLs returned 200 (soft 404) | `/nope-page` returned 200 with the home page shell | Medium |
| `www.iyanext.com` served a duplicate of the site | 200, no redirect, no canonical tag | Medium |
| URLs with a trailing slash served duplicates | `/services/` returned 200 | Low |
| No canonical, Open Graph, Twitter or structured data tags | Not present in the HTML | High |
| Services, Products, Solutions and Portfolio showed one item at a time | 11 of 12 services, 5 of 6 products, 5 of 6 industries and 6 of 7 projects were not in the HTML | High |
| No raster social image or logo | Only SVGs, which most social networks do not show | Low |

Already fine: HTTPS with HSTS, `http` to `https` redirect, one `<h1>` per page, alt text on every image, security headers.

## What changed

1. **Prerendering** (`client/scripts/prerender.mjs`, `client/src/entry-server.jsx`). The build renders every page to static HTML with the full content. React takes over in the browser without a blank placeholder; the landing page is not faded in again.
2. **Per-page metadata** (`client/src/seo.js`): title, description, canonical URL, robots, Open Graph and Twitter tags, kept in step when visitors navigate.
3. **Structured data (JSON-LD)**: Organization, WebSite, WebPage / AboutPage / ContactPage / CollectionPage, BreadcrumbList, the services (Service), products (SoftwareApplication) and projects (CreativeWork) as item lists, and the founder (Person). Lists are read from the page's own content at build time, so they always match what visitors see.
4. **At-a-glance sections** (`client/src/components/seo/AtAGlance.jsx`) on Services, Products, Solutions and Portfolio: every item visible without clicking. Text still in [BRACKETS] is never shown.
5. **Crawler files**: `robots.txt` (all crawlers allowed, `/api/` excluded, sitemap linked), `sitemap.xml` (9 pages), `llms.txt` (a plain-text guide to the company, pages, services, products, industries and projects).
6. **Server** (`server/src/app.js`): each URL gets its own prerendered page, unknown URLs get a real 404 with a noindex page, `www` and trailing-slash URLs redirect (301) to the canonical address.
7. **Images** made in PhotoCraft (`design/brand-images/*.pcraft`): `og-image.png` (1200 x 630), `logo.png`, `apple-touch-icon.png`.

Result on `/services`: from about 156 words in the HTML to 690, with all 12 services in the page and in structured data.

## Open items (not done here)

- **Measure**: add the site to Google Search Console and Bing Webmaster Tools, submit the sitemap, and check the indexing and rich results reports after a few weeks.
- **Content gaps**: the Portfolio still has `[BRACKETED]` placeholders (client names, years, technologies), and some products have placeholder features. Filling them adds detail both visitors and AI assistants can quote.
- **Business details**: there is no address or Google Business Profile in the structured data, as none is published on the site. Adding them, once decided, helps local search.
- **Performance**: the main JavaScript bundle is about 594 KB and the 3D scene about 963 KB. They load after the page is visible now, but splitting them further would help phones.
- **Answer-ready content**: a short FAQ on the Services or Contact page (real questions customers ask, with your answers) would give search engines and AI assistants direct answers to quote.
- **Markdown copies of pages**: not published. `llms.txt` covers the summary; full Markdown versions of each page can be added later if wanted.
- **Old automated SEO branches**: the `seo/daily-*` branches on GitHub target the old Next.js site and should be closed.

## How to check after deploy

```
curl -s https://iyanext.com/services | grep -o '<title>[^<]*</title>'
curl -sI https://iyanext.com/robots.txt https://iyanext.com/sitemap.xml https://iyanext.com/llms.txt | grep -i content-type
curl -s -o /dev/null -w '%{http_code}\n' https://iyanext.com/no-such-page   # 404
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://www.iyanext.com/  # 301 to https://iyanext.com/
```

Structured data can be checked page by page at https://validator.schema.org/ and https://search.google.com/test/rich-results.
