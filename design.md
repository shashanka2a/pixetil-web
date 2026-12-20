# Pixetil Landing Page Design

This document captures the current structure, visual system, copy, interactions, responsive behavior, and user flow of the Pixetil landing page as implemented in [`app/page.tsx`](app/page.tsx), [`app/layout.tsx`](app/layout.tsx), and [`app/globals.css`](app/globals.css).

## 1. Aesthetic Direction & Technical Footprint

- **Aesthetic:** *Precision optical instrument* (Leica / Capture One) — monochrome graphite surfaces, warm silver editorial serif accents, crisp `#f5f5f4` primary CTAs, strict `--ice` (`#a3d9ff`) reserved for active optical states, technical monospace readouts, top-lit `1px` specular edges, and subtle static 35mm film grain.
- **Type:** Single-page marketing and interactive preview site built with Next.js 16, React 19, and TypeScript (`"use client"` in `app/page.tsx`). No backend routes or external API calls.
- **Metadata (`app/layout.tsx`):**
  - **Title:** `Pixetil — Photo culling and delivery for photographers`
  - **Description:** `Review a shoot, compare frames, match client picks, and export the final set. Pixetil runs offline on Mac and Windows.`
  - **Language & theme color:** `<html lang="en">`, `viewport.themeColor = "#101112"`
- **Brand Assets:**
  - [`public/mark.svg`](public/mark.svg): Geometric `P` mark (`64×64` viewBox) with pearl and silver linear gradients.
  - [`app/icon.png`](app/icon.png): App favicon / icon.
- **Next.js Config (`next.config.ts`):** `devIndicators: false`, `poweredByHeader: false`, `turbopack.root = process.cwd()`.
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
| `--muted` | `#a9adb2` | Body copy, eyebrows, FAQ `+` icon, app title bar path |
| `--dim` | `#7c828a` | Shortcut hints, inactive step indices, app mode tag, path metadata |
| `--ice` | `#a3d9ff` | **Strictly active optical states:** active nav underline, selected filmstrip frame ring, active pick flag, HUD pick/star accents, gliding workflow progress rail & active step icon/index, loupe crosshair & `2.0×` readout, synced proofing check, `98% match` pill, matched client list checks, focus rings |
| `--specular` / `--specular-top` | `rgba(255,255,255,0.08)` / `rgba(255,255,255,0.22)` | Directional `1px` top-lit specular borders on app frames, dialogs, bento cards, proofing container, HUD pills, and zoom viewport |
| `--line` | `rgba(255,255,255,0.12)` | Hairline dividers for header, workflow rows, features band, FAQ rows, and download rows |
| Warning accent | `#e5c07b` | Unmatched `?` indicator inside the client-list bento tile |

### Typography

- **Primary Sans:** Local variable `Inter` ([`app/fonts/inter.woff2`](app/fonts/inter.woff2), `100 900`, CSS var `--inter`, `display: swap`), base `400 16px/1.5`, `letter-spacing: -0.015em`.
- **Editorial Accent:** `@fontsource/instrument-serif` Latin 400 Italic (`font: italic 400 1.13em/0.96 "Instrument Serif", Georgia, serif`, color `--silver`) on `<em>` inside headings.
- **Technical Monospace:** `@fontsource/jetbrains-mono` Latin `400` and `500` (`--mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`) with `tabular-nums` for:
  - Eyebrows (`10.5px`, uppercase, `0.16em` tracking, muted silver)
  - Filenames (`IMG_1049.JPG`), counters (`01 / 07`, `01 / 04`)
  - Hero HUD badge (`FLAGGED · PICK`, `PICK CLEARED`, `n / 5`, `RATING CLEARED`)
  - Physical `1px` `<kbd>` keycaps (`P`, `1–5`, `←`, `→`) and shortcut hint
  - Workflow step indices (`01`–`04`), `View full screen` action, recessed app title bar (`~/Shoots/Elopement_2026` + mode label), loupe readout (`2.0×`)
  - Proofing live-sync hint and frosted-glass toast pill (`Client favourited IMG_1046.JPG · Synced`)
  - Bento micro-graphic labels (`98% match`, client list rows, `Macintosh HD / Shoots / RAW — Untouched`, `READ-ONLY · LOCAL SIDECAR`)
  - Closing CTA sub-caption (`v1.1.0 · Apple Silicon & Windows 64-bit · 100% Offline`)
  - Downloads modal version (`v1.1.0`) and build metadata lines

### Materiality & Motion

