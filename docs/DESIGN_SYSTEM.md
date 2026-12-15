# IYANEXT design system

## 1. Direction

Use the eagle logo on white with navy headings. Use the teal-to-blue text accent for AI automation. The homepage pairs a three-line headline with an interactive particle eagle on a light background.

## 2. Colour

The palette is defined in `src/app/globals.css`. Use paper (#071E3B) for headings, mist (#445872) for body text and teal (#007E87) for interactive accents on white. Use white text on navy buttons.

## 3. Typography

Manrope and Newsreader Italic are variable fonts hosted in `src/app/fonts` with their licenses. Next.js registers them in `layout.tsx`.

| Role | Family | Weight | Size | Tracking |
|---|---|---|---|---|
| Hero | Manrope | 730 | 2–5.45rem | −0.067em |
| Hero accent | Manrope | 730 | 1em | −0.067em |
| Section title | Manrope | 600 | 2.1–2.9rem | −0.03em |
| Body | Manrope | 400 | 1–1.25rem | 0 |
| Button | Manrope | 600 | 0.92–0.98rem | −0.005em |

## 4. Spacing, layout and radius

- Container: `container-site` = max 82rem (1312px), 20px gutters on mobile, 32px from 768px.
- Section rhythm: `py-20` (80px) mobile, `py-28` (112px) desktop.
- Grids: 1 column → 2 at `md` (768px) → 3 at `lg` (1024px). When an odd card is left alone on a 2-column grid, it spans the full row.
- Radius scale (bigger surfaces get softer corners, small things stay tight):
  `chip` 8px · `control` 12px (buttons, inputs) · `card` 20px · `panel` 28px (form, services grid).
- Grouped cards (services strip, services grid) share one outline with 1px gaps (`gap-px bg-line`) and no separate shadows.

## 5. Components

| Component | File | Notes |
|---|---|---|
| Logo / LogoMark | `components/brand/Logo.tsx` | Use the transparent iyanext.svg in the header and footer |
| Button / ButtonLink | `components/ui/Button.tsx` | `primary`, `outline`, `ghost` · `md` 44px, `lg` 52px tall (tap-safe) |
| SectionHeading | `components/ui/SectionHeading.tsx` | Kicker + H2 + lede + optional action |
| ServiceIcon | `components/ui/ServiceIcon.tsx` | 6 custom line icons, 24px grid, 1.6 stroke |
| Reveal | `components/ui/Reveal.tsx` | Progressive enhancement scroll reveal |
| Navbar | `components/layout/Navbar.tsx` | Sticky, active-section tracking, ARIA dropdowns, mobile drawer |
| Footer | `components/layout/Footer.tsx` | Year is cached daily (Cache Components) |
| HeroIllustration | `components/illustrations/HeroIllustration.tsx` | Interactive AI agent examples |
| ProjectCover | `components/illustrations/ProjectCover.tsx` | Placeholder art until real screenshots exist |

## 6. Motion

Three headline lines rise into view. The canvas animation stops when settled or offscreen and stays static with reduced motion. The agent floats and blinks unless the visitor requests reduced motion. Section reveals use the shared Reveal component and the brand easing curve.

## 7. Accessibility checklist

- Skip link, landmark roles, one H1, ordered heading levels.
- Visible 2px teal focus ring on every interactive element.
- Dropdowns: `aria-expanded`/`aria-controls`, Escape closes and returns focus, closes on outside click.
- Cards use the stretched-link pattern, with one link per card and a focus ring drawn on the card.
- Form: labels on every field, inline errors linked through `aria-describedby`, focus moves to the first invalid field, `role="alert"` for submit errors, and a honeypot instead of a CAPTCHA.
- Decorative SVGs are `aria-hidden`; the decorative hero canvas is hidden from assistive technology.

## 8. Content rules

- Projects carry an `engagement` label (Product work, Marketing & creative, Website concept, Proposal, Development & launch). Never upgrade it.
- Articles without a publish date show **Coming soon**, not a made-up date.
- Contact channels and the Experience section render only when real data is present (`content/site.ts`, `content/home.ts`).

## Interactive details

The homepage and portfolio use original CSS treatments inspired by [React Bits](https://github.com/DavidHDev/react-bits) DotGrid, GradientText and TiltedCard. The agent gaze, dot highlight and card tilt share SpotlightTracker and only track fine pointers with motion enabled. The agent selector uses the Animate UI ease.out curve and keeps the selected state visible with reduced motion.
