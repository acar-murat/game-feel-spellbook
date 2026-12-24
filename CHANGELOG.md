# Changelog

All notable changes to this project are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.3.0] - 2026-12-24

### Added

- `prompt-spellbook`: the twelve-word realism ladder (procedural noise, normal mapping, roughness map, ambient occlusion, soft directional shadows, subsurface scattering, planar reflection, water caustics, fresnel rim light, volumetric fog, emissive bloom, ACES filmic tone mapping) with starting values, three.js names, a done-when check per word and the "same race, only the words change" method; a "realistic desert racer" ready-made spell. Credited to a reel by ali.builds.things, which is not related to the xQc streams.
- `spells`: the `juice` recipe walks the ladder for "make it realistic".
- Sources: an "other creators" section for useful work outside the xQc streams.

## [0.2.0] - 2026-12-24

### Added

- `spells` skill: a spell book of 18 named workflow commands (swarm, checkpoint, pause, git, observe, match, juice, hyper-cook, gauntlet, debug-menu, showcase, editor, feedback-button, playtest, roll-call, offload, timebox, persistent), each with a recipe, a done-when check and a report; how to write new spells and copy them to another machine or agent.
- `game-feel`: readability and progression techniques (greyboxing, a visible cue instead of a meter, text budget, sightlines and landmarks, blurred backdrops, rarity tiers, progression gates, personal-best celebration, camera-relative input, fast restart) and the matching complaint rows.
- `swarm-gamedev`: section 10 on long sessions with many agents (project board, checkpoint, pause vs stop, model routing, headroom, blocked agents, the same skills on every machine) and new rows in the request table.
- Example 04: casting spells in a session.
- Sources: seven stream videos from 11 to 23 December with timestamps, and the news coverage after 18 December.

### Changed

- The reference rule: `match` and its combos only take references the user may use, and never rebuild another studio's game, characters, levels, assets or code.
- `game-feel` description shortened to stay within the 1,024-character skill limit.

## [0.1.0] - 2026-12-18

### Added

- `game-feel` skill: casual feel complaints mapped to named techniques with starting values, triggers, scope and done-when checks; engine snippets for Godot, Unity, Unreal, Bevy and the web.
- `prompt-spellbook` skill: precise vocabulary, values and acceptance checks for games, websites, apps and video.
- `swarm-gamedev` skill: spec-first agent-swarm workflow with a SPEC template.
- Hook that blocks global time-scale changes in gameplay code (opt out with `GAME_FEEL_ALLOW_TIMESCALE=1`).
- Plugin marketplace manifest for two-command install.
- Docs: glossary, sources, contributing guide, issue and PR templates, CI validation.