- **Micro-Grain Overlay:** Static inline SVG `<feTurbulence>` (`fractalNoise`, `baseFrequency="0.82"`, `numOctaves="3"`) applied via `body::after` (`position: fixed; inset: 0; z-index: 50; opacity: 0.028; pointer-events: none`) to eliminate dark gradient banding and evoke 35mm film grain.
- **Directional `1px` Specular Borders:** `border: 1px solid var(--specular); border-top-color: var(--specular-top);` plus `inset 0 1px 0 rgba(255,255,255,0.06–0.14)` highlights across machined dark surfaces.
- **Container (`.wrap`):** `calc(100% - 2 * var(--edge))`, `max-width: 1512px`, `--edge: clamp(28px, 6.25vw, 132px)`.
- **Motion:** Hero cross-fade `0.65s`, HUD flash `450ms`, gliding progress rail `0.34s cubic-bezier(0.22, 1, 0.36, 1)`, toast slide-in `0.28s`, FAQ hover `0.22s`, screenshot/dialog fade `0.38s` / `0.22s`, and full `@media (prefers-reduced-motion: reduce)` override.

---

## 3. Page Architecture & Flow

```mermaid
flowchart TD
    Skip["Skip link (#workflow)"] --> Header["Fixed Header (#main-nav)"]
    Header --> Hero["#overview — Hero, Viewfinder HUD & Filmstrip"]
    Hero --> Workflow["#workflow — Progress Rail, Title Bar & Compare Loupe"]
    Workflow --> Features["#features — Interactive Proofing Phone + Bento Tiles"]
    Features --> FAQ["#faq — Sticky Header & 6-Item Accordion"]
    FAQ --> EndCTA["Closing CTA Banner (.end) + Horizon Melt"]
    EndCTA --> Footer["Footer + Back to top (#overview)"]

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

## 4. Section-by-Section Details

### Skip Link & Fixed Header

- **Skip Link:** Off-screen `top: -100px`, revealed on focus (`z-index: 60`).
- **Header (`.header`):** Fixed, switches to `.solid` (`rgba(16, 17, 18, 0.92)`, `blur(22px)`, height `70px`) when `scrollY > 40` or menu is open.
- **Controls:** `Brand`, 4 anchor links (`Overview`, `Workflow`, `Features`, `FAQ`) with scroll-spy `aria-current="location"` (`--ice` `1.5px` underline), specular-bordered `Download` pill, and mobile menu toggle (`<= 720px`).

### 1. Hero / Overview (`#overview`)

Full-bleed dark showcase (`min-height: clamp(730px, 100svh, 1100px)`) doubling as a working culling preview.

- **Viewfinder Overlay (`.viewfinder`):** Four `8px × 8px` `1px` hairline corner brackets (`rgba(255,255,255,0.56)` with subtle `1px` dark drop-shadow) framing the active photograph (`top: calc(var(--nav) + 34px); right: var(--edge); bottom: 152px; left: 46%` on desktop).
- **Darkroom HUD Flash (`.hero-hud`):** Triggered on any pick toggle or star rating change; flashes for `450ms` (remounted via monotonic key, unmounted at `480ms`) inside the lower viewfinder zone:
  - Picked: `FLAGGED · PICK` (`--ice` icon & specular tint)
  - Unpicked: `PICK CLEARED`
  - Rated `1–5`: 5 stars (lit in `--ice`) + `{n} / 5`
  - Cleared (`0`): `RATING CLEARED`
- **Intro Copy Block:** Eyebrow `Photo culling & delivery`, `<h1>` `Find the frames` / `<em>worth keeping.</em>`, lead copy, `#f5f5f4` primary `Download Pixetil` CTA (`#101112` ink), and `Take a tour` play link.
- **Shortcut Hint (`.hero-hint`):** Muted monospace strip directly below `.hero-actions` with physical `1px` top-lit `<kbd>` keycaps (`P` to pick · `1–5` to rate · `←` `→` to scrub). Fades out (`opacity: 0`) after the user's first hero interaction.
- **Interactive Filmstrip (`.film`):** Pick flag toggle (`P`), monospace `IMG_{id}.JPG` (`aria-live="polite"`), 1–5 star buttons (`0–5` keys; clicking active star clears to `0`), 7-thumbnail strip (selected frame ringed in `2px solid var(--ice)`), monospace counter (`01 / 07`), and prev/next buttons. Touch swipe (`|dx| > 55 && |dx| > 2 * |dy|`). Keyboard shortcuts run when no dialog is open, no modifier key is pressed, and hero bottom >= `innerHeight / 2`.

