---
name: game-feel
description: Diagnose and fix how a game feels to play, in any engine (Godot, Unity, Unreal, Bevy, three.js, Phaser, custom). Use when the user says the game, a jump, a weapon, a hit, a car or a menu feels floaty, slippery, stiff, laggy, unresponsive, mushy, weak, flat, cheap, boring, lifeless, "has no punch", "hits don't register", "deaths feel unfair", or asks to "make it juicy", "add juice", "polish the feel", "make combat feel impactful", "make it feel like Celeste / Hades / Doom". Also use when they ask for or about hitstop (hit pause, hitlag, freeze frames), impact frames, screen shake or trauma, camera kick, FOV kick, squash and stretch, easing, coyote time, jump buffering, input buffering, variable jump height, acceleration curves, knockback, hit flash, hit markers, hit sounds, damage numbers, recoil, weapon sway, aim assist, haptics, i-frames, animation cancelling, camera look-ahead or damping, client prediction or perceived latency. Turns vague feel words into named techniques with numbers, triggers, scope and a done-when check.
---

# Game feel

Game feel is the moment-to-moment sensation of controlling something: how fast it answers, how it
moves, and how the game confirms what just happened. Steve Swink's *Game Feel* (2008) frames it as
real-time control plus simulated space plus polish. "Juice" is the polish layer: the audiovisual
response stacked on top of a working mechanic.

Coding agents build mechanics that *work* and feel flat, because nothing in a functional spec says
"freeze both fighters for 80 ms". This skill closes that gap. Your job is to turn feel words into a
**spell**:

```text
TECHNIQUE + NUMBER + TRIGGER + SCOPE + DONE-WHEN
hitstop    80 ms     on confirmed   attacker and victim   10 s clip shows the freeze on
           (cap 120) melee hit      animation only, local every heavy hit; no global time
                                                          scale call in the diff
```

## Workflow

### 1. Diagnose before you touch anything

Ask (or infer from the code) four things. Do not ask more than needed; if the code answers it, read
the code instead.

1. **Which verb?** Jump, run, shoot, swing, dash, drive, drag, click. Feel complaints are per verb.
2. **Which phase?** Every action has *input → anticipation → action → impact → recovery*. "Laggy"
   lives in input/anticipation. "Weak" lives in impact. "Stiff" lives in recovery and cancel rules.
3. **Which channel is missing?** Feedback has five channels: motion (animation, camera), image
   (flash, particles, UI), sound, touch (haptics) and time (hitstop, buffering). Weak feel is usually
   one or two empty channels, not a weak value in a full one.
4. **Genre and network model.** A platformer, a fighter, an online shooter and a puzzle game want
   different amounts of everything. Online play forbids some techniques entirely (see the rule
   below).

Then read the current code for the verb: movement constants, the hit/damage handler, the camera
script, the audio calls. Write down the current numbers. Feel bugs are often a number that is
obviously wrong once you see it (gravity identical going up and down, linear tweens everywhere,
acceleration equal to deceleration, a 250 ms wind-up on a light attack).

### 2. Translate the words

Map the user's casual words to techniques with
[references/casual-to-technical.md](references/casual-to-technical.md). Look up each technique's
definition, sourced values and pitfalls in [references/techniques.md](references/techniques.md).
State the translation back in one short block so the user can correct it before you build:

```text
"the sword feels weak" →
  missing: time channel (no hitstop), image channel (no hit flash), sound is a single sample
  plan:   1) local hitstop 60 ms light / 100 ms heavy, cap 120 ms
          2) hit flash 80 ms white additive on victim
          3) layered hit sound (transient + body), pitch ±5 %
          4) trauma +0.25 per heavy hit on local camera
```

### 3. Apply one change at a time

- One technique per step, behind a named constant or a tuning resource, never a magic number buried
  in logic. Put every feel value in one place (a `FeelConstants` file, ScriptableObject, Resource,
  DataAsset or JSON) so the user can tune without re-prompting.
- Prefer a debug panel or live-tunable values (sliders, console vars) when one exists; offer to add
  one if the user will tune a lot.
