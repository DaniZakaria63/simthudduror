# Foundations — colour, type, space, shape, motion

Everything here is the **target** design language. Values marked _(sampled)_ come from Mobbin
captures; values marked _(derived)_ are extensions needed for states the capture did not show. The
shipped app still uses `src/shared/theme/tokens.ts` until a redesign is planned.

## 1. Design principles

1. **One idea per surface.** A card carries one thought, one image and one action. Never stack two
   competing messages in the same card.
2. **Paper, not chrome.** The canvas is near-white and the content sits on warm pastel "paper".
   Borders, gradients and glass are rare; separation comes from tint and spacing.
3. **Serif for meaning, sans for machinery.** Editorial headlines and reading text are serif; buttons,
   labels, settings and metadata are sans.
4. **Warm, not cute.** Pastels and 3D emoji are used with restraint on topics and onboarding; the
   reading surface stays quiet.
5. **Progressive disclosure.** Overview card → detail sheet → reader. Each step reveals one layer and
   keeps a clear way back.
6. **A single obvious action.** Each screen has one primary pill; secondary actions are icon buttons
   or text links.
7. **Generous air.** Large margins, 24 pt cards and 32 pt section gaps. Density is a last resort.
8. **Calm state changes.** Motion explains hierarchy (sheet, curtain, progress), never decorates.
9. **Trust over pressure.** No countdowns, no fake scarcity, no guilt. This matters more for a
   religious audience than any growth mechanic.
10. **Content is the hero.** Covers, scans and quotes get the space; UI recedes.

## 2. Colour

### 2.1 Light canvas and ink

| Token | Hex | Use | Notes |
| --- | --- | --- | --- |
| `canvas` | `#FDFDFD` _(sampled)_ | Screen background | Near-white, not beige. Warmth comes from cards. |
| `surface` | `#FFFFFF` | Cards that need to lift off canvas, sheets | |
| `surfaceWarm` | `#F6F4EF` _(sampled)_ | Option rows, quiet panels | |
| `surfaceSunken` | `#F1EFEA` _(derived)_ | Search fields, segmented tracks | |
| `ink` | `#1A1A1A` _(brand CSS)_ | Primary text, icons | 16.1:1 on canvas |
| `inkSecondary` | `#5B544D` _(sampled)_ | Body copy, descriptions | ~7:1 on canvas |
| `inkTertiary` | `#8C867D` _(derived)_ | Metadata, placeholders | ~3.6:1 — never for body text |
| `line` | `#E7E3DC` _(derived)_ | Hairlines, dividers, input borders | |
| `charcoal` | `#404145` _(sampled)_ | Primary button, active tab, dark toast | White label ≈ 10:1 |
| `charcoalPressed` | `#2B2C2F` _(derived)_ | Pressed state | |

### 2.2 Brand accents

| Token | Hex | Use |
| --- | --- | --- |
| `coral` | `#F46653` _(brand CSS + wordmark)_ | Brand mark, flame/streak, single emphasis |
| `amber` | `#EBAB23` _(brand CSS)_ | Streak flame, warning-free highlight, decorative |
| `green` | `#00B875` _(brand CSS)_ | Success, completion, progress ring, "Add" |
| `blue` | `#2672EE` _(brand CSS)_ | Informational/promo banner, links in auth |
| `violet` | `#7D5BE6` _(brand CSS)_ | Tertiary accent; use sparingly, never for primary CTA |

Accents are **seasoning**, not surfaces. A screen should usually carry one accent beyond ink.

### 2.3 Pastel content ramp

Each content card picks one tint. Tints are flat, saturated at 12–20 %, and always paired with dark
ink — never with white text.

| Token | Hex | Typical content |
| --- | --- | --- |
| `tintButter` | `#FBE2AF` _(sampled)_ | Books, daily picks, warm editorial |
| `tintBlush` | `#F8D0D2` _(sampled)_ | Personal growth, reader surfaces |
| `tintSky` | `#D3E6F1` _(sampled)_ | Community, calm/utility content |
| `tintMint` | `#D9E8DC` _(derived)_ | Practice, habits, completion |
| `tintLavender` | `#E7E0F6` _(derived)_ | Reflection, spirituality |
| `tintSand` | `#EFE7DA` _(derived)_ | Archive, history, neutral |