| # | ID | Alt Text | Desktop `y` / `w` | Initial Stars | Initial Pick |
| --- | --- | --- | --- | --- | --- |
| 1 | `1049` | Bride looking through layers of tulle | `54%` / `73%` | `5` | `true` |
| 2 | `1044` | Newlyweds walking across a sunlit ridge | `95%` / `82%` | `4` | `false` |
| 3 | `1048` | A bouquet in a shaft of afternoon light | `51%` / `73%` | `0` | `false` |
| 4 | `1047` | A couple walking toward the sunset | `56%` / `66%` | `5` | `true` |
| 5 | `1053` | A quiet moment among the redwoods | `100%` / `80%` | `3` | `false` |
| 6 | `1042` | A sunlit portrait of a couple under a veil | `33%` / `69%` | `5` | `true` |
| 7 | `1045` | Two hands meeting above the grass | `40%` / `76%` | `0` | `false` |

### 2. Workflow (`#workflow`)

- **Left Rail Accordion (`.steps`):** Prefixed with monospace indices (`01`–`04`, `aria-hidden="true"` to keep button accessible names clean) and a vertical `1px` track with a gliding `2px` `--ice` progress bar measured dynamically from the active step's `offsetTop` and `offsetHeight` (`ResizeObserver` + resize listener). Expanding a step reveals its description and monospace `View full screen` trigger.
- **App Frame (`.app-shot`):** Replaces floating macOS dots with a recessed `28px` dark title bar (`#0d0e10`, monochrome `7px` dots, centered monospace path `~/Shoots/Elopement_2026`, right-aligned mode label `LIBRARY` / `COMPARE` / `SELECT` / `EXPORT`) above the `2180 / 1317` screenshot stage.
- **Optical Loupe (Step 2 — `Compare`):** Hovering `.app-stage` on fine-pointer devices activates a cursor-tracking `172px` circular `2×` optical loupe (`background-size: 200%`), complete with hairline `--ice` center crosshair and bottom `2.0×` monospace readout chip. When idle on desktop, displays a subtle `Hover for 2× loupe` pill.

| Step | Index | Mode | Asset | Title |
| --- | --- | --- | --- | --- |
| Organize | `01` | `LIBRARY` | `/images/library.webp` | One shoot, all in view. |
| Compare | `02` | `COMPARE` | `/images/compare.webp` | See the smallest difference. |
| Select | `03` | `SELECT` | `/images/selection.webp` | Make the call. |
| Export | `04` | `EXPORT` | `/images/export.webp` | Send the right files. |

### 3. Features (`#features`)

Surface `#131517` bounded by `1px solid var(--line)`.

- **Interactive Client Proofing (`.proof`):** `1046.webp` backdrop behind a phone mockup (`mobile.webp`) fitted with 3 interactive circular heart buttons aligned over the gallery frames:
  - `#0001` (`IMG_1042.JPG`, initial `true`, `left: 41.54%; top: 40.76%`)
  - `#0002` (`IMG_1043.JPG`, initial `true`, `left: 90.49%; top: 40.76%`)
  - `#0003` (`IMG_1046.JPG`, initial `false`, `left: 41.60%; top: 70.35%` — pulses softly until tapped)
  - Tapping a heart toggles its state, fades the `Tap a heart to preview live sync` hint, and displays a frosted-glass desktop toast pill (`3.4s` auto-dismiss):
    - Added: `✓ Client favourited {file} · Synced` (tapping `#0003` displays `✓ Client favourited IMG_1046.JPG · Synced`)
    - Removed: `Removed {file} · Synced`
- **3 Bento Tiles (`.tools`):** `#141618` cards with directional `1px` top-lit specular borders and recessed `#0d0f11` UI micro-graphics:
  1. **Review duplicates** (`ScanSearch`): Overlapping mini-frames (`1049-sm.webp`, rotated `-6deg` / `+3deg`) with a `98% match` pill (`--ice` dot).
  2. **Match a client list** (`ListChecks`): 3-line monospace status panel (`IMG_1049.JPG ✓`, `IMG_1044.JPG ✓`, `IMG_1088.JPG ?`).
  3. **Keep originals in place** (`HardDrive`): Read-only path badge with `Lock` icon (`Macintosh HD / Shoots / RAW — Untouched`) and `READ-ONLY · LOCAL SIDECAR`.

### 4. FAQ (`#faq`)

