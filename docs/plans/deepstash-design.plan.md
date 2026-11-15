# Deepstash design system — plan

Source prompt: [`deepstash-design.prompt.txt`](deepstash-design.prompt.txt) (verbatim, 2026-11-15).
Branch/worktree: `feat/designing` · `/home/dani/orca/workspaces/simthudduror/feat-designing`.

## Interpretation

The user selected the **Deepstash** design reference and asked for its screens, components, patterns,
principles and composition to be extracted into this project as documentation **and** as reusable
skills, so future UI work follows it. The work must be kept in the repository and pushed to `origin`.
Implementation of a redesign is explicitly deferred ("later until I told you about the further
prompt").

This is a **documentation, design-system and agent-guidance** task. It does not restyle the app, add
screens, change the reader, or add dependencies.

## Source analysis

- Deepstash iOS, captured from Mobbin on 2026-11-15: 30 screens and 8 flows, plus the earlier
  targeted searches (home, reader, onboarding). Screen ids and links are recorded in
  [`docs/design/deepstash/00-source-and-method.md`](../design/deepstash/00-source-and-method.md).
- Deepstash public landing CSS: Lexend (sans) + system serif; brand hexes `#F46653`, `#EBAB23`,
  `#00B875`, `#2672EE`, `#1A1A1A`.
- Palette sampled from four representative captures with Pillow median-cut (12 colours), not from an
  official token export.
- Repository baseline: two-screen RN app, legacy navy/cream tokens in `src/shared/theme/tokens.ts`,
  `AGENTS.md` architecture and verification rules, project skills in `.agents/skills/`.
- Market context from the preceding research: free/no-ads/no-account is the scarce position; UGC and
  news feeds add moderation/regulatory cost. The design system must not smuggle those back in.

## Decisions

1. **Docs are canonical, the skill is the working summary.** Full spec lives in
   `docs/design/deepstash/`; `deepstash-ui` summarises and links; `design-review` audits. This avoids
   two divergent copies.
2. **Two skills, not one.** Build guidance and review guidance have different triggers and outputs.
3. **Legacy screens are the baseline, not a violation.** The shipped Home/Reader keep the navy/cream
   tokens until a redesign plan is approved. AGENTS.md states this explicitly.
4. **Adapt the visual language, reject the growth mechanics.** Pastel cards, serif hierarchy, reader
   composition and progressive disclosure are adopted. Trial banners, streak freezes, locked icons,
   UGC feeds and accounts are explicitly rejected, with reasons.
5. **No token or code changes now.** A future plan adds a `ds` token namespace and migrates one screen
   at a time, so the migration cannot break the shipped app.
6. **No third-party images committed.** Mobbin links are cited; screenshots are not vendored into the
   repository (copyright, size, and expiring image URLs).
7. **Confidence is labelled.** Sampled colours, unverified fonts, inferred motion and non-retained
   screens are marked as such in the evidence page.

## Scope

In:

- `docs/design/README.md` and six Deepstash reference pages.
- `.agents/skills/deepstash-ui/SKILL.md`.
- `.agents/skills/design-review/SKILL.md`.
- `.agents/skills/README.md` index update.
- `AGENTS.md` design-system rules and review gate.
- This prompt/plan pair and a journal entry.

Out:

- Any change to `src/**`, tests, native hosts, dependencies, navigation, behaviour or visuals.
- A new theme module, token migration, font assets, gradient library, screenshots or Figma files.
- Accounts, community/UGC features, moderation tooling, analytics or monetisation.
- A redesign implementation prompt (the user will provide it later).

## Acceptance

- [x] The selected reference is identifiable and traceable to screen/flow links and a capture date.
- [x] Colour, typography, spacing, shape, elevation, motion and accessibility foundations are specified
      with tokens.
- [x] Component anatomy and states are specified.
- [x] IA and per-screen composition blueprints are specified.
- [x] Interaction, content and ethical patterns are specified, including what not to copy.
- [x] An application map, conflict list, token adoption plan and definition of done for this app exist.
- [x] Two skills exist and are listed in the project skills index.
- [x] `AGENTS.md` requires the skills for future UI work and protects the legacy baseline.
- [x] Prompt preserved verbatim; plan written before implementation; journal records evidence.
- [ ] Docs links resolve; no raw placeholders or fake links.
- [ ] Repository checks relevant to a docs-only change pass.
- [ ] Branch pushed to `origin` without force.

## Verification plan

```sh
# docs integrity (no dead relative links, no placeholder markers)
grep -RIn "TODO\|TBD\|FIXME" docs/design .agents/skills/deepstash-ui .agents/skills/design-review
# repository checks (unchanged code, but prove no regression)
npm run typecheck
npm run lint
npm test -- --runInBand
git diff --check
```

Native builds are not required because no native code, dependency or asset changed. iOS remains
unverifiable on Linux.

## Delivery

Commit on `feat/designing`, pushed to `origin`. The worktree stays until the human confirms merge.
No force-push. `opencode.json` is an untracked user file and is not staged.