- Use [references/engines.md](references/engines.md) for idiomatic code per engine.
- Order of work when everything is missing: **responsiveness first** (input latency, buffering,
  coyote time, cancel rules), **then motion** (acceleration, gravity, easing), **then impact**
  (hitstop, flash, sound, shake), **then garnish** (particles, permanence, haptics, UI bounce).
  Juice on top of laggy controls just makes lag louder.
- Tier the feedback. Light, medium and heavy hits must differ clearly; the more restrained the weak
  tier, the harder the strong tier lands. Contrast between tiers matters more than any absolute value.

### 4. Verify by playing, not by reading

Feel cannot be confirmed from a diff. For each change:

- Run the game (or the headless test switch if the project has one) and capture evidence: a short
  screen recording, a frame-by-frame capture, or a log of timestamps (input frame → visible response
  frame). For latency claims, count frames in a 60 fps capture.
- Check against the done-when line you wrote in step 2.
- Check accessibility: shake, flash and hitstop should be scalable or switchable in settings; flashes
  must stay under three per second (photosensitivity guidance).
- Ask the user to playtest and report in feel words again. Iterate on numbers, not on adjectives.

If you cannot run the game, say so plainly and hand the user a 30-second test plan instead of
claiming it feels better.

## The multiplayer rule (non-negotiable)

Feel effects are **local and cosmetic**. In any online or server-authoritative game:

- **Never freeze or slow global time** for hitstop or slow-mo: no `Engine.time_scale` (Godot),
  `Time.timeScale` (Unity), `SetGlobalTimeDilation` (Unreal), `Time<Virtual>::set_relative_speed`
  (Bevy), `physics.world.timeScale` / `time.timeScale` (Phaser) in gameplay code. It stalls the
  local simulation, timers, audio and input, and desyncs the client from the server.
- Do hitstop by pausing **animation playback on the involved actors only** (attacker viewmodel,
  victim pose), while input, physics and netcode keep ticking.
- Slow motion belongs in **killcams, replays, the local death screen and menus**, never the live
  match. Single-player games may use global time scale, but even there prefer per-actor time so UI,
  audio and timers keep running.
- Hit markers, hit sounds and kill confirms fire on **server-confirmed** hits. Muzzle flash, tracers
  and impact sparks may play instantly (client-predicted). Feedback that shows a hit the server then
  rejects is worse than no feedback: players read it as broken hit registration.
- Knockback, i-frames, aim assist and movement curves are **gameplay**, not juice. They must run the
  same on server and client.
- Camera shake on your own gunfire should be tiny or zero in a first-person shooter; use a visual
  camera kick that recovers instead.

The plugin ships a PreToolUse hook that blocks global time-scale writes in gameplay code. Lines
marked `feel-ok` and files under paths containing `killcam`, `replay`, `pause` or `menu` are allowed.
If it blocks you, use per-actor animation pausing instead of disabling it.

## Default values (starting points)

Sourced values first; everything marked *start* is a tuning guess to adjust in play. Details and
sources per row are in [references/techniques.md](references/techniques.md).