2-column grid (`2fr 3fr`, `align-items: start`).

- Left `.faq-intro` uses `position: sticky; top: 120px` on desktop (`position: static` at `<= 890px`).
- Right `<details>`/`<summary>` rows brighten their top hairline (`rgba(255,255,255,0.36)`) and nudge `.faq-q` `4px` right on hover. `+` rotates `45deg` (`--ice`) when open. Contains all 6 offline/RAW/matching/proofing/platform questions.

### 5. Closing CTA (`.end`) & Footer

- **Closing Banner (`.end`):** `1044.webp` (`object-position: 50% 92%`) with extended top horizon-melt gradient scrim (`#101112 0% → rgba(16,17,18,0.4) 45% → rgba(16,17,18,0.68) 76% → rgba(16,17,18,0.94) 100%`). Generous bottom padding positions the headline, `#f5f5f4` `Download Pixetil` button, and monospace sub-caption (`v1.1.0 · Apple Silicon & Windows 64-bit · 100% Offline`) clearly above the couple silhouettes.
- **Footer:** `Brand`, tagline, and right-aligned `Back to top` (`#overview`) separated by a subtle hairline top border.

---

## 5. Dialogs

- Shared native `<dialog>` wrapper (`#17191b`, directional `1px` specular border, blurred dark backdrop, Escape / backdrop-click / Close dismissal).
- **Product Tour (`kind="tour"`):** `01 / 04` monospace counter, recessed `28px` title bar inside `TourImage` (without hover loupe, keeping zoom button `ZoomIn` / `ZoomOut` expanding `.app-shot` to `max(1100px, 160%)`), keyboard `ArrowLeft` / `ArrowRight` wrapping, final-step `#f5f5f4` `Download` button switching to Downloads modal.
- **Downloads (`kind="downloads"`):** `v1.1.0` monospace metadata, 3 direct download links (`Pixetil-1.1.0-arm64.zip` 152 MB, `Pixetil-Setup-1.1.0-x64.exe` 147 MB, `Pixetil-Portable-1.1.0-x64.exe` 127 MB), and Mac ad hoc signing / Windows earlier-interface note. Binaries staged under `public/downloads/` via [`scripts/stage-downloads.sh`](scripts/stage-downloads.sh).

---

## 6. Responsive Breakpoints

- **`>= 1850px`:** Caps `.hero-art` at `2300px` centered with right-edge fade mask.
- **`<= 1100px`:** `--edge: 5vw`, `--nav: 80px`, tighter filmstrip, workflow (`33% 1fr`), and bento spacing.
- **`<= 890px`:** Filmstrip becomes 2 rows, workflow & FAQ stack single-column (`.app-trigger` moves above steps, `.faq-intro` resets to `position: static`), bento cards stack single-column, phone widens to `53%`, viewfinder & HUD bottom inset adjusts to `210px`.
- **`<= 720px`:** Flex header + `#151719` drawer nav, vertical top-photo hero with per-slide crop overrides, viewfinder & HUD frame the upper `210px` photo zone, near-square thumbnails (`aspect-ratio: 0.95`), `.loupe-hint` hidden, compact `.hero-hint` and `<kbd>` chips, phone text moves above mockup (`48%` wide), footer wraps tagline.
- **`<= 600px`:** Smaller zoom button (`32×32`), hides `.app-mode` label in recessed title bar so `~/Shoots/Elopement_2026` stays centered, wraps `.proofing-toast` cleanly.
- **`<= 385px`:** Compact CTAs, hides hero `.count`, wraps `.dup-visual` if narrow.

---

## 7. Verification

- **`npm run typecheck`** (`tsc --noEmit`) and **`npm run build`** (`next build`) compile cleanly.
- **`npm test` ([`scripts/smoke.mjs`](scripts/smoke.mjs)):** Verifies zero overflow, hero controls, `Instrument Serif`, hero interactions, tour zoom/navigation, download `HEAD` `200` + exact `Content-Length`, mobile menu, workflow step switch, FAQ disclosure, and back-to-top scrolling across 9 viewports (`1440×900` to `320×670`).
- **Interactive verification:** Checked `JetBrains Mono` loaded, Hero HUD flash (`FLAGGED · PICK`), Workflow Step 2 `2.0×` optical loupe, Proofing phone heart toggle & frosted-glass toast (`Client favourited IMG_1046.JPG · Synced`), sticky FAQ hover shift, `.end` gradient melt/caption legibility, and zero console errors/warnings.
