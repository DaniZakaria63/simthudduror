# Screens — information architecture and composition

Blueprints describe the **order and hierarchy** of a screen, not pixel-perfect replication. Tokens,
components and states are defined in the sibling pages.

## 1. Information architecture

```
Root
├── Onboarding (modal flow)
│   ├── Welcome / value proposition
│   ├── Goals → main focus → topics → recommendations
│   ├── Social proof / personalising
│   ├── Streak intro → first save → profile photo → contacts
│   └── Auth (email → OTP) when required
├── Tabs
│   ├── Home (For You)
│   ├── Explore
│   │   ├── Topic page
│   │   ├── Search results
│   │   └── Journeys (list → detail)
│   ├── Library (stashes → saved ideas)
│   ├── Create (source picker → editor)
│   └── Profile
│       ├── Interests → Add topic
│       ├── Author profile
│       ├── Streak milestones
│       └── Settings → App preferences / App icon / Notifications
└── Reading
    ├── Book detail
    ├── Reader (idea → reveal → completion)
    └── Completion sheet
```

Rules:

- A tab always returns to its own root; the reader is pushed above the tabs and hides the bar.
- Create is a sheet, not a destination tab, even though it occupies a tab slot.
- Detail screens keep the parent tab selected when popped.
- No screen deeper than three levels without a visible back path.

## 2. Home / For You

**Purpose:** one recommended reading plus one community doorway.

| Order | Element | Spec |
| --- | --- | --- |
| 1 | Header | Serif `h1` "For You" + 14/21 subtitle; no trailing action on light, brand row on dark |
| 2 | Section label | "Books" / "For today" 13/18, 20 top |
| 3 | Featured card | Full-width, pastel, 24 padding, one action |
| 4 | Peek card | 24–40 pt visible below the fold to invite scroll |
| 5 | Community card | `tintSky`, one per screen |
| 6 | Optional habit strip | Streak/progress only if the product has habit goals |
| 7 | Tab bar | 5 items |

Variants observed:

- **Light:** white canvas, serif title, pastel card, "From the Community" blue card.
- **Dark:** black canvas, coral wordmark + flame/bell/scan actions in a 44 pt brand row, same cards.
- **Toast:** dark pill "Reading Streak Started!" above the tab bar; 4 s; one at a time.

Do not add: a second feed, a promo banner, a carousel of unrelated categories, or more than one
primary CTA.

## 3. Explore

**Purpose:** browse by topic, journey or source without a feed algorithm.

| Order | Element | Notes |
| --- | --- | --- |
| 1 | Search + Scan | Search field 44 pt; trailing "Scan Book" dark pill (optional feature) |
| 2 | Following feed | Only when the user follows someone; horizontal covers + "View All" |
| 3 | Explore by Topic | 2-col tiles, 4 visible, "View All" in section header |
| 4 | Pick a New Journey | Horizontal cards with bespoke illustration |
| 5 | Category filters | Chips: All, Books, Videos, Articles, Podcasts |
| 6 | Media carousel | Large centred cover, arrows/dots, Read + Listen + menu |
| 7 | Dive deeper | Chips or rows linking to related sources |
| 8 | Tab bar | Explore selected |

- The carousel is the only place with a dark scrim behind controls; do not reuse it on Home.
- Max two horizontal carousels per screen; the rest becomes vertical lists.
- Topic tiles use one 3D object each; no two tiles share the same object.

## 4. Library

**Purpose:** saved content, offline state and collections.

| Order | Element | Notes |
| --- | --- | --- |
| 1 | Header | "Library" + count / sync status caption |
| 2 | Actions | Search, history/sync icons |
| 3 | Stashes | 2-col tiles; one tint per stash; label below the tile |
| 4 | Upsell (reference) | Blue Pro card — **omit in this app** |
| 5 | Saved ideas | Filter chips (source/type), sort control |
| 6 | List | Idea rows with source thumbnail and metadata |

- Sync status is plain text, not a banner. "Not synced" must explain what is local.
- Empty library: illustration + "Nothing saved yet" + one outline pill "Browse sections".
- Do not gate saved content behind an account in this app.

## 5. Create

**Purpose:** choose a source type, then compose.

