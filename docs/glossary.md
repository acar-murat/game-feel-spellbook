# Glossary

Alphabetical index of the terms the skills use. Each entry points at the reference file that defines it, with values, triggers, scope and when not to use it.

Reference files:

- [game-feel/techniques.md](../skills/game-feel/references/techniques.md): every feel technique with values
- [game-feel/casual-to-technical.md](../skills/game-feel/references/casual-to-technical.md): "it feels floaty" → which techniques
- [game-feel/engines.md](../skills/game-feel/references/engines.md): Godot, Unity, Unreal, Bevy and web snippets
- [prompt-spellbook/game-art-and-lighting.md](../skills/prompt-spellbook/references/game-art-and-lighting.md): lighting, rendering and art terms
- [prompt-spellbook/ui-and-web.md](../skills/prompt-spellbook/references/ui-and-web.md): UI, web and app terms
- [prompt-spellbook/video.md](../skills/prompt-spellbook/references/video.md): video and motion terms
- [spells/spell-book.md](../skills/spells/references/spell-book.md): every spell, its recipe and its check
- [swarm-gamedev/SPEC-template.md](../skills/swarm-gamedev/references/SPEC-template.md): spec, feel constants and done-when

| Term | One line | Reference |
|---|---|---|
| Acceleration curve | Separate start and stop rates; snappy start, controlled stop | [techniques](../skills/game-feel/references/techniques.md) |
| ACES filmic tone mapping | Filmic curve that maps HDR to the screen; switch it on first | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Aim assist (friction, magnetism) | Reticle slows over a target on gamepad and touch | [techniques](../skills/game-feel/references/techniques.md) |
| Air control | How much steering the player keeps in the air | [techniques](../skills/game-feel/references/techniques.md) |
| Ambient occlusion | Soft contact shadows in creases and corners | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Animation cancelling | Recovery frames cut short into movement or another action | [techniques](../skills/game-feel/references/techniques.md) |
| Anticipation | A short wind-up before the action reads | [techniques](../skills/game-feel/references/techniques.md) |
| Audio layering | Transient + body + tail per sound | [techniques](../skills/game-feel/references/techniques.md) |
| Backdrop (blurred background) | Detailed, unreachable background that makes a small level feel big | [techniques](../skills/game-feel/references/techniques.md) |
| Baked lighting / lightmaps | Precomputed light stored in textures | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Bloom | Bright areas glow past their edges | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Camera damping / lerp smoothing | Frame-rate independent follow: `lerp(a, b, 1 - exp(-k*dt))` | [techniques](../skills/game-feel/references/techniques.md) |
| Camera kick / recoil | View kicks opposite the shot, then recovers | [techniques](../skills/game-feel/references/techniques.md) |
| Camera look-ahead | Camera leads in the direction of travel | [techniques](../skills/game-feel/references/techniques.md) |
| Camera-relative input | "Forward" means away from the camera; hold the basis through camera cuts | [techniques](../skills/game-feel/references/techniques.md) |
| Casual-to-technical translation | Mapping "floaty", "no punch", "laggy" to techniques | [casual-to-technical](../skills/game-feel/references/casual-to-technical.md) |
| Checkpoint (spell) | Pause, merge every branch into one build, tag it, show it | [spell-book](../skills/spells/references/spell-book.md) |
| Chromatic aberration | Colour fringing; use only on heavy hits | [techniques](../skills/game-feel/references/techniques.md) |
| Client prediction | Show local results now, reconcile with the server | [techniques](../skills/game-feel/references/techniques.md) |
| Colour grading / tonemapping | Final colour mapping of the frame | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Corner correction | Nudge a jump past a ledge lip the head barely clips | [techniques](../skills/game-feel/references/techniques.md) |
| Coyote time | Jump still allowed ~0.1 s after leaving a ledge | [techniques](../skills/game-feel/references/techniques.md) |
| Damage numbers | Floating numbers on hit, merged per target | [techniques](../skills/game-feel/references/techniques.md) |
| Debug menu (spell) | A slider for every feel constant, saved back to the constants file | [spell-book](../skills/spells/references/spell-book.md) |
| Design tokens | Named colour, type and spacing values | [ui-and-web](../skills/prompt-spellbook/references/ui-and-web.md) |
| Done when | The check that proves a task is finished | [SPEC-template](../skills/swarm-gamedev/references/SPEC-template.md) |
| Easing | Non-linear interpolation (ease-out, ease-out-back) | [techniques](../skills/game-feel/references/techniques.md) |
| Emissive bloom | Emissive above 1 on true light sources only, bloom threshold ~1.0 | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Fast restart | Back in control within 1–2 s of failing in a hard game | [techniques](../skills/game-feel/references/techniques.md) |
| Feel constants | One table holding every feel number in the spec | [SPEC-template](../skills/swarm-gamedev/references/SPEC-template.md) |
| FOV kick | Field of view punches out on dash or power | [techniques](../skills/game-feel/references/techniques.md) |
| Freeze frame | See hitstop | [techniques](../skills/game-feel/references/techniques.md) |
| Fresnel rim light | Edge highlight (1 − N·V)^p that traces silhouettes | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Gauntlet (spell) | Rival versions built in parallel, scored blind against one rubric | [spell-book](../skills/spells/references/spell-book.md) |
| Global illumination (GI) | Indirect bounce light: baked, probe-based or real-time | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Graceful degradation | Drop expensive effects first on weak devices | [techniques](../skills/game-feel/references/techniques.md) |
| Greyboxing / blockout | Build and play the level in plain shapes before any art | [techniques](../skills/game-feel/references/techniques.md) |
| Haptics / rumble | Strength × duration per event | [techniques](../skills/game-feel/references/techniques.md) |
| Hit flash | Victim flashes white for ~80 ms | [techniques](../skills/game-feel/references/techniques.md) |
| Hit marker | Crosshair confirmation on a confirmed hit | [techniques](../skills/game-feel/references/techniques.md) |
| Hit sound / hit-pip | Distinct confirm sound for body, crit and kill | [techniques](../skills/game-feel/references/techniques.md) |
| Hitstop / hit pause | Brief local freeze at impact; never the global clock in multiplayer | [techniques](../skills/game-feel/references/techniques.md) |
| i-frames | Brief invulnerability during a dodge | [techniques](../skills/game-feel/references/techniques.md) |
| Impact frame | One or two high-contrast frames on a big hit | [techniques](../skills/game-feel/references/techniques.md) |
| Input buffer / jump buffer | Early press still fires within 100–150 ms | [techniques](../skills/game-feel/references/techniques.md) |
| Juice | Audiovisual polish layered on top of mechanics | [techniques](../skills/game-feel/references/techniques.md) |
| Knockback | Push on hit; gameplay, so server-owned in multiplayer | [techniques](../skills/game-feel/references/techniques.md) |
| Light probes | Sampled lighting for moving objects | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Match / hill climb loop (spell) | Build toward a reference; a fresh reviewer scores each round; round cap | [spell-book](../skills/spells/references/spell-book.md) |
| Micro-interaction | Small UI response to an action | [ui-and-web](../skills/prompt-spellbook/references/ui-and-web.md) |
| Normal mapping | Texture that bends lighting to fake cracks and small detail | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Optimistic UI | Show the result before the server confirms | [ui-and-web](../skills/prompt-spellbook/references/ui-and-web.md) |
| Particles | Short-lived sprites for sparks, dust, debris | [techniques](../skills/game-feel/references/techniques.md) |
| Pause vs stop (spell) | Pause finishes the current step and waits; stop cancels now | [spell-book](../skills/spells/references/spell-book.md) |
| PBR | Physically based materials (albedo, roughness, metallic) | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Perceived latency | Time from input to visible reaction; under 100 ms | [techniques](../skills/game-feel/references/techniques.md) |
| Permanence | Shells, decals and bodies that stay, under a budget | [techniques](../skills/game-feel/references/techniques.md) |
| Personal-best celebration | Short count-up, sting and particles on a real new record | [techniques](../skills/game-feel/references/techniques.md) |
| Pitch variation | ±5% random pitch on repeated sounds | [techniques](../skills/game-feel/references/techniques.md) |
| Planar reflection | Mirrored second render of the scene for flat water | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Procedural noise | Layered noise (fBm) that breaks flat colour into sand, rock, dirt | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Progression gates / crescendo | Same mechanic, goals growing 2–3× per gate, something new at each | [techniques](../skills/game-feel/references/techniques.md) |
| Progressive disclosure | Show basics first, details on demand | [ui-and-web](../skills/prompt-spellbook/references/ui-and-web.md) |
| Rarity tiers | Each tier adds one channel: colour, glow, particles, motion | [techniques](../skills/game-feel/references/techniques.md) |
| Realism ladder (twelve words) | Twelve techniques added one at a time to the same scene | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Roll call (spell) | Named list of running agents: task, files, last update, blocked or not | [spell-book](../skills/spells/references/spell-book.md) |
| Roughness map | Per-pixel roughness: chrome shiny, rust matte, on one material | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Shot list / framing | Wide, medium, close-up; camera moves | [video](../skills/prompt-spellbook/references/video.md) |
| Sightlines and landmarks ("weenie") | Keep the next exciting place visible to pull the player forward | [techniques](../skills/game-feel/references/techniques.md) |
| Skeleton loader | Placeholder shapes while content loads | [ui-and-web](../skills/prompt-spellbook/references/ui-and-web.md) |
| Slow motion / time dilation | Killcams and replays only in multiplayer | [techniques](../skills/game-feel/references/techniques.md) |
| Soft directional shadows | Soft-edged sun shadows that ground objects (PCF or VSM) | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| SPEC.md | Single source of truth written before the swarm builds | [SPEC-template](../skills/swarm-gamedev/references/SPEC-template.md) |
| Spell | A one-word command that always expands into the same recipe and check | [spells](../skills/spells/SKILL.md) |
| Squash and stretch | Elastic scale overshoot, e.g. 0 → 1.1 → 1.0 | [techniques](../skills/game-feel/references/techniques.md) |
| Subsurface scattering / translucency | Light through cloth, leaves or skin from behind | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Text budget | World text only for numbers the player acts on | [techniques](../skills/game-feel/references/techniques.md) |
| Time scale (global) | Engine-wide clock; blocked by the hook in gameplay code | [engines](../skills/game-feel/references/engines.md) |
| Trauma screen shake | Shake = trauma², trauma decays over time | [techniques](../skills/game-feel/references/techniques.md) |
| Tunneling / continuous collision | Fast objects skipping thin colliders, and the fix | [techniques](../skills/game-feel/references/techniques.md) |
| Tweening | Interpolating a value over time with easing | [techniques](../skills/game-feel/references/techniques.md) |
| Variable jump height | Hold jump longer to jump higher (0.2 s window) | [techniques](../skills/game-feel/references/techniques.md) |
| Vignette | Darkened screen edges; low-health pulse | [techniques](../skills/game-feel/references/techniques.md) |
| Visible cue instead of a meter | Show charge or heat on the character or object, not on a bar | [techniques](../skills/game-feel/references/techniques.md) |
| Volumetric light | Visible light shafts through fog or dust | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Water caustics | Moving light ripples projected on surfaces under water | [game-art-and-lighting](../skills/prompt-spellbook/references/game-art-and-lighting.md) |
| Weapon sway / bob | Viewmodel motion tied to look and walk | [techniques](../skills/game-feel/references/techniques.md) |

Missing a term? See [CONTRIBUTING.md](../CONTRIBUTING.md).
