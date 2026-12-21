# Pixetil Landing Page Design

This document captures the current structure, design system, Motion choreography, custom interactive SVG illustrations, product-driven simulations, responsive behavior, and verification of the Pixetil landing page as implemented in [`app/page.tsx`](app/page.tsx), [`app/motion.tsx`](app/motion.tsx), [`app/icons.tsx`](app/icons.tsx), [`app/workflow-demos.tsx`](app/workflow-demos.tsx), [`app/layout.tsx`](app/layout.tsx), and [`app/globals.css`](app/globals.css).

## 1. Aesthetic Direction & Technical Footprint

- **Aesthetic:** Restraint-led dark photography software craftsmanship with Apple product-page clarity — full-bleed photography, open whitespace, editorial serif contrast, crisp `1.5px` rounded SVG illustrations, and functional demos grounded in authentic app screenshots.
- **Tech Stack:** Next.js 16 (App Router, Turbopack), React 19, TypeScript, Motion for React (`motion`), `lucide-react`, local `Inter` variable font, `@fontsource/instrument-serif`. No backend routes or external API calls.
- **Metadata (`app/layout.tsx`):**
  - **Title:** `Pixetil — Photo culling and delivery for photographers`
  - **Description:** `Review a shoot, compare frames, match client picks, and export the final set. Pixetil runs offline on Mac and Windows.`
  - **Viewport theme color:** `#101112` (legacy meta; primary canvas is `#0D0E10`).
- **Local Preview & Port:** `http://127.0.0.1:3117` for both `npm run dev` and `npm start`.

---

## 2. Design System

### Color Tokens (`:root` in `app/globals.css`)

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#0D0E10` | Page background, proofing/FAQ bands |
| `--bg-2` | `#141517` | Secondary background (workflow band, dialogs) |
| `--surface` | `#1B1D20` | Elevated surfaces (app window frame, compact interactive simulation bars) |
| `--text` | `#F5F5F4` | Primary text |
| `--text-2` | `#A6A8AD` | Secondary text / body copy |
| `--text-3` | `#92969D` | Muted labels, timestamps, metadata |
| `--accent` | `#A8D9FA` | Primary accent (`Download Pixetil`, italic serif accents, active states, SVG highlights) |
| `--accent-hover` | `#C2E6FF` | Primary accent hover |
| `--border` | `rgba(255, 255, 255, 0.09)` | Subtle hairline borders and dividers |

### Typography

- **Inter Variable** ([`app/fonts/inter.woff2`](app/fonts/inter.woff2)): navigation (`14px`, `500`), body (`16–18px`, `1.6` line height), controls.
- **Instrument Serif Italic** (`@fontsource/instrument-serif`): `<em>` editorial accents inside headings.
- **Scale:**
  - Desktop hero `<h1>`: `clamp(46px, 6vw, 86px)` (`44–52px` on `<= 720px`).
  - Section `<h2>`: `clamp(36px, 4.1vw, 62px)` (`32–44px` on `<= 720px`).
  - Section labels (`.eyebrow`): `11px`, uppercase, `0.12em` letter-spacing.
  - Reduced negative tracking (`-0.028em` hero, `-0.025em` headings, `-0.01em` body).

---

## 3. Global Motion System ([`app/motion.tsx`](app/motion.tsx))

Wrapped in `<MotionConfig reducedMotion="user">` so OS reduced-motion preferences disable transitions automatically.

- **Easing & Timing:** `EASE = [0.22, 1, 0.36, 1]` (`cubic-bezier(0.22, 1, 0.36, 1)`); `hover: 180ms`, `button: 220ms`, `reveal: 560ms`, `photo: 700ms`, `svg: 850ms`, `stagger: 80ms`.
- **Primitives:**
  - `Reveal`: viewport-once upward fade (`y: 18 → 0`).
  - `StaggerGroup` / `StaggerItem`: staggered section/column reveals (`100ms` on Feature Highlights).
  - `SectionLabel`: `11px` label prefixed by an SVG line drawn horizontally (`pathLength: 0 → 1`).
  - `AnimatedIcon`: plays an SVG sequence once on viewport entry and replays on hover or keyboard focus (`tabIndex={0}` on Feature items).
  - `PixetilMark`: inline pearl/silver `P` mark (`useId()` unique gradients/clip) with subtle mount reveal and diagonal hover glint sheen.

---

## 4. Page Sections & Interactions

### 01. Navigation
- Transparent over the hero; transitions into compact `64px` translucent dark bar (`rgba(13, 14, 16, 0.9)`, `backdrop-filter: blur(18px)`, `1px solid var(--border)`) on scroll.
- `IntersectionObserver` highlights the active section with a shared-element `layoutId="nav-underline"` accent line.
- `Download` button gently translates its downward arrow (`+2.5px`) on hover.
- Mobile drawer opens via `AnimatePresence` with smooth opacity and height transitions (`Escape` closes and restores focus).

### 02. Hero (`#overview`)
- Full-bleed `100svh` layout with immediate image paint (`fetchPriority="high"` on slide `0`).
- Initial entrance (~`900ms`): photo scale `1.035 → 1`, drawn SVG eyebrow line, line-by-line headline reveal (`18px` upward motion, italic `worth keeping.` staggered after), sequential description and CTAs, staggered filmstrip entrance.
- Subtle scroll parallax (`22px` max via `useScroll`/`useTransform`, desktop only).
- **Interactive Filmstrip:**
  - Autoplays every `6s` with a `700ms` crossfade and an animated SVG rounded-rect progress stroke around the active thumbnail.
  - Updates `IMG_{id}.JPG`, frame counter (`01 / 07`), and real image metadata (`Portrait · 1280×1920` / `Landscape · 1280×853`).
  - Pauses on manual interaction, hover, focus, off-screen state, or reduced motion; includes an accessible **Pause / Play** button (`aria-pressed`, `44px` touch target).
  - Preloads adjacent slides (`next`/`prev`); supports thumbnail click, prev/next buttons, keyboard arrows/`P`/`0–5`, and horizontal mobile swipe.
  - **Star rating demo:** Hovering previews stars with subtle scale and fill; clicking assigns or clears a temporary in-memory rating.