| Technique | Default | Source |
|---|---|---|
| Coyote time | 0.1 s (6 frames at 60 fps) | Celeste source `JumpGraceTime` |
| Jump / input buffer | 0.1–0.15 s, newest press wins | Celeste buffers jump; 100–150 ms common in action games (*start*) |
| Variable jump hold window | 0.2 s | Celeste `VarJumpTime` |
| Ground accel vs decel | accel ≈ 2.5 × decel (snappy start, softer stop) | Celeste `RunAccel 1000` / `RunReduce 400` |
| Air control | 0.65 × ground accel | Celeste `AirMult` |
| Fall gravity | 1.5–2.5 × rise gravity, halve gravity near apex while held | Celeste half-gravity apex; multiplier *start* |
| Hitstop, light / heavy | 40–60 ms / 80–120 ms, cap ~120 ms in action games | Celeste freezes 50–100 ms; Sakurai: same for both actors, scaled by damage, capped |
| Hitstop on projectiles | ~0.5 × melee | Sakurai (projectiles get less) |
| Freeze frame on big moment | 0.05–0.1 s | Celeste `Freeze(0.05f)` dash, `0.1f` explosion |
| Trauma shake | +0.2–0.4 per hit, shake = trauma², decay 0.5–1.5 /s | Eiserloh GDC 2016; Bevy example uses +0.4 and 0.5 /s |
| Shake max (2D) | 10° roll, 20 px offset at full trauma | Bevy example |
| Shake max (first person) | ≤ 1.5° roll, mostly rotation, no translation | *start* (aim must survive) |
| Hit flash | 50–100 ms, additive white; crit colour for crits | ~80 ms common (*start*) |
| Hit marker | show instantly, hold 50–100 ms, fade ~120 ms, restart not stack | blog range 50–100 ms (*start*) |
| Kill confirm | ~0.5 s marker, scale 1.4 → 1.0, distinct low sound | *start* |
| FOV kick | +3–8° on dash/sprint/boost, ease back 150–300 ms | *start* |
| Squash and stretch | 1.2 / 0.8 on land or launch, preserve volume, settle in 0.1–0.15 s | *start* |
| Pitch variance | ±5 % on repeated sounds; never on crit/kill cues | *start* |
| Response latency | input to visible response < 100 ms; first feedback ideally within 1–2 frames | Swink |
| Camera smoothing | `lerp(a, b, 1 - exp(-k * dt))`, frame-rate independent | Howling Moon / Eiserloh |

## Genre presets (what to reach for first)

- **Platformer**: coyote time, jump buffer, variable jump, asymmetric gravity, accel/decel curves,
  corner correction, landing squash, dust puffs, camera look-ahead with damping.
- **Melee / brawler / fighter**: hitstop on both actors, victim shake during hitstop, hit flash, hit
  sparks at contact point, knockback scaled by damage, anticipation frames on heavies, cancel windows,
  input buffer, i-frames on dodge, telegraphs on enemy attacks.
- **Shooter (single-player)**: muzzle flash on press frame, camera kick opposite shot direction,
  bigger/faster projectiles, impact sparks and decals, enemy knockback and death, screen shake on
  explosions, permanence (shells, bodies), hit sounds.
- **Shooter (online)**: hit marker + distinct hit/crit/kill sounds + hit flash (three-channel
  confirm), recoil kick with recovery, FOV kick, weapon sway/bob, client prediction, favor-the-shooter
  lag compensation with a rewind cap, aim friction for gamepad/touch. No global hitstop, no slow-mo.
- **Racing**: FOV and camera lag with speed, speed lines, engine pitch tied to RPM, surface-based
  haptics and audio, camera shake scaled by speed and terrain, drift smoke, impact hitstop off.
- **Puzzle / casual / UI-driven**: easing on every tween (never linear), squash on pickup and match,
  anticipation on reveals, combo pitch ladders, satisfying confirm sounds, juicy UI, optimistic UI.

## What not to do

- Do not add every effect at once. Stacked shake + flash + hitstop + particles on every hit turns into
  noise and hides the hit itself. Strong feedback on rare events, light feedback on frequent ones.
- Do not juice something that is broken. If hits do not register correctly, fix detection first.
  More effects on top of bad hit detection only add noise.
- Do not answer "make it feel better" with adjectives. Answer with techniques, numbers and a check.
- Do not let effects cost readability. In team games, enemy effects must stay readable through
  allied effects; screen-filling flashes and chromatic aberration hurt more than they help.
- Do not use linear interpolation for anything the player watches move, unless it is a mechanical
  or deliberate robotic motion.
- Do not tie feel to frame rate: use delta time and frame-rate-independent damping.

## Output format

When you propose feel work, end with a short spec block the user can paste into a ticket or prompt:

```text
FEEL SPEC: <verb>
1. <technique>: <value> on <trigger>, scope <who sees it / local or shared>
2. ...
Tunables: <file/resource holding the constants>
Done when: <recording/test/frame count>; no global time-scale write in gameplay code.
```
