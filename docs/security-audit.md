# IYANEXT website: security and anti-copying audit

Date: 23 December 2026. Scope: the live site at https://iyanext.com (Node/Express server on Hostinger,
React front end prerendered at build time) and the `security-hardening` branch.

## Summary

The site was already in good shape: no secrets reach the browser, private files are not served, a
strict content security policy is in place and every form is rate limited and validated on the
server. This change adds protection against website-copying tools, light deterrents on images, a
legal notice and Terms clause, copyright metadata in product screenshots, and two small server fixes.

No website can be made impossible to copy. Anything a browser displays (text, images, styles, the
JavaScript that draws the page) has to be sent to the visitor, and a determined person can save it.
The aim here is to stop casual copying and the common copying tools, make ownership clear, and keep
everything that matters (product source code, data, keys) on the server, where it already is.

## What was already in place (verified on the live site)

| Area | Finding |
|---|---|
| Secrets | No API keys, SMTP passwords or AI keys in the client code or the built site. The AI key is read only on the server. `.env` files are git-ignored; only `server/.env.example` is in the repository. |
| Private files | `/.env`, `/server/.env`, `/.git/config` return 403; server source, `package.json`, stored enquiries and the event log return 404. |
| Source maps and comments | No `.map` files and no `sourceMappingURL` in production; JavaScript and CSS are minified by Vite. |
| HTTP headers | Content-Security-Policy (only the site's own scripts run; no inline scripts; since the restaurant tour, `'wasm-unsafe-eval'` lets WebAssembly compile for the 3D model decoder without allowing JavaScript eval, and `connect-src blob:` lets the model loader read textures it unpacked in memory), HSTS, `frame-ancestors 'none'` and X-Frame-Options (no framing), nosniff, Referrer-Policy `no-referrer`, Cross-Origin-Opener and Resource policies. `X-Powered-By` is removed. |
| CORS | No CORS headers are sent, so other websites cannot call the API from a visitor's browser. |
| API | Contact, chat and event endpoints are rate limited per address, validate every field on the server, cap request size at 20 KB and ignore honeypot submissions. There is no database and no SQL, so SQL injection does not apply; user text is never inserted into HTML on the server. The API has no read endpoints for stored enquiries, so there is nothing to authorise. |
| Directory listing | Not possible: Express static serving has no directory index. |

## What this change adds

| Measure | Detail |
|---|---|
| Copying tools refused | Requests whose user agent names a website-copying tool (HTTrack, Wget, WebCopier, WebZIP, Teleport Pro, SiteSnagger, SiteSucker, WebReaper, WebStripper, Offline Explorer and similar) get 403 with a short notice. Browsers, Google, Bing, AI crawlers and ordinary tools such as `curl` are not affected. Requests from the server itself (health checks) are never refused. File: `server/src/lib/traffic.js`. |
| Traffic monitoring | When one address makes 120 requests within a minute, a `[traffic]` line is written to the Node runtime log. Nobody is blocked for this (see Remaining risks). Refused copying tools are logged too. |
| robots.txt | Copying tools are asked to stay out (`Disallow: /`); search engines and AI assistants remain welcome. |
| Image and 3D deterrents | Images and 3D scenes cannot be dragged out of the page or saved from the right-click menu, and phones do not offer "save image" on long press. Text stays selectable and copyable (phone numbers, email, addresses), and images inside links keep the normal menu. |
| Copyright metadata | The 13 Offline Billing and Boutique screenshots now carry EXIF `Artist: IYANEXT` and `Copyright 2026 IYANEXT. All rights reserved. https://iyanext.com`. The picture data was copied byte for byte (verified pixel-identical). Script: `client/scripts/stamp-copyright.mjs`; it skips files that already have EXIF. |
| Footer notice | "© 2026 IYANEXT. All rights reserved. The content, screenshots and designs on this site may not be copied or reused without permission." |
| Terms of Service | New section 14, "Website Content and Intellectual Property": what IYANEXT owns, what visitors may do (view, link, quote briefly with a link), what needs written permission (copying or mirroring the site, reuse of content, screenshots, 3D scenes, designs or code, implying endorsement), and how to ask. Later sections renumbered; "Last updated" set to 23 December 2026. |
| Server fixes | `/assets` and `/fonts` no longer redirect in a loop; they return 404. `/api/health` returns `{ "ok": true }` without the server's uptime. |

## Tests run (local production build of the branch)

- Build with the same command Hostinger runs: passes; all 17 pages prerendered; the page checks
  (title, description, canonical, one H1, JSON-LD, alt text, sitemap, robots.txt, llms.txt) pass: 2,388 of 2,388.
- Chrome, Googlebot, Bingbot, GPTBot and `curl` user agents: 200. HTTrack, Wget, SiteSucker: 403 with the notice.
  Wget from the server itself: 200.
- 125 requests in a minute from one address: logged once at 120; the address was still served (200).
- `/assets`, `/assets/`, `/fonts`: 404, at most one redirect. `/api/health`: `{"ok":true}`.
- `/.env`, `/server/.env`, `/.git/config`, server source, event log, `package.json`: 404.
- No source maps in the build.
- Browser (Chrome): right-click and drag on a screenshot and on the hotel 3D canvas are blocked; right-click
  on text is not; text remains selectable. Footer notice and Terms section 14 show. The product enquiry form
  still sends. The boutique carousel and the 3D hotel tour (Room 204) still work. No console errors.

## Remaining risks and limits

1. **Copying cannot be prevented completely.** View Source, saving the page, screenshots, or a tool that
   pretends to be a browser all still work. The deterrents stop casual copying and default tool settings only.
   This is why keyboard shortcuts (F12, Ctrl+U) and text copying were deliberately not blocked: blocking them
   annoys real visitors and accessibility tools and stops no serious copier.
2. **Per-address limits behind the CDN.** Hostinger's CDN sits in front of the app. If the app sees the CDN's
   address instead of the visitor's, several visitors share one address. That is why the new burst check only
   logs. The existing per-address limits on the contact form (5 per 10 minutes) and chat could be shared the same
   way. Worth checking: look at a `[traffic]` or `[contact]` log line on Hostinger and confirm the address is a
   visitor's, not the CDN's. If it is the CDN's, set `TRUST_PROXY` so Express reads the visitor address.
3. **Bot protection at the edge.** Real bot management (challenges, IP reputation, blocking at scale) belongs in
   the CDN, not the app. Check whether Hostinger's CDN offers bot or firewall settings in hPanel.
4. **Visible watermarks** were not added, to keep the design unchanged. The copyright metadata survives normal
   downloads but can be stripped by editing tools.
5. **Legal text** is a plain-language notice, not legal advice. Have a lawyer review the Terms clause before
   relying on it, and consider registering the IYANEXT name and logo as trademarks.
6. **Image ownership.** Only the Offline Billing and Boutique screenshots were stamped. GleeDesks images were left
   alone until their ownership is confirmed (one GleeDesks screenshot says "Developed by Kenstack"); client
   website screenshots belong to the clients.
7. **Not tested here:** Safari and Firefox (the CSS used is standard; `-webkit-touch-callout` only applies on iOS
   Safari), and the live CDN's behaviour with the traffic guard, which can only be seen after deploying.

## If someone copies the site anyway

Keep dated evidence (screenshots, the copy's URL), send the copier a notice citing the Terms, and file a
copyright takedown with their host or with Google (https://support.google.com/legal). The copyright metadata,
the footer notice and the Terms clause make ownership easier to show.
