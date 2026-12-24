---
name: prompt-spellbook
description: Expand a vague creative request into a precise, buildable spec using the right professional vocabulary, concrete values and an acceptance check. Use when the user (or another agent) asks for something by vibe rather than by spec, for a game, website, app, UI, 3D scene or video, such as "make it look realistic", "make it pop", "more cinematic", "make it feel premium", "modern and clean", "make the lighting better", "it looks cheap", "make the site feel alive", "make the edit snappier", "make it look AAA", or asks "what is the word for...", "what should I tell the AI", "give me better prompt words", "spellbook", "translate this into technical terms". Covers lighting and rendering terms (global illumination, baked GI, light probes, SSAO, bloom, tonemapping, PBR, LODs), UI and web terms (micro-interactions, easing, skeleton loaders, optimistic UI, design tokens) and video editing terms (J and L cuts, match cuts, speed ramps). For game feel complaints (floaty, no punch, laggy) use the game-feel skill.
---

# Prompt spellbook

You can only ask for what you can name. A request like "make it look realistic" leaves every decision
to the model's defaults, and defaults are what make output look generic. A professional term packs a
documented technique into one word; a number pins it down; a check proves it happened.

This idea went viral in December 2026 around the streamer xQc's vibe-coding streams, where he built
games live with coding agents. On a call during one stream, Lauren Tan
([@poteto](https://poteto.fyi/en/glossary/)) told him to learn more words, using "global illumination"
as the example of a term that buys precise control
([MindStudio summary](https://www.mindstudio.ai/blog/xqc-ai-vibe-coding-streamer/),
[clip roundup](https://neongamewall.com/news/xqc-vibe-coding-clips-memes)). He then had an agent
build a "translator" from his casual speech to technical terms
([fan recreation](https://github.com/VedSoni-dev/XQCtranslator)). The same streams also showed the
limit: dozens of parallel agents still produced conflicting instructions and bugs
([Decrypt](https://decrypt.co/385215/xqc-rage-coding-ai-prompt-engineering-officially-dead)). Words
help when they carry information. They do not replace a spec and a check. (This plugin is an
independent project, not affiliated with or endorsed by anyone named here.)

## The spell format

Every vague request becomes one or more lines of:

```text
TECHNIQUE + NUMBER + TRIGGER + SCOPE + DONE-WHEN
```

| Part | Question it answers | Example |
|---|---|---|
| Technique | What exactly, by its professional name? | baked global illumination with light probes |
| Number | How much, how long, how many? | lightmap texel density 10/m; 1 directional sun at 5600 K |
| Trigger | When does it happen or apply? | static geometry only; dynamic props sample probes |
| Scope | Where, for whom, on which platform? | mobile build; interiors of level 1 |
| Done-when | How do we know it worked? | screenshot matches reference at the same camera; frame time < 16.6 ms on target device |

The format works because the measured gains from detailed prompts come from information content
(explicit inputs and outputs, edge cases, steps, acceptance criteria), not from magic words
([arXiv 2508.03678](https://arxiv.org/abs/2508.03678v1)). No controlled study has tested design or
game vocabulary as such, so treat a term as a compression of a spec, and always add the number and
the check.

## Workflow

1. **Identify the medium and the surface.** Game rendering, game feel, UI/web, motion, video, audio.
   Each has its own vocabulary file:
   - [references/game-art-and-lighting.md](references/game-art-and-lighting.md): lighting, materials,
     post-processing, performance, art direction for games and 3D.
   - [references/ui-and-web.md](references/ui-and-web.md): layout, interaction, motion, states,
     performance and accessibility for websites and apps.
   - [references/video.md](references/video.md): cuts, transitions, pacing, camera, colour and sound
     for edits, trailers and short-form video.
   - Game feel (movement, hits, camera response): hand off to the `game-feel` skill.
2. **Find the gap.** What is the user unhappy with, compared to what? Ask for one reference (an image,
   a site, a clip, a shipped game) if none is given. A reference beats any adjective.
3. **Translate.** Pick the 3–6 terms that address the gap. More is not better: a list of 40 buzzwords
   produces muddled output. For each term, add a number and a scope from the reference file.
4. **Write the spell block** (format below) and show it to the user before building. They will often
   correct one line, which is far cheaper than correcting a finished build.
5. **Build one line at a time** when the work is iterative, verifying each before the next. Keep the
   test fixed while you do it (the same scene, camera path, seed or input replay), so each change in the
   picture can only come from the new line. The
   [twelve-word realism ladder](references/game-art-and-lighting.md#the-twelve-word-realism-ladder)
   is a worked example for "make it realistic".
6. **Verify with evidence**: a screenshot next to the reference, a recording, a Lighthouse or
   profiler number, a test. If you cannot produce the evidence, say what the user should check.

## Output format

```text
SPELL: <one-line goal in plain words>
Reference: <image / URL / clip / game, and what to take from it>
1. <technique>: <value> | when: <trigger> | where: <scope>
2. ...
Avoid: <the generic defaults to steer away from>
Done when: <observable checks>
```

Example, "make my game look realistic" (a small outdoor 3D scene, PC and mobile):

```text
SPELL: grounded, natural daylight look for the forest level
Reference: late-afternoon photo the user supplied: warm low sun, long soft shadows, hazy distance
1. lighting: one directional sun, 5000-5600 K, elevation ~25 deg; sky light from an HDRI | all platforms
2. GI: baked lightmaps for static meshes, light probes for dynamic objects | mobile; real-time GI on PC high tier only
3. materials: PBR metal/rough, albedo kept in 30-240 sRGB, no pure black or white | all assets
4. ambient occlusion: baked AO in textures + SSAO radius ~0.5 m on PC | PC
5. post: ACES or AgX filmic tonemapping, exposure fixed to the sun, subtle bloom (threshold > 1.0),
   height fog for depth | all platforms, fog lighter on mobile
Avoid: max-saturation colours, heavy bloom halos, chromatic aberration, lens dirt
Done when: side-by-side screenshot with the reference at matching time of day; no surface reads
pure black; mobile frame time under 16.6 ms on the target device
```

## Style words are the weakest spells

Trendy style labels (glassmorphism, bento grid, neon cyberpunk, "Apple-style", "AAA", "cinematic")
are popular prompt words, and several designers now point to them as fingerprints of generic
AI-generated output: purple gradients, frosted cards, dark backgrounds with neon accents
([example critique](https://skill-wiki.github.io/atom/frontend-design/fact-anti-vibe-coded-fingerprints)).
A bare style word tells the model to reach for the most common version of that style. Stronger,
in order:

1. **A reference** (a screenshot, a URL, a frame, a shipped game) plus what to take from it.
2. **Tokens**: the exact palette, type scale, spacing scale, radii, durations and easing curves
   (a DESIGN.md, a theme file, a material preset).
3. **Numbers and named techniques**, as in the spell format.
4. **A style word**, only as a short label on top of the above.

The same applies to vague intensity words: "more", "punchier", "pop". Translate them into a value
change ("raise contrast from 4.5:1 to 7:1 on headings", "cut the average shot length from 4 s to 2 s").

## Working with agents

The vocabulary that most changes what an agent does is workflow vocabulary, because the tools act
on it:

- **Spec first**: have the agent interview the user until it can write a short spec, save it
  (SPEC.md or similar), then build from it in a fresh session.
- **Done when**: every task ends with an observable check, not "all tests pass" alone.
- **One source of truth for values**: tokens, constants and presets live in one file the user can
  tune without re-prompting; a debug panel with sliders beats ten rounds of "a bit more".
- **Evidence**: screenshots, recordings and measurements next to the reference.
- **Rules that must always hold** go into hooks, linters or tests, not into louder prompts. Shouting
  or "make no mistakes" adds no information.
- **Save corrections**: when the user corrects a term or value twice, record it in the project's
  spec or instruction file so it sticks.

## When not to expand

- Exploration: if the user wants options, give 2–3 contrasting directions with one-line spells each,
  instead of one over-specified answer.
- When the user already gave a precise spec: do not rewrite it into your preferred vocabulary.
- When a term does not exist for what they want: describe it plainly with numbers. Inventing
  jargon is worse than plain words.
