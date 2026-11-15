# Deepstash reference — source, method, inventory

Captured 2026-11-15 from **Mobbin** (iOS screens and flows) plus Deepstash's public web CSS. This
page records what was observed so later UI decisions can be traced and re-checked.

## Why Deepstash

Deepstash is a microlearning reader: short "ideas" extracted from books, podcasts and videos, with a
community feed, saved items, topic browsing, streaks and a Pro subscription. It is the closest
reference for the direction under consideration: **a calm reading surface that can optionally carry
curated community content**, rather than a generic news feed.

## Source and method

| Item | Detail |
| --- | --- |
| App | Deepstash (iOS), screenshots at 1179 × 2676 px |
| Capture | Mobbin MCP — 30 screens, 8 flows, 15 Nov 2026 |
| Palette | Quantised dominant colours from four representative captures (Pillow, median-cut, 12 colours) |
| Brand CSS | `deepstash.com` landing chunks, retrieved 15 Nov 2026 |
| Typography | Serif display + sans UI read from captures; exact app families are **not** verifiable from screenshots |
| Confidence | Layout/composition: high. Exact hex/point values: medium (sampled, not official tokens). Motion: inferred from settings copy and captured states, not observed frame-by-frame |

The website CSS uses **Lexend** for sans text and the system serif stack
(`ui-serif, Georgia, Cambria, "Times New Roman", Times, serif`). Brand hexes found in CSS:
`#F46653` (coral), `#EBAB23` (amber), `#00B875` (green), `#2672EE` (blue), `#1A1A1A` (ink). The
native app appears to use a warm transitional serif for display and a neutral sans for UI; treat the
web fonts as brand evidence, not proof of the native build.

## Product model (observed)

- **Unit:** one idea = a short, highlighted passage + attribution (book, author, podcast, video).
- **Feed:** "For You" with a large featured content card and a "From the Community" card.
- **Library:** stashes (Read Later, My Scanned Books, custom), saved ideas, sort/filter.
- **Explore:** search, book scan, topic grid, journeys (curated multi-idea paths), following feed.
- **Create:** publish an idea from a post, book, link, video or podcast.
- **Profile:** published ideas, interests, achievements, followers, stats.
- **Retention:** reading streak, weekly milestones, freezes, reminders, Pro trial.
- **Monetisation:** Pro subscription (unlimited saves, extra streak freezes, exclusive icons).

## Screen inventory

Labels are inferred from each capture. Links open the canonical Mobbin screen.

### Onboarding, auth and habit setup

Labels are descriptive; the screen id is the stable key. Rows marked "not retained" were visible in
the broad search but their ids were not kept — re-query Mobbin before citing them.

