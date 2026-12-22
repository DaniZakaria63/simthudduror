# Initialization plan

Source: [init.prompt.txt](init.prompt.txt), preserved verbatim.
First analysis: 2026-11-14. **Re-analysed and corrected: 2026-12-22**, after the user reported that the
project had misunderstood the prompt, and updated the same day with two later instructions:

1. Follow the author's bare React Native reference app in architecture, rules, taste and code quality.
2. **No journaling**, because it burns tokens. This replaces the prompt's `.agents/journal` line.

Labels used below:

- **Explicit**: the prompt says it. Quotes keep the original spelling.
- **Inferred**: our reading. It can be wrong, and the user can overrule it.
- **Open**: only the user can decide. Do not settle it silently.

If this plan, `AGENTS.md`, a skill or any other doc conflicts with an explicit prompt line, the prompt
wins unless the user has changed it later.

## 1. What the prompt is

These are standing rules for **all future work**, not a one-time documentation task. The closing line
says: "All those information supopsed to be extracted to all this codebase accordingly." The rules must
therefore be visible in how the code is built, not only described in Markdown.

## 2. What the earlier plan got wrong

| # | Prompt says | Earlier plan did | Correction |
| --- | --- | --- | --- |
| 1 | "focus on native android and native ios. The javascript side is only to support them." | Said TypeScript supports "shared reader behavior", ruled out native work, and accepted unchanged native hosts as success | Native means a bare app without Expo (section 3) |
| 2 | "Each feature has its own component, service, local, state, and ui management" | Reduced it to "when required" and said the layers "add no value today" | A feature owns all of them; folders are created as needed (section 4) |
| 3 | Extract the API contracts "for futher work" | Treated extraction as the finish line and stressed that the reader stays offline | The provider is the intended API for later work (section 5) |
| 4 | Codex is principal, OpenCode is executor | Replaced the assignment with the reversed roles as the permanent rule | Record the prompt's roles and the later change separately (section 7) |
| 5 | "Use Jev by Typesafe to help all model decision." | Applied it to a few checkpoints | It applies to every model decision, in an advisory role (section 7) |
| 6 | "Read verbatim and deeply analyze" | Paraphrased the prompt into a table, then marked everything complete | Quote each rule and report gaps honestly (section 8) |

## 3. Native first

**Explicit:** React Native CLI; the focus is native Android and native iOS; JavaScript only supports them.

**Clarified by the author on 2026-12-22:** the point is React Native that goes to native directly, instead of
full Expo or heavy reliance on it. The reference app shows what that means:

- A bare app that owns and commits `android/` and `ios/`; no Expo modules or config plugins.
- Native changes are minimal and deliberate. TypeScript is the shared core; Kotlin and Swift are for
  platform integration.
- Preference order: React Native core, a maintained native library, then a small TurboModule of our own
  behind a typed wrapper.

An earlier draft of this correction inferred that gestures and rendering should move to Kotlin/Swift. That
was wrong. The Reader's core `Animated` and `PanResponder` engine fits the reference and stays.

This project already has no Expo dependency. Rules: [native-and-dependencies](../rule/native-and-dependencies.md).

## 4. Architecture and code pattern

| Prompt | Meaning | State on 2026-12-22 |
| --- | --- | --- |
| "Modular by feature based" | Code is grouped by feature under `src/features/<feature>` | Done |
| "Each feature has its own component, service, local, state, and ui management" | A feature owns `screens`, `components`, `hooks`, `services`, `schemas`, `store` and its pure modules | Done; as in the reference, only needed folders exist |
| "closed from others" | Other code uses only a feature's `index.ts` | Done; enforced by lint |
| "used by more than one feature ... global component" | It moves to `src/shared/components` | Rule recorded; no component qualifies yet |
| "All agentic code creation ... under .agents/journal" | Withdrawn by the author on 2026-12-22 | Retired |
| Top imports/variables, middle UI, bottom styling; "Another files adjust accordingly" | Fixed reading order for React files; an equivalent order elsewhere | The four files with styles have imports, then UI, then styles |
| "Write unit test with coverage > 80%" | Strictly above 80% | 81% gate; last recorded 99.58 / 91.86 / 100 / 99.57% |

Rules: [architecture](../rule/architecture.md), [code style](../rule/code-style.md), [testing](../rule/testing.md).

## 5. API provider

**Explicit:** `~/WebstormProjects/maulid.id` is "the original and the only source of endpoint", and "all
api data contract" is extracted into `docs/api` for further work.

- [docs/api](../api/README.md) holds eight account/post routes from a snapshot taken 2026-11-14 07:20:31 UTC.
- That checkout **does not exist on this machine** as of 2026-12-22, so freshness could not be checked.
  Restore it and re-extract before any API work. Never invent an endpoint.
- **Inferred:** contracts were requested because the app is expected to use this API later. "Offline" and
  "no account" describe the current app; the prompt does not set them as permanent rules.
- Networking still starts only with its own prompt. This prompt asks for contracts, not a client.

## 6. Prompts, branches and delivery

| Prompt | Rule |
| --- | --- |
| "One work of plan prompt ... specific worktree by specific branch" | One prompt, one branch, one worktree |
| "Small commit is necessary" | Several small commits named `{feature name}: {short changes description}`; no single bulk commit |
| "Push to origin when all work done" | Normal push after checks and review; no force-push |
| "Remove worktree when human said the branch been merged" | Keep it until the user says so, then **do** remove it |
| `*.prompt.txt` then `*.plan.md` | Keep the prompt verbatim; write the analysis beside it with the same base name |

## 7. Orchestration

| Role | Prompt (explicit) | Current, set by the author on 2026-12-22 |
| --- | --- | --- |
| System analyst and principal | Codex GPT Sol, high | OpenCode Go DeepSeek V4.1 Flash 1214, high |
| Executor for "mostly all tasks" | OpenCode Go DeepSeek Flash V4.1, high | The same DeepSeek model in a separate session, low or high |
| Research and searching | Antigravity | `mainagy` with Gemini 4 Neon, xhigh |
| Help with "all model decision" | Jev by TypeSafe | Unchanged |

Codex has no role. See ADR-015 in [DECISIONS.md](../DECISIONS.md).

A direct instruction for a task always wins. For example, "do not use subagent or worker" means one agent
does all of it. Jev advises; it never approves work.

## 8. Requirement status

| Requirement | Status |
| --- | --- |
| Read the codebase first | Done |
| Native focus: bare React Native, no Expo | Done |
| Modular, isolated features | Done |
| Feature-owned areas | Done, following the reference layout |
| Global component rule | Recorded; not yet needed |
| Journal | Withdrawn by the author |
| React file structure | Done |
| Coverage above 80% | Done: 102 tests, 99.58 / 91.86 / 100 / 99.58% on 2026-12-22 |
| API contracts extracted | Done for the dated snapshot; freshness unverified |
| Branch, small commits, push | Done for initialization |
| Worktree removal | Open; the branch is merged in Git, but no user confirmation is recorded |
| Named roles | Updated by the author to DeepSeek and Neon |
| Three React Native references | Done: [react-native.md](../references/react-native.md) |
| Rules extracted across the codebase | Done in `AGENTS.md`, `docs/rule/` and the `project-architecture` skill |

## 9. Follow-up work

1. Restore the provider checkout and re-extract the contracts before API work.
2. Give the theme semantic colour tokens when the Deepstash redesign is planned.
