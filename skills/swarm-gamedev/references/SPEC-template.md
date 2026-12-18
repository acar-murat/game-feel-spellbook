# SPEC: <game title>

> Single source of truth for what we are building. Agents read this before
> every task; corrections go here, not into chat. Every requirement has an ID
> and a check. Change a number in **Feel constants**, never in code first.

Version: 0.1 · Last updated: <date> · Current phase: 1 (grey box)

## 1. Pitch

- **One sentence:** <who you play, what you do, why it is fun>
- **Genre / camera:** <e.g. 2D side-scrolling platformer, fixed 16:9 camera>
- **Core loop:** <action -> reward -> stronger action, in one line>
- **Session length:** <e.g. 3-5 minute runs>
- **Players:** <single-player | local co-op | online N vs N>
- **Authority (multiplayer only):** <server-authoritative | host | lockstep>.
  Feel effects (hitstop, shake, flashes, sounds) are **local and cosmetic**
  unless a row below says `server`.

## 2. Platforms and budgets

| Target | Input | Resolution | Frame rate | Notes |
|---|---|---|---|---|
| <PC> | <keyboard + mouse, gamepad> | <1080p> | <60 fps floor> | |
| <Mobile> | <touch> | <native> | <30 fps floor> | <battery, thermals> |

Engine and version: <engine x.y>. Build command: `<...>`. Headless test command: `<...>`.

## 3. Art and audio direction

- **References (images in `docs/reference/`):** <ref-01.png - what to take from it>, <ref-02.png - ...>
- **Palette / mood:** <...>
- **Avoid:** <styles or clichés we do not want>
- **Audio:** <tone, music style, which events need distinct sounds>

## 4. Requirements (numbered, testable)

Write each item so a test, a screenshot or a short clip can prove it.
Bad: "jumping feels good". Good: "G-3: jump apex is 3 tiles; holding jump for
the full 0.25 s reaches it, a tap reaches about 1.5 tiles."

### Gameplay (G)

| ID | Requirement | How we check it | Phase |
|---|---|---|---|
| G-1 | <Player moves left/right at `move_speed`; reaches full speed in `accel_time`> | <unit test on controller + clip> | 1 |
| G-2 | <...> | <...> | 1 |

### Feel (F)

| ID | Requirement | How we check it | Phase |
|---|---|---|---|
| F-1 | <Melee hit freezes attacker and target for `hitstop_light_frames`; the rest of the world keeps running> | <clip at 60 fps, step frames> | 2 |
| F-2 | <...> | <...> | 2 |

### Content (C)

| ID | Requirement | How we check it | Phase |
|---|---|---|---|
| C-1 | <3 levels, each finishable in 2-4 minutes> | <playthrough clip per level> | 3 |

### UI and polish (P)

| ID | Requirement | How we check it | Phase |
|---|---|---|---|
| P-1 | <Main menu matches `docs/reference/menu.png` layout> | <screenshot side by side> | 4 |

### Non-functional (N)

| ID | Requirement | How we check it |
|---|---|---|
| N-1 | <Holds the frame-rate floor on the lowest target with 20 enemies on screen> | <profiler capture> |
| N-2 | <No global time-scale changes in gameplay code> | <guard hook + review> |

## 5. Feel constants

All tunable numbers live here and are mirrored in one code file or resource
(`<path/to/feel_constants.*>`). Agents change values here first, then in that
file, and never hard-code them elsewhere. Expose them in an in-game debug panel
where possible.

| Constant | Value | Unit | Used by | Scope | Notes |
|---|---|---|---|---|---|
| move_speed | <8> | units/s | G-1 | sim | |
| accel_time | <0.08> | s | G-1 | sim | time to full speed |
| jump_apex_height | <3> | tiles | G-3 | sim | |
| coyote_time | <0.1> | s | G-4 | sim | jump allowed after leaving a ledge |
| jump_buffer | <0.12> | s | G-4 | sim | early press still counts |
| hitstop_light_frames | <4> | frames @60 | F-1 | local | attacker + target only |
| hitstop_heavy_frames | <8> | frames @60 | F-1 | local | |
| shake_trauma_hit | <0.2> | 0-1 | F-2 | local | respects the shake slider |
| hit_flash_time | <0.06> | s | F-2 | local | |

Scope: `sim` changes the simulation (must match on server and client in
multiplayer); `local` is cosmetic, client only; `server` is decided by the server.

## 6. Out of scope (for now)

- <online matchmaking>
- <...>

## 7. Open questions

- <question> - owner: <name> - needed by phase <n>

## 8. Change log

| Date | Change | Why |
|---|---|---|
| <date> | <first draft from interview> | |
