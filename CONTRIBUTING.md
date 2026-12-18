# Contributing

Thanks for helping. The most useful contribution is a new term, or a better number with a better source.

## Add a term

Every term needs four things. A pull request missing one of them will get a friendly request for it.

1. **Definition.** One or two sentences in your own words. What the player sees or feels, and what the code does.
2. **Value with a source.** A concrete starting number (ms, frames, degrees, pixels, multiplier) and where it comes from: shipped open-source code, a talk, a book or a developer post, with a link. If it is your own rule of thumb, say so plainly ("rule of thumb, no canonical source").
3. **When not to use it.** The case where the technique hurts: multiplayer desync, aim disruption, motion sickness, clutter, battery cost. Multiplayer-unsafe techniques must say what to do instead (local and cosmetic, killcam only, server-owned).
4. **Engine snippet.** A short snippet for at least one engine (Godot, Unity, Unreal, Bevy or web). More engines are welcome. Never change the global time scale in a snippet meant for gameplay.

Then:

- Put the entry in the right reference file under `skills/<skill>/references/` (see [docs/glossary.md](docs/glossary.md) for which file covers what).
- Add a row to [docs/glossary.md](docs/glossary.md), keeping it alphabetical.
- Add the source to [docs/sources.md](docs/sources.md) if it is new. Mark it "(unverified)" if you could not read it in full.
- If a casual phrase maps to the term ("feels mushy"), add it to `skills/game-feel/references/casual-to-technical.md`.

Template:

```markdown
### Term name

**What it is:** ...
**Starting value:** ... (source: [name](link) | rule of thumb)
**Trigger:** ...
**Scope:** local / all clients / server
**Don't use when:** ...
**Done when:** ...

<details><summary>Godot</summary>

    # snippet

</details>
```

## Writing rules

- Own words. Link to talks, posts and clips; don't paste long quotes.
- No endorsement claims. Credit people for public work; never imply they back this project.
- Short sentences, plain English, numbers with units.
- Keep `SKILL.md` files small. Detail goes in `references/`.

## Before you open the PR

```bash
node --test
```

CI also checks that every `SKILL.md` has `name` and `description` frontmatter and that Markdown links resolve.

## Reporting bugs

Use the [bug template](https://github.com/acar-murat/game-feel-spellbook/issues/new?template=bug.yml). For the hook, include the file path and the line it blocked or missed.

## Conduct

This project follows the [Code of Conduct](CODE_OF_CONDUCT.md).
