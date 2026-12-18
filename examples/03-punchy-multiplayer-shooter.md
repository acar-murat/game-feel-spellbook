# Example 3: "make my multiplayer shooter feel punchy"

An online first-person shooter with a server-authoritative simulation and
client-side prediction. Guns work, but shooting feels weak.

## Before

> make my multiplayer shooter feel punchy. swarm it, mega cook

What usually happens: several agents edit the weapon script at the same time;
one adds slow motion on kills with the global time scale, another adds recoil
that moves the authoritative aim, and the merge breaks prediction. Clients
desync and the shooting feels worse than before.

## After

> Read SPEC.md. Plan a feel pass for shooting as three parallel workers in
> separate worktrees, one owner per folder, and show me the split before
> starting. **Rule for all of them: every effect here is local and cosmetic.
> It runs only on the shooting or hit client, never changes server state, aim
> direction, hit registration or timing, and never touches the global time scale.**
>
> **Worker A, weapon feedback** (owns `src/weapons/fx/**`)
> - Camera recoil kick `recoil_kick_pitch = 1.2 deg`, recovers in 0.15 s; visual
>   only, the server-side aim is unchanged
> - FOV punch of `fov_kick = 2 deg` for 0.08 s on each shot
> - Muzzle flash for 1-2 frames, viewmodel kickback 3 cm with spring return
>
> **Worker B, hit confirmation** (owns `src/ui/hitmarker/**`, `src/audio/hits/**`)
> - Hit marker on server-confirmed hits only (no marker from client prediction
>   alone); a separate headshot marker and a kill marker
> - Distinct sounds for body hit, headshot and kill, played when the server
>   confirms; all three clearly different in pitch
>
> **Worker C, target reaction** (owns `src/characters/fx/**`)
> - Enemy hit flash `hit_flash_time = 0.05 s` and a small cosmetic flinch on the
>   victim's model as seen by the shooter
> - Kill feedback: short local camera trauma `shake_trauma_kill = 0.2` on the
>   shooter's client, respecting the shake setting
>
> Put all values in `src/core/feel_constants.*` (I own that file; list what you
> need) and in SPEC.md section 5 with scope `local`.
>
> **Done when (each worker)**
> - [ ] Headless build and tests pass (command and output pasted)
> - [ ] A test or log shows the server state checksum is identical with effects
>       on and off for a recorded 30 s match replay
> - [ ] A 10 s clip from a client with 100 ms simulated latency shows the effect;
>       the hit marker appears only after server confirmation
> - [ ] Only owned files changed
>
> Then run a read-only reviewer on each diff with the review checklist,
> merge one branch at a time and rerun the tests after each merge.

## Why it works

- "Swarm it, mega cook" becomes a split with clear file ownership and a strict
  loop, not more agents on one weapon script.
- The local-only rule is stated once for all workers, checked by a test (same
  server state with effects on and off) and backed by this plugin's time-scale hook.
- Hit markers tied to server confirmation keep feedback honest under lag.
- Testing under simulated latency catches effects that only look right on a LAN.
