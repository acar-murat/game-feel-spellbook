# Game-feel technique catalogue

Each entry: **what it is**, **values** (with where they come from), **skip it when**, and **genre notes**.
Values marked *start* are tuning guesses with no published primary source: use them as a first pass
and adjust in play. Sourced values point to the [sources](#sources) list at the end.

Contents: [Time](#time) · [Impact](#impact) · [Camera](#camera) · [Motion and animation](#motion-and-animation) ·
[Movement and input](#movement-and-input) · [Combat design](#combat-design) · [Shooter specifics](#shooter-specifics) ·
[Audio and haptics](#audio-and-haptics) · [UI](#ui) · [Network feel](#network-feel) · [Sources](#sources)

---

## Time

### Hitstop (hit pause, hitlag, freeze frames)
- **What**: a very short freeze of the actors involved in a hit, at the moment of contact. The pause
  gives the eye time to register the hit and makes it feel heavy.
- **Values**: Sakurai describes the Smash rules: attacker and victim freeze for the **same** duration,
  the duration grows with damage up to a **cap**, each move can carry a multiplier, projectiles get
  **less**, electric hits get more [S1]. Celeste freezes 0.05 s on a dash and 0.1 s on an explosion
  launch [S2]. Practitioner range: 40–60 ms light, 80–120 ms heavy; above ~120 ms it starts to read
  as lag rather than weight (*start*). Monster Hunter Wilds drew "weightless" complaints in its beta
  until hitstop was restored [S16].
- **Skip it when**: online play, if it would touch global time (do it per actor, local only); rapid-fire
  guns (a pause per bullet becomes stutter); hits the player did not cause.
- **Genres**: essential in fighters, brawlers, action RPGs, melee in any genre. Shooters: melee and
  ultimate hits only. Racing: no.

### Hit shake (victim vibration during hitstop)
- **What**: during the freeze, the victim oscillates around its position, large at first and decaying.
- **Values**: Sakurai: side to side on the ground, up and down in the air (so feet do not sink), strength
  decays, and the victim blends into its hurt pose over about 4 frames during the stop [S1].
  Amplitude 2–6 px or 1–3 cm, 30–60 Hz (*start*).
- **Skip it when**: the victim is off screen or tiny. Hurtboxes should not move with the shake.
- **Genres**: fighters, brawlers, action games.

### Freeze frame (big-moment stop)
- **What**: a whole-scene pause for a cinematic moment (final blow, parry, boss kill), often with a
  flash or zoom.
- **Values**: 0.05–0.1 s in Celeste [S2]; final-blow stops of 0.2–0.5 s with a zoom in single-player
  (*start*). Sakurai has a video on stopping for big moments [S1].
- **Skip it when**: online matches (use it in the killcam instead); frequent events.
- **Genres**: single-player action, fighters (round-ending blow), sports replays.

### Slow motion / time dilation
- **What**: everything runs slower for a moment (bullet time, last-kill slow-mo).
- **Values**: 0.2–0.4 × speed for 0.5–1.5 s, eased in and out (*start*). Keep audio pitch-shifted, UI
  at full speed.
- **Skip it when**: any live online match. Allowed in killcams, replays, the local death screen.
- **Genres**: single-player shooters and action games, sports replays.

### Impact frame
- **What**: from anime: one or two frames at the moment of impact drawn in stark contrast (inverted
  colours, near-white silhouette, black-and-white), then back to normal.
- **Values**: 1–3 frames (16–50 ms) (*start*). Pair with hitstop on the same frame.
- **Skip it when**: frequent hits (photosensitivity: stay under three flashes per second); readability-
  critical team fights.
- **Genres**: fighters, anime-styled action, ultimate abilities, finishing blows.

---

## Impact

### Hit flash (white flash)
- **What**: the hit target's material flashes a solid colour (usually white) for a moment.
- **Values**: 50–100 ms, ~80 ms common; additive or lerp-to-white, fading out (*start*). Distinct colour
  for crits or weak points. One shared flash material or per-instance parameter, not a material
  duplicate per hit.
- **Skip it when**: the target is already white or emissive (use a dark or tinted flash, or an outline).
- **Genres**: all action genres.

### Hit sparks / impact particles
- **What**: particles at the exact contact point, oriented along the hit direction or the surface
  normal, per surface material (sparks on metal, dust on stone, blood or ichor on flesh).
- **Values**: burst lifetime 0.1–0.3 s, peak in the first quarter of life, dissipate 2–4 × longer than
  the burst (*start*). Scale count and size by hit tier.
- **Skip it when**: hits are so frequent that particles bury the target; mobile budgets are tight
  (pool and cap).
- **Genres**: all action genres. Valorant attaches the confirmed-hit effect to the enemy so it moves
  with them [S10].

### Damage numbers
- **What**: floating numbers at the hit point.
- **Values**: pop in with ease-out-back (scale 0 → 1.2 → 1.0 over ~0.15 s), drift up and fade over
  0.6–1 s (*start*). Merge hits on the same target into a running total over 1–2 s for automatic fire.
  Colour by type: crit usually gold or yellow.
- **Skip it when**: competitive shooters that want clean screens (Overwatch and Valorant ship without
  them in normal play); horror; immersive sims.
- **Genres**: RPGs, looter shooters, battle royales (often as an option), idle and clicker games.

### Knockback
- **What**: the hit pushes the victim away from the attacker. Recoil knockback pushes the shooter back.
- **Values**: scale with damage; brief velocity impulse that decays with friction over 0.1–0.3 s;
  Vlambeer applies it to enemies and to the player when firing [S6] (values *start*).
- **Skip it when**: it breaks level geometry or combos; in online games it is gameplay and must be
  server-authoritative.
- **Genres**: brawlers, twin-stick shooters, platformers (damage knockback), fighters.

### Permanence
- **What**: traces of action stay in the world: decals, bullet holes, shell casings, corpses, scorch
  marks, broken props. Nijman's talk uses it as one of its key steps [S6].
- **Values**: a fixed budget, for example 32–128 decals, recycling the oldest (*start*).
- **Skip it when**: clean readability matters more (puzzle), or the renderer or platform has no decals
  (use flat quads or skip).
- **Genres**: shooters, action games, physics sandboxes.

### Death and destruction juice
- **What**: enemies do not just vanish: they ragdoll, burst, dissolve, leave debris. Nijman suggests
  even giving some enemies a chance to explode harmlessly on death [S6].
- **Values**: death effect 0.3–1 s; dissolve with noise erosion rather than alpha fade (*start*).
- **Skip it when**: screens are crowded and readability suffers.
- **Genres**: shooters, action, arcade.

---

## Camera

### Trauma screen shake
- **What**: Squirrel Eiserloh's model [S3]: keep a `trauma` value in 0–1. Events add trauma; it decays
  over time. The applied shake is `trauma²` (or `trauma³`) times a maximum offset and rotation, driven
  by smooth noise rather than random jitter, so small trauma barely shakes and large trauma shakes hard.
- **Values**: the Bevy reference implementation uses +0.4 trauma per hit, decay 0.5 per second,
  max 10° roll and 20 px offset, noise speed 20 [S4]. First-person: roll ≤ 1.5°, rotation only, no
  translation (*start*). Always expose a settings slider and an off switch.
- **Skip it when**: the player's own rapid fire in first person (use camera kick); UI-heavy or puzzle
  moments; any player with motion sensitivity (respect the setting).
- **Genres**: all action genres; racing for collisions and rough terrain; light use in platformers
  (big landings). Celeste uses short directional shakes on dash and heavy landings [S2].

### Directional shake / camera kick
- **What**: a single push of the camera in one direction, then spring or ease back. Nijman shakes
  slightly opposite to the direction of fire [S6].
- **Values**: 2–6 px (2D) or 0.5–2° pitch (3D) per shot, recover over 80–150 ms with ease-out (*start*).
- **Skip it when**: it fights the aim; keep visual kick separate from gameplay recoil.
- **Genres**: shooters, twin-sticks, heavy melee.

### FOV kick
- **What**: a brief widening (speed, boost) or narrowing (impact, zoom) of field of view.
- **Values**: +3–8° for dash/sprint/boost start, ease back 150–300 ms; racing: FOV rises with speed by
  5–15° (*start*). Clamp total FOV and add on top of the player's FOV setting.
- **Skip it when**: aiming down sights; players with motion sensitivity.
- **Genres**: shooters, racing, movement-heavy action.

### Camera look-ahead (camera lead)
- **What**: the camera leads in the direction of movement or aim so the player sees what is coming.
- **Values**: offset 15–30 % of screen width in the facing or velocity direction, smoothed (*start*).
  Platformers often use a dead zone plus look-ahead.
- **Skip it when**: first-person aim; tight arenas where the camera is fixed.
- **Genres**: platformers, top-down shooters, racing chase cams.

### Camera damping (smoothing, lerp)
- **What**: the camera follows its target with a smoothed lag instead of being rigidly attached.
- **Values**: frame-rate-independent form `pos = lerp(pos, target, 1 - exp(-k * dt))` [S11]; k ≈ 5–15
  per second (*start*). Use a dead zone so small movements do not move the camera.
- **Skip it when**: first-person aim must never be smoothed; competitive top-down views often want
  near-rigid cameras.
- **Genres**: platformers, third-person, racing, spectator and killcams.

### Vignette and screen-space pulses
- **What**: darkened or tinted screen edges on damage or low health; chromatic aberration on heavy hits.
- **Values**: low-health vignette pulse at heart rate (~1 Hz); damage vignette 0.2–0.4 s (*start*).
- **Skip it when**: low-end hardware tiers; it covers peripheral information in competitive games.
- **Genres**: shooters, horror, action.

---

## Motion and animation

### Easing curves
- **What**: non-linear interpolation. Ease-out (fast then slow) for things arriving, ease-in for things
  leaving, ease-in-out for moves between rest states, back/elastic for playful overshoot.
- **Values**: ease-out-back overshoots by about 10 % with the standard constant [S13]. UI tweens
  150–300 ms; gameplay pops 80–150 ms (*start*). Many engines default to linear (Godot's Tween default
  transition is linear), so set the curve explicitly.
- **Skip it when**: mechanical or deliberately robotic motion; physics-driven motion.
- **Genres**: all, especially UI, puzzle and casual.

### Squash and stretch
- **What**: from the 12 animation principles: objects compress on impact and stretch along their
  velocity, preserving volume (x × y ≈ constant).
- **Values**: land 1.25 × 0.8, launch 0.8 × 1.25, settle over 0.1–0.15 s with ease-out (*start*).
  Jonasson and Purho's "Juice it or Lose it" applies it to a plain Breakout clone [S7].
- **Skip it when**: realistic art styles (use it subtly, on effects and UI instead of characters).
- **Genres**: platformers, casual, puzzle, cartoon action, UI.

### Anticipation
- **What**: a short wind-up before an action (crouch before jump, pull back before swing).
- **Values**: player actions: 0–3 frames for light inputs, up to 6–10 frames for heavies; enemy
  attacks: much longer so they read (see telegraphing) (*start*).
- **Skip it when**: it delays the player's own frequent actions (jump, light attack) and makes them
  feel laggy. Put anticipation on the enemy, not on the player's fast verbs.
- **Genres**: fighters, action, animation-driven games.

### Follow-through and overlapping action
- **What**: parts keep moving after the main body stops (hair, capes, weapon trail, a skid on stopping).
- **Values**: secondary motion settling over 0.2–0.5 s with a spring (*start*).
- **Skip it when**: it obscures hitboxes or readability.
- **Genres**: all character games.

### Weapon sway and bob
- **What**: the first-person viewmodel lags behind camera rotation (sway) and moves with footsteps (bob).
- **Values**: sway 1–3° lag that springs back in ~0.1 s; bob amplitude 1–2 cm at step frequency;
  reduce to 10–30 % while aiming down sights (*start*).
- **Skip it when**: it moves the actual aim point (keep it on the viewmodel only); motion-sensitive
  players (offer a setting).
- **Genres**: first-person shooters, immersive sims.

---

## Movement and input

### Coyote time
- **What**: the player can still jump for a short time after walking off a ledge.
- **Values**: Celeste uses `JumpGraceTime = 0.1` seconds (6 frames at 60 fps) [S2]; Maddy Thorson
  explains it among Celeste's forgiveness mechanics [S5].
- **Skip it when**: precision games that intentionally punish (rare); make sure it cannot grant a
  second jump.
- **Genres**: platformers, any game with jumps or ledge abilities.

### Jump buffering / input buffering
- **What**: a press that arrives slightly before it becomes legal (before landing, before an animation
  ends, before a cooldown expires) is stored and fires as soon as it can.
- **Values**: 0.1–0.15 s window; when a newer press arrives, it replaces the old one (*start*; Celeste
  consumes a buffered jump [S2], action games commonly buffer in this range [S14]).
- **Skip it when**: buffered actions would fire after the player changed their mind (keep windows short;
  clear the buffer on context changes like menus or death).
- **Genres**: platformers, fighters, action, rhythm (as tolerance windows), shooters (ability presses).

### Variable jump height
- **What**: hold jump to go higher, release early for a short hop.
- **Values**: Celeste: a 0.2 s window where holding keeps the upward speed [S2]; alternatively cut
  upward velocity by 50 % on release (*start*).
- **Skip it when**: touch controls with no "hold" (use full jump on tap, or separate buttons).
- **Genres**: platformers.

### Asymmetric gravity and apex hang
- **What**: stronger gravity falling than rising, and reduced gravity near the top of the jump while held.
- **Values**: Celeste halves gravity near the apex while jump is held [S2][S5]; fall gravity 1.5–2.5 ×
  rise gravity; cap fall speed (Celeste `MaxFall 160` against `Gravity 900` in its pixel units) (*start*
  multipliers).
- **Skip it when**: floaty low-gravity is the design (moon levels, swimming).
- **Genres**: platformers, action jumps.

### Acceleration and deceleration curves
- **What**: how quickly the character reaches top speed and stops. Instant-on feels robotic; too slow
  feels like ice.
- **Values**: Celeste accelerates at 1000 and decelerates at 400 (units per second²), so starts are
  snappy and stops slightly glide [S2]; air control 0.65 × ground [S2]. Daniel Holden's spring model
  uses half-lives around 0.1 s to accelerate and 0.05 s to decelerate [S12].
- **Skip it when**: grid-based or turn-based movement.
- **Genres**: platformers, action, top-down, third-person.

### Corner correction and ledge forgiveness
- **What**: if a jump clips a ceiling corner by a few pixels, nudge the player around it; similar
  nudges for dashes and ledge grabs. Thorson lists it among Celeste's forgiveness tricks [S5].
- **Values**: 2–4 px in 2D (Celeste-scale), a few centimetres in 3D (*start*).
- **Skip it when**: never really; it is invisible when done right.
- **Genres**: platformers, 3D action mantling.

### Perceived latency
- **What**: the time between input and the first visible or audible response, not the full action.
- **Values**: Swink: under ~100 ms to feel immediate [S8]; aim to show something (muzzle flash,
  anticipation pose, sound) on the press frame or the next one. Measure with a 60 fps capture:
  frames × 16.7 ms.
- **Skip it when**: never. Reduce input-to-display pipeline lag (vsync modes, render queue depth) too.
- **Genres**: all; most critical in fighters, rhythm and shooters.

---

## Combat design

### Telegraphing
- **What**: an enemy or hazard signals its attack before it lands (wind-up pose, glow, ground marker,
  sound cue) so the player can react.
- **Values**: wind-up 0.3–1 s for normal enemy attacks, longer for bosses; must exceed human reaction
  time (~0.25 s) plus the player's dodge start-up (*start*). Blizzard's Overwatch audio team built
  around "play by sound": threats recognisable by ear [S9].
- **Skip it when**: player attacks (they need speed, not warnings).
- **Genres**: action, soulslikes, bullet hells, MOBAs, hero shooters (ultimates).

### Invincibility frames (i-frames)
- **What**: a short window where an action (dodge, roll, respawn, getting hit) cannot be damaged.
- **Values**: dodge i-frames 0.2–0.4 s; post-hit invulnerability 0.5–1.5 s in platformers, with a flicker
  (*start*).
- **Skip it when**: it undermines competitive balance without a clear tell; online it is server-timed.
- **Genres**: action, platformers, fighters, soulslikes.

### Animation cancelling and cancel windows
- **What**: allowing one action to interrupt another's recovery (attack into dodge, attack into jump).
  Most responsiveness comes from cancel rules, not from shorter animations.
- **Values**: open the cancel window right after the active frames of an attack; dodge-cancel always
  available after hit confirm (*start*).
- **Skip it when**: commitment is the design (heavy weapons in soulslikes).
- **Genres**: action, fighters, character shooters.

### Push-forward combat
- **What**: design that rewards aggression instead of hiding. id's Doom (2016) team cut regenerating
  health because it made players pause, and used melee finishers that drop resources [S15].
- **Values**: n/a (a design filter).
- **Skip it when**: tactical or stealth games.
- **Genres**: arena shooters, action.

---

## Shooter specifics

### Hit marker
- **What**: a crosshair mark that confirms a hit, with tiers for crit and kill.
- **Values**: show instantly on confirmed hit, hold 50–100 ms, fade ~120 ms; restart rather than stack;
  crit tier thicker or coloured; kill tier ~0.5 s with a scale punch (*start*). Offer size, opacity and
  colour settings; clutter is the most common complaint.
- **Skip it when**: the design wants no HUD (then confirm through sound and target reaction).
- **Genres**: shooters.

### Kill confirm
- **What**: a distinct signal that the target died: a different marker, a low sound, a kill-feed entry,
  a death animation.
- **Values**: unique sound with fixed pitch; marker ~0.5 s (*start*).
- **Skip it when**: never in competitive games; it must reflect the server's verdict.
- **Genres**: shooters, MOBAs, battle royales.

### Muzzle flash, tracers, projectile size
- **What**: Nijman's steps include bigger bullets, faster bullets and a muzzle flash on every shot [S6].
- **Values**: muzzle flash 1–2 frames, random rotation each shot; tracer every Nth round (*start*).
- **Skip it when**: stealth weapons; readability of enemy fire must stay clear.
- **Genres**: shooters, twin-sticks.

### Recoil patterns vs visual kick
- **What**: gameplay recoil moves the real aim (learnable pattern); visual kick moves only the camera or
  viewmodel and recovers. Keep them separate.
- **Values**: visual kick 0.5–2° pitch, recover 80–150 ms; gameplay recoil is weapon data (*start*).
- **Skip it when**: the design wants laser accuracy (still add visual kick).
- **Genres**: shooters.

### Aim assist: friction (slowdown) and magnetism
- **What**: Halo terminology: friction (sometimes called magnetism) slows the reticle while it is over
  a target; bullet magnetism or auto-aim bends shots toward targets [S17]. Witchfire's developers move
  near-miss impact points toward the edge of a larger assist circle instead of curving bullets [S18].
- **Values**: friction 30–50 % slowdown inside the target's assist radius, falling off with range;
  gamepad and touch only (*start*).
- **Skip it when**: mouse input; precision competitive modes (or make it per input device).
- **Genres**: console and mobile shooters.

---

## Audio and haptics

### Audio layering
- **What**: an impact sound built from layers: transient (click/crack), body (thump/punch) and tail
  (ring/reverb/debris).
- **Values**: transient 10–30 ms, body 50–200 ms, tail longer; scale layers by tier (*start*).
- **Skip it when**: tiny frequent events (one short layer is enough).
- **Genres**: all.

### Pitch and sample variance
- **What**: avoid the "machine gun" effect of one repeated sample.
- **Values**: ±5 % pitch on repeated sounds; 3–8 alternate samples for footsteps and impacts (*start*).
  Keep crit and kill sounds at fixed pitch so they stay recognisable. Combo pitch ladders (each hit a
  semitone higher) are a classic casual-game reward.
- **Skip it when**: identity sounds players rely on; Riot reverted a changed Valorant headshot sound
  within about a day of backlash [S19].
- **Genres**: all.

### Hit sound (hit confirm)
- **What**: a distinct, non-positional sound for "you hit something", separate from the weapon sound.
- **Values**: short tick, throttled to one per 50–60 ms during automatic fire; separate crit sound;
  separate kill sound (*start*). Overwatch's hit sound was designed to cut through the mix [S9].
- **Skip it when**: never in shooters; lock it early, players treat it as identity.
- **Genres**: shooters, action, fighters.

### Haptics (rumble, vibration)
- **What**: controller or phone vibration mapped to events by strength and duration.
- **Values**: Celeste maps strong/medium rumble to dash and explosions and light/short to pickups [S2].
  Phones: 20–50 ms pulses, throttled to one per ~80 ms (*start*).
- **Skip it when**: continuous fire (becomes a buzz), battery-sensitive mobile defaults; always a toggle.
- **Genres**: all with controllers; mobile.

---

## UI

### Juicy UI
- **What**: buttons and panels respond physically: press scale, hover lift, bounce on appear, number
  counters that roll up, icons that pulse on reward.
- **Values**: press scale 0.95, release overshoot to 1.05 then 1.0 over 150–250 ms; panel enter
  200–300 ms ease-out; counters roll over 0.5–1 s (*start*).
- **Skip it when**: in-match HUD during combat (keep it calm); repeated menus where animations slow
  down expert users (keep under ~300 ms, skippable).
- **Genres**: all; strongest in casual, mobile and reward screens.

### Optimistic UI
- **What**: the UI shows the result of an action immediately, then reconciles with the server.
- **Values**: instant local response; on failure, roll back with a clear message within ~1 s (*start*).
- **Skip it when**: purchases and irreversible actions (show a pending state instead).
- **Genres**: online games' menus, shops, lobbies; web apps.

---

## Network feel

### Client-side prediction
- **What**: the client simulates its own movement and actions immediately instead of waiting for the
  server, then corrects if the server disagrees. Overwatch predicts movement and most abilities [S20].
- **Values**: smooth corrections over 50–150 ms instead of snapping when error is small (*start*).
- **Skip it when**: actions whose outcome only the server can know (damage, loot).
- **Genres**: all online real-time games.

### Favor the shooter (lag compensation)
- **What**: the server rewinds targets to where the shooter saw them when validating a hit. Overwatch's
  developers described their netcode as favoring the shooter in non-ideal conditions [S20].
- **Values**: cap the rewind (often 100–250 ms) so high-ping players cannot hit targets that are long
  gone (*start*).
- **Skip it when**: n/a; tune the cap and explain "shot around a corner" deaths in the killcam.
- **Genres**: online shooters.

### Predicted vs confirmed feedback
- **What**: split feedback into instant client effects (muzzle, sparks at the client's impact point) and
  confirmed effects (marker, hit sound, damage number). Riot found most "broken hit-reg" reports came
  from feedback that showed a misleading outcome, and made the confirmed hit effect authoritative [S10].
- **Values**: confirmed feedback arrives after one round trip; keep instant effects modest so the
  confirmation carries the meaning.
- **Skip it when**: offline games (everything is confirmed).
- **Genres**: online shooters and action.

### Tunneling and continuous collision
- **What**: fast objects skip through thin colliders between physics steps. Fix with swept checks
  (raycast from previous to current position) or continuous collision detection.
- **Values**: use swept checks when speed × timestep exceeds the thinnest collider (*start*).
- **Genres**: shooters, racing, physics games.

---

## Readability, progression and levels

These came up again and again on the December 2026 vibe-coding streams once the mechanics worked and
the games still did not read well [S21]. They sit next to feel: the player has to see what to do and
want to do it before any hitstop matters.

### Greyboxing (blockout)
- **What**: build the level from plain untextured shapes first, play the route, then add art. A viewer
  who works in games gave exactly this advice on stream (uploaded 23 Dec) when level design stalled [S21].
- **Values**: one neutral material, a player-sized reference object in every room; art starts only
  after the route has been played start to finish (*start*).
- **Skip it when**: never for a new level; for a small art pass on a locked layout, go straight to art.
- **Genres**: any game with levels.

### Visible cue instead of a meter (diegetic feedback)
- **What**: show a state on the character or the world instead of on a bar: a crouch that deepens as a
  jump charges, a part that glows as it overheats. On stream the jump meter was removed for "a visual
  difference from the mouse being at the beginning of a jump charge and at the end of it", and the heat
  meter was called out: it "should be visual" [S21].
- **Values**: at least two readable steps (starting, full); the change reads within 100–200 ms; offer the
  plain meter as an accessibility option (*start*).
- **Skip it when**: the exact number decides play (ammo count, a timer in a race); keep that as text.
- **Genres**: action, platformers, simulators.

### Text budget (no label clutter)
- **What**: world text only where it carries a decision; shape, colour and context say the rest.
  "People don't want to read. If they have to read, it has to be very important information. The speed,
  they want to read that" [S21].
- **Values**: one or two world labels per screen at most; signs for numbers the player acts on (speed,
  price, distance); no labels on props whose shape already says what they are (*start*).
- **Skip it when**: puzzle and story games where reading is the play.
- **Genres**: all, especially casual and mobile.

### Sightlines and landmarks ("weenie")
- **What**: keep the next exciting place visible from where the player stands, so curiosity pulls them
  forward. Walt Disney's name for the tall landmark at the end of a street is a *weenie*. On 11 Dec,
  arches and fog that blocked the view of deeper biomes were removed because "the crazy biomes make the
  player want to go deeper" [S21].
- **Values**: the next goal visible from each area's entrance; fog starts beyond the next landmark, not
  before it; one tall, unique silhouette per area (*start*).
- **Skip it when**: horror and stealth, where hiding what is ahead is the point.
- **Genres**: open levels, runners, exploration, progression games.

### Backdrop (blurred non-playable background)
- **What**: a detailed but unreachable background (a matte, a skybox, an HDRI, distant set dressing) that
  makes a small playable space feel large. In a stream uploaded on 23 Dec: "It looks like you can go there, but it's not...
  it's blurry, that's the whole point. It's contextual" [S21].
- **Values**: playable area sharp, backdrop softened by depth of field or distance haze so nobody tries
  to reach it; invisible collision before it; backdrop on a cheaper material and lower LOD (*start*).
- **Skip it when**: open-world games where everything visible should be reachable.
- **Genres**: platformers, arena and level-based games.

### Rarity tiers (visual language)
- **What**: each rarity tier adds one more feedback channel, so rarity reads at a glance. The 11 Dec
  stream spelled out a ladder: basic with no modifier, rare with a colour, epic with a glow, legendary
  radiating, the top tier with spinning elements and animation [S21].
- **Values**: 4 to 6 tiers; tier 1 plain, then colour, glow, particles, motion, in that order; never
  colour alone (pair it with shape or motion for colour-blind players); the drop moment gets the matching
  sound sting (*start*).
- **Skip it when**: games without random rewards.
- **Genres**: loot, gacha-style collection, roguelikes, simulators.

### Progression gates and crescendo
- **What**: the same core mechanic, with the scale and the stakes rising in steps. The rocket game's goals
  were set to 300 m, 600 m, 2,000 m and 10,000 m, each in a new location [S21]; the vehicle ladder went
  from "some metal plate with small wheels" to a go-kart, a golf cart and finally a dune buggy with two
  crate slots, so "the progression feels natural".
- **Values**: in distance and score games, each gate about 2 to 3 times the last (*start*); something new
  to see or use at every gate; the first gate reachable in the first session.
- **Skip it when**: short arcade games built for one sitting.
- **Genres**: incremental, upgrade, simulator and physics-sandbox games.

### Personal-best celebration
- **What**: a short, loud moment when the player beats their own record: number count-up, sound sting,
  particles, a hold. Asked for on stream (uploaded 23 Dec): "make it like a celebration when you reach a PB"
  [S21].
- **Values**: hold 0.5–1 s; count-up 0.5–1 s; only on a real new best, never on every run (*start*).
- **Skip it when**: n/a; keep it skippable for players who retry fast.
- **Genres**: score, distance and time-trial games.

### Camera-relative input
- **What**: in third person, "forward" means away from the camera, not the character's facing. In a
  stream uploaded on 22 Dec: "the direction of the cheese should be based off of my camera" [S21]; in one uploaded the next day, an agent
  playtester kept failing because when the camera did not follow, its inputs felt reversed.
- **Values**: rebuild the input basis from the camera's yaw every frame; when the camera cuts or snaps,
  keep the old basis until the stick or key is released (about 0.2 s), so the character does not flip
  direction (*start*).
- **Skip it when**: fixed-camera and tank-control games, by design.
- **Genres**: third-person action, platformers, vehicles.

### Fast restart
- **What**: in hard-by-design games, the time from failing to playing again decides whether failure feels
  fair. "If I'm bad at the game, that's a good thing" only holds if retrying is instant [S21].
- **Values**: back in control within 1–2 s of failing; checkpoint at the start of every hard section;
  say up front whether a fall loses progress (*start*).
- **Skip it when**: roguelikes, where the run reset is the design.
- **Genres**: platformers, physics and precision games.

---

## Sources

- [S1] Sakurai on hitstop, Famitsu column vol. 490, translated by Source Gaming:
  <https://sourcegaming.info/2015/11/11/thoughts-on-hitstop-sakurais-famitsu-column-vol-490-1/> ·
  "Masahiro Sakurai on Creating Games", "Stop for Big Moments!": <https://www.youtube.com/watch?v=OdVkEOzdCPw>
- [S2] Celeste player source (NoelFB/Celeste, `Player.cs`): <https://github.com/NoelFB/Celeste/blob/master/Source/Player/Player.cs>
- [S3] Squirrel Eiserloh, "Math for Game Programmers: Juicing Your Cameras With Math", GDC 2016:
  <https://gdcvault.com/play/1023146/Math-for-Game-Programmers-Juicing>
- [S4] Bevy 2D screen-shake example (trauma model): <https://bevy.org/examples/camera/2d-screen-shake/>
- [S5] Maddy Thorson, "Celeste & Forgiveness": <https://maddymakesgames.com/articles/celeste_and_forgiveness/index.html>
- [S6] Jan Willem Nijman (Vlambeer), "The Art of Screenshake", 2013, coverage:
  <https://gamedeveloper.com/design/vlambeer-co-founder-shares-advice-on-building-better-action-games>
- [S7] Martin Jonasson and Petri Purho, "Juice it or Lose it", 2012, summary:
  <https://gamejuice.pages.dev/articles/juice-it-or-lose-it-lessons>
- [S8] Steve Swink, *Game Feel: A Game Designer's Guide to Virtual Sensation* (2008); survey context:
  <https://arxiv.org/pdf/2011.09201>
- [S9] Scott Lawlor and Tomas Neumann, "Overwatch: The Elusive Goal: Play by Sound", GDC 2016:
  <https://gdcvault.com/play/1023010/Overwatch-The-Elusive-Goal-Play>
- [S10] Riot Games, "The State of Hit Registration" (Valorant): <https://playvalorant.com/en-us/news/dev/the-state-of-hit-registration/>
- [S11] Frame-rate-independent lerp smoothing: <https://howlingmoonsoftware.com/improved-lerp-smoothing/>
- [S12] Daniel Holden, spring-based movement model: <https://theorangeduck.com/page/new-movement-model>
- [S13] Easing functions reference: <https://easings.net/>
- [S14] Action-game input buffering and cancels (God of War analysis):
  <https://www.gamedeveloper.com/game-platforms/combat-canceled-i-god-of-war-i-action-game-design>
- [S15] Kurt Loudy and Jake Campbell, "Embracing Push Forward Combat in DOOM", GDC 2018:
  <https://gdcvault.com/play/1024940/Embracing-Push-Forward-Combat-in>
- [S16] Monster Hunter Wilds beta hitstop feedback (PC Gamer):
  <https://pcgamer.com/games/rpg/monster-hunter-wilds-game-director-says-the-betas-missing-hitstop-has-already-been-tweaked-thanks-to-very-positive-feedback-from-hitstop-hungry-veteran-hunters>
- [S17] Halo aim-assist terminology: <https://www.halopedia.org/Aim_assist>
- [S18] The Astronauts, Witchfire aim assist: <https://www.theastronauts.com/2019/02/witchfire-aim-assist>
- [S19] Valorant headshot sound reverted (Kotaku): <https://kotaku.com/players-disliked-valorants-new-headshot-sound-so-much-t-1843183562>
- [S20] Overwatch netcode: Tim Ford, GDC 2017 <https://gdcvault.com/play/1024001>; "favor the shooter"
  developer update coverage <https://www.pcgamesn.com/overwatch/cute-stickers-and-little-cups-help-explain-the-overwatch-netcode>
- [S21] xQc's December 2026 vibe-coding streams, as uploaded to his YouTube channel (auto-generated
  captions; timestamps in [docs/sources.md](../../../docs/sources.md)). Stream remarks, not tested values:
  the numbers in this section are starting points from practice, marked *start*.
- Further: Derek Mattson (Naughty Dog), GDC 2024, on hit reactions and why effects cannot rescue bad hit
  detection: <https://media.gdcvault.com/gdc2024/Slides/GDC+slide+presentations/Mattson_Derek_ASecondShot_Notes.pdf>
