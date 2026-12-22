# Deepstash design system plan

Source: [deepstash-design.prompt.txt](deepstash-design.prompt.txt), preserved verbatim.
First analysis: 2026-11-15. **Re-analysed and corrected: 2026-12-22**, after the user reported that the
project had misunderstood the prompt. This version replaces the earlier interpretation.

**Explicit** means the prompt says it, **inferred** is our reading, and **open** needs the user.
The standing rules in [init.plan.md](init.plan.md) also apply.

## 1. What the prompt says

| Prompt | Meaning |
| --- | --- |
| "now I choose the Deepstash app" | The choice is made. Deepstash is **the** design direction, not one input to weigh |
| "extract all screen component, design pattern, design UI principal, the screen composition, UI components, and all things about that app" | Complete extraction. Nothing is left out because an agent dislikes it |
| "into this project as design and as skills" | Two outputs: design docs and reusable skills |
| "make sure future UI design will according to those information" | Mandatory for all future UI work |
| "I need as detailed as possible" | Depth matters; a summary is not enough |
| "Keep the information in this project and then push to origin" | Stored in the repository and pushed |
| "Later until I told you about the further prompt" | Stop after extraction. Applying it to the app waits for the next prompt |

## 2. What the earlier plan got wrong

| # | Earlier plan did | Correction |
| --- | --- | --- |
| 1 | Mixed extraction with product decisions: rejected accounts, community posts, streaks and promotions | The prompt asks for extraction. Describing a pattern and deciding to use it are separate steps (section 4) |
| 2 | Turned those opinions into "non-negotiables" and review blockers | The user did not state them in either prompt. They are proposals until approved |
| 3 | Justified them with "preceding research" that is not in the repository | An uncheckable source cannot support a binding rule |
| 4 | Accepted the extraction as complete | It has known gaps (section 3) |
| 5 | Made "no account" permanent | This conflicts with the account and post API that the initialization prompt told us to document |
| 6 | Presented the old look as a baseline to protect | It is only the current state until the next prompt. Deepstash is the target |
| 7 | Delivered 14 files and 1,852 lines in one commit | The standing rule requires small commits |

The earlier plan was right to leave app code unchanged, keep the prompt verbatim, create two skills and
label sampled or inferred values.

## 3. Extraction status

| Asked for | Where | Status |
| --- | --- | --- |
| Design principles | [01-foundations](../design/deepstash/01-foundations.md) | Done |
| UI and screen components | [02-components](../design/deepstash/02-components.md) | 26 component sections plus do/don't rules; limited to what was captured |
| Screen composition | [03-screens](../design/deepstash/03-screens.md) | Present, with the gaps below |
| Design patterns | [04-patterns](../design/deepstash/04-patterns.md) | Present, but mixed with adopt/reject opinions |
| "All things about that app" | [00-source-and-method](../design/deepstash/00-source-and-method.md) | **Incomplete** |
| Skills | [deepstash-ui](../../.agents/skills/deepstash-ui/SKILL.md), [design-review](../../.agents/skills/design-review/SKILL.md) | Exist, but enforce unapproved product rules |
| Future UI follows it | `AGENTS.md` and both skills | Done |
| Pushed | `origin/feat/designing` at `1db732a` | Done |

Known gaps:

- **Eight screens have no traceable source:** topics, recommendations, review proof, email login, OTP,
  trial reminder, Library and journey detail. The welcome screen has no capture of its own either.
- **Flows are only listed.** Eight flows covering 67 screens have a name, count and link, but no
  step-by-step record of screens, actions and transitions.
- **The count is inconsistent.** The page says 30 screens but links 39 different screen IDs.
- **Some values are not measured.** Colours are sampled or derived, the native serif is unidentified, and
  motion timings are inferred. These labels must stay.

Limits: Mobbin shows only a sample of the app. "All" means everything that can be observed, with the rest
listed as missing. Do not fill gaps with invented detail.

## 4. Extraction first, decisions second

1. **Reference:** what Deepstash does, recorded completely and neutrally, including accounts, community,
   streaks and subscriptions.
2. **Application:** what this app uses. The user decides, through a later prompt.

Agents may recommend, but must label it a recommendation. These existing rules are **proposals awaiting
the user**, not requirements:

| Topic | Agent proposal | Prompt basis |
| --- | --- | --- |
| Accounts | None | None; the documented API has accounts |
| Community posts | One curated outbound link | None; the documented API has posts and likes |
| Streaks | Defer, without pressure | None |
| Ads, trials, subscriptions | Never | None |
| Home layout | Near-white, two columns | Follows Deepstash; details open |
| Reader surface | Paper by default, dark as an option | Follows Deepstash; details open |

Accessibility, honest content (no invented ratings or citations) and working reader gestures remain normal
quality requirements.

## 5. How this fits the initialization prompt

- **Bare React Native:** Deepstash is an iOS reference. The later redesign must work on Android and iOS
  using React Native core, without Expo or a gradient library.
- **Feature structure:** design components stay inside their feature until more than one feature uses them.
- **Roles:** neither the earlier plan nor its journal records Antigravity for the research or Jev for
  the design decisions. Use them later unless the user directs otherwise for that task.

## 6. Acceptance

- [x] Deepstash recorded as the chosen direction.
- [x] Design docs and two skills exist, and future UI work must use them.
- [x] App code unchanged by this task; rewritten later in [fresh-app.plan.md](fresh-app.plan.md).
- [x] Prompt preserved verbatim.
- [x] Pushed to `origin` (`1db732a`).
- [x] Links and repository checks passed on 2026-11-15, per the
      [journal](../../.agents/journal/2026-11-15-deepstash-design.md); not re-run for this correction.
- [ ] Every observable screen has a traceable source.
- [ ] All eight flows are documented step by step.
- [ ] The screen count is corrected.
- [ ] Reference facts are separated from product decisions in the docs and skills.
- [ ] The user has decided the proposals in section 4.

The extraction is therefore **delivered but not complete**.

## 7. Follow-up work

Not done by this correction, which changes plans only:

1. Re-capture the missing screens and document the eight flows.
2. Make `04-patterns.md` neutral and move app decisions into `05-application.md` as proposals.
3. Remove unapproved product rules from `deepstash-ui` and `design-review` (`AGENTS.md` is done).
4. Done on 2026-12-23: the app UI was rewritten, see [fresh-app.plan.md](fresh-app.plan.md).
