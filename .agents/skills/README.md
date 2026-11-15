# Project skills

These are project-local Agent Skills for `simthudduror`. Load one explicitly when its `description` matches the task; they do not replace `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/DEVELOPMENT.md`, or the task's `*.plan.md`.

| Skill | Use when |
| --- | --- |
| [`project-architecture`](project-architecture/SKILL.md) | Any feature, refactor, test, API, branch, or agentic-workflow task. Encodes the architecture rules from `docs/plans/init.prompt.txt`. |
| [`deepstash-ui`](deepstash-ui/SKILL.md) | Building, restyling or extending any screen/component. Encodes the Deepstash-derived visual system in `docs/design/deepstash/`. |
| [`design-review`](design-review/SKILL.md) | Reviewing a UI change, screen, PR or mockup against that system; returns severity-ranked findings and a merge gate. |
| [`orca-team`](orca-team/SKILL.md) | The user explicitly asks for the Orca team harness or supervised Orca orchestration. Encodes the current roles and commands. |

Design source of truth: [`docs/design/README.md`](../../docs/design/README.md). It is derived from the
Deepstash reference captured on 2026-11-15 and adapted to this app; it does not override the
architecture rules or a task's explicit instruction.

Source prompt: [`docs/plans/init.prompt.txt`](../../docs/plans/init.prompt.txt). Interpretation: [`docs/plans/init.plan.md`](../../docs/plans/init.plan.md). Journal: [`../journal/README.md`](../journal/README.md).

The source prompt's orchestration assignment was changed by the user on 2026-11-14. The current roles are in `orca-team/SKILL.md`; do not follow the source prompt's older Codex-principal assignment.
