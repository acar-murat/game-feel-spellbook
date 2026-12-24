# Casual words → techniques and numbers

Players and designers describe feel in adjectives. This table turns each adjective into the things
to check first, in order, with starting values. Always confirm which verb and which phase the word is
about (see SKILL.md step 1) before changing anything. Values marked *start* are tuning guesses; see
[techniques.md](techniques.md) for sources.

## Movement

| They say | Usually means | Check / apply first | Starting values |
|---|---|---|---|
| "floaty" | slow fall, long airtime, weak landing | fall gravity > rise gravity; cap fall speed; landing squash and dust; landing camera dip | fall gravity 1.5–2.5 × rise (*start*); land squash 1.25 × 0.8 settling in 0.1 s |
| "slippery", "on ice" | deceleration too low, turnaround too slow | raise deceleration and turnaround accel; add skid on direction change | decel ≥ 0.4 × accel (Celeste 400 vs 1000); turnaround up to 2 × accel (*start*) |
| "stiff", "robotic" | instant start/stop, linear tweens, no follow-through | acceleration curves; easing; secondary motion; anticipation on non-critical verbs | half-life 0.1 s accel / 0.05 s decel (Holden) |
| "heavy" (bad), "sluggish", "tanky" | low acceleration or long wind-up on frequent verbs | cut start-up frames on the player's own fast actions; raise accel; buffer input | ≤ 3 frames start-up on light verbs (*start*) |
| "laggy", "unresponsive", "delayed" | input-to-response latency, eaten inputs | first feedback on the press frame; input buffer; cancel windows; check vsync and render queue; online: client prediction | response < 100 ms (Swink); buffer 0.1–0.15 s |
| "I pressed jump and nothing happened" | late press after the ledge, early press before landing | coyote time; jump buffer | coyote 0.1 s (Celeste); buffer 0.1–0.15 s |
| "can't control the jump" | no variable height, no air control | variable jump; air control | hold window 0.2 s (Celeste); air control 0.65 × ground (Celeste) |
| "jumps feel random" | frame-rate-dependent physics | move physics to fixed step or multiply by delta time; test at 30, 60 and 144 fps | identical jump height at all frame rates |
| "bonked my head on a corner" | no corner correction | nudge around ceiling corners | 2–4 px (2D), a few cm (3D) (*start*) |
| "camera makes me sick" | heavy shake, bob, FOV changes, lagging camera | reduce or offer toggles for shake, bob, FOV kick; frame-rate-independent damping; no camera roll | shake roll ≤ 1.5° in first person (*start*) |
| "can't see where I'm going" | no look-ahead, camera centred on player | camera lead toward velocity; dead zone | lead 15–30 % of screen (*start*) |

## Combat and impact

| They say | Usually means | Check / apply first | Starting values |
|---|---|---|---|
| "no punch", "weak", "hits feel like nothing" | empty time and image channels | local hitstop on both actors; hit flash; layered hit sound; small trauma; hit sparks at contact | hitstop 60 ms light / 100 ms heavy, cap ~120 ms; flash 80 ms; +0.2–0.3 trauma |
| "hits feel like pillows" | no knockback or reaction on victim | victim hit reaction pose; knockback scaled by damage; victim shake during hitstop | knockback decaying over 0.1–0.3 s (*start*) |
| "hits don't register" | missing confirm feedback, or real hit-reg errors | first verify detection (log server hits vs client shots); then three-channel confirm: marker + sound + flash, on server-confirmed hits only | marker hold 50–100 ms; sound throttled 50–60 ms |
| "I hit him but no damage" (online) | predicted feedback the server rejected | only marker/sound/numbers on confirmed hits; instant sparks at the client's impact point are fine | confirmed after one round trip |
| "too easy to miss", "hard to aim" | tiny hitboxes, no assist on pads/touch, projectile too slow | hitbox size vs visual; aim friction on gamepad/touch; faster or bigger projectiles; swept collision | friction 30–50 % slowdown in assist radius, falls off with range (*start*) |
| "guns feel like toys", "pea shooter" | no kick, small muzzle flash, thin sound | camera kick opposite shot; bigger muzzle flash; layered gunshot with bass body; shell casings | kick 0.5–2° pitch, recover 80–150 ms (*start*) |
| "boring explosion" | single sprite, no shake, no light, no aftermath | layered VFX (flash, fireball, smoke, debris); trauma shake by distance; brief light flash; knockback; scorch decal; low-frequency boom with tail | +0.3–0.6 trauma close, falling off with distance (*start*); flash 1–2 frames |
| "too chaotic", "can't see anything", "cluttered" | effects bury the target | fewer layers on frequent events; shorter dissipation; smaller markers; tone down allied effects; tier feedback | strong feedback only on rare events |
| "spammy", "overkill" | same feedback on every hit, no tiers | tier light/medium/heavy; throttle sounds and haptics | light tier visibly smaller than heavy |
| "unfair deaths", "cheap", "came out of nowhere" | no telegraph, no i-frames, unclear hitboxes | telegraph enemy attacks; i-frames on dodge and after getting hit; hitboxes no larger than visuals; damage-direction indicator; killcam | wind-up 0.3–1 s; post-hit invulnerability 0.5–1.5 s (*start*) |
| "died behind a wall" (online) | lag compensation without a cap | cap rewind; show the shooter's view in the killcam | rewind cap 100–250 ms (*start*) |
| "committing to attacks feels bad" | no cancel windows | allow dodge/jump cancel after active frames | cancel right after active frames (*start*) |
| "enemies feel like cardboard" | no hit reactions, instant despawn | flinch animation; flash; death animation, ragdoll or dissolve | death effect 0.3–1 s (*start*) |

