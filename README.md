<p align="center">
  <img src="assets/banner.svg" alt="game-feel-spellbook: name the technique, attach the number" width="100%">
</p>

<h1 align="center">game-feel-spellbook</h1>

<p align="center">
  <b>The words xQc's chat told him to learn, with the numbers attached.</b><br>
  Turn "make it feel punchy" into hitstop, trauma shake and hit flash, with values your agent can actually build.
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue.svg"></a>
  <a href="https://docs.claude.com/en/docs/claude-code/plugins"><img alt="Claude Code plugin" src="https://img.shields.io/badge/Claude%20Code-plugin-d97757.svg"></a>
  <img alt="Skills: 4" src="https://img.shields.io/badge/skills-4-8a63d2.svg">
  <a href="CONTRIBUTING.md"><img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg"></a>
  <a href="https://github.com/acar-murat/game-feel-spellbook/actions/workflows/validate.yml"><img alt="validate" src="https://github.com/acar-murat/game-feel-spellbook/actions/workflows/validate.yml/badge.svg"></a>
</p>

---

## 10-second demo

**Before** (what most of us type):

```text
the sword hits feel weak, make them punchier
```

**After** (what the `game-feel` skill turns it into):

```text
On a confirmed melee hit:
- hitstop: freeze attacker and victim animation for 80 ms (cap 120 ms), local only,
  never touch the global time scale
- hit flash: 80 ms additive white on the victim material
- trauma shake: +0.3 trauma on the local camera, shake = trauma^2, decay 1.0/s, roll <= 2 deg
- hit sound: transient + body layers, pitch +-5%
Done when: a 10 s clip shows all four on every hit, tests pass, and no file calls
Engine.time_scale / Time.timeScale / SetGlobalTimeDilation.
```

Same request. One version is a wish, the other is a spec.

## Install

In Claude Code:

```text
/plugin marketplace add acar-murat/game-feel-spellbook
/plugin install game-feel-spellbook@game-feel-spellbook
```

That's it. The skills load on their own when you talk about feel, prompts or agent swarms, or call them directly:

```text
/game-feel-spellbook:game-feel the jump feels floaty
/game-feel-spellbook:prompt-spellbook make the landing page look premium
/game-feel-spellbook:swarm-gamedev plan a 4-agent build of a tiny arena shooter
/game-feel-spellbook:spells checkpoint
```

<details>
<summary><b>Manual install (skills only)</b></summary>

```bash
git clone https://github.com/acar-murat/game-feel-spellbook
mkdir -p ~/.claude/skills
cp -r game-feel-spellbook/skills/game-feel game-feel-spellbook/skills/prompt-spellbook game-feel-spellbook/skills/swarm-gamedev game-feel-spellbook/skills/spells ~/.claude/skills/
```

