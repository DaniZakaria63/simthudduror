# Components — anatomy, states, rules

Every component uses the tokens in [01-foundations.md](01-foundations.md). Sizes are RN points.
States are **required**, not optional: a component without pressed/disabled/loading/empty handling is
incomplete.

## 1. Screen header (large title)

```
┌ 20 ────────────────────────────────┐
│ For You                    [action]│   serif 28/34
│ Let's start with your first read.   │   sans 14/21, inkSecondary
└────────────────────────────────────┘
```

- Anatomy: serif title, optional one-line subtitle, optional trailing icon action.
- Spacing: 20 top (below safe area), 4 title→subtitle, 20 bottom to first section.
- Title never truncates to one line without `adjustsFontSizeToFit`; allow 2 lines.
- Do not centre the title on phones; left alignment is the signature.

## 2. Top bar (detail navigation)

- 44 pt height; back chevron 24 pt; centred title 17/22 semibold; up to two 24 pt trailing actions.
- On dark/gradient surfaces, icons and title are `ink`; use a scrim only when content scrolls under.
- Close (`×`) is used for modal flows; back (`‹`) for navigation. Never both unless one is "close
  flow" and the other is "up a level" — then label the difference in the plan.

## 3. Section header

- Label 13/18 semibold, sentence case; optional "View All" text + arrow on the right.
- Spacing: 32 above, 12 below the header.
- The arrow is 16 pt, `inkSecondary`; the whole row is the tap target (min 44 pt).

## 4. Bottom tab bar

| Property | Spec |
| --- | --- |
| Height | 56 + bottom safe area |
| Items | 5 max: Home, Explore, Library, Create, Profile |
| Icon | 24 pt line; active `ink`, inactive `inkTertiary` |
| Label | 10/12 medium; always visible |
| Active cue | Icon + label colour; optional 4 pt dot, never a pill background |
| Create | Centre icon in a 40 pt rounded square outline; opens a sheet, not a tab |
| Background | `surface` with a 1 pt top hairline; no blur |

- Keep the bar visible on root screens; hide it in the reader and full-screen flows.
- Badge: 16 pt circle, `coral` fill, white 10 pt number; one badge per bar maximum.

## 5. Primary pill button

| Property | Spec |
| --- | --- |
| Height | 52 (large), 44 (compact) |
| Radius | pill |
| Fill | `charcoal` or card tonal |
| Label | 16/20 semibold, `#FFFFFF` |
| Padding | 24 horizontal, 14 vertical |
| Width | Full-width on onboarding/reader; content-width in cards |
| Pressed | scale 0.98, `charcoalPressed`, 120 ms |
| Disabled | `line` fill, `inkTertiary` label, no shadow |
| Loading | 20 pt spinner replaces label; width locked |

- One primary per screen. If two actions compete, the second becomes an outline or text link.
- Never place a charcoal button on a pastel card — use the tonal variant (§ 2.3 in foundations).

## 6. Secondary and icon buttons

- **Outline pill:** 44 pt, 1 pt `line` border, `ink` label; no fill.
- **Text link:** 15/20 semibold `ink`, optional 16 pt arrow; 44 pt tap target.
- **Icon button:** 40 × 40, 24 pt icon, `ink`; circular only when it sits on imagery.
- Destructive actions: text `#C0362C` (derived), never a red pill unless confirmation follows.

## 7. Chips

- **Filter chip:** 36 pt height, pill, `surfaceWarm`; selected = `ink` fill + white label.
- **Topic chip:** 36 pt, pill, `tint*` background at 60 % or `surface` with 1 pt line; emoji 16 pt;
  label 14/20 medium.
- **Add chip:** dashed 1 pt `line`, `+` icon, `inkSecondary`.
- Gap 8; horizontal scroll for > 4; never wrap more than two rows — use "View all".
- Selected state must be visible without colour: add a check or bold label.

## 8. Search field

- Height 44, radius pill, `surfaceSunken`, 20 pt horizontal padding, 20 pt search icon.
- Placeholder 15/20 `inkTertiary`.
- Trailing clear (`×`) appears only with text; "Cancel" text link sits outside on focus.
- On submit, keep the query visible; show result count in a caption above the list.

