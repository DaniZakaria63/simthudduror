# Development workflow

Rules live in [docs/rule/](rule/README.md); the agent entry point is [AGENTS.md](../AGENTS.md).

## Prompts and plans

1. The author's prompt is `docs/plans/<task>.prompt.txt`. Never edit it.
2. The agent writes a short `docs/plans/<task>.plan.md`: scope, decisions, open questions.
3. One prompt gets one branch, and a worktree when the prompt asks for it. Follow-up requests stay on the
   current branch.
4. Implement with tests, verify, update the affected doc in the same change, and report in the chat.
5. Commit in small steps (`{feature}: {short summary}`) and push only when told or when the plan
   includes it. Remove a worktree once the author says the branch is merged.

There is no journal.

## Checks

| Command | Purpose |
| --- | --- |
| `npm run lint` | ESLint and layer boundaries |
| `npm run typecheck` | TypeScript |
| `npm test` | Jest with the 81% coverage floor |
| `npm run format:check` | Prettier |
| `npm run android:build` | Android debug build, for native or dependency changes |

iOS builds need macOS.
