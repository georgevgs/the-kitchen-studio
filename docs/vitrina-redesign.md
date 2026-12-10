# Handoff: Vitrina redesign (shop-window TV at /vitrina/)

Implement the new shop-window design in `src/pages/vitrina/index.astro`. The approved design is a canvas of four
1920×1080 screens. Their source is in `docs/vitrina-design/*.dc.html` (static HTML with inline styles, use it for exact
sizes, colours and copy; the `/_blob/...` image URLs inside it are not reachable, see "Images" below).

Read first: `docs/vitrina.md`, `src/pages/vitrina/index.astro`, `src/lib/signage.ts`, `src/data/vitrina.json`,
`src/lib/qr.ts`, `src/data.ts`, `src/styles/fonts.css`.

## Goal and tone

Premium, quiet, the work speaks for itself. No offers, no "free", no durations or deadlines, no "20+ years", no
call-to-action shouting. Promote the website, Instagram and the Villas Magazine feature.

## What stays exactly as it is

- The manifest + `version.json` poll every 5 min, 24 h safety reload, double-buffered `<img>` crossfade (1.2 s),
  pause on `visibilitychange`, decode retry, `cursor: none`, `noindex`.
- The playlist in `src/data/vitrina.json` (photos, `room`, `caption`, `durationMs`) and the build-time error for a
  missing file.
- Landscape 16:9, fullscreen in Fully Kiosk on a 43" TCL. Size everything in `vh` so it scales to the TV's CSS
  viewport. Conversion: design px ÷ 10.8 = vh (e.g. 56px → 5.185vh). Widths too: use vh, not vw, so the layout keeps
  its proportions.

## The loop

Photos play as today. After every `interstitialEvery` photos, one interstitial scene plays, then photos resume. The
interstitials rotate in order: press → online → process → press …

Add to `src/data/vitrina.json` (and the `VitrinaSettings` interface + manifest):

```json
{
  "defaultDurationMs": 8000,
  "interstitialEvery": 5,
  "sceneDurationMs": 12000,
  "scenes": ["press", "online", "process"],
  "slides": [ ...unchanged... ]
}
```

- `scenes` is the rotation order; removing a name drops that scene. Validate names at build time (unknown name throws,
  like a missing photo). Empty array = photos only.
- Include `interstitialEvery`, `sceneDurationMs` and `scenes` in the version hash so the TV reloads when they change.
- Scenes are rendered server-side as `<section>`s stacked over the photo layer, `hidden` by default, and crossfaded
  (opacity, 1.2 s, same easing as the photos). While a scene shows, the photo timer and ruler pause; the next photo
  is decoded into the back buffer during the scene so it appears without a gap.
- Dev aid: `/vitrina/?scene=press|online|process|photo` freezes on that screen (no timers) so each can be checked in a
  browser. Ignore unknown values.

## Screen 1: photo (`Main.dc.html`)

- Photo: full width, top 79.63vh (860px), `object-fit: cover`, `object-position: center 55%`.
- Band: bottom 20.37vh (220px), background `#151515`, text `#f3f2ee`.
- Ruler along the band's top edge (16px tall): tick marks `#4a4844`, 2px wide every 32px, 10px tall; 1px bottom line
  `#34322f`; fill bar 4px tall, `#f3f2ee`, grows left→right over the photo's `durationMs` (reuse the current Web
  Animations progress logic). Replaces the current `.measure`.
- Band row, vertically centred, padding 0 80px, gap 56px:
  - Logo, 200×100px, white (the current header logo with a white filter, or a white SVG/PNG if one exists).
  - 1px × 112px divider `#4a4844`.
  - Text block (flex 1, min-width 0), gap 10px:
    - Eyebrow, 26px, weight 500, letter-spacing 0.16em, uppercase, `#a9a6a0`: `room` alone, or `` `${room} · ${caption}` ``
      when the slide has a caption. Fades with the photo, as `#room` does now.
    - Headline `h1`, Inter Tight, 56px, 600, line-height 1.05, letter-spacing -0.02em: «Σχεδιάζουμε στα μέτρα σας.»
      (`t("footer.tagline")`).
  - Right block, gap 14px, two rows at 32px weight 500, each with a 34px stroke icon in `#a9a6a0` (globe, Instagram
    glyph; inline SVG copied from the design source): `thekitchenstudio.gr` and `@thekitchenstudiogr`.
- Remove the current left column (QR, phone, hours) entirely.

## Screen 2: press (`Press.dc.html`)

- Background `#ffffff`, text `#151515`.
- Left column at 96px from left and top, 720px wide, 888px tall, flex column:
  - Eyebrow «Στα μέσα», 28px, 500, 0.16em, uppercase, `#5c5a55`.
  - `h1` margin-top 28px, Inter Tight 88px / 600 / line-height 1.02 / -0.03em: «Το έργο μας στο Villas Magazine.»
  - Paragraph margin-top 36px, 34px / 1.4, `#3e3c38`: «Μια κουζίνα μας παρουσιάστηκε στο Villas by ek magazine, με
    αναλυτική παρουσίαση του έργου.»
  - Bottom (margin-top auto), row gap 36px, aligned to bottom: cover image 210×300px, `object-fit: cover`, shadow
    `0 30px 50px -24px rgb(21 21 21 / 0.45)`; next to it «Villas · views + ideas» (30px / 600) and
    «thekitchenstudio.gr» (26px, `#5c5a55`).
- Magazine spread: absolute, right 80px, top 92px, 960×896px, `object-fit: contain`.

