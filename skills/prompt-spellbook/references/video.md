# Video editing vocabulary

For edits, trailers, devlogs, gameplay montages and short-form video, whether cut by hand, scripted
(FFmpeg, Remotion, MoviePy) or generated. Values are common practice starting points.

## Cuts and transitions

| Term | What it is | When to ask for it |
|---|---|---|
| Hard cut | Instant change from one shot to the next | Default; most edits are 95 % hard cuts |
| Jump cut | Cut within the same shot, skipping time | Talking-head pacing, removing pauses; reads as energetic |
| J-cut | Audio of the next shot starts before its picture | Smooth scene entries, dialogue: lead by 0.3–1 s |
| L-cut | Audio of the current shot continues over the next picture | Reactions, carrying a line over B-roll |
| Match cut | Cut between two shots linked by shape, motion or composition | Transitions with meaning (spinning coin → spinning wheel) |
| Match on action | Cut during a movement so it continues across the cut | Action sequences, gameplay to cinematic |
| Cutaway / insert | Short shot of a detail or B-roll | Hide edits, show what is being described |
| Cross-cut / parallel editing | Alternating between two simultaneous events | Building tension |
| Smash cut | Abrupt cut from calm to loud (or reverse) for contrast | Comedy, shock |
| Cut on the beat | Cuts aligned to music beats or accents | Montages, trailers |
| Dissolve / cross-fade | Gradual blend between shots | Time passing; 0.5–1 s; use rarely |
| Dip to black / white | Fade out to colour then in | Chapter breaks; 0.3–0.8 s |
| Whip pan | Fast camera pan blurring into the next shot | Energetic transitions |
| Speed ramp | Smooth change of playback speed within a shot | Slow-mo on impact, speed up on approach: e.g. 100 % → 25 % → 100 % over 1 s |
| Freeze frame | Holding one frame | Emphasis, "that's me" moments, impact |
| Zoom punch-in | Quick digital zoom for emphasis | 110–130 % in 2–4 frames |

## Pacing and structure

| Term | What it is | Values / how to specify |
|---|---|---|
| Hook | The opening that stops the scroll | First 1–3 s show the payoff or the question |
| Average shot length (ASL) | Mean time between cuts | Short-form 1–2 s; trailers 1.5–3 s; documentary 4–8 s |
| Rhythm | Pattern of long and short shots | Alternate; speed up into climaxes |
| Cold open | Start in the middle of action before titles | Trailers, devlogs |
| Payoff | The moment the hook promised | Deliver before the viewer leaves; tease again before it |
| Retention beats | Small changes every few seconds (angle, zoom, caption, sound) | Every 2–4 s in short-form |
| Three-act trailer | Setup, escalation, climax + title card | Final button (a last joke or beat) after the title |
| Loop | Ending flows into the beginning | Short-form replays |

## Camera and framing

| Term | What it is | Notes |
|---|---|---|
| Shot sizes | Extreme wide, wide, medium, close-up, extreme close-up | Name the size, not "zoomed in" |
| Rule of thirds / headroom / lead room | Composition placements | Leave space in the direction a subject looks or moves |
| Dutch angle | Tilted camera | Unease; use rarely |
| Dolly / truck / pedestal / pan / tilt | Camera movements (forward, sideways, up, rotate horizontally, rotate vertically) | For game captures: describe the camera path |
| Rack focus | Shift focus between subjects | Direct attention |
| Aspect ratio | Frame shape | 16:9 landscape, 9:16 vertical, 1:1 square, 2.39:1 cinematic |
| Safe zones | Areas not covered by platform UI | Vertical video: keep text out of the bottom ~20 % and right edge |
| Frame rate | Frames per second | 24 cinematic, 30 web, 60 gameplay; keep source and timeline consistent |

## Colour and image

| Term | What it is | Values / how to specify |
|---|---|---|
| Colour correction | Fixing exposure and white balance so shots match | Do first |
| Colour grading | Creative look | Name a reference film or palette, not "cinematic" |
| LUT | Lookup table applying a grade | Apply after correction; reduce intensity to 50–80 % if heavy |
| Log footage | Flat capture profile needing conversion | Convert with the camera's LUT first |
| Teal and orange | Common complementary grade | Overused; specify only with a reference |
| Contrast / saturation / skin tones | Global image controls | Keep skin on the vectorscope skin line |
| Letterboxing | Black bars for a wider aspect | Only if the whole piece uses it |

## Sound

| Term | What it is | Values / how to specify |
|---|---|---|
| Sound design | Effects that sell motion and impact (whooshes, hits, risers) | Whoosh on transitions, hit on cuts to impact |
| Riser / downlifter | Building or falling sounds before and after a moment | 1–4 s riser into the drop |
| Room tone | Background silence of a location | Fill gaps under jump cuts |
| Ducking / sidechain | Music lowers under speech | −10 to −15 dB under voice |
| Loudness | Perceived level | About −14 LUFS integrated for web platforms; dialogue clear above music |
| Sound bridge | Sound continuing across a cut | Same idea as J- and L-cuts |
| Stinger | Short musical accent | Title cards, reveals |

## Text and graphics

| Term | What it is | Values / how to specify |
|---|---|---|
| Lower third | Name or caption bar in the lower part of the frame | 3–5 s on screen |
| Kinetic typography | Animated text synced to speech or music | Word-by-word captions for short-form |
| Burned-in captions | Subtitles rendered into the video | High contrast, 2 lines max, inside safe zone |
| Title card / end card | Full-screen text at start or end | Logo, call to action, 2–4 s |
| Motion tracking | Attaching graphics to a moving object | Labels on players in gameplay clips |

## Gameplay capture specifics

| Term | What it is | Notes |
|---|---|---|
| Replay camera / photo mode | In-engine free camera for re-shooting moments | Cleaner than raw gameplay captures |
| HUD-off capture | Recording without UI | Trailers; keep a HUD version for clarity clips |
| Bullet-cam / killcam angles | Following a projectile or replaying from the victim's view | Highlights |
| Before/after split | Side-by-side or wipe comparison | Devlogs showing a feel or graphics change |
| Frame-step capture | Recording at high fps to count frames | Proving input latency and hitstop timing |

## Ready-made spells

```text
"make it snappier":      ASL from 4 s to 2 s; cut on the beat; remove pauses > 0.3 s with jump cuts;
                         zoom punch-ins 115 % on key lines; hook in first 2 s.
"make it cinematic":     2.39:1 letterbox only if the whole piece uses it; 24 fps; slow dolly moves;
                         J-cuts into each scene; grade matched to a named reference film; music ducked
                         -12 dB under dialogue; no stock lens flares.
"gameplay highlight":    cold open on the best moment; speed ramp 100 -> 30 -> 100 % on each kill;
                         impact whoosh + hit sound on cuts; captions in safe zone; end on a loop point.
```