**Tonal CTA rule.** A button sitting on a tint is a dark, desaturated version of that tint — mix the
tint with `ink` at roughly 70/30 and darken until white label contrast is ≥ 4.5:1. Examples:
`#5B4A2E` on butter, `#5A2E33` on blush, `#2F4657` on sky. Do **not** put the charcoal button on a
pastel card; the tonal pairing is what makes the card feel designed.

### 2.4 Reader palette

The reader is its own room: a warm gradient page, a paper card, and near-black maroon text.

| Token | Hex | Use |
| --- | --- | --- |
| `readerBgTop` | `#F8D0D2` _(sampled)_ | Top of the reader gradient |
| `readerBgBottom` | `#FFF7F0` _(derived)_ | Bottom of the gradient |
| `readerCard` | `#FFFDFB` _(sampled)_ | Reading card |
| `readerInk` | `#1F0B0D` _(sampled)_ | Reading text |
| `readerMuted` | `#6B4B4F` _(derived)_ | Attribution, secondary lines |
| `readerCta` | `#3D0A0C` _(sampled)_ | Primary reader button |

### 2.5 Dark mode

| Token | Hex | Use |
| --- | --- | --- |
| `canvasDark` | `#000000` _(sampled)_ | OLED-friendly background |
| `surfaceDark` | `#111214` _(derived)_ | Sheets, bars |
| `surfaceRaisedDark` | `#1C1D20` _(derived)_ | Raised rows, inputs |
| `inkDark` | `#F7F5F2` _(derived)_ | Primary text |
| `inkSecondaryDark` | `#B9B4AC` _(derived)_ | Body text |
| `lineDark` | `#2A2B2E` _(derived)_ | Dividers |

**Dark-mode rule:** pastel cards keep their light tints and dark ink. The canvas goes black; the
cards do not. This is what the captures show and it preserves the "paper on a dark desk" feel.
Shadows are replaced by a slightly raised surface.

Reader dark extension _(not captured)_: `#120607` page, `#1E0D10` card, `#F6E7E2` text — verify on
device before shipping.

### 2.6 Contrast guardrails

- Body text must reach **4.5:1**; large serif headlines **3:1**.
- `inkTertiary` is metadata only. Never use it for instructions or reading text.
- Amber on white is decorative (≈ 1.9:1). Never use it for text or as the only state cue.
- Tinted cards inherit dark ink; never set white text on a pastel.
- Do not encode state with colour alone — pair with an icon, label or check.

## 3. Typography

### 3.1 Families

| Role | Family | Rationale |
| --- | --- | --- |
| Display / editorial | **Georgia** on iOS, **serif** (Noto Serif) on Android | Matches the warm transitional serif in the captures closely enough without adding native deps. |
| UI / body | System sans (SF Pro / Roboto) | The captures use a neutral geometric-humanist sans; system keeps the build dependency-free. |
| Optional brand sans | **Lexend** | Deepstash's web brand face. Bundle only if a future plan accepts font assets and licensing review. |
| Numerals | System, tabular | Stats, counts, progress. |

Do not ship a serif that has not been licence-checked. The current recommendation is the platform
serif stack; a bundled display face is an open decision.

### 3.2 Scale (RN points)

