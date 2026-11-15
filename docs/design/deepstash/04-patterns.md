# Patterns — interaction, content and ethics

These are the repeatable behaviours behind the screens. Use them to decide *how* a new screen behaves,
not just how it looks.

## 1. Card-first editorial

- Content is packaged as a finite card: headline, artefact (cover/scan), one line of metadata, one
  action.
- Cards are **complete thoughts**. If a card needs a paragraph to explain itself, it is a detail
  screen, not a card.
- A feed is a sequence of cards, not an infinite river. Cap the first render at 3–5 cards and load
  more on intent.
- The card tint is chosen per content, not per position in the list.

**Why it works:** it gives every item a clear beginning and end, which is calming for long-form
religious reading and prevents the "endless feed" anxiety the reference explicitly positions against.

## 2. Progressive disclosure

Three levels, always in this order:

1. **Card** — should I care? (headline, cover, one metric)
2. **Detail** — what is inside? (promise, stats, description, idea list)
3. **Reader** — give me the content (one idea per page)

Each level keeps the previous one one tap away. Never open the reader directly from a list row unless
the row is explicitly a "continue reading" control.

## 3. Reading loop

```
Open at first unread → read one idea → explicit Continue → progress updates → completion
```

- The reader opens at the **first unread** item; it does not restart.
- Progress is visible but quiet (segments, not a countdown).
- "Continue" is explicit; no auto-advance while the user is reading.
- Auto-scroll (a reference setting) may scroll *to* the first unread idea, never through content.
- Completion is a small, earned moment — a sheet or final card, not confetti.

**Adaptation note:** for a maulid/syair reader, the "idea" is a page or a marked passage. Keep the
zoomable page as the artefact; do not chop the text into micro-quotes.

## 4. Onboarding as a conversation

- One question per screen, serif question, short helper, large options.
- Requirements are stated ("Pick at least 3"); Continue stays disabled until met.
- Skip is always available and never punished.
- Social proof is interleaved after the user has invested 2–3 answers, not before.
- Personalisation is shown as work being done ("We're creating a personalized experience"), with a
  real progress value.
- Permissions (contacts, notifications) are asked after value, with a plain explanation and a skip.

## 5. Community model

The reference ships three distinct community surfaces:

| Surface | What it is | Moderation cost |
| --- | --- | --- |
| "From the Community" card | One curated doorway on Home | Low — editorial |
| Following feed | Content from followed people | Medium — social graph |
| Published ideas | UGC with author attribution, saves, followers | High — accounts, reporting, takedown |

**Rule for this app:** adopt the **first** surface only, as a curated "From the Majelis" doorway that
links to an existing channel (WhatsApp/Telegram/NU Online). Do not build the second or third without a
separate plan that addresses accounts, moderation, PSE registration and liability.

A community doorway must be:

- clearly attributed (" curated by …"), not pseudo-UGC;
- one card, not a feed;
- outbound (deep link) or a static curated list;
- dated, so stale content is visible.

## 6. Social proof

- Ratings and press logos appear as **cards**, with the source named and the number real.
- Reviews are quoted verbatim, with a green highlight on the phrase that carries the claim.
- Never invent a rating, a user count or a testimonial. If the number is small, show the number or
  omit the card.

## 7. Gamification and habit

The reference uses: daily streak, weekly milestones, freezes, app-icon unlocks, reminder time,
sounds/haptics.

Adopt only what supports the user's own goal:

- **Keep:** optional reading progress, a quiet "continue" affordance, a weekly summary the user can
  turn off.
- **Adapt:** streaks become "days you read", with no loss state and no freeze economy.
- **Reject:** streak-loss anxiety, paid freezes, "you'll lose your progress" copy, icon unlocks tied
  to spending, notification guilt.

**Religious-content caution:** gamifying worship can read as trivialising it. Streaks must be opt-in,
framed as a personal habit, never as a religious obligation or a competition.

## 8. Monetisation and promo

Observed: a persistent blue discount banner ("Special discount — your free trial … days" +
"Claim Discount"), a trial-reminder screen, Pro upsell cards, locked icons.

**This app rejects all of it.** The product is free, has no ads and no subscription; a promo banner
would contradict the trust position established in the market research. If hosting ever costs money,
use a single "Support" row in About — never a floating discount.

## 9. Navigation and back

- Tabs are roots; a tab tap always returns to that tab's root.
- Reader and modals are pushed above the tabs; the tab bar is hidden.
- Android hardware back mirrors the visible back control; sheets dismiss before the screen pops.
- Close (`×`) means "abandon this flow"; back (`‹`) means "one level up". Do not use them
  interchangeably.
- Deep links must resolve to a valid stack (detail → parent), never an orphan screen.

## 10. State and feedback

| Moment | Feedback |
| --- | --- |
| Tap | 120 ms scale/opacity |
| Save/bookmark | Icon fills + light haptic + inline toast, no modal |
| Follow | Button becomes "Following" + toast |
| Reading complete | Progress fills + completion sheet |
| Error | Inline notice with retry; keep the user's input |
| Offline | Persistent inline bar; saved content remains readable |
| Long operation | Skeleton at final layout; spinner only for a button |

- One feedback channel at a time: do not toast and open a sheet for the same action.
- Never block reading behind a network call.

## 11. Content voice

- **Person:** second person, direct ("Let's start with your first read.").
- **Tone:** warm, encouraging, plain. No hype, no exclamation stacks, no jargon.
- **Length:** headline ≤ 8 words; helper ≤ 2 lines; button ≤ 3 words.
- **Case:** sentence case everywhere except 11 pt group labels.
- **Numbers:** real, rounded, with units ("428.5k reads", "4–5 min").
- **Emoji:** used as topic illustration in text (one per option), never in headings or buttons.
- **Religious copy:** cite the source and transliteration consistently; avoid casual slang; no
  promises of spiritual reward for engagement.

## 12. Trust and data

- Explain why data is requested, in one line, next to the request.
- Default to no tracking; if analytics are added, disclose and make them optional.
- No dark-pattern consent (pre-ticked, hidden decline, double negatives).
- Store reading progress locally first; sync is optional and explained.
- Delete/export must be real actions, not support tickets.

## 13. What not to copy

| Reference pattern | Why not here |
| --- | --- |
| Discount banner + trial countdown | Contradicts free/no-ads trust; pressure tactics |
| Streak freezes as paid items | Monetises anxiety |
| Locked app icons | Growth mechanic with no user value |
| Public UGC composer + following graph | Moderation, PSE registration, sectarian risk |
| Contact upload for "friends" | Privacy cost with no reading benefit |
| Infinite feed + algorithm | Against the finite, curated reading position |
| Auto-play audio | Surprises users in worship/reading contexts |
| Follower counts as status | Subtle competition in a religious community |

## 14. Pattern applicability

| Pattern | Apply to Simtudduror? | Notes |
| --- | --- | --- |
| Pastel content cards | Yes | One tint per section; keep the scanned page as the artefact |
| Serif editorial voice | Yes | Section titles, reader, announcements |
| One-action cards | Yes | "Baca" / "Buka" per section |
| Progressive disclosure | Yes | Home → section detail → reader |
| Reading progress | Yes | Optional; page-level, resettable |
| "From the Community" | Optional | Only as a curated outbound doorway |
| Following feed / UGC | No | Separate plan + moderation + legal review |
| Streaks | Optional, de-emphasised | No loss state, no paid freezes |
| Discount/trial | No | Never |
| Accounts | No | Keep the app account-less |
| Dark mode | Yes | Reader-first; black canvas, light paper cards |
