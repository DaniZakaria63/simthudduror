# AGENTS.md

Bare React Native 0.88.1 app (no Expo): an offline syair/maulid reader. `android/` and `ios/` are
committed, first-class projects; keep native changes minimal and deliberate.

## Where knowledge lives

- `TASTE.md` (local, gitignored): the author's style and the reference app it comes from.
- `docs/rule/`: development rules. Start at `docs/rule/README.md`; read only the file you need.
- `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`: system design and decisions.
- `docs/api/`: backend contracts. `docs/design/`: the Deepstash design reference.
- `docs/plans/`: the author's prompts (`*.prompt.txt`, never edit) and agent plans (`*.plan.md`).

## Hard rules

- **No journaling.** Do not write journal, diary, evidence or session-log files. A decision goes in the
  plan or `docs/DECISIONS.md`; the final report goes in the chat. `.agents/journal/` is retired: do not
  read or add to it.
- **Commit or push only when told, or when the plan includes it.** Message: `{feature}: {short summary}`,
  one change per commit, no AI co-author trailer or attribution.
- **Never destroy work:** no `stash`, `reset` or `checkout -- <path>` on a dirty tree; never delete
  Markdown or force-push without asking.
- **English** for code, tests, docs and commits. The app's UI copy is Indonesian.
- **No Expo**, Expo modules or config plugins.
- **No comments in new code.** Leave existing ones unless they are wrong.

## Commands

- Install `npm ci`; run `npm start`, `npm run android`, `npm run ios` (macOS only)
- Verify: `npm run lint && npm run typecheck && npm test`; also `npm run format:check`
- One test: `npm test -- HomeScreen --coverage=false`
- Android debug build: `npm run android:build`

## Architecture

- One-way dependencies: `src/app -> src/features -> src/shared`. Lint enforces it.
- Import a feature from outside only through `features/<name>/index.ts`.
- Screens that leave their feature take callbacks (`onOpenSyair`, `onBack`);
  `src/app/navigation/<feature>Routes.tsx` binds them. Features never import `src/app`.
- Route names come from `RootRoute`, never string literals.
- `@/` maps to `src/` (`babel.config.js`, `tsconfig.json`, `jest.config.js`, `.eslintrc.js`: change all
  four together). Use relative imports inside a feature.
- Tests are colocated in `__tests__/`. All four coverage metrics stay at or above 81%.

## Gotchas

- Reader transforms: translate on the outer view, scale on the inner one. Do not reorder them.
- iOS cannot be built on Linux; report it as unverified.
- The backend is `~/WebstormProjects/maulid.id`. Re-extract `docs/api` before API work; never invent
  an endpoint.
- UI work follows `docs/design/` and the `deepstash-ui` skill.
- Use the `orca-team` harness or subagents only when the author asks for them.
