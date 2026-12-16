# DESIGN.md — Sakshi Taxi Service

## The one idea: "The Milestone"

Every Punjabi family that has driven the GT Road knows the small white roadside stone
with the painted cap that says **LUDHIANA 0 / CHANDIGARH 100**. It means *you are on the right road
and you are getting closer*. That is exactly the promise of a good local cab service, so the whole
site is built around it:

- **Milestone stone** (rounded top, painted cap, white body, big number) is the signature shape.
  It appears in the logo, on route cards (destination + km), in the stats strip and in the hero.
- **Lane dashes** (short yellow dashes on asphalt) are the divider between big sections and the
  progress line in "How it works".
- **Signage typography**: condensed, bold, uppercase display type, like highway boards.
- **Golden hour + sarson fields**: the hero illustration is an original SVG of a Punjab highway at
  sunset with mustard fields on both sides.

What we deliberately avoid: purple gradients, glassmorphism, centered stock-photo heroes,
three identical feature cards, emoji icons, car clip-art.

Design-tool note: the `ui-ux-pro-max` design-system search returned "Swiss minimal + Inter + mint green".
We kept its rules (map visible, reviews visible, 150–250 ms hover, 4.5:1 contrast, short funnel
to one CTA) and rejected its palette and fonts as too generic for a locally rooted brand.

## Colour tokens (`app/globals.css` → Tailwind `@theme`)

