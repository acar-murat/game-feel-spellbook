# Review checklist

For a read-only reviewer subagent (`tools: Read, Grep, Glob`) in a fresh
context. Inputs: `SPEC.md`, the agent brief, the diff (or branch name), and the
worker's report. The reviewer reports findings; it does not edit code.

Suggested reviewer definition (`.claude/agents/game-reviewer.md`):

```markdown
---
name: game-reviewer
description: Reviews a worker's diff against SPEC.md and its brief before merge. Read-only.
tools: Read, Grep, Glob
---
Work through review-checklist.md for the given diff. For each item answer
pass / fail / not applicable with a file:line reference. End with a verdict:
MERGE, MERGE AFTER FIXES (list them), or REJECT (why).
```

## 1. Spec match

- [ ] Every spec item named in the brief is implemented as written, not "close enough"
- [ ] Nothing was built that the spec lists as out of scope
- [ ] Behaviour changes that are not in the spec are flagged (they need a spec update or removal)

## 2. Ownership

- [ ] Every changed file is in the brief's "Files you own" list
- [ ] No edits to shared files (constants, project settings, input maps, scene roots, registries) unless the brief allowed it
- [ ] Public interfaces used by other agents are unchanged, or the change is listed in the report

## 3. Evidence

- [ ] The build or test command and its output are in the report, and the output shows a pass
- [ ] Tests actually exercise the new behaviour; collection-based tests assert the collection is non-empty
- [ ] A screenshot or clip exists for visual or feel changes and was compared with the reference
- [ ] Each Done-when item is checked with evidence, not just ticked

## 4. Feel and numbers

- [ ] New tunable values live in the feel-constants file and are listed in SPEC.md section 5
- [ ] No magic numbers for speeds, timings, shake, hitstop, damage
- [ ] Frame counts and durations are frame-rate independent (scaled by delta time or converted from frames at a stated rate)
- [ ] Hitstop is local (attacker and target), not a global time-scale change

## 5. Multiplayer safety (skip for single-player)

- [ ] Cosmetic feedback (shake, flash, hitstop, sounds, numbers) runs on the client only and never changes authoritative state
- [ ] Anything marked `sim` in the constants table runs the same on server and client
- [ ] No global clock changes (`Engine.time_scale`, `Time.timeScale`, `SetGlobalTimeDilation`, ...) outside killcam, replay, pause or menu code
- [ ] Client input changes go through the existing prediction and reconciliation path

## 6. Code health

- [ ] No dead code, debug prints or commented-out blocks left behind
- [ ] No new dependency or plugin without a reason in the report
- [ ] Generated or cache folders were not committed (`Library/`, `.godot/`, `Intermediate/`, `Binaries/`, `node_modules/`)
- [ ] Errors are handled where the engine can return null or fail (missing nodes, assets, network)

## 7. Verdict

- **MERGE** - all items pass
- **MERGE AFTER FIXES** - list each fix with file:line
- **REJECT** - wrong approach or spec mismatch; say what the next brief should change
