# Example 4: casting spells in a long session

A third-person physics platformer in Unreal Engine 5. Four agents have been working for two hours:
movement, level assets, UI and audio. The user wants to see where things stand, then push the look of
one scene toward their concept art.

## Before

> ok stop everything show me the game. then make the kitchen look like my picture, yoink it, hill
> climb loop it, swarm it, make it one to one

What usually happens: "stop everything" cancels two agents halfway through a change, so the build
does not compile. Each agent shows its own branch, so the user plays four different games. The
"one to one" loop has no rubric and no limit, and the same agent that built the scene grades it,
so it keeps saying "close match" while burning tokens.

## After

> checkpoint

```text
Casting checkpoint: pause new work, let running tasks finish, merge the 4 branches into main one at
a time, build once, launch it for you.

movement   finished "air control 0.65"           merged   build ok
assets     finished "kitchen props batch 2"      merged   build ok
ui         finished "remove jump meter, add charge pose cue"   merged   build ok
audio      stopped at a safe step (3 of 5 sounds) merged   build ok
Tagged checkpoint-20261224-1015. Broken: none. Next: audio steps 4-5.
Build: Builds/Windows/Rolly.exe (launched)
```

> nice. git this. then match the kitchen to concept/kitchen.png

```text
Committed "checkpoint: all four tracks merged, charge cue works".
Casting match on the kitchen scene.
Reference check: concept/kitchen.png is the user's own concept art. OK.
Rubric (bar: 4 of 5 on every item):
  1. camera: 35 mm, eye height of the mouse (4 cm), looking up at the counter
  2. key light: warm window light from the left, 3200 K, long soft shadows
  3. palette: cream, copper, faded teal; nothing pure white or black
  4. materials: worn wood (roughness 0.7), brushed copper (metallic 1, roughness 0.35)
  5. depth: background shelves softened by depth of field, sharp play area
Round cap: 4. Each round, a new reviewer sees only the reference, the capture and the rubric.
```

```text
Round 1: camera 4, light 2, palette 3, materials 3, depth 2. Top gaps: light too cold, no DOF.
Round 2: camera 4, light 4, palette 3, materials 4, depth 4. Top gap: teal reads as grey.
Round 3: camera 4, light 4, palette 4, materials 4, depth 4. Bar met, loop ended.
Side by side: captures/kitchen_round3_vs_reference.png
```

## Why it works

- **`checkpoint` is not `stop`.** Running tasks reach a safe step first, so the merged build compiles.
  One build means the user's feedback lands on the version everyone is working on.
- **`git this` before the risky loop.** If the look pass goes wrong, one command returns to a build
  that worked.
- **`match` has a rubric, a bar, a fresh reviewer and a cap.** "Make it one to one" becomes five
  checkable items, and the agent that built the scene never grades it.
- **The reference is the user's own art.** The same spell aimed at another studio's game would take
  only named techniques from it, not its scenes or assets.

Spells used: `checkpoint`, `git`, `match`, from the
[spell book](../skills/spells/references/spell-book.md).
