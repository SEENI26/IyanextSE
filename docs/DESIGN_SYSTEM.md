# IYANEX Design System

The visual rules for the IYANEX site, the client portal and the admin dashboard.
Tokens live in `src/app/globals.css` (`@theme`). Change a value there and it updates everywhere.

## 1. Direction

A premium dark technology look (revised 2026-12-09 at the owner's request): teal-black surfaces on the logo's Dark Teal hue, soft pools of logo teal light, film grain, lit cards, Sora headlines over Geist body text, and generous spacing.

- **The memorable element is the hero illustration.** Everything else stays quiet and disciplined.
- **Brand geometry:** angled parallelogram planes (≈ −28° skew) echo the strokes of the logo mark. They appear in the hero, the About band and the article art, always as faint background planes and never as foreground decoration.
- **Honesty is a design rule.** Nothing on the site says or implies more than is true: no invented statistics, logos, testimonials, dates or results.

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `ink-900` | `#050E10` | Footer, deepest bands |
| `ink-800` | `#071315` | **Page background** (plus two teal light pools and grain, set on `body`) |
| `ink-700` | `#0B1C1F` | **Cards**, form panels |
| `ink-600` | `#10272A` | Hover surface, raised elements |
| `brand-900` / `brand-800` | `#003F43` / `#004F50` | Logo Dark/Deep Teal: brand bands and light pools. Only `mist` or `paper` text on these |
| `line` | `#18302F` | Quiet card edges, dividers |
| `line-strong` | `#4D6E72` | Form-field edges (3.2:1 on `ink-700`) |
| `teal` | `#05C7B5` | **Primary**: CTAs, highlights, active nav, focus ring |
| `teal-deep` | `#039D91` | Gradient ends, pressed state |
| `green` | `#72D34B` | **Secondary highlight**, used sparingly (status dot, gradient tails) |
| `paper` | `#FFFFFF` | Headings, primary text on dark |
| `mist` | `#B4C6C7` | **Body copy** (10.6:1 on `ink-800`) |
| `fog` | `#869C9E` | Captions, meta (6.5:1 on `ink-800`) |
| `danger` | `#FF8A7A` | Form errors |
| `warn` | `#F2C66D` | Dashboard warnings |

Rules:
- Teal is reserved for *one* highlighted phrase per headline, primary buttons, links and active states.
- Green never carries text smaller than 16px on `ink-800`.
- Contrast: `mist` on `ink-800` is ≈ 10:1 and `fog` on `ink-800` is ≈ 6:1, so both pass WCAG AA for body text.
- Accent colours come from the official logo (changed 2026-12-09 at the owner's request). `teal` on `ink-800` is 7.3:1, `green` on `ink-800` is 8.2:1, and `ink-900` text on a `teal` button is 8.1:1. `teal-deep` is 4.6:1 on `ink-800`, so keep it for gradients and pressed states, not small text.

## 3. Typography

| Role | Family | Weight | Size (mobile → desktop) | Tracking |
|---|---|---|---|---|
| Display (H1) | Sora | 600 | 2.4rem → 3.9rem, line-height 1.06 | −0.04em |
| Section title (H2) | Sora | 600 | 2.1rem → 2.9rem, lh 1.08 | −0.03em |
| Card title (H3) | Sora | 600 | 1.2–1.3rem | −0.03em |
| Body | Geist | 400 | 1–1.15rem, lh 1.6–1.7 | 0 |
| Small / meta | Geist | 400–500 | 0.8–0.9rem | 0 |
| Button | Geist Medium | 500 | 0.92–0.98rem, sentence case, pill shape | −0.005em |
| Section label (`.kicker`) | Geist Medium | 500 | 0.875rem, sentence case, teal dot | 0 |

- Body line length is capped at roughly 34–36rem (≈ 70 characters).
- Headlines use `text-wrap: balance`; paragraphs use `pretty`.

## 4. Spacing, layout and radius

- Container: `container-site` = max 76rem (1216px), 20px gutters on mobile, 32px from 768px.
- Section rhythm: `py-20` (80px) mobile, `py-28` (112px) desktop.
- Grids: 1 column → 2 at `md` (768px) → 3 at `lg` (1024px). When an odd card is left alone on a 2-column grid, it spans the full row.
- Radius scale (bigger surfaces get softer corners, small things stay tight):
  `chip` 6px · `control` 8px (buttons, inputs) · `card` 14px · `panel` 20px (form, services grid).
- Grouped cards (services strip, services grid) share one outline with 1px gaps (`gap-px bg-line`) and no separate shadows.

## 5. Components

| Component | File | Notes |
|---|---|---|
| Logo / LogoMark | `components/brand/Logo.tsx` | Official vectors in `public/brand/` (unmodified). Navbar uses the `-compact` file (same lockup, tagline removed for small sizes); footer uses the full lockup |
| Button / ButtonLink | `components/ui/Button.tsx` | `primary`, `outline`, `ghost` · `md` 44px, `lg` 52px tall (tap-safe) |
| SectionHeading | `components/ui/SectionHeading.tsx` | Kicker + H2 + lede + optional action |
| ServiceIcon | `components/ui/ServiceIcon.tsx` | 6 custom line icons, 24px grid, 1.6 stroke |
| Reveal | `components/ui/Reveal.tsx` | Progressive enhancement scroll reveal |
| Navbar | `components/layout/Navbar.tsx` | Sticky, active-section tracking, ARIA dropdowns, mobile drawer |
| Footer | `components/layout/Footer.tsx` | Year is cached daily (Cache Components) |
| HeroIllustration | `components/illustrations/HeroIllustration.tsx` | Original SVG with one load sequence |
| ProjectCover | `components/illustrations/ProjectCover.tsx` | Placeholder art until real screenshots exist |

## 6. Motion

- **One orchestrated moment:** the hero illustration load (planes → window → code lines type in → preview → checklist ticks), about 2.5s total.
- Scroll reveals are limited to section headings and the process timeline. Cards do not animate in.
- Hover: cards lift 4px and their border turns teal; service cards draw a teal top edge.
- Easing `--ease-out-quart` (`cubic-bezier(.25,1,.5,1)`).
- `prefers-reduced-motion`: CSS durations are cut to ~0, reveals show immediately, and Framer `MotionConfig reducedMotion="user"` skips transform motion.
- Reveal is progressive enhancement: content is visible without JS, and a 4s failsafe un-hides it if hydration fails.

## 7. Accessibility checklist

- Skip link, landmark roles, one H1, ordered heading levels.
- Visible 2px teal focus ring on every interactive element.
- Dropdowns: `aria-expanded`/`aria-controls`, Escape closes and returns focus, closes on outside click.
- Cards use the stretched-link pattern, with one link per card and a focus ring drawn on the card.
- Form: labels on every field, inline errors linked through `aria-describedby`, focus moves to the first invalid field, `role="alert"` for submit errors, and a honeypot instead of a CAPTCHA.
- Decorative SVGs are `aria-hidden`; the hero illustration has a `<title>`.

## 8. Content rules

- Projects carry an `engagement` label (Product work, Marketing & creative, Website concept, Proposal, Development & launch). Never upgrade it.
- Articles without a publish date show **Coming soon**, not a made-up date.
- Contact channels and the Experience section render only when real data is present (`content/site.ts`, `content/home.ts`).


## Motion graphics (added 2026-12-09)

### Motion language

Set from the iart-ai motion-skills (motion-art-direction and animation-principles) using the "premium tech" personality: calm and precise. Every animation obeys these rules, so reuse them and don't invent new values.

| Property | Choice |
|---|---|
| Easing | One curve: `--ease-brand` = `cubic-bezier(0.22, 1, 0.36, 1)` (`ease-brand` in Tailwind). Loops alone use `linear` |
| Timing scale | micro 0.2s (hovers, press, spotlight) · base 0.4s (cards, support elements) · hero 0.8s (headline, section reveals) · line draw 1.6s |
| Stagger | 80ms everywhere (headline words, card grids) |
| Intensity | travel ≤ 24px, press scale 0.96, no overshoot |
| Hierarchy | One hero per frame. On load, the hero is the headline; the illustration is support and starts after the headline lands |
| Wow moment | Exactly one: the hero headline rising word by word out of a mask |

### Where it runs

| Motion | Where | Values | Reduced motion |
|---|---|---|---|
| Headline word rise (hero tier) | `.word-mask` / `.word-rise` in `Hero.tsx`, `--w` = word index | Each word slides up from behind a clip, 0.8s, 80ms stagger from 0.15s | Opacity fade |
| Hero support | `.hero-in` on badge, lede and buttons (`--d` = delay) | 0.4s, 12px rise; lede at 0.85s, buttons at 0.93s | Opacity fade |
| Hero illustration (support) | `HeroIllustration.tsx` (Framer Motion) | Starts at 0.6s, after the headline begins landing; detail lines from 1.2s, 80ms apart | `MotionConfig reducedMotion="user"` |
| Ambient aurora (texture) | `.aurora` behind the hero | Two blurred teal/green pools, 22s / 28s linear loops | Static |
| Section reveal | `Reveal` (`data-reveal="rise"`) | 0.8s, 20px rise, on scroll into view | Shown instantly |
| Grid cascade | `Reveal as="li"` around service, project and article cards | Each card 80ms after the previous | Shown instantly |
| Pointer spotlight | `data-spotlight` + `SpotlightTracker` | Teal light follows the cursor, fades in 0.2s | Hover-capable pointers only |
| Card lift | Service and project cards | 4px lift, teal edge, 0.4s. Transition lists name `translate` (Tailwind 4 hover lifts use it) | Global reset shortens it |
| Button press | `Button` / `ButtonLink` | Scale 0.96, 0.2s | Kept (feedback, not travel) |

Cards get their depth from `.surface` (also applied automatically to any bordered `rounded-card` / `rounded-panel`): a 3.5% white top wash, a 1px inset highlight and a soft drop shadow.
