# Application to Simtudduror

How to use the Deepstash system in **this** app without breaking its purpose, its native targets or the
legacy-faithful baseline.

## 1. What this app is (and is not)

`id.maulid.app` is a free, account-less, Indonesian-language maulid/syair reader: six curated
sections, image pages, pinch/pan/double-tap zoom, no network, no ads, no monetisation. It is a
**reading surface**, not a social network.

The Deepstash system gives us a calmer, more editorial shell for that reading surface. It does **not**
justify turning the app into a feed, adding accounts, or monetising.

## 2. Current baseline vs. target

| Area | Shipped baseline | Deepstash target |
| --- | --- | --- |
| Canvas | Navy `#1A2C55` hero + white sheet | Near-white `#FDFDFD` canvas + pastel content cards |
| Cards | Cream `#FFFAF0` with dashed border, 24 radius, 3-col grid | Pastel tint, no dashed border, 2-col tiles or 1-col feature cards |
| Type | Condensed bold monogram + italic "casual" title | Serif editorial headlines + neutral sans UI |
| CTA | None (whole card is the target) | One pill per card/screen ("Baca") |
| Reader | Black full-screen image, translucent bar | Paper gradient + paper card, same zoom gestures |
| Navigation | Native stack, two screens | Same stack; optional future tabs (Home/Jelajah/Tersimpan/Tentang) |
| Motion | Zoom springs only | Calm 180–450 ms transitions + reader curtain |

The baseline is **not** a defect. It is the current shipped design and must remain until a redesign
task is approved and verified on both platforms.

## 3. Mapping the reference to this app

| Deepstash surface | Simtudduror equivalent | Decision |
| --- | --- | --- |
| For You feed | "Hari ini" / featured section on Home | Adopt, but one feature card + the six-section grid, not an infinite feed |
| Books content card | Section card (cover/scan crop, title, page count) | Adopt the card anatomy; keep the real scan/hero art |
| Book detail | Section detail (preview, description, page list) | Adopt as an optional intermediate screen |
| Idea reader | Reader (image pages) | Adopt the paper palette; **keep** zoom/pan/double-tap |
| Explore by topic | "Jelajah" (all six sections, future search) | Adopt only when there is enough content to browse |
| Journeys | Reading paths (e.g. "Maulid lengkap", "Sholawat pilihan") | Optional; do not invent content to fill templates |
| Library | "Tersimpan" / last read | Optional, local-only, no account |
| From the Community | "Dari Majelis" curated doorway | Optional, outbound-only, dated |
| Profile | "Tentang" (about, sources, credits) | Adopt structure; no social graph, no followers |
| Settings | Settings/About + reader preferences | Adopt grouped rows; skip subscription groups |
| Streaks | Optional "hari membaca" | Defer; if added, no loss state, no paid freezes |
| Pro / trial / discount | — | Reject |

## 4. Proposed screen blueprints (not implemented)

### 4.1 Home — "Simtudduror"

```
┌ 20 ──────────────────────────────┐
│ Simtudduror              [info]  │  serif 34/40
│ Kumpulan syair & maulid          │  14/21 inkSecondary
│                                  │
│ ┌──────────────────────────────┐ │  tintButter, radius 28
│ │  Maulid Simtudduror          │ │  sans 20/26 semibold
│ │  [hero scan crop]            │ │
│ │  42 halaman · 25 menit       │ │  12/16
│ │          ( Baca )            │ │  tonal pill
│ └──────────────────────────────┘ │
│                                  │
│ Enam bagian              Lihat → │  13/18 + 32 gap
│ ┌────────┐ ┌────────┐            │  2-col, 12 gap
│ │ SATU   │ │ DUA    │            │  tint per section
│ │  [art] │ │  [art] │            │
│ └────────┘ └────────┘            │
│ ...                              │
└──────────────────────────────────┘
```

- Title is the app name, not a generic "For You"; the subtitle says what the collection is.
- The featured card is the current section or the last read; one action.
- The six sections become 2-column tiles (not 3) for legibility and 44 pt targets. This is a
  deliberate change from the legacy grid and needs sign-off.
- No community card until the "Dari Majelis" content exists.

### 4.2 Section detail (optional)

- Back + section title; large scan/cover preview on a tint; serif promise line (one sentence from the
  section, not marketing copy); stats "42 halaman · 25 menit"; description; page list; pinned
  "Baca" + optional "Lanjutkan".
- If this screen is skipped, the section tile opens the reader directly as today.

### 4.3 Reader

Keep the interaction contract: full-screen, pinch 1×–5×, pan, double-tap, back. Change only the
surface:

- Paper gradient `#F8D0D2 → #FFF7F0` behind a `#FFFDFB` page card, **or** keep the black reader and
  offer a paper theme in settings. Decide in the redesign plan; do not ship both by accident.
