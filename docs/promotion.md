# Promotion plan (maintainer notes)

How to help the people who would want this repo find it. Legit tactics only: no bought stars, no star-for-star rings, no sock-puppet accounts, no mass-tagging, no posting the same link into unrelated threads. Each of those can get the repo flagged and the account banned, and they bring no users.

## 1. Repository setup (day 0)

**About line:** "Game-feel vocabulary with numbers for AI coding agents. Claude Code plugin: hitstop, trauma shake, coyote time, prompt spellbook, swarm workflow."

**Website field:** link to the README's cheat sheet anchor or a GitHub Pages copy of it.

**Topics (set all 20 allowed; these 18 first):**

```
claude-code, claude-skills, claude-code-plugin, agent-skills, ai-agents,
vibe-coding, xqc, prompt-engineering, game-dev, gamedev, game-feel,
game-juice, screen-shake, godot, unity, unreal-engine, bevy, indie-game
```

Two spare slots: rotate in `hitstop`, `coyote-time`, `game-design` or `multiplayer` depending on which topic pages are less crowded.

**Social preview image** (Settings → Social preview, 1280×640 PNG):
render `assets/banner.svg` onto a 1280×640 canvas with extra top and bottom padding, and add the before/after line underneath: `"make hits punchier"  →  "hitstop 80 ms · hit flash 80 ms · trauma +0.3"`. Dark background, high contrast, readable at thumbnail size. Export with Inkscape or a headless browser screenshot.

**Release:** tag `v0.1.0` with release notes copied from CHANGELOG. Releases show on the repo page and in watchers' feeds.

## 2. Curated lists

Read each list's CONTRIBUTING first; most want one line, alphabetical order and a working link. One PR per list; don't re-open if declined. Check each URL before submitting, since lists move.

| List | URL | Section to target |
|---|---|---|
| awesome-claude-code | https://github.com/hesreallyhim/awesome-claude-code | Skills / plugins (uses an issue form, not a PR) |
| awesome-claude-skills (Travis) | https://github.com/travisvn/awesome-claude-skills | Community skills |
| awesome-claude-skills (Composio) | https://github.com/ComposioHQ/awesome-claude-skills | Creative / development |
| Claude Code plugin marketplaces lists | search GitHub for "claude code plugins marketplace awesome" | Marketplaces |
| awesome-gamedev | https://github.com/Calinou/awesome-gamedev | Game design / resources |
| magictools | https://github.com/ellisonleao/magictools | Game design or "Other" |
| awesome-godot | https://github.com/godotengine/awesome-godot | Tools / resources |
| awesome-unity | https://github.com/RyanNielson/awesome-unity | Resources |
| awesome-unreal | https://github.com/insthync/awesome-unreal | Resources |
| Bevy Assets | https://github.com/bevyengine/bevy-assets | Learning / tools |
| awesome-magic-words | https://github.com/prabhic/awesome-magic-words | Game dev terms |
| awesome-ai-agents style lists | search "awesome ai coding agents" | Prompting / skills |

## 3. Communities

Lead with something useful, not the link. A short clip or GIF of a before/after game is worth more than any description.

| Where | Angle | Rules to respect |
|---|---|---|
| Hacker News, Show HN | "Show HN: Game-feel vocabulary with numbers for coding agents". First comment: why (the xQc streams showed agents build games that work but feel flat), what's in it, the multiplayer hook, what's not proven (no controlled study of feel words). | One submission. Weekday morning US time. Answer every comment. |
| r/gamedev | A text post on the multiplayer hitstop desync trap and the numbers table, with the repo as a footnote. | Self-promotion rules: check the weekly threads and the 10% guideline. |
| r/ClaudeAI, r/ClaudeCode | The two-command install plus a 20-second before/after. | Use the showcase flair. |
| r/godot, r/Unity3D, r/unrealengine, r/bevy | Engine-specific snippet (e.g. "local hitstop without touching Engine.time_scale"). | Post where showcases are allowed; one engine per post. |
| r/vibecoding, r/LivestreamFail (only if a clip discussion is already running) | "The words xQc's chat told him to learn, with numbers." | Don't hijack threads; reply only where it answers a question. |
| X / Bluesky | Thread: one term per post with a GIF (hitstop on/off, shake on/off, coyote time on/off). Reply with the repo under the existing vocabulary posts only where it adds numbers. | No tagging people to ask for retweets. |
| Discords (Godot, Bevy, GameDev League, Claude community) | Share in showcase channels. | Follow each server's rules. |
| dev.to / Hashnode / personal blog | "Why 'make it juicy' fails and 'hitstop 80 ms' works" with the formula and sources. | Canonical link to the repo. |

## 4. Content that earns stars

- **On/off GIFs** for the top 5 terms (hitstop, trauma shake, hit flash, coyote time, FOV kick). Put them in the README cheat sheet and reuse them on social.
- **Before/after game** in `examples/`: the same tiny web game built with and without the skill, playable on GitHub Pages.
- **"Fix my feel" issues:** invite people to post a clip and a complaint; answer with the technique and numbers, then add the phrase to `casual-to-technical.md`. Each answered issue is content and a returning user.
- **Good first issues:** label 5–10 missing engine snippets so new contributors have an easy start.

## 5. Release cadence

- **Week 1:** v0.1.0, lists submitted, Show HN, one Reddit post per day max across different subs.
- **Weeks 2–6:** a minor release every 1–2 weeks (new terms, new engine snippets, contributed phrases), each with a short changelog post on X/Bluesky and a GIF.
- **Monthly after that:** a release that rolls up contributions; credit contributors by handle in the notes.
- Ride relevant moments honestly: a new viral vibe-coding stream or a GDC talk on feel is a good time to post a relevant term thread, linking the public source.

## 6. Measure

Weekly: stars, unique visitors and referrers (Insights → Traffic), clones, issues opened by non-maintainers. Drop channels that bring no referrers after two tries; double down on the ones that do.

## 7. Never

- Buy or trade stars, or use "star exchange" groups.
- Claim or imply endorsement by xQc, any streamer, developer or company.
- Use someone's clip or face as the social preview or thumbnail.
- Copy text from the vocabulary posts into the repo; link to them.
