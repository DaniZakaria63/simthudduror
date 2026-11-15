---
name: deepstash-ui
description: >-
  Use for any simthudduror UI work: building, restyling or extending a screen or
  component. Encodes the Deepstash-derived design system captured on 2026-11-15:
  near-white canvas, pastel content cards, serif editorial type, charcoal/tonal
  pill CTAs, 24 pt radii, reader patterns, component anatomy and the app-specific
  adaptation rules. Load before touching styles, layout or visual components.
---

# Deepstash-derived UI system

Canonical spec: [`docs/design/deepstash/`](../../../docs/design/deepstash/). Start with
[05-application.md](../../../docs/design/deepstash/05-application.md), then the relevant page. This
skill is the working summary; the docs win if they disagree.

## When to use

- New screen, component, empty state, sheet, modal, onboarding step.
- Visual refactor, spacing/type/colour change, dark-mode work, reader chrome.
- Any task where the user says "design", "UI", "make it look like Deepstash", "polish", "redesign".

Do **not** use it to justify changing product behaviour, adding accounts, ads, subscriptions, UGC or
a feed. Those need a separate plan (see `04-patterns.md § What not to copy`).

## Before you write code

1. Read the task prompt and `*.plan.md`; check whether it is a docs-only, migration or redesign task.
2. Read `docs/design/deepstash/05-application.md` and the component/screen page you need.
3. Inspect the current screen and `src/shared/theme/tokens.ts`. The shipped Home/Reader still use the
   legacy navy/cream tokens; do not restyle them opportunistically.
4. Decide the **one** primary action and the **one** content unit before choosing components.
5. If the task changes the two-screen behaviour, the reader gestures, or adds a dependency, stop and
   confirm scope in the plan.

## Non-negotiables

- Near-white canvas `#FDFDFD`; warmth from pastel cards, not a beige page.
- Pastel card + dark ink. Never white text on a pastel.
- Serif for editorial headlines and reading; sans for buttons, labels, settings, metadata.
- One primary action per screen; charcoal pill on canvas, **tonal** pill on a tinted card.
- 20 pt screen margin, 20–24 pt card padding, 32 pt section gap, 12 pt grid gap.
- 24 pt card radius (28 for hero), pill buttons 44/52, tap targets ≥ 44.
- No raw hex outside the token file; no magic numbers in styles.
- No nested cards, no dashed borders, no glassmorphism, no gradient outside the reader.
- All states: pressed, disabled, loading, empty, error, offline.
- Dark mode: black canvas, pastel cards stay light, ink stays dark on cards.
- Respect Reduce Motion and Dynamic Type; label icon-only controls.
- No promo banner, trial, discount, streak guilt, fake social proof, account gate or auto-play audio.

## Quick tokens

| Role | Value |
| --- | --- |
| Canvas / surface | `#FDFDFD` / `#FFFFFF` |
| Warm panel | `#F6F4EF` |
| Ink / secondary / tertiary | `#1A1A1A` / `#5B544D` / `#8C867D` |
| Line | `#E7E3DC` |
| Primary | `#404145` |
| Coral / amber / green / blue | `#F46653` / `#EBAB23` / `#00B875` / `#2672EE` |
| Tints | butter `#FBE2AF`, blush `#F8D0D2`, sky `#D3E6F1`, mint `#D9E8DC`, lavender `#E7E0F6`, sand `#EFE7DA` |
| Reader | bg `#F8D0D2→#FFF7F0`, card `#FFFDFB`, ink `#1F0B0D`, CTA `#3D0A0C` |
| Type | serif display 34/40, h1 28/34, card 20/26 semibold, body 16/24, reader 17/28 |
| Motion | press 120, fast 180, base 240, sheet 320, curtain 450 ms |

Tonal CTA: mix the card tint with ink (~70/30) until white text reaches 4.5:1.

## Build workflow

1. **Skeleton first.** Header → section labels → content cards → primary action → tab bar. Verify
   hierarchy before polish.
2. **Pick components, don't invent.** Use the anatomy in `02-components.md`. If something is missing,
   add it there first.
3. **Compose per screen blueprint.** `03-screens.md` defines order and what not to add.
4. **Write states.** Pressed/disabled/loading/empty/error/offline, plus dark mode.
5. **Check accessibility.** 44 pt targets, labels, contrast, Dynamic Type, Reduce Motion.
6. **Capture evidence.** Before/after screenshots; Android emulator where possible; iOS unverified on
   Linux must be stated honestly.
7. **Run checks.** `npm run typecheck`, `npm run lint`, `npm test -- --runInBand`; add native/build
   checks when the change touches native code or deps.
8. **Hand off to `design-review`.** Fix blockers/majors before merge.

## Component cheat sheet

| Component | Key spec |
| --- | --- |
| Large header | Serif 28/34, subtitle 14/21, 20 margins |
| Feature card | Tint, 24 pad, cover 140×200, one tonal pill, min 360 tall |
| Topic tile | 2-col, 12 gap, radius 24, label 17/22, 3D object 64–80 |
| Idea row | 72–88 high, 64 thumb, title 17/22, meta 13/18 |
| Quote card | Serif 18–20/30, bookmark 20, clamp 6 lines |
| Primary pill | 52 high, 24 pad, 16/20 semibold, pressed 0.98 |
| Filter chip | 36 high, selected ink + white, 8 gap |
| Search | 44 high, pill, sunken, trailing clear |
| Switch row | ≥ 64, title + subtitle, green track |
| Settings row | 56, leading icon, inset divider |
| Bottom sheet | 32 top radius, grabber, pinned action |
| Reader | Gradient page, paper card, 17/28 serif, segments, Continue |
| Toast | Charcoal pill, 14/20 white, one per action |
| Empty | 96 illustration, serif 20/26, one outline pill |

## Screen-level rules

- One `h1` per screen; first viewport shows purpose + content + action.
- Feed is one column; 2-col only for topics/create/quotes.
- Carousels: edge-bleed, 20 inset, 12 gap, next card peeks; max two per screen.
- Reader hides tabs, keeps zoom/pan/double-tap, no promo or streak interruption.
- Community is one curated doorway, not a feed. No UGC.
- Settings groups: READING / CONTENT / ABOUT; no SUBSCRIPTION group.

## Common failure modes

| Smell | Fix |
| --- | --- |
| Beige page with white cards | White canvas, pastel cards |
| Serif button or sans hero | Swap: serif editorial, sans UI |
| Charcoal button on pastel | Tonal CTA derived from the tint |
| Three filled buttons | One primary, rest outline/text |
| 8 pt radius everywhere | 24 cards, 28 hero, 12 media, pill CTAs |
| Two-column home feed | One column; 2-col grid for topics only |
| Promo banner "for completeness" | Remove it; this app has no monetisation |
| Fake rating or user count | Show the real number or omit the card |
| Nested card inside a card | Inner panel or sheet |
| Reader restyled but gestures broken | Re-test pinch/pan/double-tap on device |

## Definition of done

Run the checklist in
[05-application.md § Definition of done](../../../docs/design/deepstash/05-application.md#definition-of-done).
A UI task is not complete without it, and it is not mergeable until `design-review` returns no
blocker/major findings.
