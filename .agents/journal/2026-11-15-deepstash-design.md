# 2026-11-15 — Deepstash design system extraction

## Source and scope

- Source prompt: [`docs/plans/deepstash-design.prompt.txt`](../../docs/plans/deepstash-design.prompt.txt)
  (verbatim, 2026-11-15).
- Interpretation plan: [`docs/plans/deepstash-design.plan.md`](../../docs/plans/deepstash-design.plan.md).
- Branch/worktree: `feat/designing` at
  `/home/dani/orca/workspaces/simthudduror/feat-designing`; baseline `5f872fb`.
- Task type: documentation, design-system and agent-guidance. **No app code, tests, native hosts,
  dependencies, navigation or behaviour were changed.**

## What was created

| Path | Purpose |
| --- | --- |
| `docs/design/README.md` | Index, status, adopt/reject policy, review gate |
| `docs/design/deepstash/00-source-and-method.md` | Mobbin evidence, product model, 30-screen/8-flow inventory, limitations |
| `docs/design/deepstash/01-foundations.md` | Colour, type, spacing, shape, elevation, motion, a11y, token sketch |
| `docs/design/deepstash/02-components.md` | 27 component anatomies with states and do/don't |
| `docs/design/deepstash/03-screens.md` | IA, 16 screen blueprints, composition rules |
| `docs/design/deepstash/04-patterns.md` | Reading, onboarding, community, gamification, ethics, what not to copy |
| `docs/design/deepstash/05-application.md` | Simtudduror mapping, proposed blueprints, token adoption, conflicts, definition of done |
| `.agents/skills/deepstash-ui/SKILL.md` | Build-time skill: tokens, workflow, component cheat sheet, failure modes |
| `.agents/skills/design-review/SKILL.md` | Audit skill: severity model, checklist, output format, merge gate |
| `.agents/skills/README.md` | Index updated with both skills |
| `AGENTS.md` | New "Design system" rules; protects legacy baseline and reading contract |
| `docs/plans/deepstash-design.prompt.txt` | Source prompt preserved verbatim |
| `docs/plans/deepstash-design.plan.md` | Interpretation, scope, decisions, acceptance, verification plan |

## Evidence and decisions

- Deepstash iOS captured from Mobbin on 2026-11-15: 30 screens and 8 flows. Canonical links are in the
  evidence page; labels are descriptive and marked when a screen was seen but its id was not retained.
- Palette sampled from four WebP captures with Pillow median-cut (12 colours). Values are approximate
  (±2–3/channel) and labelled "sampled"; derived values are labelled "derived".
- Public landing CSS confirms Lexend + system serif and brand hexes `#F46653`, `#EBAB23`, `#00B875`,
  `#2672EE`, `#1A1A1A`.
- Typography: the native app's exact serif is not identifiable from captures; the spec uses the
  platform serif stack (Georgia / Noto Serif) and treats a bundled display face as an open decision.
- Motion timings are inferred from settings copy and static states; they are design intent, not
  measured runtime values.
- Deliberate separation: adopt the visual language and reader composition; reject trial/discount
  pressure, paid streak freezes, locked icons, accounts, UGC feeds and promo banners. Reasons are in
  `04-patterns.md`.
- The shipped Home/Reader remain on legacy navy/cream tokens. `AGENTS.md` now forbids opportunistic
  restyling; a redesign needs its own prompt/plan.
- No Mobbin screenshots were vendored into the repo (copyright, size, expiring URLs). Links are cited
  instead.

## Verification (observed)

All commands run from the worktree on 2026-11-15. `node_modules` was absent, so `npm ci` was run first
(889 packages, 5 s).

| Check | Command | Result |
| --- | --- | --- |
| TypeScript | `npm run typecheck` | Exit 0, no output |
| Lint | `npm run lint` | Exit 0, no output |
| Tests | `npm test -- --runInBand` | 7 suites / 102 tests passed, 0 failed, 5.96 s |
| Coverage (Jest default run) | included above | Statements 99.58 %, branches 91.86 %, functions 100 %, lines 99.57 % |
| Docs relative links | Node check over `docs/design`, plan, skills, `AGENTS.md` | 33 links checked, 0 missing |
| Placeholders | `grep -RInE 'TODO\|TBD\|FIXME' docs/design .agents/skills/deepstash-ui .agents/skills/design-review` | none |
| Whitespace | `git diff --check` | clean |

Not run: Android/iOS builds, native device checks, visual screenshots. No native code, dependency or
asset changed, so they are not applicable to this docs-only change. iOS remains unverifiable on Linux.

## Limitations and follow-up

- The design system is **documented, not implemented**. Home/Reader still look like the shipped
  legacy build until a redesign task is approved.
- Mobbin is a sample; some screens seen in the broad search lack retained ids. Do not cite those as
  verified inventory.
- Font licensing and bundling (Lexend or a display serif) are unresolved; the safe default is the
  platform serif stack.
- Open conflicts listed in `05-application.md § 6` need owner decisions: navy vs near-white, 3-col vs
  2-col, black vs paper reader, community doorway scope, streaks.
- A future plan should add tokens under a `ds` namespace, migrate one screen per PR, and capture
  before/after screenshots plus both-platform checks where possible.

## Delivery

- Commit subject: `design: add Deepstash design system and UI skills`
- Branch: `feat/designing` → `origin` (normal push, no force).
- Worktree retained until the human confirms the branch is merged.
- `opencode.json` is an untracked user file and was not staged.
