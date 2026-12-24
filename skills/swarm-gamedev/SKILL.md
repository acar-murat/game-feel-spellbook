---
name: swarm-gamedev
description: Build or extend a game with parallel Claude Code agents without the chaos. Interview the user into a SPEC.md, lock gameplay before polish, split work by module so agents never share a file (worktrees, one owner per file), make every agent pass a verification loop (build/test command, screenshot or gameplay clip compared with references, "done when" list), review diffs against the spec with a read-only subagent, and keep context clean. Use when the user says "swarm it", "cook", "mega cook", "zerg it", "spin up agents", "build me a game", or asks for several features, heroes, levels or systems at once.
---

# swarm-gamedev

Parallel agents multiply output and mistakes at the same rate. What keeps a swarm
reliable is not more agents or louder prompts but four things: a written spec,
clean file ownership, a check each agent must pass, and an independent review.
This skill turns a casual "swarm it" into that process.

Templates live next to this file:

- `references/SPEC-template.md` - the game spec, with numbered testable items and a feel-constants table
- `references/agent-brief-template.md` - the brief every worker agent gets
- `references/review-checklist.md` - what the reviewer checks before anything merges

## The pipeline

```
interview -> SPEC.md -> (fresh session) plan & split -> parallel workers in worktrees
         -> each worker: build/test + visual check + done-when evidence
         -> read-only reviewer: diff vs spec -> merge one at a time -> playtest -> repeat
```

### 1. Interview, then write SPEC.md

Do not start coding from a one-line idea. Ask the user questions until you could
write the spec yourself, then write it to `SPEC.md` from `references/SPEC-template.md`.
Ask one batch of questions at a time, and offer defaults so they can answer "yes".

Cover at least: genre and camera, the core loop in one sentence, controls per
platform, single-player or multiplayer (and who is authoritative), target
hardware and frame rate, art direction with 2-3 reference images or games, the
smallest playable slice, and what is explicitly out of scope.

Every requirement gets a number (`G-3`, `F-2`) and must be testable: "the player
can double jump" becomes "G-3: pressing jump in the air once after leaving the
ground gives a second jump of 60% height; a third press does nothing."

Put every tunable number in the **Feel constants** table (jump height, coyote
time, hitstop frames, shake strength). That table is the single source of truth:
code reads from one constants file or resource that mirrors it, never from magic
numbers scattered across scripts.

When the spec is written, **start a fresh session** to build from it. The
interview context is noise for the builders; SPEC.md carries what matters.

### 2. Lock gameplay before polish

Order the work in phases and do not start a phase until the previous one passes:

1. **Grey box**: core loop playable with placeholder shapes. Movement, one
   enemy or opponent, win and lose. Ugly is fine.
2. **Feel**: input buffering, coyote time, acceleration curves, hit feedback,
   camera. Tune values in the feel-constants table, ideally live through an
   in-game debug panel with sliders so the user tunes by hand instead of
   re-prompting.
3. **Content**: more levels, enemies, heroes, items, built on the locked systems.
4. **Polish**: art, VFX, audio, menus, lighting.

Polish on an unlocked core gets thrown away. If gameplay changes during polish,
stop the polish agents first.

Cheap throwaway prototypes are fine in phase 1: have two or three agents build
rival versions of a mechanic in separate worktrees, play them, keep the fun one,
delete the rest.

### 3. Split by module so agents never collide

Plan the split before spawning anyone. Write it into the plan as a table:

| Agent | Owns (may write) | Reads only | Done when |
|---|---|---|---|
| movement | `src/player/**` | `src/core/constants.*` | G-1..G-4 pass |
| enemies | `src/enemies/**` | `src/player/player_api.*` | G-5..G-7 pass |

Rules:

- **One owner per file.** Two agents never write the same file in the same
  round. Shared files (constants, project settings, scene roots, input maps,
  autoload or singleton registries) belong to one integrator: you, or a single
  named agent. Others request changes in their report.
- **Split along folders and interfaces**, not along features that cut through
  every file. If two tasks need the same file, either serialise them or first
  extract an interface the owner publishes.