### 03. Workflow (`#workflow`)
- Headline: `From a full card to` *`the final cut.`*
- Desktop: left workflow steps advance naturally via `IntersectionObserver` while the right preview stays sticky (`top: 96px`). Manual clicks respect a `1.4s` scroll-sync guard so scroll never immediately overrides manual choice.
- Mobile (`<= 890px`): compact 4-column horizontal step selector above the preview; sticky scrolling disabled.
- Active step indicator glides via `layoutId="workflow-active-bar"`.
- Authentic unmodified screenshots (`library.webp`, `compare.webp`, `selection.webp`, `export.webp`) crossfade over `380ms` using a single `<img>` over a `backgroundImage` underlay to avoid dark flashes.
- Custom animated `1.5px`-stroke step icons (`OrganizeIcon`, `CompareIcon`, `SelectIcon`, `ExportIcon`) stay visibly outlined when inactive and replay animations on selection/hover.
- Compact, explicitly labeled **`Interactive simulation`** bars beneath the screenshot ([`app/workflow-demos.tsx`](app/workflow-demos.tsx)):
  - **Organize:** Event filter pills (`All photos`, `Details`, `Ceremony`, `Portraits`, `Reception`) animating real thumbnails.
  - **Compare:** Draggable split slider comparing `IMG_1042` vs `IMG_1047` with a `2× Zoom` / `1× Fit` linked zoom toggle.
  - **Select:** 3 sample cards with interactive **Pick**, **Fav**, and **Reject** toggles updating live counts.
  - **Export:** Preset selector (`Web · 2048px`, `Social · 4:5`, `Print · Full`) and simulated export progress ring resolving to a checkmark (`5 files ready`).

### 04. Client Proofing (`#features`)
- Headline: `See what` *`they love.`*
- Subtle desktop parallax (`±12px`) on `1046.webp` background (`max-width: none; width: 112%` to avoid edge gaps); `mobile.webp` phone reveals once with `18px` upward movement and remains stable.
- 3 interactive heart buttons anchored via static `.proof-heart-anchor` wrappers so Motion's spring scale stays centered over the gallery hearts. Tapping updates the selected count, displays a subtle `Saved` indicator, updates the desktop handoff readout, and replays `ProofHandoffSvg` (compact curved path `Phone → Approved → Desktop` with a travelling dot and checkmark).

### 05. Feature Highlights
- Minimal open 3-column layout with **no heavy cards or large boxes**, subtle animated hover underline under headings, and `44px` custom `1.5px`-stroke inline SVG illustrations (`100ms` stagger, replay on hover or keyboard focus):
  1. `DuplicatesIcon`: offset frames align, keeper highlights with checkmark, copy softens.
  2. `ClientListIcon`: 3 thumbnail + filename lines scanned downward by an accent line with animated checkmarks.
  3. `OriginalsIcon`: stationary original photo framed by a drawn shield, closing lock shackle, and outward dashed copy.

### 06. FAQ (`#faq`)
- Headline: `Good to` *`know.`* with animated SVG label line.
- Single-open controlled native `<details>` accordion (`openIndex: number | null`): `FaqPlusIcon` stroke morph (`+` → `−`), smooth `::details-content` height transition, `4px` upward text fade-in, soft active question highlight, and expanding top accent hairline.

### 07. Final CTA & Footer
- Headline: `Ready for your` *`next shoot?`* over richer `1044.webp` with controlled charcoal gradient (`#0D0E10` top/bottom edges keeping the couple visible) and subtle desktop scroll movement.
- `Download Pixetil` button pairs with `ShutterSvg` whose 6 radial blades (wrapped in outer `<g transform="rotate(...)">` groups) gently close and reopen on hover.
- Platform line: `Available for macOS and Windows.`
- Minimal footer with hover-glint `PixetilMark`, refined underline transition, and `Back to top` arrow translating upward `3px` on hover.

### Dialogs
- Product Tour (`kind="tour"`): full-screen screenshot zoom (`ZoomIn`/`ZoomOut`), keyboard arrow navigation, final-step Download transition.
- Downloads (`kind="downloads"`): `PixetilMark`, Version `1.1.0`, 3 direct download links (`Pixetil-1.1.0-arm64.zip` 152 MB, `Pixetil-Setup-1.1.0-x64.exe` 147 MB, `Pixetil-Portable-1.1.0-x64.exe` 127 MB), and Mac signing / Windows earlier-interface note.

---

## 5. Verification

- `npm run typecheck` and `npm run build` compile cleanly.
- `SCREENSHOTS=previews npm test` (`scripts/smoke.mjs`) passes all 9 viewports (`1440×900` to `320×670`), filmstrip/rating/pick checks, Product Tour zoom/navigation, download `HEAD`/`Content-Length` checks, mobile menu, workflow step switching, FAQ disclosure, and back-to-top scrolling.
- Playwright interactive verification confirms unique SVG IDs, autoplay pause/play, all 4 workflow simulations, live proofing heart toggle + handoff, single-open FAQ enforcement, shutter hover, and zero console errors/warnings.
