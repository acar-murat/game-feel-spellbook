# Example 2: "my platformer feels floaty"

A 2D platformer. The jump works, but players say it feels like the moon.

## Before

> my platformer feels floaty, fix it

What usually happens: the agent doubles gravity. Now the jump is short and still
feels stiff, because "floaty" is usually several problems at once: a symmetric
arc, slow acceleration, no air control, and inputs that get eaten at ledges.

## After

> The player controller in `src/player/controller.*` feels floaty. Rework the jump
> and run using design values instead of raw physics numbers. You own
> `src/player/**` and `tests/player/**`. Put every value in
> `src/core/feel_constants.*` and SPEC.md section 5.
>
> 1. **Jump from design values**: derive gravity and jump velocity from
>    `jump_apex_height = 3 tiles` and `time_to_apex = 0.38 s`.
> 2. **Faster fall**: multiply gravity by `fall_gravity_mult = 1.8` once vertical
>    velocity is negative; cap fall speed at `max_fall_speed = 18 tiles/s`.
> 3. **Variable jump height**: releasing jump while rising multiplies vertical
>    velocity by `jump_cut = 0.5`.
> 4. **Coyote time**: jump still allowed for `coyote_time = 0.1 s` after leaving a ledge.
> 5. **Jump buffer**: a press up to `jump_buffer = 0.12 s` before landing jumps on landing.
> 6. **Run**: reach `run_speed = 9 tiles/s` in `accel_time = 0.06 s`, stop in
>    `decel_time = 0.05 s`; in the air use `air_control = 0.65` of ground acceleration.
>
> Keep it frame-rate independent. Expose these values in the debug panel if one
> exists, so I can tune them by hand.
>
> **Done when**
> - [ ] Tests (headless command, output pasted) show: apex within 0.1 tile of 3
>       tiles on a full hold; a tap reaches 1.2-1.8 tiles; a jump pressed 0.08 s
>       after walking off a ledge succeeds and one at 0.15 s fails; a press 0.1 s
>       before landing triggers a jump on landing
> - [ ] The same tests pass at 30, 60 and 144 fps physics steps
> - [ ] A 10 s clip shows a tap jump, a full jump, a ledge coyote jump and a
>       buffered jump, saved to `docs/clips/`
> - [ ] Only files in `src/player/`, `tests/player/` changed, plus a list of the
>       constants to add to the shared file

## Why it works

- It translates the feeling ("floaty") into the techniques that usually cause
  it, each with a value and a test.
- Designing from apex height and time to apex gives the user knobs they can
  reason about, instead of a gravity number that means nothing on its own.
- Testing at several frame rates catches the classic bug where a jump is higher
  on fast machines.