## Screen 3: online (`Online.dc.html`)

- Background `#f3f2ee`, text `#151515`. Row: photo 900px wide × full height (`erga-55`, `object-position: 60% center`),
  then content with 96px padding, flex column:
  - Eyebrow «Περισσότερα έργα» (same style as press).
  - `h1` margin-top 24px, Inter Tight 80px / 600 / 1.04 / -0.03em: «Δείτε όλα μας τα έργα online.»
  - Two equal cards, margin-top 64px, gap 32px; each `#ffffff`, padding 36px, radius 6px, flex column gap 6px:
    - QR 220×220px (margin-bottom 24px), modules `#151515`, from `getQrCode()`.
    - Card 1: QR → `https://www.thekitchenstudio.gr/erga/?utm_source=vitrina`; «thekitchenstudio.gr» (30px / 600);
      «Έργα, μελέτες, showroom» (24px, `#5c5a55`).
    - Card 2: QR → `BUSINESS.instagramHref`; «@thekitchenstudiogr»; «Instagram».
  - Bottom (margin-top auto), 28px `#5c5a55`: «Showroom · Γρηγορίου Λαμπράκη 28, Γλυφάδα» (from i18n, not hard-coded).

## Screen 4: process (`Process.dc.html`)

- Background `#151515`, text `#f3f2ee`. Row: photo 720px wide × full height (`erga-57`, `object-position: 30% center`),
  then content with 96px padding, flex column:
  - Eyebrow «Η διαδικασία», 28px, 600, 0.14em, uppercase, `#a9a6a0`.
  - `h1` margin-top 24px, Inter Tight 88px / 600 / 1.02 / -0.03em: «Από τη μελέτη ως την τοποθέτηση.»
  - 3-column grid, margin-top 72px, gap 40px. Each step: padding-top 24px, border-top 4px (`#9aa4ff` on step 1,
    `#4a4844` on 2 and 3), flex column gap 14px:
    - Number, Inter Tight 32px / 700, `#9aa4ff`, tabular: 01, 02, 03.
    - Title 36px / 600 / 1.15. Line 26px / 1.35 `#a9a6a0`.
    - 01 «Επίσκεψη στο showroom» / «Συζητάμε τις ανάγκες σας»
    - 02 «Μελέτη με αυτοψία» / «Βλέπετε τον χώρο σας σε 3D πριν την παραγγελία»
    - 03 «Κατασκευή και τοποθέτηση» / «Από τη δική μας ομάδα»
  - Footer (margin-top auto), padding-top 40px, border-top 1px `#34322f`, space-between, aligned bottom: white logo
    200×100px; right-aligned column gap 8px: «thekitchenstudio.gr» (36px / 600), «@thekitchenstudiogr» (28px,
    `#cfcbc4`), «Γρηγορίου Λαμπράκη 28, Γλυφάδα» (26px, `#a9a6a0`).

## Images

| Use | File |
| --- | --- |
| Photo slides | playlist, unchanged |
| Press spread | `src/assets/images/vitrina/villas-spread.avif` (already added, cropped from the site's Villas collage) |
| Press cover | `src/assets/images/vitrina/villas-cover.avif` (already added) |
| Online | `src/assets/images/erga/erga-55.avif` |
| Process | `src/assets/images/erga/erga-57.avif` |
| Logo | `src/assets/images/the-kitchen-studio-logo-header.avif`, white via filter |

Process every image with `getImage` at the size it is drawn on a 1080p screen (2× not needed, the TV is 1080p CSS),
WebP, quality 80, as `signage.ts` does. Fetch independent images with `Promise.all`.

## Type and colour

- Fonts: `Inter Variable` (body) and `Inter Tight Variable` (headings) from `src/styles/fonts.css`. Greek subsets are
  self-hosted, do not add Google Fonts.
- Colours are the site tokens: ground `#f3f2ee`, ink/night `#151515`, copy `#3e3c38`, quiet `#5c5a55`,
  night-quiet `#a9a6a0`, night-line `#4a4844`, night-line-soft `#34322f`, dark-mode brand `#9aa4ff`.
- Greek copy goes through `src/i18n/el.json` under a new `vitrina` key, except text that already exists there
  (tagline, address).

## House code rules (enforce)

TypeScript with `interface` (no `type` aliases for shapes), no `any`. No ternaries, no optional chaining, no `&&`/`||`
for rendering or defaults; use `if`/`else` and early returns. Yoda comparisons (`'press' === scene`). `const` only,
functional array methods, single quotes in TS, template literals for interpolation. Helpers as arrow functions below
the main logic. The existing `index.astro` script already follows this; keep its shape.

## Docs

Update `docs/vitrina.md`: the loop, the three new settings, the `?scene=` check, and which photos the scenes use.
Update the comment block at the top of `src/lib/signage.ts`.

## Done when

1. `npx astro check` and `npm run build` pass.
2. `npm run preview`, then open `/vitrina/?scene=photo`, `press`, `online`, `process` at a 1920×1080 window and
   compare each against `docs/vitrina-design/*.dc.html` (open those in a browser too; images there won't load, layout
   will). Also check at 1280×720: everything scales, nothing wraps differently.
3. Unfrozen `/vitrina/`: photos crossfade, the ruler fills per photo, a scene appears after every 5 photos and the
   scenes rotate.
4. Both QR codes scan from a phone held at arm's length from the screen.
5. Do not commit or push; leave the changes for review.