- **Isolate each worker in its own git worktree** (`claude -w <name>`, or the
  Agent tool's worktree isolation). Engines keep caches and generated files;
  list what a new worktree needs copied in `.worktreeinclude`, and make sure
  each worktree can build on its own.
- **Binary and scene files** (Unity scenes and prefabs, Godot `.tscn`, Unreal
  `.uasset`) do not merge well. Give each to exactly one agent, or have agents
  build content from code and let the integrator wire scenes.
- **Size the swarm to the work.** Three to six focused agents beat thirty
  overlapping ones. Every agent costs tokens and review time, and parallel
  output grows the merge queue as fast as the code.
- Mechanical bulk changes (rename across 40 files, add a field to every enemy)
  suit `/batch`, which cuts the change into independent units with their own
  worktrees.

### 4. Brief every agent properly

Each worker gets a brief from `references/agent-brief-template.md`:
**Goal / Context / Constraints / Done when / Files you own**. Name the spec
items it must satisfy, the exact verification command, and what evidence to
return. A worker that does not know when it is done will either stop early or
wander into other agents' files.

### 5. The verification loop every agent must pass

A worker is not done until it shows evidence for all of these:

1. **Build and test.** Run the project's compile or headless test command and
   paste the command plus the tail of its output. Examples: `godot --headless
   --path . -s res://tests/run_tests.gd`, Unity `-batchmode -runTests`,
   Unreal `RunUAT BuildCookRun` or automation tests, `npm test` for web games.
   "All tests pass" without output does not count.
2. **Guard against empty passes.** A test like "every enemy has a death sound"
   passes trivially when the enemy list is empty. Assert the list is non-empty first.
3. **Look at it.** Capture a screenshot or a short gameplay recording of the
   change and compare it with the reference images in the spec. Describe what
   matches and what does not. For feel changes, a 5-10 second clip of the action
   beats any description; if the agent can read frames, step through them.
4. **Check the done-when list** item by item and mark each pass or fail.

Make the loop strict in steps, only as strict as needed: ask for it in the
brief; then `/goal` for long runs; then a **Stop hook** that runs the test
command and blocks the agent from stopping while it fails (exit code 2); then a
reviewer in a fresh context.

### 6. Read-only reviewer

Before merging a worker's branch, run a reviewer subagent with read-only tools
(`tools: Read, Grep, Glob`) and a fresh context. It gets SPEC.md, the brief and
the diff, and works through `references/review-checklist.md`: does the diff do
what the spec item says, did it touch files outside its ownership, did it add
magic numbers instead of feel constants, did it break a hard rule. It reports;
it does not fix. A fresh reviewer catches what the author is blind to because it
never saw the author's reasoning. `/code-review` does the same job.

Merge one branch at a time, rebuild and rerun the tests after each merge, and
play the build before the next round.

### 7. Context hygiene

- `/clear` between unrelated tasks. A long session full of old attempts makes
  later answers worse.
- Start a fresh session for each phase, from SPEC.md and the plan, not from the
  chat history.
- **After two failed corrections, stop correcting.** Run `/clear`, then write a
  better prompt that includes what you learned (the symptom, the file, what
  "fixed" looks like). A third correction in a polluted context rarely works.
- Corrections that matter beyond this task go into SPEC.md or CLAUDE.md, not
  into chat, so the next session and every worker gets them.
- Keep CLAUDE.md short: build and test commands, folder map, the few rules the
  agent cannot infer, and anything you had to correct twice. Put path-specific
  rules in `.claude/rules/` with `paths:` so they load only where they apply.
- Use subagents to read large logs or search the codebase so their output stays
  out of the main context.

### 8. Hooks for hard rules, not capital letters

Writing IMPORTANT, NEVER or "make no mistakes" in a prompt is a request the
model may still miss. A hook runs every time. If a rule has no exceptions,
enforce it with a hook or a deny rule and keep the prompt calm.

Good candidates in game projects:

- **No global time scale in gameplay code** (this plugin ships that hook:
  `hooks/hooks.json` + `scripts/guard-timescale.js`). Agents asked for hitstop
  or slow motion tend to write `Engine.time_scale`, `Time.timeScale` or
  `SetGlobalTimeDilation`, which desyncs multiplayer clients. The hook blocks it
  outside killcam, replay, pause and menu code and suggests local hitstop.
- A Stop hook that runs the headless test command.
- A PreToolUse hook that blocks edits to generated or vendored folders
  (`Library/`, `.godot/`, `Intermediate/`, `node_modules/`).
- A deny rule for destructive shell commands in unattended runs.

### 9. Before an unattended or overnight run

Answer five questions in the plan first: what does done look like (spec items,
failing tests to make pass); can each agent check itself (the verification
loop); what may it touch (worktree, permissions, owned folders); what stops it
(turn limit, budget, a Stop hook); and where does the result go and who signs
off (a branch per agent, a summary file, the user plays the build).

### 10. Long sessions with many agents

The December 2026 streams kept hitting the same walls once a session ran for hours: nobody knew what
was cooking, the machine slowed to a crawl, agents sat waiting on a permission prompt nobody saw, and
good versions were lost to the next change. The `spells` skill in this plugin has a recipe for each;
the short version:

- **Keep a project board.** One file listing every project and agent in flight, with owner and status.
  On the 21 Dec stream xQc had to ask an agent to write the list in Paint because he had "forgot what
  we're working on". `roll-call` keeps it current.
- **Checkpoint before you judge.** When many branches are in flight, converge them into one build
  (`checkpoint`) before giving feedback, or the feedback lands on a version nobody is running.
- **Pause is not stop.** `pause` lets agents finish the current step; `stop` cancels. Say which.
- **Commit every good version** (`git`) and branch before variants. "Make sure we save the old one."
- **Spend the strong model where it matters.** On 21 Dec: "maybe we ultra code the game mechanics, but
  I don't think we should ultra code the whole game" ([4:43](https://www.youtube.com/watch?v=0afvW0yo9_I&t=283s)).
  Highest effort on the core mechanic and the hard bugs; faster models and lower effort for bulk assets,
  menus and renames.
- **Leave headroom** on the machine the user is on (streaming, playtesting), and move whole projects to a
  second machine with `offload` instead of piling more agents on one.
- **A silent agent is a blocked agent** until proven otherwise. Check for pending permission prompts
  first; in a stream uploaded on 23 Dec a whole project waited on one.
- **The same tools, skills and rules on every machine.** A second machine without the project's skills
  builds a different game.

## Mapping casual requests to the process

Streamers and creators have made voice-style agent prompting popular. In his
December 2026 streams, xQc drove large agent swarms with requests like "swarm
it" and "mega cook" and talked about learning precise technical vocabulary; a
write-up of those streams drew the lessons "lock gameplay before visual polish"
and "parallelism raises cost as fast as output", and found no reliable evidence
that yelling at agents helps
([MindStudio](https://www.mindstudio.ai/blog/xqc-ai-vibe-coding-streamer/),
[Decrypt](https://decrypt.co/385215/xqc-rage-coding-ai-prompt-engineering-officially-dead)).
By 21 to 23 December he was naming his own reusable commands on stream ("the juice spell", "the
yoink skill", "hyper cook") and running a second PC for agents; the `spells` skill in this plugin
turns those into fixed recipes. Casual requests are a fine way to start; this table shows what to do
with them.

| The user says | Do this |
|---|---|
| "swarm it", "zerg it", "spin up agents" | Check SPEC.md exists (interview first if not). Write the split table, one owner per file, then launch workers in worktrees with briefs. Say how many agents and why. |
| "cook", "mega cook", "go all out" | Best effort means a stricter loop, not more agents: full verification on every worker, reviewer pass on every diff, a playable build at the end. |
| "make it fun", "make it a lot more fun" | Exploration mode. Propose 3 concrete changes tied to the core loop, prototype the best one in a worktree, let the user play it. Clarity before surprise. |
| "make it feel better / punchier / less floaty" | Translate into named techniques with numbers in the feel-constants table (see the game-feel skill in this plugin). One change at a time, each with a clip. |
| "just fix it", repeated a third time | Stop. `/clear`, rewrite the prompt with the symptom, file and done-when. |
| "MAKE NO MISTAKES", shouting, threats | Do not add emphasis. Add a check: a test, a hook, or a done-when item. |
| "build the whole game tonight" | Run the unattended checklist (section 9), then phase 1 only. Polish waits for a played grey box. |
| "make it look like [game]" | Ask for or collect reference images, write them into SPEC.md, and compare screenshots against them in the loop. Take techniques from another studio's game, not its characters, levels, assets or code. |
| "checkpoint", "save all departments", "sync all instances" | Cast `checkpoint` (spells skill): pause, merge one at a time, tag, launch one build. |
| "take a pause", "hold" | Cast `pause`: finish the current step, then wait. Not `stop`. |
| "git this", "save this version" | Commit now with a message saying what works; branch before the next variant. |
| "yoink this", "hill climb loop", "until they can't tell the difference" | Cast `match`: a rubric, a capture, a fresh reviewer each round, a round cap. Own or licensed references only. |
| "five versions", "gauntlet loop", "make them compete" | Cast `gauntlet`: one rubric, 3 to 5 rival builds in worktrees, a blind judge, the user plays the top two. |
| "you make the assets, I build the world" | Cast `editor`: agents stop editing level files; give the user an editor and a showcase of assets. |
| "keep going overnight", "persistent mode" | Section 9 first, then `persistent` with a round cap and a commit at every green step. |

## Quick start (copy into a session)

```
Interview me until you could write the spec for this game, one batch of
questions at a time with suggested defaults. Then write SPEC.md using
references/SPEC-template.md from the swarm-gamedev skill: numbered testable
items and a Feel constants table. Do not write any code yet.
```

Then, in a fresh session:

```
Read SPEC.md. Plan phase 1 (grey box) as a split table: agent, owned folders,
read-only files, done-when spec items. One owner per file; shared files stay
with you. Show me the plan before spawning anyone. Each worker runs in its own
worktree with a brief from agent-brief-template.md and must return build/test
output, a screenshot or clip, and a done-when checklist. Review each diff with
a read-only reviewer against review-checklist.md before merging, one at a time.
```