- Step header "Create Post / Step 1 of 3" with an info icon.
- 2-column source cards: Add Post, Book, Link, Video, Podcast; icon top-left, label + chevron bottom.
- One card may span the full width when it is the primary path.
- Step 2 is the editor; step 3 is preview/publish. Keep a linear progress indicator.
- **This app:** the equivalent is "Add a note / announcement" for a curated majelis bulletin, and it
  should be admin-only, not a public composer.

## 6. Profile

**Purpose:** identity, contribution and progress.

| Order | Element | Notes |
| --- | --- | --- |
| 1 | Gradient header | Dark charcoal gradient; avatar 96; name 24/30 serif; handle 13/18; bio 14/21 |
| 2 | Actions | Close/back, share, settings |
| 3 | Follow stats | "0 Followers · 1 Following" 13/18 |
| 4 | Add-friends promo | Blue card — optional, omit if no social graph |
| 5 | Your stats | 2 cards: achievements, saved/read counts |
| 6 | Published ideas | Section header + list; count in caption |
| 7 | Interests | Chips linking to Interests |

- The header is the only place a gradient is allowed outside the reader.
- Keep the avatar above the fold; do not hide identity behind a scroll.
- No follower counts if the product has no social graph — replace with "Sections completed" or omit.

## 7. Book / section detail

**Purpose:** decide whether to start reading.

| Order | Element | Notes |
| --- | --- | --- |
| 1 | Back + cover | Cover centred on a tinted page, 200–260 pt tall |
| 2 | Promise line | Serif `h2`, 2–3 lines, centred |
| 3 | Attribution | Title + author 14/21; topic chip |
| 4 | Stats | 2 cards: "Key ideas 13", "Time per idea 4–5 min" |
| 5 | Progress | Linear bar + "2 of 13" when resumed |
| 6 | Description | 15/24, 4–6 lines, "Read more" |
| 7 | Idea list | Bottom sheet: numbered rows, completion checks |
| 8 | Primary action | "Start Reading" + secondary listen icon, pinned |

- The cover is the hero; never crop it to a circle or a wide banner.
- The promise line is editorial copy, not the title repeated.
- Start action stays pinned above the safe area once the sheet is open.

## 8. Reader

**Purpose:** one idea at a time, minimal chrome, maximum calm.

```
[ ‹  The 1% Rule                    🎧  × ]
[ ▬▬▬▬ ▬▬▬▬ ▬▬▬▬ ▬▬▬▬ ▬▬▬▬ ]
        ┌──────────────────┐
        │  serif passage    │
        │  bold + italic    │
        │                   │
        │  ↗          🔖    │
        └──────────────────┘
             ( Continue )
```

| Order | Element | Notes |
| --- | --- | --- |
| 1 | Top bar | Back, title 17/22, listen, close |
| 2 | Progress | Segmented, 3 pt, current `coral` |
| 3 | Reading card | Gradient page, paper card, 24–28 padding |
| 4 | Text | 17/28 serif, emphasis via weight/italic |
| 5 | Card actions | Share, bookmark (20 pt, 44 pt targets) |
| 6 | Primary | "Continue" pill, full width, 52 pt |
| 7 | Completion | Sheet or final card: "Idea complete", next/back to section |

States:

- **Reveal:** illustration + "Tap to reveal the idea" → text fades in.
- **Resume:** open at the first unread idea; progress reflects it.
- **Audio:** if narration exists, the listen icon becomes a play/pause with a thin progress line.
- **Exit:** confirm only if progress would be lost; otherwise save silently.

Rules:

- No tab bar, no promotional banner, no streak interruption inside the reader.
- Reading text is never truncated; the page scrolls, the card does not paginate mid-sentence.
- The reader is the one screen allowed a full-bleed tinted background.

## 9. Journeys

**List**

- Rows: 96 pt illustration thumb, title 17/22, description 14/21 (2 lines), meta 12/16.
- Sorting: curated order, no "popular" sort unless there is real data.
- Header: close/back + "All Journeys", no tabs.

**Detail**

- Bottom sheet over the list: Key Learnings (bulleted), Topics (chips), Content (checklist rows with
  source favicon), actions "Listen" (outline) + "Start Journey" (primary).
