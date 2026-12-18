# IYANEXT website

IYANEXT is a software engineering brand founded by Seenivasan Iyappan. The site helps businesses evaluate web development, custom software and AI automation services, explore real work and send project enquiries.

## Start here

- This directory (`web/`) is the Git and npm root. The parent workspace also contains original artwork in `../design/`.
- Read `AGENTS.md` and the relevant installed Next.js guide in `node_modules/next/dist/docs/` before changing code. Check `docs/DESIGN_SYSTEM.md` for design conventions. Use the running site and source to resolve stale documentation.
- Check `git status --short` first. Preserve existing work. Keep changes local unless the owner requests a deployment.
- For design tasks producing standalone artwork or animation files, load the local Craft Apps skill and use the matching ArtCraft app via Craft MCP or its CLI. Code-only UI work stays in the web project.

## Development

Use npm and the existing lockfile. Run commands from this directory.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install locked dependencies on a fresh checkout |
| `npm run dev -- --hostname 127.0.0.1 --port 3184` | Start the project preview at http://127.0.0.1:3184 |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript |
| `npm run build` | Verify the production build and prerendering |

The default dev port is 3000. Reuse an existing preview when available. Both dev and build run `scripts/motion-assets.mjs` to prepare local player scripts and fonts. Edit the sources rather than generated files under `public/motion/vendor/` or `.next/`.

## Architecture

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4 and CSS Modules. The site uses Cache Components and standalone output. Keep server rendering for content and isolate browser APIs, events and state in small client components. Use the existing `@/` alias for imports from `src/`.

| Area | Where to work |
| --- | --- |
| Brand, navigation, contact channels | `src/content/site.ts` |
| Homepage order and structured data | `src/app/page.tsx` |
| Site shell, fonts, navigation and footer | `src/app/layout.tsx`, `src/components/layout/` |
| Tokens, responsive rules and shared controls | `src/app/globals.css`, `src/components/ui/` |
| Service summaries and process | `src/content/home.ts` |
| Service details, FAQs and interactive examples | `src/content/services.ts`, `src/app/services/` |
| Projects, article data and publishing logic | `src/content/projects.ts`, `src/content/blog.ts`, `src/lib/blog.ts` |
| About, privacy and terms | `src/content/about.ts`, `src/content/legal.ts` |
| Metadata, social previews and indexing | `src/lib/seo.ts`, `src/lib/og.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts` |

Keep service IDs consistent across navigation, homepage links, detail sections and demos. Preserve project and article slugs. Development can show draft articles. Check production visibility in `src/proxy.ts` and `src/lib/blog.ts`.

## Design and content

- Use IYANEXT consistently. Write concise English for business decision-makers. Lead with customer tasks and outcomes. Avoid freelancer positioning, unsupported team claims, invented results and programming-language badge lists.
- Preserve each project's engagement label. Clearly distinguish concepts, proposals, marketing and launched work. Keep unverified experience and contact channels hidden.
- Follow the "Hybrid cinematic" system in `docs/DESIGN_SYSTEM.md`: dark night bands (`.theme-dark`) for the hero, reference builds and closing calls to action; light surfaces for reading. The palette comes from the eagle logo (aqua, blue, violet). Use Cabinet Grotesk for headings and Manrope for body text. Show the full logo only on light surfaces. Keep spacing, controls and hierarchy consistent across pages. Use references for inspiration and create original layouts.
- The homepage eagle in `src/components/home/eagle/` is a React Three Fiber particle cloud sampled from `src/app/icon.svg`. `EagleStage` server-renders the static mark and lazy-loads the WebGL scene only on capable desktop-class devices. Keep the static fallback, reduced-motion and data-saver support, and the offscreen render stop. Don't add three.js elsewhere without a reason.
- Keep play, pause and resume icons out of the site. In `src/components/home/OrderDemo.tsx`, stage selections seek to scenes in `public/motion/order.html`. Keep timing aligned with the artwork. Preserve the interactive service previews, project zoom and agent-to-contact prefill.
- Prefer purposeful, lightweight motion. Support keyboard navigation, visible focus, touch input and reduced motion. Avoid adding a framework for a single effect.

## Enquiries and deployment

The contact form and POST endpoint share `src/lib/contact-schema.ts`. The handler in `src/app/api/contact/route.ts` accepts JSON up to 32 KiB, checks a honeypot and writes one private JSON file per accepted enquiry. No email notification is sent. Never expose or commit enquiries.

- Set `NEXT_PUBLIC_SITE_URL` before building for canonical URLs, social metadata and sitemap entries. It defaults to https://iyanext.com.
- Set `ENQUIRY_DIR` to private persistent storage outside the public directory. The fallback is `.inbox/` under the server working directory. The form requires a writable Node.js runtime.
- Preserve the hosting configuration in `next.config.ts`. A successful local build does not confirm production persistence or deployment.

## Before handing off

Run lint, type checking and a production build after code changes. There is no npm test script. For visual work, inspect desktop and mobile screenshots and check for overflow at 320, 390, 900 and 1440 pixels. Verify the affected routes and interactions, especially the mobile menu, `/services#web`, project links, order stages and enquiry prefill. Use synthetic data and an isolated local inbox for submission tests. Report what was verified and provide the local preview link when running.