| # | Screen | Composition | Link |
| --- | --- | --- | --- |
| 1 | Welcome / social proof | Serif headline, subtitle, rating card, primary pill | [ff36a161](https://mobbin.com/screens/ff36a161-3dfb-4738-af23-48e3480b6239) is the comparison screen; the welcome capture is not in the retained 30 |
| 2 | Value proposition | "Full books" vs "Microlearning" comparison, device mockup, serif headline, Get Started | [ff36a161](https://mobbin.com/screens/ff36a161-3dfb-4738-af23-48e3480b6239) |
| 3 | Goals | Serif question, emoji option rows, disabled Continue | [ee1b2f94](https://mobbin.com/screens/ee1b2f94-e939-486a-9054-8d8a21495a62) |
| 4 | Main focus | 2×2 emoji cards, skip link, Continue | [88e3f63e](https://mobbin.com/screens/88e3f63e-b9b0-40d0-9546-7bb3637899f4) |
| 5 | Topics | Recommended topic chips, selected = tinted, Continue | not retained |
| 6 | Recommendations | Swipe cards, red Skip / green Add | not retained |
| 7 | Review proof | 5-star review card, green highlights, 60k+ ratings | not retained |
| 8 | Personalising | 63/100 ring, "200,000+ key ideas", book grid | [a188ee82](https://mobbin.com/screens/a188ee82-4e20-4fe7-8845-929c1efdd7ce) |
| 9 | Streak intro | Flame illustration, day row, Pro freezes, Continue | [f5bcd8ad](https://mobbin.com/screens/f5bcd8ad-3cf9-4624-bb58-ca63be083749) |
| 10 | First save tutorial | Bottom sheet, illustrated page, progress, Continue | [fbcb7de9](https://mobbin.com/screens/fbcb7de9-45ed-4c4f-9400-adf8c007970b) |
| 11 | Profile photo | Serif headline, avatar placeholder, Continue | [f638fb38](https://mobbin.com/screens/f638fb38-7ad9-40ba-9b4c-762a010f5d0a) |
| 12 | Find friends | Contacts explanation, loading modal, Continue | [2b72fe4d](https://mobbin.com/screens/2b72fe4d-ebae-4105-a73c-d911103a7968) |
| 13 | Email login | Bottom sheet, email field, blue Continue | not retained |
| 14 | OTP check | 6-digit code cells, resend link | not retained |
| 15 | Trial reminder | Bell illustration, "2 days before your trial ends", Try for Free | not retained |

> Rows marked "not retained" were visible in the earlier broad search but their ids were not kept.
> Re-query Mobbin if a link is needed; do not cite them as part of the verified 30-screen set.

### Main tabs

| Tab | Observed composition | Links |
| --- | --- | --- |
| Home / For You | Serif "For You" + subtitle, section label "Books", full-bleed pastel card (headline, cover, title, read count, tonal pill), second card peeking, community card, streak banner, discount banner, 5-item tab bar | [bc128eac](https://mobbin.com/screens/bc128eac-b075-45e7-9548-f642c443cb3a) · [5ca3cea5](https://mobbin.com/screens/5ca3cea5-3b0d-4c5e-a08c-5b0477447bcc) · [ae4112fa](https://mobbin.com/screens/ae4112fa-00aa-4415-ab8f-7d1ec5c49692) · [87f171a2](https://mobbin.com/screens/87f171a2-a626-46c5-8136-967f6f303ceb) |
| Explore | Search + "Scan Book" pill, "Explore by Topic" 2-col cards with 3D emoji, "Pick a New Journey" horizontal cards, following feed, category filter chips, large media carousel | [c1845114](https://mobbin.com/screens/c1845114-c53f-478d-9dcb-c10ee0f3751c) · [689e0537](https://mobbin.com/screens/689e0537-3e74-400d-b139-6a0571aa0ee7) · [32ce84cf](https://mobbin.com/screens/32ce84cf-73be-46df-9f89-e6da138bd2d0) · [786e0c0b](https://mobbin.com/screens/786e0c0b-150b-4f5a-87ae-3122fa36d45f) |
| Library | "Library / 6 ideas · Not synced", stash grid, Pro upsell card, saved-ideas filters | not retained (seen in broad search) |
| Create | "Create Post / Step 1 of 3", 2-col source cards: Add Post, Book, Link, Video, Podcast | [5c743785](https://mobbin.com/screens/5c743785-9321-46d6-826b-608f2be38138) |
| Profile | Dark gradient header, avatar, name/handle, bio, followers, add-friends promo, stats cards, achievements, published idea | [6c795c61](https://mobbin.com/screens/6c795c61-afdf-4b42-a6ac-a05f5c3596c9) |

### Detail and utility

| Screen | Observed composition | Link |
| --- | --- | --- |
| Book detail | Cover on tinted page, serif promise line, author, topic chip, two stat cards, description, progress, idea list sheet, Start Reading + Listen | [8fa958b3](https://mobbin.com/screens/8fa958b3-67a7-44b4-ac3b-9d04540cd388) |
| Reader (text) | Progress segments, title, listen + close, cream card with serif text, bold/italic highlights, share/bookmark, Continue | [84ab2890](https://mobbin.com/screens/84ab2890-253c-42d1-8944-93ad00575413) · [ffd80d21](https://mobbin.com/screens/ffd80d21-6238-4518-affc-f284119f65e6) |
| Reader (reveal) | Tinted full-bleed page, illustration card, "Tap to reveal the idea", Continue | [0b14a7a7](https://mobbin.com/screens/0b14a7a7-7bc6-4801-bb5c-c3bc7c66e4d2) |
| Journey list | Illustration thumbnails, title, description, idea count + minutes | [5f945b68](https://mobbin.com/screens/5f945b68-9b05-4ccc-9b2e-513def65ccf2) |
| Journey detail | Bottom sheet: Key Learnings, Topics, Content checklist, Listen / Start Journey | not retained |
| Topic page | Title + Follow, filter chips (All/Books/Videos/Articles), media carousel, idea list | [786e0c0b](https://mobbin.com/screens/786e0c0b-150b-4f5a-87ae-3122fa36d45f) |
| Author profile | Header, follow, topic chip with count, published ideas, list rows | [fbf51286](https://mobbin.com/screens/fbf51286-fc12-4d33-97a0-c2b1f505d982) |
| Search | Query field, Ideas/Sources tabs, grouped quote cards, bookmark counts | [f4f865f3](https://mobbin.com/screens/f4f865f3-7a52-49ae-a429-8db6ba59a8f1) |
| Idea collection | Author, stats, 2-col quote cards, View All | [fb6f5f67](https://mobbin.com/screens/fb6f5f67-14e3-4bb7-be09-aa025e5abfd2) |
| Settings | Grouped rows: SUBSCRIPTION / CONTENT / ACCOUNT, icons, chevrons | [1402efff](https://mobbin.com/screens/1402efff-5fe3-487c-8137-a3a96cc81f1a) |
| App Preferences | Appearance selector (System/Light/Dark mini phones), switch rows with descriptions, speed steppers | [df8eaa70](https://mobbin.com/screens/df8eaa70-f8cf-4eab-ab2d-244995f3198d) · [a9a81b0d](https://mobbin.com/screens/a9a81b0d-a61d-4bbe-8a23-e57b5a016bc7) · [bd388c83](https://mobbin.com/screens/bd388c83-ef42-4303-9f10-185fc84a9d6e) |
| App Icon | Icon options, locked by streak/Pro, radio/check states | [9b6986ff](https://mobbin.com/screens/9b6986ff-2e4d-4cdf-b048-7d300516da80) · [97ac3318](https://mobbin.com/screens/97ac3318-556f-415d-b65c-377d48528d01) |
| Notifications | Toggle rows with descriptions, time picker sheet | [529ce563](https://mobbin.com/screens/529ce563-5273-4fe2-8783-6bda419aa24b) |
| Streak milestones | 7/14/30 badges, stats row, month calendar with completed/freeze days | [ca8c28fd](https://mobbin.com/screens/ca8c28fd-d8d2-4afa-8805-5954f76393a5) |
| Interests | Segmented Interest/Ideas, serif heading, count, ranked topic rows | [0e07c220](https://mobbin.com/screens/0e07c220-a5ca-4f30-86d2-3482635e94a6) |
| Add topic | Search + grouped chips (CONTENT / PERSONAL GROWTH / LIBERAL ARTS / SCIENCE), Save | [a2b10cfe](https://mobbin.com/screens/a2b10cfe-83c3-43d0-853c-f3e64d8a9c02) |
| AI writing tools | Spell Check / Rephrase / Enhance chips, loading copy | [1bfdcc29](https://mobbin.com/screens/1bfdcc29-3300-42a0-b7de-3b3ace0d876b) |

### Home variants (light and dark)

| Variant | Notes | Links |
| --- | --- | --- |
| Light, single feature | White canvas, peach card, charcoal header | [bc128eac](https://mobbin.com/screens/bc128eac-b075-45e7-9548-f642c443cb3a) |
| Light, community card | Blue "From the Community" card under the feature | [ae4112fa](https://mobbin.com/screens/ae4112fa-00aa-4415-ab8f-7d1ec5c49692) |
| Light, streak toast | "Reading Streak Started!" dark toast above the tab bar | [87f171a2](https://mobbin.com/screens/87f171a2-a626-46c5-8136-967f6f303ceb) |
| Dark, branded header | Black canvas, coral wordmark, flame + bell + scan actions, pastel card | [66d43abc](https://mobbin.com/screens/66d43abc-4286-4573-aa8a-02d52987d345) · [a10dcda9](https://mobbin.com/screens/a10dcda9-5a23-49ad-bf3a-23b6b41d567b) |

## Flows

| Flow | Screens | Link |
| --- | --- | --- |
| Onboarding | 15 | [fadfb386](https://mobbin.com/flows/fadfb386-acb6-443a-b2ca-ede25e0f7adf) |
| Completing a survey | 20 | [b0aa66bf](https://mobbin.com/flows/b0aa66bf-1028-4de9-890e-d9b46265970d) |
| Completing a reading | 8 | [de78ed74](https://mobbin.com/flows/de78ed74-a602-48a0-a966-83d646183300) |
| Completing a book | 9 | [a6ce9987](https://mobbin.com/flows/a6ce9987-1391-49dd-8d5a-3323a4dfd012) |
| Home | 4 | [3d897887](https://mobbin.com/flows/3d897887-8c04-4e73-b897-7404aff1e208) |
| Journeys | 3 | [273746ac](https://mobbin.com/flows/273746ac-5865-475d-9616-7dfb674b8efa) |
| Journey detail | 4 | [28319ed4](https://mobbin.com/flows/28319ed4-2b45-40df-b8c9-e4692afa1dca) |
| Streak information | 4 | [fba02bb5](https://mobbin.com/flows/fba02bb5-37de-4288-b919-e42794704342) |

## Limitations

- Mobbin exposes a sample, not every screen. Counts above are what was observable, not the full app.
- Colours were sampled from compressed WebP captures; expect ±2–3 per channel versus the real build.
- The serif used in the native app cannot be identified from captures. The spec therefore names a
  system-serif equivalent and marks a bundled font as an open decision.
- Motion timings are **inferred** from settings copy ("background curtain animation", "automatic
  scroll", "reading speed") and static states. They are design intent, not measured values.
- Some onboarding captures were seen but their ids were not retained; they are marked as such and
  must not be quoted as verified inventory.