- Checklist rows are the only place checkboxes are used; tapping a row opens the source.
- Do not auto-play audio; "Listen" is explicit.

## 10. Topic page

- Top bar: back, topic name, "Follow" outline pill.
- Filter chips: All, Books, Videos, Articles, Podcasts; horizontal scroll.
- Media carousel: large cover, title, author, Read + Listen + overflow.
- Idea list below: quote cards or rows, 12 pt gap.
- Following changes the button to a check + "Following"; confirm with a toast, not a modal.

## 11. Search

- Focused: field + "Cancel"; chips for Ideas/Sources.
- Grouped results with a 13/18 section label ("Good Arguments") and quote cards.
- Each card: quote 18/30 serif, source line, likes/saves, bookmark.
- Empty query: recent searches (max 5) + suggested topics; no blank screen.
- No results: plain sentence + 2 suggested topics, not a generic illustration.

## 12. Settings family

**Settings root**

- Groups: SUBSCRIPTION, CONTENT, ACCOUNT; 11 pt uppercase labels.
- Rows: leading icon, title, chevron; optional value ("Pro").
- Subscription row uses the Pro mark; in this app replace with "About / Support".

**App preferences**

- Appearance: three illustrated phone cards (System/Light/Dark); selected gets a check + border.
- Toggle rows with title + description; speed steppers show value on the right.
- Changes apply immediately; no Save button.

**Notifications**

- Toggle rows with descriptions; time row opens a wheel picker sheet.
- Default to off for promotional categories; transactional/functional defaults on.
- Never enable a notification category silently.

**App icon**

- 64 pt icon, title + unlock condition, trailing radio/check/lock.
- Locked options remain visible but not tappable; explain how to unlock in one line.
- **This app:** skip locked icons; icon variants are a growth mechanic, not a reading need.

## 13. Streak and milestones

- Header: 7 / 14 / 30 badges connected by a line; current badge filled.
- Stats row: max streak, current streak, freezes; 24/28 numbers.
- Month calendar: completed days `amber` fill, freeze days `blue` ring, today outlined.
- Copy is encouraging, never punitive ("Keep your streak" not "Don't lose it").
- **This app:** optional and de-emphasised; do not monetise freezes or punish missed days.

## 14. Onboarding family

One question per screen. Shared chrome: 3 pt progress bar at top (no step count), back chevron,
serif question, 14/21 helper, content, pinned Continue.

| Screen | Content | Selection |
| --- | --- | --- |
| Welcome | Rating card + laurels | Continue |
| Value prop | Comparison illustration + serif promise | Get Started |
| Goals | 5 emoji rows | Multi-select, min 1 |
| Main focus | 2×2 cards | Single-select, skippable |
| Topics | Chips grouped by category | Min 3 |
| Recommendations | Swipe deck | Skip/Add |
| Social proof | Review card + rating count | Continue |
| Personalising | Progress ring + corpus count | Auto |
| Streak intro | Flame + day row (carousel) | Continue |
| First save | Sheet with illustrated page | Continue |
| Profile photo | Avatar placeholder | Continue / Skip |
| Contacts | Explanation + loading | Continue / Skip |

Rules:

- Progress bar reflects the whole flow, not the current section.
- "Skip" is a text link, never a filled button; skipping must not dead-end.
- Every selection screen states the requirement ("Pick at least 3").
- Do not ask for contacts, notifications or tracking before value is demonstrated.
- Social proof must be real and attributable; no invented ratings.

## 15. Interests and Add topic

- Interests: segmented "Interests / Ideas", serif heading, "24 topics explored", ranked rows with
  emoji and count, "View All Topics".
- Add topic: search, grouped chips, Save pinned; selected chips are `ink` with white label.
- Rank order is explained ("Based on what you read") — no unexplained scores.

## 16. Screen-level composition rules

1. Every screen has exactly one `h1`-level element; everything else is subordinate.
2. The first viewport contains the purpose, the primary content and the primary action.
3. Section gaps are 32; intra-card gaps are 8–12; never mix the two scales.
4. A screen may have at most one full-bleed tinted surface (reader or gradient header).
5. Empty and loading states are designed with the same care as the happy path.
6. The tab bar is never covered by a floating button; sheets cover it deliberately.
7. Content never starts under the status bar without a header or scrim.
