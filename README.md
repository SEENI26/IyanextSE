# IYANEXT website

React + Three.js front end with a Node/Express back end, converted from the
static IYANEXT site (seven pages). Content, branding, layout and interactions
are carried over as they were; nothing was redesigned or removed.

## Run it

Needs Node.js 20 or newer.

```bash
npm run setup          # installs client and server packages

# development (two terminals)
npm run dev:server     # API on http://localhost:4000
npm run dev:client     # site on http://localhost:5173, /api is proxied to the server

# production
npm run build          # builds the client into client/dist
npm start              # Express serves the site and the API on http://localhost:4000
```

Copy `server/.env.example` to `server/.env` to change the port or switch on email.

## What was in the original site

| Area | Original | Now |
|---|---|---|
| Pages | 7 HTML files, each with its markup in a template and a logic class | 7 route components in `client/src/pages`, lazy loaded |
| Shared parts | Navigation, call to action and footer repeated per page | One `Layout` renders them once for every route |
| Navigation | Full page loads between `.html` files | React Router, no reloads, with page transitions |
| 3D | CSS 3D transforms only | Three.js scenes (React Three Fiber); the CSS versions remain as the no-WebGL fallback |
| Scroll reveals | Hand-written IntersectionObserver copied into every page | One GSAP ScrollTrigger effect in `PageShell` |
| Contact form | Validated in the browser, sent nothing | Posts to `/api/contact`; validated again, stored, optionally emailed |
| Phone layout | No navigation for narrow screens | Menu button and full-screen menu below 1120px, stage sizes tuned for phones |
| Images and 3D models | None existed (screenshot areas are empty placeholders) | Unchanged; every scene is built in code, so there is nothing to download |

## Structure

```
client/
  src/
    main.jsx, App.jsx, routes.js     entry, router, route table
    pages/                           one component per page (+ NotFoundPage)
    components/
      layout/                        Layout, Nav, MobileMenu, Cta, Footer
      motion/PageShell.jsx           page transition (Framer Motion) + scroll reveals (GSAP)
      effects/PixelTrail.jsx         pixel-grid cursor trail (used in the call to action)
      three/
        Stage3D.jsx                  slot for a 3D centrepiece: WebGL scene, or CSS fallback
        SceneCanvas.jsx              the R3F canvas and scene registry (one lazy chunk)
        helpers.js                   shared hooks: textures, pointer tilt, fit-to-view
        scenes/                      Hero, City, Universe, Infinity, Steps, Portal, Contact, Product
    lib/                             api.js (fetch wrapper), env.js (WebGL / reduced motion)
    styles/                          global.css, fonts.css, pages/*.css (scoped per route)
  public/fonts/                      Inter and Space Grotesk, self-hosted (SIL OFL)
server/
  src/
    index.js, app.js, config.js      start-up, middleware, environment
    routes/contact.js                POST /api/contact
    lib/validate.js                  enquiry rules (same as the form)
    lib/store.js                     appends enquiries to data/enquiries.jsonl
    lib/mailer.js                    optional SMTP notification
```

## Where Three.js is used

| Scene | Page | Interaction |
|---|---|---|
| `HeroScene` | Home | Rings and core tilt toward the pointer; the particle network leans away from it |
| `CityScene` | Home, Solutions | Hover lifts a building, click selects it and updates the page. On Home the five buildings sit on an even ring around the IYANEXT eagle (`public/iyanext-eagle.svg`) on a turning plinth, with upright name tags; Solutions keeps roof lettering |
| `InfinityScene` | Home | Light travels round the loop; tilts with the pointer |
| `UniverseScene` | Services | Click an object and the ring turns it to the front |
| `StepsScene` | About | Click a step to read it |
| `PortalScene` | About | Doorways drift toward the viewer |
| `ContactScene` | Contact | Icons orbit the core |

Scenes load only when they scroll near the viewport, pause when off screen, cap
the pixel ratio at 1.75 and respect "reduce motion". Without WebGL the original
CSS 3D markup is shown instead.

Three places stay CSS 3D on purpose because they hold live page content rather
than decoration: the product carousel on Home, the device stand on Products and
the gallery wall on Portfolio. Putting those into WebGL would turn real,
selectable HTML and future screenshots into flat textures.

## Navigation

`Nav.jsx` is a floating glass bar that stays pinned while the page scrolls and
tightens once the page has moved. Services and Products open mega menus. Below
1120px the bar keeps the logo and a menu button, and `Layout` opens
`MobileMenu` when that button is pressed.

## Pixel Trail cursor

`components/effects/PixelTrail.jsx` is a self-contained cursor effect with no
dependencies. Put it inside any element with `position: relative`; it covers
that element and follows the pointer there.

```jsx
<PixelTrail cell={8} decay={0.95} gap={1} showGrid ink="#FFFFFF" signal="#FF5A1F" />
```

It is used in the call-to-action block (`components/layout/Cta.jsx`). It runs
only with a mouse, trackpad or pen, stays off when the visitor prefers reduced
motion, never blocks clicks, and removes its listeners and animation frame when
it unmounts.

## Text Heat cursor

`client/src/components/effects/TextHeat.jsx` is the cursor effect on the footer. The pointer writes heat into a grid of monospaced characters: cells under the pointer burn orange, warm cells show denser characters, and the grid cools back to blank. A small readout beside the pointer shows its position.

Use it in any block that has `position: relative`:

