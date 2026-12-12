# AGENTS.md: Voice Seed

Guide for any AI assistant. Voice Seed is a **map**: it says which voice fits which kind of writing
and which file owns it. The prose itself lives in the owning project.

## Start

1. Read `registry.json`. In a fresh clone it does not exist yet: use `registry.example.json`, and
   offer to copy it.
2. Name the register before writing a sentence. Rules: [`docs/REGISTERS.md`](docs/REGISTERS.md).
3. Open the owning file and edit there.

Router: [`.claude/commands/voice-design.md`](.claude/commands/voice-design.md). Claude Code runs it as
`/voice-design`. Any other assistant reads that file and follows it.

## Public and local

This repo is public. Real voices stay on the owner's machine.

| Tracked | Local only (gitignored) |
|---|---|
| `registry.example.json` | `registry.json` |
| `characters/*.example.md` | every other file in `characters/` |
| `docs/REGISTERS.md`, `docs/SPOKEN-VOICE.md` | any other doc, usually in `storage/docs/` |
| `templates/` | `private/` (overlays, signatures), `storage/`, `Plans/` |

- If `storage/docs/` or `private/voice-design.local.md` exists, read it: the owner's own rules are there.
- Never copy local content into a tracked file, a commit message or a pull request.
- Never force-add an ignored file. New public content is an `.example` file with invented details.
- Run `node scripts/check-public.mjs` before every commit and push.

## Files

| Path | Role |
|---|---|
| `registry.example.json` | Example map to copy |
| `characters/*.example.md` | Example cards: human, brand, support |
| `templates/` | Starters: agent chat voice, human voice, email signatures |
| `docs/REGISTERS.md` | Which file to edit, and what never mixes |
| `docs/SPOKEN-VOICE.md` | Text to speech: rules, licenses, cleaning a recording |
| `scripts/check-public.mjs` | Fails if a tracked file looks private |
| `scripts/check-registry.mjs` | Checks every path in the map against sibling folders |
| `scripts/*.py` | Recording cleanup, described in `docs/SPOKEN-VOICE.md` |

## Rules

1. Edit the owning file, never a copy here.
2. AI agents never claim to be real people, and real people never become agents.
3. Résumé, brand, greeting, agent and support voices do not mix.
4. Use relative paths to sibling folders, never full computer paths.
5. No audio in this repo.

## Use this map from another repo

Clone Voice Seed next to your project and link it relatively:

```markdown
| Voice map | `../voice-seed/registry.json` · `/voice-design` |
```
