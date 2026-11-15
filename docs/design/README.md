# Design system — index and rules

This folder is the design source of truth for `simthudduror`. The visual language is derived from
**Deepstash** (iOS), captured from Mobbin on 2026-11-15, and adapted to this app's content and
constraints. It does not replace `AGENTS.md`, `docs/ARCHITECTURE.md` or a task's `*.plan.md`.

## Status

| Item | State |
| --- | --- |
| Reference captured and documented | Done — [00-source-and-method.md](deepstash/00-source-and-method.md) |
| Foundations (color, type, spacing, shape, motion) | Done — [01-foundations.md](deepstash/01-foundations.md) |
| Component anatomy | Done — [02-components.md](deepstash/02-components.md) |
| Screen blueprints and IA | Done — [03-screens.md](deepstash/03-screens.md) |
| Interaction and content patterns | Done — [04-patterns.md](deepstash/04-patterns.md) |
| Application to Simtudduror | Done — [05-application.md](deepstash/05-application.md) |
| App code migrated to the new tokens | **Not started** — requires its own plan and approval |

The shipped Home/Reader screens still use the legacy navy/cream tokens (`src/shared/theme/tokens.ts`).
They are the current baseline, not a violation. **Do not restyle them opportunistically**; a redesign
needs its own prompt, plan and verification.

## How to use this folder

1. Before any UI work, read [05-application.md](deepstash/05-application.md) and the relevant
   component/screen page.
2. Load one of the project skills:
   - `deepstash-ui` — building or changing a screen/component.
   - `design-review` — auditing a screen or a diff.
3. New UI must use the token names in [01-foundations.md](deepstash/01-foundations.md). Ad-hoc hex
   values, magic spacing, and one-off fonts are review blockers.
4. A screen is not done until it passes the checklist in
   [05-application.md § Definition of done](deepstash/05-application.md#definition-of-done).

## What we adopt vs. reject

**Adopt:** the visual system — near-white canvas, pastel content cards, serif editorial voice,
charcoal pill CTAs, 24 pt radii, generous spacing, one-idea-per-card composition, progressive
disclosure, calm dark mode.

**Adapt:** community surfaces ("From the Community"), reading progress, topic browsing, saved items.

**Reject:** trial/discount pressure, ad-like promo banners, streak-loss anxiety, locked app icons,
account-gated reading, and any UGC surface that turns a solo maintainer into a moderated platform
operator. The reasoning is in [04-patterns.md](deepstash/04-patterns.md#what-not-to-copy).

## File map

```
docs/design/
├── README.md                    ← you are here
└── deepstash/
    ├── 00-source-and-method.md  ← evidence, screen inventory, limitations
    ├── 01-foundations.md        ← tokens: color, type, spacing, shape, motion, a11y
    ├── 02-components.md         ← component anatomy and states
    ├── 03-screens.md            ← IA and per-screen composition
    ├── 04-patterns.md           ← interaction/content patterns + ethics
    └── 05-application.md        ← Simtudduror mapping, blueprint, review gate
```