On Windows, copy each folder in `skills/` to `%USERPROFILE%\.claude\skills\`.
The time-scale hook only comes with the plugin install. Hooks run in Claude Code and Cowork.

**claude.ai:** each skill folder can also be zipped and uploaded as a custom skill (the frontmatter is just `name` and `description`). The hook does not apply there.

</details>

## What's inside

| Piece | Type | What it does |
|---|---|---|
| [`game-feel`](skills/game-feel/) | Skill | Translates casual complaints ("floaty", "no punch", "laggy") into named techniques with starting values, triggers and scope. Includes engine snippets for Godot, Unity, Unreal, Bevy and the web. |
| [`prompt-spellbook`](skills/prompt-spellbook/) | Skill | Turns vague creative asks ("make it look realistic", "make the site pop") into precise vocabulary, values and acceptance checks for games, websites, apps and video. |
| [`spells`](skills/spells/) | Skill | A spell book: one word ("checkpoint", "pause", "git this", "match this", "gauntlet", "roll call") always expands into the same recipe with a check. Includes how to write your own spells and copy them to another machine or agent. |
| [`swarm-gamedev`](skills/swarm-gamedev/) | Skill | A spec-first workflow for running agent swarms on a game: interview, SPEC.md, one owner per file, reviewer pass, "done when" checks. Ships with templates. |
| [`hooks/`](hooks/) | Hook | Blocks edits that change the global time scale in gameplay code, the classic multiplayer hitstop desync bug. A small Node script, tested with `node --test`. |
| [`examples/`](examples/) | Examples | Before and after prompts you can copy. |
| [`docs/glossary.md`](docs/glossary.md) | Index | Every term, alphabetically, linked to its reference entry. |

## The formula

Every request the skills write follows one shape:

> **technique + number + trigger + scope + done-when**

| Part | Example |
|---|---|
| Technique | hitstop |
| Number | 80 ms, capped at 120 ms |
| Trigger | on a server-confirmed melee hit |
| Scope | local animation of attacker and victim only |
| Done when | a clip shows the freeze on every hit and no global time-scale call exists |

A technical word helps because it packs a well-documented behaviour into one token. It only helps reliably when it comes with a number and a check.

## Spells: one word, the same recipe every time

> "I'm the spellcaster and you're the book. When I say do this spell, you know what the spell is and how to cast it."
> xQc, on stream ([11 Dec 2026, 13:13](https://www.youtube.com/watch?v=hchAxhGURCY&t=793s))

The `spells` skill holds the commands that kept coming back on the streams, written down as fixed recipes so an agent casts them the same way every time:

| Say | The agent does | Ends with |
|---|---|---|
| `checkpoint` | stops new work, lets running tasks finish, merges every branch into one build, tags it | one build with everyone's work, running |
| `pause` | finishes the current step, then waits (`stop` cancels now) | where each agent stopped |
| `git this` | commits the working version, branches before the next variant | a clean `git status` |
| `observe` | pulls frames and captions from a video reference at the moments that matter | reference notes per frame |
| `match` / `yoink` | builds toward a reference; a **fresh** reviewer scores each round against a rubric; round cap | side-by-side capture and scores |
| `gauntlet` | 3 to 5 rival versions in worktrees, judged blind | one version kept |
| `debug menu` | a slider for every feel constant, saved back to the constants file | live tuning, no re-prompting |
| `roll call` | names every running agent: task, files, last update, blocked or not | nobody silently stuck |

Eighteen spells in all, plus a template for your own: [`skills/spells/references/spell-book.md`](skills/spells/references/spell-book.md).
Two rules come built in: spells never lift permissions or limits, and `match` only takes references you may use (your own art, licensed or public-domain material, or a shipped game used only to name its techniques).

## Twelve words for "make it realistic"

Not from the xQc streams, but useful: a reel by [ali.builds.things](https://www.instagram.com/reel/DhVKMwOzeMP/) takes one three.js desert race and adds twelve named techniques, one at a time, with the same camera and the same car: **procedural noise, normal mapping, roughness map, ambient occlusion, soft directional shadows, subsurface scattering, planar reflection, water caustics, fresnel rim light, volumetric fog, emissive bloom, ACES filmic tone mapping**. The `prompt-spellbook` skill now has them as an ordered ladder, with starting values, three.js names and a check per word: [`game-art-and-lighting.md`](skills/prompt-spellbook/references/game-art-and-lighting.md#the-twelve-word-realism-ladder).

## Cheat sheet: 15 terms worth knowing

Starting values, not laws. Tune them in a build, with your hands on the controller.

| Term | What it is | Starting value | Source |
|---|---|---|---|
| Hitstop (hit pause) | Brief freeze at impact that sells weight | 50–100 ms, cap ~120 ms; attacker and victim freeze equally | Celeste `Freeze(0.05f)` / `0.1f`; Sakurai |
| Trauma screen shake | Shake = trauma², trauma rises on events, decays over time | +0.4 per hit, decay 0.5/s, max roll 10°, max offset 20 px (2D) | Eiserloh GDC 2016; Bevy example |
| Coyote time | Jump still allowed just after leaving a ledge | 0.1 s (6 frames at 60 fps) | Celeste `JumpGraceTime` |
| Input / jump buffer | A press slightly too early still fires | 100–150 ms, newest press wins | Action-game practice |
| Variable jump height | Holding jump longer jumps higher | 0.2 s hold window | Celeste `VarJumpTime` |
| Hit flash | Victim flashes white on damage | ~80 ms additive | Common practice |
| Hit marker | Crosshair confirms a hit | hold ~60 ms, fade ~120 ms; restart, don't stack | Shooter practice |
| Impact frame | One high-contrast frame on a big hit | 1–2 frames | Anime / fighting games |
| FOV kick | Field of view punches out on speed or power | +3–8°, ease back over 150–300 ms | Rule of thumb |
| Camera kick / recoil | View kicks opposite the shot, then recovers | small pitch kick, ease-out recovery | Vlambeer |
| Squash and stretch | Scale overshoot that reads as elastic | 0 → 1.1 → 1.0 with ease-out-back | Animation principles |
| Acceleration curves | Snappy start, controlled stop | accel half-life 0.1 s, decel 0.05 s; Celeste accel 1000 vs decel 400 | Holden; Celeste |
| Response time | Input to visible reaction | feedback on the press frame, under 100 ms | Swink, *Game Feel* |
| Pitch variation | Repeated sounds don't machine-gun | ±5% pitch, layered transient + body + tail | Audio practice |
| Lerp smoothing | Frame-rate independent damping | `lerp(a, b, 1 - exp(-k * dt))` | Howling Moon |

Full list, with when *not* to use each one: [`docs/glossary.md`](docs/glossary.md).

## Engine support

| Engine | Snippets | Local hitstop via | Global time scale the hook flags |
|---|---|---|---|
| Godot 4 | GDScript | `AnimationPlayer.speed_scale = 0` per node | `Engine.time_scale` |
| Unity 6 | C# | `Animator.speed = 0` per character | `Time.timeScale` |
| Unreal 5 | C++ / Blueprint notes | pause the mesh anim instance | `SetGlobalTimeDilation`, world time dilation |
| Bevy | Rust | pause the entity's animation player | `Time<Virtual>::set_relative_speed` |
| Web (three.js, Phaser, canvas) | JS / TS | skip the entity's update for N ms | Phaser `time.timeScale`, tween and physics world time scale |

See [`skills/game-feel/references/engines.md`](skills/game-feel/references/engines.md) for the snippets.

## The multiplayer rule

Most viral feel lists come from single-player platformers and brawlers. Two of their favourite tricks, **world hitstop** and **slow motion**, change time for everyone. In a networked game that desyncs presentation from simulation and breaks the match.

So the skills apply one rule:

> **Feel effects are local and cosmetic. They never change the global time scale and never write server state.**

Freeze the two animations, not the world. Keep slow-mo for killcams and replays. Fire hit markers and hit sounds on confirmed hits; muzzle flash and sparks may play instantly. The hook in [`hooks/`](hooks/) enforces the time-scale part, because a rule an agent must never break belongs in a hook, not in a longer prompt.

## FAQ

**Do I need to know game dev?**
No. That is the point. Describe how it feels; the skill names the technique and picks a starting number.

**Does it work with Codex, Cursor or other agents?**
The plugin and hook are for Claude Code. The skill files are plain Markdown, so you can paste the references into any agent's rules or prompt.

**Are these numbers "correct"?**
They are documented starting points. Where a value comes from shipped code (Celeste) or a talk (Eiserloh, Sakurai) the reference says so. Everything else is marked as a rule of thumb. Tune by feel.

**Does more vocabulary make the model smarter?**
No controlled study tests game-feel words. Studies on code generation suggest gains come from explicit specs, edge cases and checks. That is why every term here ships with a number and a "done when".

**Is `yoink` about copying other people's games?**
No. `match` (alias `yoink`) converges on a reference *you may use*: your own concept art, a licensed or public-domain asset, or a shipped game used only to name its techniques ("low warm key light, heavy height fog, 35° camera"). It does not rebuild another studio's game, characters, levels, assets or code, and it says so when asked to.

**My game is single-player. Is the hook in my way?**
World hitstop and slow-mo are fine in single-player. Set `GAME_FEEL_ALLOW_TIMESCALE=1` in your environment and the hook stands aside. It also ignores comments and plain reads such as `Time.timeScale == 0`.

## Why this exists

In December 2026, xQc spent his streams vibe-coding games with AI agent swarms: first a Roblox game, then **Pong Master**, a ping-pong game in Unreal Engine 5, built by dozens of parallel agents and animated with a motion-capture suit he wore on stream ([Dexerto](https://www.dexerto.com/twitch/xqc-is-building-a-roblox-game-with-claude-and-his-ai-workers-already-took-a-break-to-play-it-3436077/), [mocap clip](https://x.com/yoxics/status/2133003592240161261), [YouTube Short](https://www.youtube.com/shorts/jo7x-FL-Qns), [Decrypt](https://decrypt.co/385215/xqc-rage-coding-ai-prompt-engineering-officially-dead)).

On a call during the 13 Dec stream, Lauren Tan ([@poteto](https://x.com/poteto)) told him to "learn more words": you can only ask for what you can name ([clip](https://x.com/alexmichael/status/2132289701050532012)). Vocabulary lists exploded on X within days, and one clip reportedly shows him reading a list of graphics terms out loud as a prompt ([TikTok](https://www.tiktok.com/@vlewl/video/7719648843754786070), unverified).

The lists were great at names and thin on numbers, triggers and checks. The swarm still produced conflicting instructions and bugs. Words alone don't ship feel. This repo packs each word with a value, a source, a scope and an acceptance check, filtered for multiplayer, and puts the one rule that must never break into a hook.

Then the streams went further. On 21 December xQc started naming his own commands on stream: a "juice spell" for graphics, a "yoink skill" that loops on a reference "until the new agents cannot find any difference", an "observe skill" for video references and a "hyper cook" combo ([video](https://www.youtube.com/watch?v=0afvW0yo9_I&t=154s)). Two problems showed up fast. Within two days his second PC had none of those skills ("found no SKILL.md files"), and the reference loop had been aimed at an indie developer's unreleased game ([Kotaku](https://kotaku.com/twitch-streamer-xqc-accused-of-vibe-coding-rip-off-indie-game-steam-demo-2001012132)) and at Fortnite. Version 0.2.0 adds the `spells` skill: the same commands as portable recipes with checks, and a reference rule that keeps them on your own game.

The deeper roots are older: Vlambeer's screenshake talk, "Juice it or Lose it", Swink's *Game Feel*, Sakurai's hitstop columns, Eiserloh's camera math and Celeste's open-source player code. Full list: [`docs/sources.md`](docs/sources.md).

> **Not affiliated.** This project is independent. It is not affiliated with, sponsored by or endorsed by xQc, any streamer, developer or company named here. Names are used only to credit public work and link to it.

## Thanks and credits

Ideas from people who shared their work in public. Credit, not endorsement.

**From the December 2026 streams and the posts around them**
- **xQc** for vibe-coding in public and showing both the magic and the mess ([clip roundup](https://neongamewall.com/news/xqc-vibe-coding-clips-memes)).
- **Lauren Tan** ([@poteto](https://x.com/poteto)) for "learn more words" and her public glossary at [poteto.fyi](https://poteto.fyi/en/glossary/).
- **Thariq** for the advice on the same call to keep one game bible and write a spec before building ([clip](https://x.com/alexmichael/status/2132289701050532012)).
- **Ziwen** ([@ziwenxu_](https://x.com/ziwenxu_)) for the game-dev and graphics vocabulary posts ([game feel](https://x.com/ziwenxu_/status/2129076297951322265), [lighting](https://x.com/ziwenxu_/status/2132028116604178724)).
- **Meta Alchemist** ([@meta_alchemist](https://x.com/meta_alchemist)) for the "95 Essential Game Dev Words" post ([post](https://x.com/meta_alchemist/status/2132415643630579765)).

**The game-feel canon**
- **Jan Willem Nijman** (Vlambeer), "The Art of Screenshake" ([write-up](https://gamedeveloper.com/design/vlambeer-co-founder-shares-advice-on-building-better-action-games)).
- **Martin Jonasson and Petri Purho**, "Juice it or Lose it" ([summary](https://gamejuice.pages.dev/articles/juice-it-or-lose-it-lessons)).
- **Steve Swink**, *Game Feel: A Game Designer's Guide to Virtual Sensation*.
- **Masahiro Sakurai**, hitstop columns and videos ([Source Gaming](https://sourcegaming.info/2015/11/11/thoughts-on-hitstop-sakurais-famitsu-column-vol-490-1/)).
- **Squirrel Eiserloh**, "Juicing Your Cameras With Math", GDC 2016 ([GDC Vault](https://gdcvault.com/play/1023146/Math-for-Game-Programmers-Juicing)).
- **Maddy Thorson** and the Celeste team, "Celeste & Forgiveness" ([article](https://maddymakesgames.com/articles/celeste_and_forgiveness/index.html)) and the open-source [Player.cs](https://github.com/NoelFB/Celeste/blob/master/Source/Player/Player.cs).

Every source, with what it contributes: [`docs/sources.md`](docs/sources.md).

## Contributing

Know a technique that should be here? Add it. Each term needs a definition, a value with a source, when *not* to use it, and an engine snippet. See [CONTRIBUTING.md](CONTRIBUTING.md) and open a [new term issue](https://github.com/acar-murat/game-feel-spellbook/issues/new?template=new-term.yml) if you want to discuss first.

## Star it if it saved you a re-prompt

If one term here made your game feel better on the first try, a star helps other people find it. Sharing a before/after clip of your own game is even better.

## License

[MIT](LICENSE) © 2026 game-feel-spellbook contributors.