- Top bar: back, section title, page indicator (`12 / 42`), optional bookmark.
- Progress: thin segmented bar or "12 / 42" caption; no page-flip animation that fights zoom.
- Bottom: minimal "Halaman berikutnya" affordance; never cover the page art.
- Zoom, pan and double-tap must continue to work at every theme; the gesture math is not touched.

### 4.4 About / Settings

- Groups: READING (theme, text size, keep screen on), CONTENT (sources, credits), ABOUT (version,
  licence, support).
- No account, no subscription, no notification permission request on first launch.
- "Dari Majelis" link lives here and on Home only if curated content exists.

## 5. Token adoption plan

1. **Add, don't overwrite.** Create a new `src/shared/theme/dsTokens.ts` (or a `ds` namespace) with
   the values in [01-foundations.md](01-foundations.md). Keep `colors`, `spacing`, `radii`,
   `typography` untouched until each screen migrates.
2. **Map legacy semantics** in the new layer: `dsColor.canvas`, `dsColor.ink`, `dsColor.tint*`,
   `dsRadius.card = 24`, `dsSpace.screen = 20`.
3. **Migrate one screen per PR**, with before/after screenshots and both-platform checks where
   possible.
4. **Delete a legacy token only when no screen imports it.** A repo-wide grep is the proof.
5. **No new native dependencies** for fonts, gradients or shadows. Use `expo-linear-gradient`? No —
   this is a bare RN CLI app; use a two-stop `LinearGradient` only if a dependency already exists,
   otherwise a static tint or an SVG-free layered view. Do not add a gradient library for one screen.
6. **Fonts:** start with platform serif (`Georgia` on iOS, `serif` on Android). Bundling Lexend or a
   display serif is a separate decision with licence and asset-size review.

## 6. Conflicts to resolve before a redesign

The 2026-12-23 rewrite chose near-white, serif with system sans, and a reader that follows the light or dark
theme. It lists syair in rows instead of a grid, and includes Jelajah as title search.

| # | Conflict | Recommendation |
| --- | --- | --- |
| 1 | Navy hero vs near-white canvas | Retire navy from Home; keep it only if the app needs a distinct "night" brand surface. Decide with the owner. |
| 2 | 3-column grid vs 2-column tiles | 2 columns; 3 columns at 393 pt gives ~115 pt cards, below comfortable touch/legibility. |
| 3 | Condensed/casual legacy fonts vs serif/sans | Serif + system sans; the legacy fonts were a porting constraint, not a brand asset. |
| 4 | Black reader vs paper reader | Paper theme as default, dark theme as an option; keep gestures identical. |
| 5 | Six sections only vs Explore | Explore waits until there is content to explore; do not add empty navigation. |
| 6 | Community news layer | Outbound curated doorway only; no UGC, no accounts, no feed. |
| 7 | Streaks | Defer; if added, opt-in and non-punitive. |
| 8 | App size / offline | No remote fonts, no gradient library, no image CDN; the app must stay offline-first. |

## 7. Definition of done

A UI change is complete only when all of these are true:

- [ ] Tokens come from the design layer; no raw hex outside the token file.
- [ ] Type uses the scale; serif only for editorial/reading, sans for UI.
- [ ] Spacing uses the 4 pt ramp; screen margin 20, card padding 20–24, section gap 32.
- [ ] Card radius 24/28; pill buttons 44/52; tap targets ≥ 44.
- [ ] One primary action per screen; tonal CTA on tinted cards.
- [ ] All states exist: pressed, disabled, loading, empty, error, offline.
- [ ] Dark mode checked (canvas black, cards light, no invisible text).
- [ ] Dynamic Type / large text checked; no clipping at 200 %.
- [ ] Screen-reader labels on icon-only controls; progress has a text equivalent.
- [ ] Reduce Motion honoured; no auto-playing audio.
- [ ] No promo banner, discount, trial, streak guilt, account gate or fake social proof.
- [ ] Android back and iOS swipe-back behave; reader hides the tab bar (if tabs exist).
- [ ] `npm run typecheck`, `npm run lint`, `npm test -- --runInBand` pass; native checks reported
      honestly (iOS unverified on Linux).
- [ ] Before/after screenshots captured for the PR.

## 8. Review gate

Before merging any UI PR, run the `design-review` skill. It must return **no blocker or major
findings**. Minor findings need either a fix or a recorded reason. The reviewer checks the diff, not
just the final screenshot.

## 9. Non-negotiables for this app

1. Offline reading is never blocked by a network call.
2. The reader keeps pinch, pan and double-tap at every theme.
3. No account is required to read.
4. No ads, subscriptions or promo pressure.
5. Islamic content is attributed; no invented citations, ratings or testimonials.
6. The app stays a reading surface; community is a doorway, not a feed.
7. Android and iOS are first-class; a design that only works on one is incomplete.
