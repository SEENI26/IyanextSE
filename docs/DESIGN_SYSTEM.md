# IYANEXT design system

## 1. Direction: Hybrid cinematic

Dark cinematic bands for the moments that sell, and light surfaces for reading. The homepage hero, the reference-builds section, the homepage contact band and the closing CTA panel are dark. Services, projects, articles, contact and legal pages are light. Only the eagle logo is fixed, and the palette comes from it.

- The full logo, with its navy wordmark, appears only on light surfaces (header and footer). Dark bands use the eagle mark alone. Never redraw or recolour the logo.
- The logo gradient (aqua → blue → violet) is reserved for display type and glow on dark bands, and for the eagle itself. Don't use it on buttons or body text.

## 2. Colour

Tokens live in `src/app/globals.css`. Components use the same token names everywhere. Wrapping a section in `.theme-dark` re-points those tokens to night values, so the section and its children adapt without extra classes.

| Token | Light | `.theme-dark` | Use |
|---|---|---|---|
| `paper` | #0A1324 | #EEF2F8 | Headings |
| `mist` | #4A5468 | #A3AFC4 | Body text |
| `fog` | #667085 | #8592A8 | Meta text |
| `teal` | #007A70 | #2EE6C9 | Action accent, links, focus ring |
| `teal-deep` / `green` | #2F43B7 | #4D63F0 / #6E7CF5 | Second gradient stop (logo blue) |
| `ink-800` | #F7F8FA | #060B16 | Page background |
| `ink-700` | #EEF2F7 | #0C1424 | Raised panels |
| `field` | #FFFFFF | #0A1222 | Cards and form controls |
| `line` | #E1E6EE | #1A2439 | Hairlines |

Fixed colours: `night` #060B16, `aqua` #2EE6C9 and `violet` #8B2FD0. Every text pair above meets WCAG AA. Never put light text on aqua; aqua surfaces take `night` text.

## 3. Typography

Fonts are hosted in `src/app/fonts` and registered in `layout.tsx`.

- **Cabinet Grotesk** (variable 100 to 900, Fontshare ITF Free Font License) for headings and display type.
- **Manrope** (OFL) for body text and UI.
- **Newsreader Italic** (OFL) only for the founder story's editorial accents on `/about`.

| Role | Family | Weight | Size | Tracking |
|---|---|---|---|---|
| Hero | Cabinet Grotesk | 800 | 2.6–4.75rem | −0.045em |
| Page title | Cabinet Grotesk | 800 | 2.5–4.6rem | −0.045em |
| Section title | Cabinet Grotesk | 750 | 2.1–3.5rem | −0.04em |
| Card title | Cabinet Grotesk | 600–700 | 1.1–1.4rem | −0.03em |
| Body | Manrope | 400 | 1–1.2rem | 0 |
| Button | Manrope | 600 | 0.92–0.98rem | −0.005em |

Cabinet Grotesk has no italic. For emphasis, use a gradient (`text-gradient-brand` on light, `text-glow-brand` on dark), never `font-style: italic`.

## 4. Spacing, layout and radius

- Container: `container-site` = max 82rem (1312px), 20px gutters on mobile, 32px from 768px.
- Section rhythm: `py-20` (80px) mobile, `py-28` (112px) desktop; dark bands use more (`py-24` to `py-32`).
- Grids: 1 column → 2 at `md` (768px) → 3 at `lg` (1024px). An odd last card on a 2-column grid spans the row.
- Radius: `chip` 8px · `control` 12px (inputs) · `card` 20px · `panel` 28px. Buttons are pills.
- Cards: `bg-field`, hairline border and a soft, cool drop shadow on light; an inset highlight on dark.

## 5. Components

| Component | File | Notes |
|---|---|---|
| Logo / LogoMark | `components/brand/Logo.tsx` | Full logo on light surfaces only |
| Button / ButtonLink | `components/ui/Button.tsx` | `primary` (ink pill), `accent` (aqua/teal pill), `outline`, `ghost` · `md` 44px, `lg` 52px. All variants work inside `.theme-dark` |
| Hero | `components/home/Hero.tsx` | Dark band, three-line headline, 3D eagle, service strip |
| EagleStage / EagleScene | `components/home/eagle/` | See section 6 |
| SectionHeading | `components/ui/SectionHeading.tsx` | Kicker (gradient tick + caps) + H2 + lede + optional action |
| Playbook | `components/home/Playbook.tsx` | Dark reference-builds band with layered interface collages |
| Contact | `components/home/Contact.tsx` | Dark band on the homepage, light on `/contact` |
| CtaBand | `components/shared/CtaBand.tsx` | Dark panel with logo glow at the foot of inner pages |
| PageHeader | `components/shared/PageHeader.tsx` | Light opener with breadcrumb and an eagle watermark |
| Navbar / Footer | `components/layout/` | Light; the header frosts on scroll |

## 6. Motion and 3D

- One curve, `--ease-brand` cubic-bezier(0.22, 1, 0.36, 1). Timing: micro 0.2s, base 0.4s, hero 0.8s; 80ms stagger.
- Hero headline lines rise out of a mask once on load; supporting elements fade up.
- **3D eagle** (`components/home/eagle/`): `EagleStage` server-renders the static eagle mark with a glow. On desktop-class devices with WebGL and no reduced-motion or data-saver preference, it lazy-loads `EagleScene` (`next/dynamic`, `ssr: false`). The scene samples `/icon.svg` into about 9,000 particles in the logo's own colours. They assemble once, drift slightly, move away from the pointer, and the mark leans toward the cursor. Rendering stops when the hero is off screen. Phones, touch-only small screens and reduced-motion visitors keep the static mark and never download three.js (about 243 KB gzipped).
- Section reveals use `Reveal` and stay visible without JavaScript or with reduced motion.

## 7. Accessibility checklist

- Skip link, landmark roles, one H1, ordered heading levels.
- Visible 2px focus ring in the section's `teal` on every interactive element.
- Dropdowns: `aria-expanded`/`aria-controls`, Escape closes and returns focus, closes on outside click.
- Cards use the stretched-link pattern, with one link per card and a focus ring drawn on the card.
- Form: labels on every field, inline errors linked through `aria-describedby`, focus moves to the first invalid field, `role="alert"` for submit errors, and a honeypot instead of a CAPTCHA.
- Decorative SVGs, the eagle canvas and the static eagle are hidden from assistive technology.

## 8. Content rules

- Projects carry an `engagement` label (Product work, Marketing & creative, Website concept, Proposal, Development & launch). Never upgrade it.
- Articles without a publish date show **Coming soon**, not a made-up date.
- Contact channels and the Experience section render only when real data is present (`content/site.ts`, `content/home.ts`).

## Interactive details

Card spotlight and tilt use SpotlightTracker and only track fine pointers with motion enabled. The agent selector keeps the selected state visible with reduced motion.