## Presentation, UI and audio

| They say | Usually means | Check / apply first | Starting values |
|---|---|---|---|
| "cheap", "flat", "lifeless" | linear tweens, single sounds, no particles, no permanence | easing everywhere; layered audio with pitch variance; small particles; decals | UI tween 150–300 ms ease-out (*start*) |
| "make it juicy", "add juice" | wants polish on the core loop | pick the 3 most frequent actions; for each add one motion, one image and one sound response, tiered | see SKILL.md defaults |
| "menu feels dead" | no press feedback | juicy UI: press scale, hover lift, enter/exit easing, confirm sound | press 0.95, overshoot 1.05 → 1.0 over 200 ms (*start*) |
| "rewards don't feel rewarding" | reward appears instantly with no build-up | anticipation before reveal; counters that roll up; particles; rising pitch | count-up 0.5–1 s (*start*) |
| "sounds repetitive", "machine gun effect" | one sample repeated | 3–8 variants; ±5 % pitch; fixed pitch for identity sounds | ±5 % (*start*) |
| "can't hear what's happening" | muddy mix, gameplay sounds buried | priority/ducking bus for confirms and threats; enemy footsteps louder than allies | duck others 3–6 dB on confirm (*start*) |
| "speed doesn't feel fast" (racing, dash) | no speed cues | FOV kick with speed; speed lines; camera lag; motion blur on low settings; wind audio | FOV +5–15° at top speed (*start*) |
| "the car feels like a brick / boat" | wrong grip curve or camera | tune lateral grip and weight transfer; camera follow damping; tyre squeal and haptics | camera damping k 5–10 (*start*) |
| "the puzzle pieces feel dead" | no snap or settle | snap with ease-out-back; settle squash; click sound on lock | snap 100–150 ms (*start*) |

## Readability, progression and levels

| They say | Usually means | Check / apply first | Starting values |
|---|---|---|---|
| "the meter is ugly", "the UI looks AI" | state shown on bars instead of on the thing itself | replace the bar with a visible cue on the character or object; keep the bar as an option | two readable steps, readable in 100–200 ms (*start*) |
| "too much text", "labels everywhere" | world labels on things whose shape already says what they are | cut labels to the numbers players act on (speed, price, distance) | 1–2 world labels per screen (*start*) |
| "I don't know where to go", "nothing makes me want to go further" | the next goal is hidden by fog, walls or arches | open a sightline to the next landmark; push fog back past it | next goal visible from each area entrance (*start*) |
| "it feels claustrophobic", "the level feels small" | playable space with nothing beyond it | blurred, unreachable backdrop with depth of field or haze; collision before it | backdrop clearly softer than the playable area (*start*) |
| "rare stuff doesn't look rare" | tiers differ only in colour or not at all | rarity ladder: plain, colour, glow, particles, motion | 4–6 tiers (*start*) |
| "progression feels flat", "the upgrades don't matter" | same scale and stakes all game | gates that grow 2–3× each step, something new at each gate, a celebration on a new best | first gate in the first session (*start*) |
| "controls feel reversed", "I go the wrong way when the camera turns" | input read in character space, or the basis flips when the camera snaps | camera-relative input; hold the old basis until input is released | hold ~0.2 s after a camera cut (*start*) |
| "it's frustrating" (in a hard game) | slow restarts or unclear loss of progress | respawn fast, checkpoint each hard section, say what a fall costs | back in control within 1–2 s (*start*) |
| "the level is a mess", "I can't build levels with this" | art before layout, or agents rebuilding levels the user wants to own | greybox first; give the user an editor and keep agents on assets (spells: `editor`) | route played start to finish before art (*start*) |

## When the words are vague

If the user only says "make it feel better", do not guess one fix. Ask which verb they use most, or
pick the three most frequent verbs from the code, and propose a short tiered plan per verb. When they
reference a game ("like Hollow Knight", "like Doom"), translate the reference into its known
techniques (Hollow Knight: tight accel, short hitstop and knockback on nail hits, strong landing and
damage pauses; Doom 2016: push-forward combat, glory-kill finishers, fast movement, loud layered
weapons) and confirm with the user before building.