| Token | Size / line | Weight | Family | Use |
| --- | --- | --- | --- | --- |
| `displayXL` | 40 / 44 | 400 | Serif | Onboarding hero only |
| `display` | 34 / 40 | 400 | Serif | Welcome, major editorial title |
| `h1` | 28 / 34 | 400 | Serif | Screen title ("For You", "Interests") |
| `h2` | 24 / 30 | 400 | Serif | Section hero, book promise |
| `h3` | 20 / 26 | 500 | Serif | Quote headline, compact editorial |
| `cardTitle` | 20 / 26 | 600 | Sans | Card headline |
| `title` | 17 / 22 | 600 | Sans | Row titles, list headers |
| `body` | 16 / 24 | 400 | Sans | Standard copy |
| `bodySm` | 14 / 21 | 400 | Sans | Descriptions, settings subtitles |
| `label` | 13 / 18 | 500 | Sans | Section labels, chips |
| `caption` | 12 / 16 | 400 | Sans | Metadata, counts |
| `micro` | 11 / 14 | 600 | Sans, uppercase, +0.6 tracking | Group headers ("SUBSCRIPTION") |
| `button` | 16 / 20 | 600 | Sans | Pill labels |
| `tab` | 10 / 12 | 500 | Sans | Bottom tabs |
| `reader` | 17 / 28 | 400 | Serif | Long-form reading |
| `readerEmphasis` | 17 / 28 | 600 | Serif | Bold/italic highlights inside reading |

### 3.3 Typesetting rules

- **Sentence case everywhere.** No title case, no shouting caps except the 11 pt group label.
- Serif only for display, editorial headlines, book promises, quotes and reading text. Never in
  buttons, tabs, chips, settings rows or metadata.
- Maximum two weights per screen; emphasis inside reading is weight/italic, not colour.
- Reading measure: 30–38 characters per line. Reader card padding ≥ 24 pt.
- Tighten tracking on large serif (`-0.5` at 34 pt, `-0.3` at 28 pt); never tighten body.
- Numbers in stats use tabular figures so changing values do not jitter.
- Line height for serif display ≈ 1.15–1.2×; body ≈ 1.45–1.5×; reader ≈ 1.6×.

## 4. Spacing and layout

### 4.1 Ramp

`2 · 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64`

| Token | Value | Use |
| --- | --- | --- |
| `space.xs` | 4 | Icon-to-label |
| `space.sm` | 8 | Tight stacks, chip padding vertical |
| `space.md` | 12 | Card gaps, list internal |
| `space.lg` | 16 | Standard padding inside rows |
| `space.xl` | 20 | Screen margin, card padding (compact) |
| `space.2xl` | 24 | Card padding (standard) |
| `space.3xl` | 32 | Section gap |
| `space.4xl` | 40 | Hero breathing room |

### 4.2 Layout rules

- **Screen margin:** 20 pt; 24 pt on wide layouts. Content never touches the edge except edge-bleed
  carousels and full-bleed cover art.
- **Feed:** one column. A second content card may peek 24–40 pt to signal scroll, never a full
  two-column feed.
- **Grids:** 2 columns only for topics, create sources and quote cards; 12 pt gap; equal heights.
- **Carousels:** edge-bleed, 20 pt inset, 12 pt gap, next card peeks ~24 pt; arrows on tablet/web,
  swipe on phone; pagination dots only for 3+ pages.
- **Section rhythm:** label → 12 → content → 32 → next label.
- **Minimum row height:** 56 pt; list rows with subtitle 72 pt.
- **Bottom bar:** 56 pt + safe-area inset; 5 items; labels 10 pt.
- **Large screens:** content max width 560 pt, centred; do not stretch cards.

## 5. Shape and elevation

| Token | Radius | Use |
| --- | --- | --- |
| `radius.xs` | 8 | Small thumbnails, inputs inside cards |
| `radius.sm` | 12 | Media inside cards, chips (non-pill) |
| `radius.md` | 16 | Sheets' inner blocks, segmented control |
| `radius.lg` | 24 | Content cards |
| `radius.xl` | 28 | Hero cards, feature panels |
| `radius.sheet` | 32 (top corners) | Bottom sheets |
| `radius.pill` | 999 | Buttons, chips, search |

- Shadow `card`: `0 8 24 rgba(26,26,26,0.06)`.
- Shadow `floating`: `0 12 32 rgba(26,26,26,0.10)` for sheets/toasts.
- Pastel cards may use **no shadow**; tint contrast is enough.
- Hairline dividers `1 pt` in `line`; do not box every row — group with spacing and a divider only
  between logical groups.