| Token | Hex | Use |
|---|---|---|
| `asphalt` | `#17191E` | Primary text, dark sections, header bar |
| `asphalt-2` | `#23262D` | Cards on dark, borders on dark |
| `asphalt-3` | `#3A3E47` | Muted dark |
| `sarson` | `#F4B400` | Brand yellow: CTA background, milestone caps, lane dashes. **Never as text on light.** |
| `sarson-deep` | `#C98A00` | Hover for yellow buttons, small decorative strokes |
| `sarson-soft` | `#FCEFC7` | Tinted backgrounds, chips |
| `milestone` | `#FFFDF7` | Card surface (the stone's white) |
| `paper` | `#F6F0E2` | Page background (warm, sun-washed) |
| `paper-2` | `#EDE4CF` | Borders, dividers, alt sections |
| `sign` | `#0B6B4B` | Highway-sign green: links, secondary accent, success states (5.7:1 on paper) |
| `sign-soft` | `#DCEFE6` | Success backgrounds |
| `ink-muted` | `#555A63` | Secondary text (6.1:1 on paper) |
| `danger` | `#B3261E` | Form errors (6.4:1 on milestone) |
| `whatsapp` | `#25D366` | Only for WhatsApp buttons, with asphalt text/icon (8.9:1) |

Contrast checks (WCAG, measured): asphalt on paper 15.5:1, ink-muted on paper 6.1:1, sign on milestone 6.4:1,
sign on paper 5.7:1, asphalt on sarson 9.5:1, sarson on asphalt 9.5:1, paper on asphalt 15.5:1,
danger on milestone 6.4:1, asphalt on whatsapp green 8.9:1, `#B9BDC6` (muted on dark) on asphalt 9.3:1.

## Typography (max 2 families via `next/font`)

- **Display: Anek Gurmukhi** (variable, `wdth` 75–125, `wght` 100–800). Latin + **Gurmukhi**, so
  Punjabi taglines (ਸਾਡੀ ਸਵਾਰੀ, ਤੁਹਾਡਾ ਭਰੋਸਾ) render in the same family. Headings use it condensed
  (`font-stretch: 82%`), weight 700–800, uppercase for signage moments, sentence case for long H1s.
  Loaded as two instances: Latin glyphs are preloaded, Gurmukhi glyphs (`:lang(pa)`) load lazily.
- **Body: Figtree** (variable 300–900). Warm, very legible at 16 px, friendly round forms.
- Scale (mobile → desktop): body 16/1.6; small 14; H3 20→22; H2 30→44; H1 38→68; display numbers 44→64.
- Line length capped at ~68ch for paragraphs.

## Spacing, radius, shadow

- 4 px base. Section padding: `py-16` mobile, `py-24` desktop. Container: `max-w-7xl px-4 sm:px-6 lg:px-8`.
- Radius: `rounded-xl` (12px) for inputs/buttons, `rounded-2xl` (16px) cards, milestone tops are
  full semicircles (`rounded-t-full` style via SVG/clip).
- Shadows: one soft "stone" shadow `0 1px 0 #EDE4CF, 0 10px 24px -12px rgb(23 25 30 / 0.25)`.
  No glows, no blur panels.
- Borders: 1px `paper-2` on light, 1px `asphalt-2` on dark.

## Components style notes

- **Buttons**: primary = sarson bg + asphalt text; secondary = asphalt bg + paper text; outline =
  asphalt 1.5px border. Min height 48px (44px+ touch target). Press: `scale(.97)`. Focus: 3px sign-green ring
  with 2px offset (visible on both light and dark).
- **WhatsApp button**: whatsapp green bg + asphalt icon/text; consistent everywhere.
- **Cards**: milestone white on paper, 1px border, stone shadow. Hover: lift 2px.
- **Chips** (trust chips): sarson-soft bg, asphalt text, small icon.
- **Inputs**: 48px tall, milestone bg, 1.5px paper-2 border → asphalt on focus + ring; error = danger
  border + message under the field with icon; label always visible above.
- **Accordion**: native `<details>/<summary>` (keyboard + screen-reader friendly without JS),
  smooth open via `::details-content` + `interpolate-size` where supported.
- **States**: hover, focus-visible, active, disabled (50% opacity, no pointer), error, empty
  (route filter "no match" message with a WhatsApp fallback), loading (not needed, nothing is fetched).

## Motion rules

- GSAP + ScrollTrigger (`components/motion/`, via `useGSAP`) for the signature motion: hero headline
  word-by-word reveal, logo badge roll-in, taxi + speed lines, scroll reveals (`.reveal`, batched and
  staggered), stat counters, parallax (`data-parallax`), lane dashes that roll with scroll
  (`data-lane-scrub`) and the `RoadStrip` where the logo mark drives along the road.
  An inline script sets `html.motion-ok` before first paint so CSS can pre-hide what GSAP reveals;
  if GSAP has not started within 3 s the class is removed, so nothing stays hidden.
- Framer Motion (`LazyMotion` + `domAnimation`) only for: mobile menu drawer, fare-estimator result swap.
- Stat counters: GSAP tween triggered by ScrollTrigger, writes to the text node (no re-renders).
- Only `transform` and `opacity`. 150–400 ms. Ease-out `cubic-bezier(.2,.8,.2,1)` for entrances.
- `prefers-reduced-motion: reduce` → all reveal/counter/drawer motion is disabled or instant.
- Signature moments (all CSS, transform/opacity only, stopped under reduced motion):
  - Hero (GSAP): headline words slide up out of masks, underline draws in, trust chips pop, the
    logo badge rolls in, and in the illustration a taxi with speed lines drives the highway, a slow
    sun pulse, drifting birds and a settling milestone; the art has light scroll parallax.
  - City ticker: a marquee of green route signs (duplicate row is `aria-hidden`, pauses on hover).
  - "How it works": lane dashes that move along the road line.
  - Floating WhatsApp button: soft pulse ring (desktop).
- Mobile: service, fleet and review lists become swipeable snap rails (`.rail`) under 640px;
  the menu drawer component is lazy-loaded on first tap (prefetched on touch/hover).

## Logo concept

`/public/images/logo/` — supplied brand logo.

- **Mark**: a yellow gradient circle with a black italic "S" and three speed lines.
- **Wordmark**: lowercase "sakshi" with an orange map pin over the i, and a yellow "TAXI SERVICE" pill.
- Variants: `sakshi-logo-light.svg` (asphalt wordmark, for light backgrounds / header),
  `sakshi-logo-dark.svg` (original cream wordmark, for dark backgrounds / footer), `sakshi-mark.svg`
  (circle only), plus the original PNGs `sakshi-logo-dark-transparent.png` and `sakshi-logo-dark-bg.png`.
  Favicon `public/icon.svg`, `apple-touch-icon.png`, `favicon.ico`, PWA icons and `og-image.png` are
  derived from the mark/logo by `node scripts/generate-images.mjs`.

## Layout notes

- Header: dark asphalt utility strip (24×7 · phone) above a paper header with logo, nav, "Book a Ride".
- Home hero is **left-aligned, split**: copy + CTAs + trust chips on the left, golden-hour highway
  SVG with a milestone on the right; the quick-booking card overlaps the hero bottom edge.
- Mobile: bottom action bar (Call · WhatsApp · Book), page gets bottom padding so it never covers content.
