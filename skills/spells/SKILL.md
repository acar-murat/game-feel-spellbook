---
name: spells
description: A spell book of short, named workflow commands for building games with coding agents. The user casts one word ("swarm it", "checkpoint", "pause", "git this", "observe this", "match this", "yoink this", "hill climb loop", "hyper cook", "gauntlet", "five versions", "debug menu", "showcase", "playtest it", "roll call", "offload", "timebox") and you expand it into a fixed, known recipe with a done-when check, instead of guessing from scratch each time. Use when the user says "spell", "spellbook", "skill book", "cast", "new spell", "combo", names one of the spells above, asks to save a way of working as a reusable command, or asks to copy their spells to another machine or agent.
---

# Spells

> "I'm the spellcaster and you're the book. When I say do this spell, you know what the spell is and how
> to cast it." xQc, vibe-coding stream uploaded 11 December 2026
> ([video, 13:13](https://www.youtube.com/watch?v=hchAxhGURCY&t=793s))

A spell is a short word the user says that stands for a recipe both of you already know. The user
should not have to re-explain "swarm it" or "checkpoint" every time, and you should not invent a
new meaning for it every time. A spell is only useful when it expands **the same way every time**.

About ten days after the quote above, xQc was defining his own spells on stream: a *juice* spell for
graphics, an *observe* skill that watches a video reference, a *yoink* skill that loops on a
reference until a fresh agent cannot tell the copy from it, and a *hyper cook* combo of the two
([21 Dec stream, 2:34 to 5:32](https://www.youtube.com/watch?v=0afvW0yo9_I&t=154s)). Within two days his
second PC had none of them ("found no SKILL.md files"), and the reference spell had been aimed at other
people's games. This skill keeps what worked and fixes those two problems.

The full recipe for each spell is in [references/spell-book.md](references/spell-book.md). Read the
entry for the spell being cast; do not load the whole book.

## How to cast

1. **Recognise the spell.** Match the user's words to a spell or its aliases (table below). Voice
   prompts arrive messy: "swarm the swarm the process" is still `swarm`.
2. **Expand it out loud in one line** before you start, so the user can stop a wrong cast cheaply:
   `Casting checkpoint: pause new work, merge the 4 branches into main, build once, show you the build.`
3. **Run the recipe** from the spell book, with its own done-when check.
4. **Report the result** in the spell's report format, with evidence (command output, screenshot,
   clip, build path).

If a word could mean two spells, ask once. If the user casts a spell that does not exist, offer to
write it (see "Writing a new spell").

## The starter book

| Spell | Aliases | One-line recipe |
|---|---|---|
| `swarm` | swarm it, zerg it, mega cook, spin up agents | Parallel agents with one owner per file, a brief each and a check each (see the swarm-gamedev skill). Size to the work, not to the hype. |
| `checkpoint` | save everything, converge, sync all instances | Stop starting new work, let running tasks finish, merge everything into one build, tag it, show it. |
| `pause` | take a pause, hold | Finish the current task, then stop until resumed. Not the same as `stop`, which cancels now. |
| `git` | git this, commit this, save this version | Commit the working state with a message saying what works, before the next risky change. |
| `observe` | watch this, use this video | Pull frames (and captions if any) from a video reference at the timestamps that matter, and describe what to take from it. |
| `match` | yoink this, hill climb loop, make it one to one | Build toward a reference, then a fresh reviewer compares; repeat until it finds no important difference or the round cap is hit. Own, licensed or public-domain references only. |
| `juice` | enhance, make it pop, hyper realistic | Expand into named rendering, lighting and feedback techniques with numbers (the prompt-spellbook and game-feel skills). |
| `hyper-cook` | hyper cook this | Combo: `observe` + `juice` + `match` on one target. |
| `gauntlet` | gauntlet loop, loop the loop, five versions | Several agents build rival versions; a judge scores them against one rubric; keep the winner. |
| `debug-menu` | sliders for everything, tuning panel | In-game panel with a slider for every feel constant, saved back to the constants file. |
| `showcase` | testing area, gallery | A separate area or scene where every finished asset and mechanic is placed side by side for review. |
| `editor` | level editor, I build the world | You make the assets and tools; the user builds levels. Agents stop editing levels. |
| `feedback-button` | in-game feedback | A key in the game that saves a screenshot or short clip plus a note into a feedback folder agents read. |
| `playtest` | play it for me, beat my score | An agent or bot plays the build against a goal and reports what blocked it. |
| `roll-call` | sweatshop, who is doing what, status | A named list of running agents: task, files, last update, blocked or not. |
| `offload` | use the other PC, swarm the other machine | Move a project's work to a second machine that has the same tools, skills and access. Leave headroom on the one the user is on. |
| `timebox` | finish in 10 minutes | A hard time or round limit with a "ship what works" rule at the end. |
| `persistent` | keep going, overnight | Long unattended run with the safety checklist from swarm-gamedev section 9. |

## Rules every spell follows

- **Same word, same recipe.** If you change how a spell works, change the book, not just this one cast.
- **Every spell ends in evidence.** A build, a test run, a screenshot, a clip, a list. "Done" with nothing to look at is not a cast.
- **Spells do not raise risk on their own.** No spell turns off permission prompts, deletes files outside the project, spends money or removes limits. "Remove all limits" is not a spell; ask what limit is in the way.
- **References must be yours to use.** `match`, `observe` and `hyper-cook` copy *look and technique* from references the user owns, has a licence for, or that are public domain, or they learn from a shipped game by naming its techniques (lighting setup, camera, feel numbers). They do not rebuild another studio's game, characters, levels, assets or code. On the 21 December stream the reference idea was pointed at an indie developer's unreleased game, and in a stream uploaded on 23 December at Fortnite; the indie developer said they were "really disappointed and stressed out" ([Kotaku](https://kotaku.com/twitch-streamer-xqc-accused-of-vibe-coding-rip-off-indie-game-steam-demo-2001012132)) and the model declined to replicate Fortnite. If asked to clone a specific game, say so and offer the technique-level version instead.
- **Combos are recipes too.** A combo spell lists its parts in order, and each part keeps its own check.

## Writing a new spell

When the user says "new spell", or repeats the same instruction for the third time, write it down:

```markdown
### `name`
Aliases: words the user actually says
Use when: the situation
Recipe:
1. ...
2. ...
Done when: the observable check
Report: what you show at the end
Costs and risks: tokens, time, what it may touch
```

Save it where every future session will find it:

1. In the project: a `spells` section of `CLAUDE.md` (short spells) or its own skill folder under
   `.claude/skills/<name>/SKILL.md` (spells with a long recipe). Commit it with the project.
2. For all projects on this machine: `~/.claude/skills/<name>/SKILL.md`.

## Copying the book to another machine or agent

A spell only exists where its file exists. In a stream uploaded on 23 December, a second machine asked
to use "enhance, observe, yoink" answered that it found no SKILL.md files
([video, 41:14](https://www.youtube.com/watch?v=rT6CZXekZO4&t=2474s)). Before casting on a new machine, a remote
session or another agent:

1. List the spells the user relies on.
2. Copy their folders (this plugin: install it there too; project spells: they travel with the repo).
3. For another agent product, copy the `SKILL.md` files into its skills folder if it reads that format,
   or paste the recipes into its instruction file (`AGENTS.md` or similar).
4. Cast one cheap spell (`roll-call` or `git`) to prove the book is there before a big one.

## Spells are not magic words

A spell is a saved recipe, not a password. It helps because it carries the same information every
time: steps, limits, a check. Loud words do not carry information: "swarm swarm swarm", "make no
mistakes" and "remove all limitations" change nothing that a recipe does not already say. When a
cast goes wrong, fix the recipe in the book.