```jsx
<footer style={{ position: 'relative', overflow: 'hidden' }}>
  <TextHeat cell={12} reach={110} life={1.4} intensity={1} characters="code"
            coordinates from="#FFFFFF" to="#737373" angle={90} signal="#FF5A1F" />
  <div style={{ position: 'relative' }}>…content…</div>
</footer>
```

| Prop | Default | What it does |
| --- | --- | --- |
| `cell` | `12` | Grid cell size in px |
| `reach` | `110` | How far from the pointer heat is written, in px |
| `life` | `1.4` | Seconds for a hot cell to cool to blank |
| `intensity` | `1` | Multiplies the heat written and the brightness |
| `characters` | `'code'` | `'code'`, `'ascii'`, `'binary'`, `'dots'`, or your own string ordered light to dense |
| `coordinates` | `true` | Show the x / y readout |
| `from`, `to`, `angle` | `#FFFFFF`, `#737373`, `90` | Character colour gradient and its direction in degrees |
| `signal` | `#FF5A1F` | Colour of the cells under the pointer |

It has no dependencies, ignores the pointer (`pointer-events: none`), runs only with a mouse, trackpad or pen, stays off when the visitor asks for reduced motion, and removes its listeners and animation frame when it unmounts. The footer placement is applied in the generated `Footer.jsx`; to move it, put the same element as the first child of another positioned block.

## Type scale

Two families: Space Grotesk for headings, Inter for everything else.

| Use | Size |
|---|---|
| Labels above headings (uppercase, 0.14em tracking) | 13px |
| Fine print, menu descriptions, form errors | 14px |
| Body and interface text | 16px |
| Lead paragraphs, menu items | 18px, 20px |
| Card and row titles | 24px |
| Sub-headings | 28px, 32px |
| Page and section headings | fluid `clamp()` sizes |

Body copy uses a 1.6 line height. Headings use `text-wrap: balance` and
paragraphs `text-wrap: pretty`, so lines break evenly and no single word is
left alone on the last line. Smaller sizes (11px, 12px, 15px) appear only inside
the illustrated product screens, which are drawn to scale.

## Screen sizes

| Width | Layout |
|---|---|
| up to 480px | Single column, full-width form button, 3D stages shortened |
| up to 640px | Single column, gallery and carousel scaled down |
| up to 1120px | Menu button and full-screen menu replace the desktop menu |
| above 1120px | Desktop menu; content is capped at 1200px and centred |

## API

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | Liveness check |
| POST | `/api/contact` | Accepts `name`, `email`, `phone`, `company`, `service`, `budget`, `description` as JSON |

`POST /api/contact` answers `201 { ok, id }`, or `422 { ok: false, fields }` with
messages keyed by form field. It is limited to 5 requests per 10 minutes per IP
and silently drops submissions that fill the hidden `website` field. Enquiries
are appended to `server/data/enquiries.jsonl`; when `SMTP_*`, `MAIL_FROM` and
`MAIL_TO` are set, each one is also emailed with the sender as reply-to.

## For AI agents

The site tells AI assistants and other agents what it is and lets them read it cheaply.
Everything below is built from the same content as the pages, so it cannot drift from them.

| What | Where | Made by |
|---|---|---|
| Use of content (`Content-Signal: search=yes, ai-input=yes, ai-train=no`) | `/robots.txt` | `client/scripts/prerender.mjs` |
| Plain-text summary of the site | `/llms.txt` | `client/scripts/prerender.mjs` |
| Markdown copy of every listed page | `<page>/index.md`, or the page itself with `Accept: text/markdown` | `client/scripts/markdown.mjs`, served by `server/src/app.js` |
| `Link` header to the Markdown copy and `llms.txt` | every page | `server/src/app.js` |
| Organization address and `sameAs` in the structured data | every page | `client/src/seo.js` (`SITE`) |
| WebMCP tools for agents in the visitor's browser | registered on page load | `client/src/lib/webmcp.js` |
| MCP server (read-only, no sign-in) | `POST /mcp` | `server/src/routes/mcp.js` |
| MCP Server Card | `/.well-known/mcp/server-card.json`, `/mcp/server-card`, `/.well-known/ai-catalog.json` | `server/src/routes/mcp.js` |

The MCP server and the WebMCP tools answer questions about the company, list the pages, return a
page as Markdown and (MCP server only) search the site. They read `site-catalog.json` and the
Markdown copies that the client build writes into `client/dist`. The one tool that changes
anything is the in-browser `send_enquiry`: it posts to `/api/contact` like the contact form, and
only when the agent passes `consent: true`. `/mcp` is limited to 120 requests a minute per IP.

`npm run check --prefix client` (after a build) also checks the Markdown copies, the
`Content-Signal` line and the catalogue.

## Deploying

Any host that runs Node works (a VPS, or a managed Node.js app). Run
`npm run setup`, `npm run build`, then `npm start` with `NODE_ENV=production`.
Set `TRUST_PROXY=1` when the host puts a proxy in front of the app, and make
sure `server/data` is on storage that survives restarts.

## Still to do before launch

- Replace text in `[SQUARE BRACKETS]` with real content, and the empty
  screenshot areas with real images.
- Add SMTP details, or point `lib/store.js` at a database.
- The official logo is in place on light surfaces (navigation bar, loading screen,
  About page, browser tab). The footer and phone menu are dark navy and still show
  the name as text: the logo's dark lettering needs a light version there.
- The page components keep the inline styles of the original design, ported
  one to one. Moving repeated values into shared tokens is a worthwhile next step.
- The browser console shows a `THREE.Clock` deprecation warning. It comes from
  React Three Fiber itself on the current three.js release and is harmless.
