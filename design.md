# Pixetil Landing Page Design

This document captures the current structure, visual system, copy, interactive SVG micro-mechanics, subtle scroll effects, responsive behavior, and user flow of the Pixetil landing page as implemented in [`app/page.tsx`](app/page.tsx), [`app/optical.tsx`](app/optical.tsx), [`app/layout.tsx`](app/layout.tsx), and [`app/globals.css`](app/globals.css).

## 1. Aesthetic Direction & Technical Footprint

- **Aesthetic:** *Precision optical instrument* (Leica / Capture One) — monochrome graphite surfaces, warm silver editorial serif accents, crisp `#f5f5f4` primary CTAs, strict `--ice` (`#a3d9ff`) reserved for active optical states, technical monospace readouts, top-lit `1px` specular edges, static 35mm film grain, and restrained optical SVG interactions.
- **Type:** Single-page marketing and interactive preview site built with Next.js 16, React 19, and TypeScript (`"use client"` in `app/page.tsx` and `app/optical.tsx`). No backend routes or external API calls.
- **Metadata (`app/layout.tsx`):**
  - **Title:** `Pixetil — Photo culling and delivery for photographers`
  - **Description:** `Review a shoot, compare frames, match client picks, and export the final set. Pixetil runs offline on Mac and Windows.`
  - **Language & theme color:** `<html lang="en">`, `viewport.themeColor = "#101112"`
- **Brand Assets:** Inline `BrandMark` SVG (`64×64` viewBox using `useId()` for unique gradient/clip IDs) with pearl and silver gradients plus hover glint sheen; [`public/mark.svg`](public/mark.svg) and [`app/icon.png`](app/icon.png).
- **Local Preview & Port:** `http://127.0.0.1:3117` for both `npm run dev` and `npm start`.

---

## 2. Visual System & Tokens

### Color Discipline (`:root`, `color-scheme: dark`)

| Token / Role | Value | Usage |
| --- | --- | --- |
| `--canvas` | `#101112` | Primary page background, primary CTA ink, selection ink, phone interior |
| `--surface` | `#141618` | Bento cards, app frame container |
| `--recess` | `#0d0f11` | Recessed bento micro-graphic chambers |
| `--paper` | `#f5f5f4` | Primary text and primary CTA background (`#ffffff` hover) |
| `--silver` | `#d4d7dc` | Editorial `<em>` serif heading accents, secondary technical labels, footer back-to-top link |
| `--muted` | `#a9adb2` | Body copy, eyebrows, FAQ `+` / `−` icon, app title bar path |
| `--dim` | `#7c828a` | Shortcut hints, inactive step indices, app mode tag, path metadata |
| `--ice` | `#a3d9ff` | **Strictly active optical states:** active nav underline, scroll vernier progress, selected filmstrip frame ring, active pick flag & arc, HUD pick/star accents, gliding workflow progress rail, optical scanline, loupe crosshair & `2.0×` readout, proofing sync conduit / heart burst / toast check, `98% match` ring, matched client checks, FAQ open dial, back-to-top ring, focus rings |
| `--specular` / `--specular-top` | `rgba(255,255,255,0.08)` / `rgba(255,255,255,0.22)` | Directional `1px` top-lit specular borders across frames, dialogs, bento cards, proofing container, HUD pills, and zoom viewport |
| `--line` | `rgba(255,255,255,0.12)` | Hairline dividers for header, workflow rows, features band, FAQ rows, and download rows |
| Warning accent | `#e5c07b` | Unmatched `?` ring indicator inside the client-list bento tile |

### Typography

- **Primary Sans:** Local variable `Inter` ([`app/fonts/inter.woff2`](app/fonts/inter.woff2), `100 900`, CSS var `--inter`, `display: swap`), base `400 16px/1.5`, `letter-spacing: -0.015em`.
- **Editorial Accent:** `@fontsource/instrument-serif` Latin 400 Italic (`font: italic 400 1.13em/0.96 "Instrument Serif", Georgia, serif`, color `--silver`) on `<em>` inside headings.
- **Technical Monospace:** `@fontsource/jetbrains-mono` Latin `400` and `500` (`--mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`) with `tabular-nums` for eyebrows, filenames, counters, HUD badges, `<kbd>` keycaps, step indices, title bar paths, loupe readouts, proofing toast, bento micro-graphics, FAQ open dial, closing metadata, and Downloads modal specs.

