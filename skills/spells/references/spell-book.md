# Spell book

One entry per spell: aliases, when to use it, the recipe, the check, the report and what it costs.
Where a spell was first cast on xQc's December 2026 streams, the entry links the moment. The streams
show the idea; the recipes are this project's.

Contents: [swarm](#swarm) · [checkpoint](#checkpoint) · [pause](#pause) · [git](#git) ·
[observe](#observe) · [match](#match) · [juice](#juice) · [hyper-cook](#hyper-cook) ·
[gauntlet](#gauntlet) · [debug-menu](#debug-menu) · [showcase](#showcase) · [editor](#editor) ·
[feedback-button](#feedback-button) · [playtest](#playtest) · [roll-call](#roll-call) ·
[offload](#offload) · [timebox](#timebox) · [persistent](#persistent)

---

## swarm

Aliases: swarm it, zerg it, mega cook, spin up agents, sub-agents, workflow thing.
Use when: the work splits into parts that do not touch the same files.

Recipe: follow the swarm-gamedev skill. SPEC.md first, a split table (agent, owned folders, done-when),
one owner per file, a brief per agent, a check per agent, a read-only reviewer before each merge.

Done when: every agent returned its evidence and the merged build runs.
Report: the split table with pass or fail per row, then the build path.
Costs and risks: tokens and machine load grow with every agent. Three to six focused agents beat
thirty overlapping ones. "Zerg it" means more care, not more agents than there is work for.

## checkpoint

Aliases: save everything, converge, sync all instances, full checkpoint.
Use when: many agents or sessions have been changing things and the user wants to see where it all stands.
First cast: "I would like to have what we call a checkpoint... save all departments... and load this
up onto one instance so I can see where we're at" ([11 Dec, 25:17](https://www.youtube.com/watch?v=hchAxhGURCY&t=1517s)).

Recipe:
1. Cast `pause` on every agent: no new tasks.
2. Wait for running tasks to finish; list any that cannot finish and why.
3. Merge every branch or worktree into one integration branch, one at a time, building after each.
4. Tag the result (`checkpoint-YYYYMMDD-HHMM`) and write a short `CHECKPOINT.md`: what is in, what is
   broken, what is next.
5. Launch the build for the user.

Done when: one build contains everyone's finished work and starts.
Report: the tag, the merged list, the broken list, the build path.
Costs and risks: merges can conflict; the integrator resolves them, not the workers.

## pause

Aliases: take a pause, hold, wait for me.
Use when: the user wants to look at something without losing work in progress.
First cast: "Whenever they're finished with their current task, just take a pause until we resume.
There's a big difference" ([11 Dec, 26:19](https://www.youtube.com/watch?v=hchAxhGURCY&t=1579s)).

Recipe: finish the current task (or the current safe step of it), save, report, then wait. Do not start
anything new. `stop` is different: cancel now and report what was left half done.

Done when: no agent is running and each one reported where it stopped.
Report: per agent, the last finished step and the next step on resume.

## git

Aliases: git this, commit this, save this version, make sure we can go back.
Use when: something works and the next change is risky; before every variant or big rework.
First cast: "GIT this because this is a very nice version of the game... and GIT everything moving
forward" ([22 Dec upload, 22:39](https://www.youtube.com/watch?v=Nf1qpZkxeMs&t=1359s)).

Recipe: make sure the project is a git repository (initialise one if not, with an engine-appropriate
`.gitignore`); commit with a message that says what works ("cheese roll physics feel good, wobble at
0.35"); for a variant, branch first and keep the old one ("make sure we save the old one").

Done when: `git log -1` shows the commit and `git status` is clean.
Costs and risks: engine caches and build output do not belong in git; large binary assets want Git LFS.

## observe

Aliases: watch this, use this video, look at this clip.
Use when: the reference is a video (a YouTube link, a screen recording, a gameplay clip).
First cast: "If the yoink skill includes a YouTube video as reference, make it use the observe skill
as a combo" ([21 Dec, 3:20](https://www.youtube.com/watch?v=0afvW0yo9_I&t=200s)).

Recipe:
1. Ask which seconds matter if the video is long; otherwise sample.
2. Get captions and metadata (for public videos: `yt-dlp --skip-download --write-auto-subs`).
3. Extract frames at those times (`ffmpeg -ss <t> -i <file> -frames:v 1 frame_<t>.png`), a few per
   moment, not the whole video.
4. Look at the frames and write what to take from them as named techniques with numbers: camera height
   and FOV, light direction and colour temperature, palette, materials, timing of an animation in frames.

Done when: a short "reference notes" file lists each frame and what to take from it.
Costs and risks: respect the video's licence and the site's terms; use the frames as notes, not as
assets in the game.

## match

Aliases: yoink this, hill climb loop, self audit, make it one to one, until they can't tell the difference.
Use when: there is a clear visual or feel target and the user wants the build to converge on it.
First cast: "Use a reference and hill climb loop it... hire a new agent to self audit the work until
the new agents cannot find any difference between the source material or reference material and its
own work" ([21 Dec, 3:20](https://www.youtube.com/watch?v=0afvW0yo9_I&t=200s)).

Recipe:
1. Check the reference is usable: the user's own art, licensed, public domain, or a shipped game used
   only to name techniques. If the request is to rebuild another studio's game, characters, levels or
   assets, say no to that part and offer the technique version ("its lighting is a low warm key with
   heavy fog; here is that setup for your scene").
2. Write the target as a rubric of 5 to 10 checkable items (camera, light, palette, material
   roughness, silhouette, timing), not "looks the same".
3. Build, capture a screenshot or clip at the same camera and moment as the reference.
4. Start a **fresh** reviewer agent with only the reference, the capture and the rubric. It scores each
   item and lists the biggest differences. It never sees the builder's reasoning.
5. Fix the top differences, capture again, new reviewer again.
6. Stop when the reviewer finds no rubric item below the bar, or after the round cap (default 4),
   whichever comes first.

Done when: the last reviewer's scores pass the bar, or the cap is hit and the remaining gaps are listed.
Report: reference and final capture side by side, the score per round.
Costs and risks: each round is a full build and review; cap it. A loop with no rubric drifts.

## juice

Aliases: enhance, juice the graphics, make it pop, hyper realistic, photorealistic, use PBR.
Use when: the mechanic works and the look or the feedback is flat.
First cast: "When I say to juice it, like juice the graphics... this is called the juice spell"
([21 Dec, 2:34](https://www.youtube.com/watch?v=0afvW0yo9_I&t=154s)).

Recipe: expand into named techniques with numbers, never into adjectives. Look and lighting: the
prompt-spellbook skill (GI, PBR, tonemapping, fog, AO). Feedback and impact: the game-feel skill
(hitstop, flash, shake, layered sound). Pick the 3 to 6 that address the gap, one at a time, with a
capture after each at the same camera and moment. For "make it realistic", walk the
[twelve-word realism ladder](../../prompt-spellbook/references/game-art-and-lighting.md#the-twelve-word-realism-ladder)
(procedural noise to ACES filmic tone mapping), skipping the words that do not fit the scene.

"The UI is very AI" recipe ([23 Dec upload, 25:20](https://www.youtube.com/watch?v=y-Bxv3N2-rY&t=1520s)):
pick five reference UIs from different shipped games in the same genre, write what each does for
layout, type, colour and motion, choose one font pairing, and build from that mix instead of from a
style word. Remove anything that reads as default (gradient cards, glow on everything, emoji icons).

Done when: a before and after capture at the same camera, and frame time still within budget.

## hyper-cook

Aliases: hyper cook this, the full combo.
Use when: one asset or scene should get everything at once.
First cast: "The hyper cook skill will take a reference, will use all the visuals from the enhance and
it will use all of the reference techniques from the yoink skill. All into one"
([21 Dec, 4:04](https://www.youtube.com/watch?v=0afvW0yo9_I&t=244s)).

Recipe: `observe` (if the reference is a video) → `juice` (pick the techniques) → `match` (loop to the
rubric). Each part keeps its own check; the reference rule from `match` applies to the whole combo.

Done when: the `match` loop ends.
Costs and risks: the most expensive spell in the book. Cast it on one target, not on the whole game.

## gauntlet

Aliases: gauntlet loop, loop the loop, five versions, make rival versions, prototypes.
Use when: nobody knows yet which version of a mechanic, model or look is best.
First casts: "Give me five completely different, completely different from scratch mouse"
([22 Dec upload, 9:58](https://www.youtube.com/watch?v=Nf1qpZkxeMs&t=598s)); "loop each other as a double
loop where they try to beat each other" ([23 Dec upload, 16:25](https://www.youtube.com/watch?v=fu7hDlDqiHY&t=985s)).

Recipe:
1. Fix the rubric and the test first (the same level, the same camera, the same 30 seconds of play).
2. Run N builders (default 3, at most 5) in separate worktrees, each told to be different from the
   others in a named way (heavier, faster, more forgiving).
3. A fresh judge scores every version against the rubric, without knowing which agent made which.
4. The user plays the top two. Keep the winner, delete the rest.

Done when: one version is kept and the others are deleted or archived on a branch.
Costs and risks: N times the cost of one build. Do it for the core mechanic, not for every asset.

## debug-menu

Aliases: sliders for everything, tuning panel, F5 menu, debug panel.
Use when: the user is tuning feel by re-prompting "a bit more, a bit less".
First cast: "I need you to give me a debug menu... a slider for the side wobble... the jumping boost,
gravity, air acceleration... for every mechanic in the game. And also the camera"
([22 Dec upload, 21:48](https://www.youtube.com/watch?v=Nf1qpZkxeMs&t=1308s)).

Recipe: one toggle key opens an in-game panel; every number in the feel-constants table gets a slider
with sensible min and max, grouped by verb (movement, jump, camera, combat); a "save" button writes the
values back to the constants file; a "reset" button restores the file values. Keep it out of release
builds.

Done when: changing a slider changes the game live, and saved values survive a restart.

## showcase

Aliases: testing area, gallery, put it in the test room.
Use when: many agents are making assets and the user cannot see what exists.
First cast: "Create a small area... aside from everything... whenever they have it finished, I want
them to put it in there. So a showcase area that shows all the cars... all the crates"
([11 Dec, 19:51](https://www.youtube.com/watch?v=hchAxhGURCY&t=1191s)).

Recipe: one scene or fenced area outside the playable map; each finished asset or mechanic is placed
there in a labelled row, by type and tier, under neutral lighting; each agent's done-when includes
"placed in the showcase".

Done when: the showcase opens and holds every finished item, and nothing unfinished.

## editor

Aliases: level editor, map editor, I build the world.
Use when: the user wants to design levels by hand and agents keep overwriting them.
First cast: "I want you to stop building the levels. I want to be the one to make the levels. You make
the assets. I build the world. So this is our new ground rule" ([23 Dec upload, 6:33](https://www.youtube.com/watch?v=Lbwd2Z6VUaQ&t=393s)).

Recipe: agents stop editing level files (write the rule into CLAUDE.md and, if it must hold, a hook);
use the engine's own editor if the user is comfortable there, otherwise build a small in-game editor:
asset palette from the showcase, place, rotate, snap, save and load. Grey boxes first (see game-feel:
greyboxing), art later.

Done when: the user can build and save a level without asking an agent.

## feedback-button

Aliases: in-game feedback, bug button, capture this.
Use when: the user plays and keeps describing problems from memory.
First suggested by a viewer on the 23 Dec upload: "an in-game debug feedback button that captures
screenshot or video" ([6:33](https://www.youtube.com/watch?v=Lbwd2Z6VUaQ&t=393s)).

Recipe: one key saves a screenshot (or the last 10 seconds as a clip), the player position, the build
id and the current debug-menu values into `feedback/<timestamp>/`, with an optional typed or recorded
note. Agents read that folder at the start of each task and say which items they fixed.

Done when: pressing the key creates the folder with all parts, and an agent can act on it.

## playtest

Aliases: play it for me, beat my score, is this beatable.
Use when: a level or a balance change needs checking before the user spends time on it.
First cast: a computer-use agent asked to play the rocket game and beat xQc's best distance
([23 Dec upload, 26:05](https://www.youtube.com/watch?v=Lbwd2Z6VUaQ&t=1565s)); in another upload the
same day, "Is this not play tested? This is impossible" on a stage nobody had checked
([24:20](https://www.youtube.com/watch?v=rT6CZXekZO4&t=1460s)).

Recipe: give the player agent (or a scripted bot) a goal ("reach the exit", "beat 120 m", "survive 60 s")
and a try budget; record each try; report success rate, where it failed, and whether the goal is
reachable at all. A bot proves a level is possible, not that it is fun; the user still plays it.

Done when: the report says reachable or not, with the recordings.

## roll-call

Aliases: sweatshop, who is doing what, status, dashboard.
Use when: many agents are running and the user cannot tell who is stuck.
First cast: "Give every employee a name... If somebody's going to do something bad, I want to be able
to call them by name" ([23 Dec upload, 5:42](https://www.youtube.com/watch?v=y-Bxv3N2-rY&t=342s)).

Recipe: give each agent a short name and one task; keep a status file (or a small local HTML page) with
name, task, owned files, last update time and blocked-on (often a permission prompt nobody saw). Any
agent silent for more than 15 minutes is flagged.

Done when: the user can name every running agent and what it is doing.

## offload

Aliases: use the other PC, swarm the other machine, remote, leave room for the stream.
Use when: the user's own machine is overloaded, or a second machine is available.
First casts: "use as many studios as needed that I can handle on this computer with a little bit of a
margin... because I'm streaming" ([11 Dec, 12:41](https://www.youtube.com/watch?v=hchAxhGURCY&t=761s));
"offload some of the agents on the other swarm one PC" ([23 Dec upload, 11:22](https://www.youtube.com/watch?v=rT6CZXekZO4&t=682s)).

Recipe:
1. Check the target machine has the engine, the tools, the repo and **the same spells** (see
   "Copying the book" in SKILL.md). Cast `roll-call` there first.
2. Move whole projects, not halves of one: one machine owns a project's files at a time.
3. On the user's machine, cap parallel builds so CPU and memory stay under about 70 to 80 %.
4. Sync through git, not by copying folders.

Done when: the project builds on the target machine and the user's machine stays responsive.
Costs and risks: remote access needs the user's own login and approval; never store passwords in the repo.

## timebox

Aliases: finish in 10 minutes, quick version, deadline.
Use when: the user wants something to look at soon more than something complete.
First cast: "I need you to also finish this project in 10 minutes maximum"
([22 Dec upload, 13:11](https://www.youtube.com/watch?v=Nf1qpZkxeMs&t=791s)).

Recipe: state the limit and what will be cut to meet it; at the limit, stop adding, make what exists
run, cast `git`, and list what was left out.

Done when: a running build at or before the limit.

## persistent

Aliases: keep going, persistent mode, overnight, don't stop until it's done.
Use when: a long job should run without the user.
First cast: "I'm going to put you on persistent and you are going to do all of this"
([23 Dec upload, 24:44](https://www.youtube.com/watch?v=fu7hDlDqiHY&t=1484s)).

Recipe: run the unattended checklist from the swarm-gamedev skill (section 9) first: what done looks
like, how each agent checks itself, what it may touch, what stops it (round cap, budget, a Stop hook),
and where the result goes. Cast `git` at each green step so a bad night costs one step, not the
project.

Done when: the done-when list passes, or the cap is hit and a summary file says what is left.
Costs and risks: the meter keeps running; set the budget before, not after.