## 9. Featured content card

The signature component. One per screen above the fold.

```
┌───────────────────────────────┐  radius 28, tint bg
│  Build habits that actually   │  sans 20/26 semibold, ink, 24 pad
│  stick                        │
│                               │
│         [cover 140×200]        │  radius 8, shadow
│                               │
│  Atomic Habits                │  17/22 semibold, centred
│  428.5k reads                 │  12/16, inkSecondary
│         ( Read )              │  tonal pill, 44 pt
└───────────────────────────────┘
```

- Padding 24; content centred; min height 360.
- Headline max 3 lines; cover 40–55 % of card height; meta one line.
- Exactly one action. Optional overflow (`…`) top-right for save/share.
- Next card peeks 24–40 pt below.
- Tap target: whole card opens detail; the pill opens the reader directly. Do not make the whole card
  and the pill do the same thing.

## 10. Community card

- Tint `tintSky`; radius 24; padding 20.
- Title 20/26 semibold; subtitle 14/21; text link "Explore more →".
- Right side: collage of 2–3 rotated covers or an illustration, clipped by the card.
- Use **one** community card per feed; never a second feed inside the home screen.
- The card links out to a curated surface; it must not imply unmoderated UGC.

## 11. Topic tile

- 2-column grid, gap 12, radius 24, `surface` or `tint*`, padding 20, min height 120.
- Label 17/22 semibold top-left; 3D object 64–80 pt bottom-right, may bleed 8 pt.
- Optional count (`24`) in caption.
- Pressed: scale 0.98. No chevron; the whole tile is the target.

## 12. Journey / collection card

- Horizontal carousel card 220 × 260; illustration 140 × 140 on `tint*`; radius 24.
- Title 17/22 semibold, 2 lines max; meta "109 ideas · 37 min" 12/16 `inkSecondary`.
- The illustration is the differentiator; do not reuse the same art for two journeys.

## 13. Idea row (list)

```
[64×64 img]  The 1% Rule                  ›
             12 ideas · 4 min read
```

- Height 72–88; thumbnail 64 radius 12; title 17/22 semibold; meta 13/18; trailing chevron 16.
- Divider only between groups, not every row.
- Completed state: 20 pt green check replaces the chevron; title stays `ink` (no strikethrough).

## 14. Quote / idea card

- `surface` or `tint*`, radius 24, padding 20.
- Quote text serif 18–20/30; attribution 12/16 uppercase? No — sentence case, `inkSecondary`.
- Bookmark icon 20 pt top-right; stats row (likes, saves) 12/16 with 16 pt icons.
- In a 2-column grid, equal heights; clamp to 6 lines with a fade, never an ellipsis mid-quote.

## 15. Stats card

- `surface`, radius 20, padding 16; label 12/16 uppercase group style? Use 13/18 medium sentence case.
- Value 24/28 semibold tabular; unit 12/16.
- Max 2 stats side by side; a third becomes a row list.
- Do not animate counters on every appearance.

## 16. Reader card

- Page: gradient `readerBgTop → readerBgBottom`; card centred with 20 pt side inset.
- Card: `readerCard`, radius 24, padding 24–28, soft shadow.
- Text: `reader` 17/28 serif `readerInk`; bold for key phrases, italic for quotations/translations.
- Controls: top bar (back, title, listen, close), segmented progress below, share/bookmark at the
  bottom of the card, primary "Continue" below the card.
- One idea per card. No nested scroll inside the card; the page scrolls as a whole.
- Reveal state: illustration card + "Tap to reveal the idea"; the text fades in over 300 ms.

## 17. Progress

- **Segmented bar:** 32 segments max; 3 pt height; 4 pt gap; done `coral`/`green`, current 60 %,
  remaining `line`; no percentage label unless the user asked.
- **Ring:** 96–120 pt, 6 pt stroke, `green` on `line`; number centred 28/34 serif; caption below.
- **Linear bar:** 6 pt, radius pill, used inside cards for "2 of 13".
- Always pair with a text equivalent for screen readers ("Idea 3 of 8").