### Materiality, Scroll Controller & Motion

- **Micro-Grain Overlay:** Static inline SVG `<feTurbulence>` (`fractalNoise`, `baseFrequency="0.82"`, `numOctaves="3"`) on `body::after` (`position: fixed; inset: 0; z-index: 50; opacity: 0.028; pointer-events: none`).
- **Scroll Controller (`useOpticalScroll` in `app/optical.tsx`):** Single passive `requestAnimationFrame`-throttled scroll listener writing CSS custom properties directly on `:root` (zero React re-renders during scroll):
  - `--scroll-progress` (`0..1`): Drives the GPU-composited header `scaleX` `.scroll-vernier` hairline and the footer `Back to top` circular ring (`strokeDasharray: 87.9646`).
  - `--hero-scroll` (`0..1`): Subtle parallax drift (`+54px`, `scale 1 → 1.03`) on `.hero-art img` and gentle fade (`1 → 0.25`) on `.viewfinder`.
  - `--proof-scroll` (`-1..1`): Opposing multi-plane depth on `.proof-bg` (`-18px`) vs `.phone` (`+12px`).
  - `--end-scroll` (`0..1`): Horizon settle (`scale 1.06 → 1.0`) and subtle parallax on `.end img` and `.end-inner`.
- **Scroll Reveals (`useReveal`):** One-shot `IntersectionObserver` (`threshold: 0.14`) marking `[data-reveal]` sections and bento cards `[data-in="true"]` (staggered `0.08s` / `0.16s` delays on bento tiles) to trigger fade/translate entrances and SVG stroke-draw sequences. Immediately visible under `prefers-reduced-motion: reduce`.
- **Reduced Motion:** Full `@media (prefers-reduced-motion: reduce)` override disables transitions, animations, parallax transforms, and keeps reveal blocks visible with finished strokes.

---

## 3. Page Architecture & Flow

```mermaid
flowchart TD
    Skip["Skip link (#workflow)"] --> Header["Fixed Header + SVG Scroll Vernier + Glint Mark"]
    Header --> Hero["#overview — Viewfinder SVG, Reticle, HUD & Filmstrip"]
    Hero --> Workflow["#workflow — Tick Rail, Scanline & Loupe Dial"]
    Workflow --> Features["#features — Sync Conduit SVG, Heart Burst & Bento SVGs"]
    Features --> FAQ["#faq — Sticky Progress Dial & Morphing + / −"]
    FAQ --> EndCTA["Closing CTA (.end) + Horizon Arcs & Scroll Settle"]
    EndCTA --> Footer["Diamond Divider SVG + Footer + Top Dial SVG"]

    Hero -- "Download Pixetil" --> DownloadsModal["Downloads Dialog"]
    Hero -- "Take a tour" --> TourModal["Product Tour Dialog (Step 1)"]
    Header -- "Download" --> DownloadsModal
    Workflow -- "View full screen / App frame" --> TourModal
    EndCTA -- "Download Pixetil" --> DownloadsModal
    TourModal -- "Final step Download CTA" --> DownloadsModal
```

```mermaid
stateDiagram-v2
    [*] --> Idle: mode = null
    Idle --> Downloads: Any "Download" button
    Idle --> Tour: "Take a tour" (step 0) / "View full screen" / app frame (current step)

    state Tour {
        [*] --> FitView: zoom = false (reset on step change)
        FitView --> ZoomedView: Toggle zoom button
        ZoomedView --> FitView: Toggle zoom button
        FitView --> FitView: ArrowLeft / ArrowRight / Prev / Next (wraps mod 4)
    }

    Tour --> Downloads: Step 4 "Download" button
    Tour --> Idle: Close button / Escape / Backdrop click
    Downloads --> Idle: Close button / Escape / Backdrop click
```

---

## 4. Section-by-Section Details & SVG Interactions

