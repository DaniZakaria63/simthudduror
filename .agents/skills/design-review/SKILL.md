---
name: design-review
description: >-
  Use when reviewing a simthudduror UI change, screen, PR or mockup against the
  Deepstash-derived design system. Audits tokens, typography, spacing, component
  anatomy, states, accessibility, dark mode, ethics and app-specific constraints,
  then returns severity-ranked findings and a merge gate. Load together with
  deepstash-ui.
---

# UI design review

A design review answers one question: **does this change follow the system without breaking the
app?** It is not a taste debate. Every finding points to a rule, a token or a documented pattern.

Source of truth: [`docs/design/deepstash/`](../../../docs/design/deepstash/). Build rules:
[`deepstash-ui`](../deepstash-ui/SKILL.md).

## Inputs

- The diff, not only the final screenshot.
- Screens in light and dark, at default and 200 % text.
- Empty, loading, error and offline states (or evidence they exist).
- The task plan and the stated scope.

If an input is missing, say so and mark the review **conditional**; do not pass it silently.

## Process

1. **Scope check.** Is this a UI task? Does it change the two-screen contract, reader gestures,
   dependencies or product behaviour beyond the plan? Flag scope creep first.
2. **Token audit.** Grep the diff for raw hex, magic font sizes, off-ramp spacing and one-off radii.
3. **Hierarchy.** One `h1`, one primary action, first viewport contains purpose + content + action.
4. **Component audit.** Compare each component to `02-components.md`; list deviations.
5. **Screen audit.** Compare composition to `03-screens.md`; check what was added or removed.
6. **States.** Pressed, disabled, loading, empty, error, offline, dark, large text.
7. **Accessibility.** Contrast, targets, labels, focus order, Reduce Motion, dynamic type.
8. **Ethics and product.** Promo/ads/trial/streak guilt/account gate/UGC/fake proof.
9. **Evidence.** Screenshots, checks run, platforms verified; note iOS limits honestly.
10. **Verdict.** Blocker / major / minor counts, then pass or fail.

## Severity

| Severity | Meaning | Merge effect |
| --- | --- | --- |
| **Blocker** | Breaks reading, offline, gestures, navigation, accessibility or trust; raw hex/token bypass; fake content | Must fix |
| **Major** | Violates hierarchy, type role, card anatomy, spacing system, missing states, dark-mode breakage | Must fix or record an approved exception |
| **Minor** | Polish: 2–4 pt drift, icon weight, copy tone, divider inset | Fix or note in the PR |
| **Nit** | Preference without a rule | Optional |

## Checklist

### Tokens and foundations

- [ ] No raw hex outside the token/theme file.
- [ ] Colours map to canvas/surface/ink/tint/accent tokens; accents used sparingly.
- [ ] Tonal CTA on tinted cards; no charcoal-on-pastel.
- [ ] Type roles correct: serif editorial, sans UI; scale values from the table.
- [ ] Spacing on the 4 pt ramp; 20 margin, 20–24 card padding, 32 section gap.
- [ ] Radii from the scale (24 card, 28 hero, 12 media, pill CTA).
- [ ] Motion durations/easings from the scale; Reduce Motion honoured.

### Components

- [ ] Header/top bar anatomy and heights correct.
- [ ] Card anatomy: tint, padding, cover, meta, one action.
- [ ] Buttons: 44/52 height, label 16/20, pressed/disabled/loading.
- [ ] Chips: 36 high, selected state not colour-only.
- [ ] Rows: 56/72 heights, 44 targets, inset dividers.
- [ ] Sheets: 32 top radius, grabber, dismiss paths, pinned action.
- [ ] Empty/loading/error components used, not ad-hoc spinners.

### Screens

- [ ] One `h1`; hierarchy is obvious in 3 seconds.
- [ ] One primary action; secondary actions are outline/text/icon.
- [ ] Feed one column; grids only where allowed.
- [ ] Section order matches the blueprint; nothing extra bolted on.
- [ ] Reader: tabs hidden, zoom/pan/double-tap intact, no promo/streak inside.
- [ ] Community: one curated doorway, no UGC/feed.

### States and platforms

- [ ] Pressed, disabled, loading, empty, error, offline.
- [ ] Dark mode: black canvas, light cards, dark card text.
- [ ] Dynamic Type 200 %: no clipping or overlap.
- [ ] Android back / iOS swipe-back; tab roots behave.
- [ ] Screenshots on Android; iOS limit stated if unverified.

### Accessibility

- [ ] Contrast: body ≥ 4.5:1, large ≥ 3:1, tertiary not used for body.
- [ ] Tap targets ≥ 44 × 44.
- [ ] Icon-only controls have labels; images have labels or are decorative.
- [ ] State not encoded by colour alone.
- [ ] Progress has a text equivalent.
- [ ] Focus order and sheet focus restoration.

### Ethics and product fit

- [ ] No ads, promo banner, discount, trial countdown or subscription upsell.
- [ ] No streak-loss anxiety, paid freezes or guilt copy.
- [ ] No account gate for reading; offline works.
- [ ] No fake ratings, user counts or testimonials.
- [ ] No public UGC, composer or following graph.
- [ ] Islamic content is attributed; no invented citations.

## Output format

```markdown
## Design review — <screen/PR>

Verdict: PASS | FAIL (conditional)
Scope: <what changed>
Evidence: <screenshots / checks / platform limits>

| # | Severity | Area | Finding | Rule | Fix |
|---|----------|------|---------|------|-----|
| 1 | Blocker | Reader | Zoom disabled after theme change | 05 §9 non-negotiables | Restore gesture stack; test pinch/pan/double-tap |
| 2 | Major | Home | Charcoal CTA on butter card | 01 §2.3 | Use tonal #5B4A2E |
| 3 | Minor | Settings | Divider starts at screen edge | 02 §19 | Inset 56 |

Blockers: 1 · Majors: 1 · Minors: 1
Required before merge: <list>
Notes: <approved exceptions, unverified platforms>
```

## Gate

- **Pass:** zero blockers, zero majors.
- **Conditional pass:** minor findings only, with a recorded follow-up.
- **Fail:** any blocker or major, missing evidence for reader/offline/gesture changes, or scope creep
  into product behaviour without a plan.

Never approve a screen from a description. If the screenshot or diff is missing, the review is
incomplete.