- Avoid nested cards. A card inside a card is a smell; use an inset panel or a sheet instead.

## 6. Iconography and illustration

- **UI icons:** 24 × 24, 1.5–2 pt stroke, rounded caps/joins, currentColor. Active tab = ink;
  inactive = `inkTertiary`. No duotone, no gradients.
- **Topic imagery:** 3D/clay emoji-style objects on transparent or tinted backgrounds. One object per
  topic tile, centred, 64–96 pt.
- **Book covers:** real covers, never re-drawn. Use a soft shadow and 8–12 pt radius.
- **Editorial illustrations:** grainy, warm, limited palette (coral/amber/green). Use for empty
  states, onboarding and journeys — not inside reading cards.
- **Never mix** photographic, 3D and line-illustration styles in the same card.

## 7. Motion and feedback

| Token | Duration | Easing | Use |
| --- | --- | --- | --- |
| `motion.press` | 120 ms | standard | Scale to 0.98 + opacity 0.9 |
| `motion.fast` | 180 ms | standard | Toggles, chips, tab change |
| `motion.base` | 240 ms | standard | Progress, fades, list insertion |
| `motion.sheet` | 320 ms | spring (damping 0.85) | Bottom sheets |
| `motion.curtain` | 450 ms | decelerate | Reader transition / reveal |

- Standard easing: `cubic-bezier(0.2, 0, 0, 1)`; enter = decelerate, exit = accelerate.
- Reader: card fades/scales from 0.98, gradient crossfades, progress segments animate width; "tap to
  reveal" fades content in over 300 ms.
- Haptics: light impact on save/bookmark, success notification on completion; respect the user's
  toggle (the reference exposes Sounds, Vibrations and Reading Animation settings).
- Respect "Reduce Motion": replace curtain/slide with a 150 ms crossfade.

## 8. Accessibility

- Tap targets ≥ 44 × 44 pt even when the visual is smaller.
- Support Dynamic Type up to 200 %; cards grow in height, never clip. Serif display may cap at 150 %
  and switch to `h2` sizing.
- Reading text honours the system text size and a dedicated in-app size control.
- Every icon-only button needs an accessibility label; every image needs a meaningful label or is
  marked decorative.
- Focus order follows visual order; sheets trap focus and restore it on close.
- Do not rely on swipe alone: recommendations and carousels need visible buttons or an alternative.
- Minimum contrast is enforced in § 2.6; muted metadata is never the only carrier of meaning.

## 9. Token sketch (TypeScript shape)

This is documentation, not the shipped theme. A future plan should add these under a `ds` namespace so
legacy `colors`/`spacing` stay intact during migration.

```ts
export const dsColor = {
  canvas: '#FDFDFD',
  surface: '#FFFFFF',
  surfaceWarm: '#F6F4EF',
  surfaceSunken: '#F1EFEA',
  ink: '#1A1A1A',
  inkSecondary: '#5B544D',
  inkTertiary: '#8C867D',
  line: '#E7E3DC',
  charcoal: '#404145',
  coral: '#F46653',
  amber: '#EBAB23',
  green: '#00B875',
  blue: '#2672EE',
  tintButter: '#FBE2AF',
  tintBlush: '#F8D0D2',
  tintSky: '#D3E6F1',
  tintMint: '#D9E8DC',
  tintLavender: '#E7E0F6',
  tintSand: '#EFE7DA',
} as const;

export const dsType = {
  display: { fontFamily: 'serif', fontSize: 34, lineHeight: 40, letterSpacing: -0.5 },
  h1: { fontFamily: 'serif', fontSize: 28, lineHeight: 34, letterSpacing: -0.3 },
  cardTitle: { fontSize: 20, lineHeight: 26, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 24 },
  reader: { fontFamily: 'serif', fontSize: 17, lineHeight: 28 },
} as const;
```