### Header & Brand Mark
- `BrandMark`: Inline pearl/silver `P` SVG using `useId()` with a diagonal specular glint rect sweeping across the clipped mark on hover.
- Fixed `.header` (`88px` → `70px` `.solid` when `scrollY > 40` or menu open), 4 scroll-spy links (`--ice` underline), specular `Download` pill, and mobile drawer toggle (`<= 720px`).
- **SVG Scroll Vernier (`.scroll-vernier`):** `1.5px` `--ice` hairline along the bottom edge of `.header.solid`, scaled smoothly via `transform: scaleX(var(--scroll-progress))`.

### 1. Hero / Overview (`#overview`)
- **`HeroViewfinderSvg`:** Four `10×10` inline SVG L-shaped corner brackets that lock inward on each slide change, a right-edge calibrated vertical focus ruler with a gliding `--ice` dot, a bottom horizontal vernier scale tracking index `0..6`, and a transient `88×88` focus-lock reticle ring pulse triggered on slide switch, pick, or rating.
- **Darkroom HUD Flash (`.hero-hud`):** `450ms` pill positioned clear of the portrait face and bottom vernier (`padding-bottom: 48px`): `FLAGGED · PICK`, `PICK CLEARED`, 5 stars + `{n} / 5`, or `RATING CLEARED`.
- **CTA Controls:** `#f5f5f4` `Download Pixetil` button and `Take a tour` play button surrounded by `TourApertureRing` (dashed SVG ring rotating `60deg` in `--ice` on hover).
- **Shortcut Hint (`.hero-hint`):** Physical `1px` `<kbd>` keycaps (`P` to pick · `1–5` to rate · `←` `→` to scrub), fading out after first interaction.
- **Interactive Filmstrip (`.film`):** Pick flag button wrapped in `FlagArcSvg` (circular `--ice` SVG stroke arc drawing smoothly when picked), monospace `IMG_{id}.JPG`, 1–5 star buttons, 7-thumbnail strip, `01 / 07` counter, prev/next buttons, swipe support, and scoped keyboard shortcuts (`ArrowLeft`/`ArrowRight`, `P`, `0–5`).

### 2. Workflow (`#workflow`)
- **Left Accordion (`.steps`):** Monospace indices (`01`–`04`, `aria-hidden="true"`), vertical `WorkflowRailTicks` ruler SVG, and gliding `2px` `--ice` progress bar synced via `ResizeObserver`.
- **App Frame (`.app-shot`):** Recessed `28px` `#0d0e10` title bar (`~/Shoots/Elopement_2026` + mode label) over the `2180 / 1317` stage.
- **`StageScanSvg`:** Brief `0.56s` vertical `--ice` optical scanline sweep replayed when switching workflow steps.
- **Step 2 (`Compare`) Optical Loupe:** `172px` circular `2.0×` cursor-tracking magnifier fitted with `LoupeDialSvg` — 36 radial degree ticks rotating subtly with horizontal cursor position, concentric inner ring, and hairline `--ice` crosshair.

### 3. Features (`#features`)
- **Interactive Client Proofing (`.proof`):** `1046.webp` backdrop with opposing `--proof-scroll` depth behind `mobile.webp` containing 3 interactive heart buttons (`#0001` `IMG_1042.JPG`, `#0002` `IMG_1043.JPG`, `#0003` `IMG_1046.JPG` pulsing softly until tapped).
  - Tapping a heart triggers `HeartBurstSvg` (6-tick radial `--ice` burst when favourited), **`ProofSyncSvg`** (curved cubic-bezier SVG optical conduit drawing straight from the tapped heart to the toast pill), and the frosted-glass toast (`Client favourited IMG_1046.JPG · Synced`).
- **3 Interactive Bento Tiles (`.tools`):** `#141618` cards with directional `1px` specular borders and recessed `#0d0f11` SVG chambers:
  1. **`DuplicatesVisual`:** Overlapping `1049-sm.webp` mini-frames with hover fan-out, laser scanline sweep, optical caliper arrow, and circular `98%` SVG arc gauge (click or hover replays scan).
  2. **`ClientListVisual`:** 3-row monospace list (`IMG_1049.JPG`, `IMG_1044.JPG`, `IMG_1088.JPG`) with stroke-drawn SVG checkmarks; clicking `IMG_1088.JPG ?` resolves it interactively into a matched `--ice` check (click again to reopen).
  3. **`OriginalsVisual`:** Read-only path badge (`Macintosh HD / Shoots / RAW — Untouched`) with clickable/hoverable `lock-svg` shackle snap, `VERIFIED · READ-ONLY SIDECAR` label toggle, and animated SVG integrity trace.