## 18. Switch row

- Height ≥ 64; title 16/24; subtitle 14/21 `inkSecondary`; switch 51 × 31, `green` track when on.
- Entire row toggles; the switch is not the only tap target.
- Disabled: 40 % opacity, no interaction, reason in subtitle.

## 19. Settings row

- Height 56; optional 20 pt leading icon; title 16/24; trailing chevron 16 pt or value + chevron.
- Grouped under 11 pt uppercase labels with 24 pt top spacing.
- Destructive row uses red text only, no icon colour change.
- Dividers start after the leading icon (inset 56), not at the screen edge.

## 20. Onboarding option row

- Height 64–72; `surfaceWarm`, radius 16, padding 16; label 16/24; trailing emoji 28 pt.
- Selected: 1.5 pt `ink` border + `surface`; not a colour tint alone.
- 3–6 options per screen; if more, use a scrollable sheet, not a cramped list.
- Continue is disabled until the required number is met; show the requirement in the subtitle.

## 21. Selection card (2×2)

- 160 × 140; `surfaceWarm`, radius 20; emoji/illustration 48 pt centred; label 15/20 medium, 2 lines.
- Selected: 1.5 pt `ink` border, `surface`; a small check appears top-right.
- Used for "main focus" style questions only; not for navigation.

## 22. Bottom sheet

- Radius 32 top corners; grabber 36 × 4, `line`; padding 20; max height 90 %.
- Title 20/26 semibold centred or left; optional subtitle 14/21.
- Primary action pinned above the safe area; secondary "Listen"/"Start" side by side when both are
  first-class.
- Dismiss on backdrop, swipe down and close button; never trap without an exit.

## 23. Toast / inline banner

- **Toast:** dark `charcoal` pill, radius 16, 12 pt vertical padding, 16 pt horizontal, icon + 14/20
  white text + optional "VIEW" link; floats 12 pt above the tab bar; auto-dismiss 4 s.
- **Promo banner:** blue `#2672EE`, white text, radius 0 (edge-to-edge) or 16 (in-flow); max one per
  screen. **Do not use promo banners in this app** (see patterns § 7).
- **Inline notice:** `surfaceWarm`, 1 pt `line`, 14/21, optional icon.

## 24. Avatar and verified badge

- Avatar 32 (row), 64 (profile), 96 (header); circle; 1 pt `line` ring on light surfaces.
- Verified badge 14 pt, `blue` fill, white check, bottom-right of name — not overlapping the avatar.
- Initials fallback: `surfaceWarm`, `ink`, 13/18 semibold.

## 25. Inputs (email, OTP)

- Field 52 pt, radius 16, 1 pt `line`; focus 1.5 pt `ink`; error 1.5 pt `#C0362C`.
- Label above 13/18 medium; helper below 12/16.
- OTP: 6 cells 44 × 52, radius 12, 20/24 semibold tabular; auto-advance, paste support, resend link
  with a 30 s cooldown.
- Keyboard type and autofill (`oneTimeCode`, `emailAddress`) are mandatory.

## 26. Empty, loading and error states

| State | Composition |
| --- | --- |
| Empty | 96 pt illustration, serif 20/26 line, 14/21 explanation, one outline pill; no fake content |
| Loading | Skeleton blocks at the final layout (no spinner for first paint); spinner only for actions |
| Error | Inline notice above the retry, plain language, one "Try again" action; never a dead end |
| Offline | Persistent inline bar, `surfaceWarm`, "You're offline — showing saved content" |

## 27. Do / don't

| Do | Don't |
| --- | --- |
| One pastel per card, ink text | Rainbow cards on one screen |
| 24 pt card radius, 20 pt screen margin | 8 pt radius everywhere, edge-to-edge text |
| Serif for editorial, sans for UI | Serif buttons or sans hero headlines |
| Tonal CTA on tinted cards | Charcoal button on pastel |
| 44 pt targets, visible labels | Icon-only primary actions |
| One primary action per screen | Two filled buttons side by side |
| Real covers and consistent 3D objects | Mixed illustration styles in one card |
