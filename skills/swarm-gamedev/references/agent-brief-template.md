# Agent brief: <short task name>

Copy this for every worker agent. Fill every section; an empty "Done when"
means the brief is not ready.

## Goal

<One or two sentences: the outcome, not the steps.>
Spec items: <G-3, G-4, F-1>

## Context

- Read first: `SPEC.md` (sections <4, 5>), `<CLAUDE.md>`, `<src/player/README.md>`
- Current state: <what exists, what is broken, what was tried>
- Interfaces you depend on: <e.g. `PlayerApi.take_hit(damage, source)` in `src/player/player_api.*` - read-only>
- References: <docs/reference/ref-03.png, clip of the behaviour we want>

## Constraints

- Values come from the **Feel constants** table and `<path/to/feel_constants.*>`; no magic numbers.
- Do not change public interfaces other agents use. If you need a change, describe it in your report instead.
- <Multiplayer: feel effects are local and cosmetic; never touch authoritative state or the global time scale.>
- <Performance budget, platform limits, style rules.>
- Out of scope: <things that look related but are not this task>

## Files you own

You may create and edit only these. Everything else is read-only.

- `<src/player/**>`
- `<tests/player/**>`

Shared files you need changed (constants, project settings, input map, scenes
owned by others): list the exact change in your report; the integrator applies it.

## Done when

- [ ] `<build or headless test command>` passes; paste the command and the last lines of output
- [ ] New or updated tests cover <G-3, G-4>, and each test asserts its input set is non-empty
- [ ] Screenshot or 5-10 s clip of <the behaviour> saved to `<path>`, compared against <reference>, with one line on what matches and what does not
- [ ] <Concrete behaviour check, e.g. "tap jump reaches ~1.5 tiles, hold reaches 3 tiles">
- [ ] No files changed outside "Files you own" (`git diff --stat` in the report)

## Report back

1. What changed, file by file, in a few lines
2. Evidence for each Done-when item (command output, image or clip path)
3. Anything you could not finish, and why
4. Requested changes to shared files or interfaces
5. Suggested Feel-constants changes with the reason