### 4. FAQ (`#faq`)
- Sticky left column (`.faq-intro`, `position: sticky; top: 120px`, static at `<= 890px`) displaying **`FaqDialSvg`** — a live circular SVG ring and `0X / 06 OPEN` readout synced to expanded `<details>` items.
- Right rows brighten their top hairline and nudge `.faq-q` `4px` right on hover; inline `FaqPlusSvg` smoothly collapses its vertical bar and rotates `180deg` into a horizontal `--ice` `−` on open.

### 5. Closing CTA (`.end`) & Footer
- **Closing Banner (`.end`):** `1044.webp` (`object-position: 50% 92%`) with extended horizon-melt scrim (`#101112 0% → rgba(16,17,18,0.4) 45% → rgba(16,17,18,0.68) 76% → rgba(16,17,18,0.94) 100%`), subtle `--end-scroll` image settle, **`EndHorizonSvg`** concentric optical arcs & horizon cross-ticks drawn on scroll reveal, `#f5f5f4` `Download Pixetil` button with hover halo ring, and monospace caption (`v1.1.0 · Apple Silicon & Windows 64-bit · 100% Offline`).
- **Footer:** **`FooterDividerSvg`** (flex hairline lines flanking a non-distorting center diamond drawn outward on reveal), `Brand`, tagline, and `Back to top` wrapped in **`TopDialSvg`** (circular `--scroll-progress` SVG ring + centered `ChevronUp` lifting on hover).

---

## 5. Dialogs

- Shared native `<dialog>` wrapper (`#17191b`, directional `1px` specular border, blurred dark backdrop, Escape / backdrop-click / Close dismissal).
- **Product Tour (`kind="tour"`):** `01 / 04` monospace counter, recessed `28px` title bar inside `TourImage` (zoom button `ZoomIn` / `ZoomOut` expands `.app-shot` to `max(1100px, 160%)`), keyboard `ArrowLeft` / `ArrowRight` wrapping, final-step `#f5f5f4` `Download` button.
- **Downloads (`kind="downloads"`):** Inline `BrandMark` (`44px`), `v1.1.0` monospace specs, 3 direct download links (`Pixetil-1.1.0-arm64.zip` 152 MB, `Pixetil-Setup-1.1.0-x64.exe` 147 MB, `Pixetil-Portable-1.1.0-x64.exe` 127 MB), and Mac ad hoc signing / Windows earlier-interface note.

---

## 6. Responsive Breakpoints & Verification

- **`>= 1850px`:** Caps `.hero-art` at `2300px` centered with right-edge fade mask.
- **`<= 1100px` / `<= 890px`:** Tighter spacing; filmstrip becomes 2 rows; workflow, bento, and FAQ collapse single-column (`.faq-intro` resets to static); phone widens to `53%`.
- **`<= 720px`:** Mobile drawer nav, vertical top-photo hero, `.vf-scale` and `.vf-vernier` hidden so the `210px` mobile viewfinder stays clean, near-square thumbnails, `.loupe-hint` hidden, footer wraps tagline.
- **`<= 600px` / `<= 385px`:** Smaller zoom control, hides `.app-mode` title bar label, wraps `.proofing-toast`, hides hero `.count`, wraps `.dup-visual`.
- **Verification:** `npm run typecheck` and `npm run build` pass cleanly; `SCREENSHOTS=previews npm test` passes all 9 viewports (`1440×900` to `320×670`), interaction checks, and download `HEAD`/`Content-Length` checks; interactive Playwright checks verify unique SVG IDs, scroll CSS vars, zero bento overflow at `1024px`, viewfinder reticle/ruler/vernier, `2.0×` loupe dial, sync conduit + toast, bento tile interactions, FAQ `−` morph + live dial, horizon arcs, `scroll-vernier` full-width scaleX progress, and centered `Back to top` dial arrow with zero console errors/warnings.
