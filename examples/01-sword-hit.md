# Example 1: "make the sword hit feel better"

A 3D action game, single-player, any engine. The sword already damages enemies,
but hits feel like swinging through air.

## Before

> make the sword hit feel better

What usually happens: the agent bumps the damage, adds a big particle burst, or
sets the global time scale to 0 for 0.1 s. The first does not change feel, the
second hides the hit, the third also freezes music fades, UI tweens and every
other enemy.

## After

> Improve the sword hit feedback in `src/combat/` (you own `src/combat/**` and
> `tests/combat/**`; everything else is read-only). Add these on a confirmed hit,
> each driven by a value in `src/core/feel_constants.*` and listed in SPEC.md
> section 5:
>
> 1. **Local hitstop**: freeze the attacker's and the target's animation for
>    `hitstop_light_frames = 4` (light) / `hitstop_heavy_frames = 8` (heavy) at
>    60 fps, timed with real time. Other enemies, projectiles, audio and UI keep
>    running. Do not touch the global time scale.
> 2. **Hit flash**: the target's material goes white for `hit_flash_time = 0.06 s`.
> 3. **Knockback**: push the target `knockback_light = 0.5 m` / `knockback_heavy = 1.5 m`
>    along the swing direction over 0.12 s, ease-out.
> 4. **Camera**: trauma-based shake, `shake_trauma_light = 0.15`, `shake_trauma_heavy = 0.35`,
>    decaying in 0.25 s, scaled by the existing shake setting.
> 5. **Sound**: a distinct impact sound per surface (flesh, armour, wood), pitch
>    randomised by +/- 5%, played on the hit frame, not on swing start.
>
> **Done when**
> - [ ] The headless test command passes (paste command and output); a new test
>       checks that hitstop pauses only the two actors and restores their speed
> - [ ] A 10 s clip at 60 fps shows a light and a heavy hit; stepping frames, the
>       freeze lasts 4 and 8 frames and a second enemy keeps moving during it
> - [ ] `git diff --stat` shows only files under `src/combat/` and `tests/combat/`
>       (list any constant you need added to the shared file in your report)

## Why it works

- Named techniques (hitstop, hit flash, knockback, trauma shake) each carry a
  known meaning, and every one has a number the user can tune later.
- "Local" and "do not touch the global time scale" rule out the common mistake;
  this plugin's hook backs that up.
- The done-when list asks for evidence a reviewer can check: test output, a
  frame-stepped clip, and a file list.
