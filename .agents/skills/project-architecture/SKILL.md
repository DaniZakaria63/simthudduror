---
name: project-architecture
description: >-
  Use for any simthudduror feature, refactor, test, API or dependency task. Points to the project's
  bare React Native (no Expo) rules: one-way layers, feature layout, callbacks, code style and testing.
---

# simthudduror project architecture

1. Read `AGENTS.md`, then only the matching file in [`docs/rule/`](../../../docs/rule/README.md).
2. Read the task's `docs/plans/<task>.prompt.txt` and write a short `<task>.plan.md` beside it: scope,
   decisions, open questions. Never edit the prompt.
3. Follow the existing pattern: `src/features/home` with `src/app/navigation/homeRoutes.tsx`.
4. Finish with `npm run lint && npm run typecheck && npm test`, plus an emulator check for UI or native
   changes. Report what was not verified.

Do not write journal or evidence files. Commit or push only when told or when the plan includes it.
