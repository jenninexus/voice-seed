---
description: 'Pick the right writing voice, open the file that owns it, and edit it safely.'
argument-hint: '[character|application|social|bot|agency|support|email|lookup] [name]'
---

# /voice-design

**Local overlay first:** if `private/voice-design.local.md` exists, read it and let it win over this
file. A fresh clone has none.

1. Read `registry.json`, or `registry.example.json` when there is no local map.
2. Name the register out loud. If two seem to fit, check [`docs/REGISTERS.md`](../../docs/REGISTERS.md).
3. Open the owning file. If it is missing, say so and offer the matching starter from `templates/`
   or `characters/*.example.md`.
4. Edit only that file. Update `registry.json` only when a path or name changes.

| Subcommand | Register | Opens |
|---|---|---|
| `lookup <name>` | any | Lists that name's registers and paths. Edits nothing. |
| `character <name>` | `character` | The person's `characterVoice` |
| `application <name>` | `application` | The résumé and letter voice |
| `social <brand>` | `socialMarketing` | The brand's format file |
| `bot <name>` | `botGreeter` | `{bot}/content/greeting.md` |
| `agency <Agent>` | `agencyAudit`, `agencyDiscordChat` | The project's own overlay first, then `agency/agents/<Agent>.md` |
| `support <name>` | `supportChat` | The project's support guide |
| `email` | route first | Account, then register, then one signature |

With no argument, list the registers and the names in the map, then ask which one.

## House style (every register)

- **Never use em dashes (`—`), middots (`·`), or AI-identifying syntax** in any blog, news, social, website, or client copy. Use plain ASCII hyphens (`-`) or pipes (`|`) instead. No stock AI filler like "delve", "leverage", "ensure", "seamless", "tapestry", "testament"; no "not just X, it's Y".
- Plain verbs and concrete nouns. Name the thing and link the proof.
- Keep quoted text exactly as written.

## Stop and ask

- Before anything is sent or posted. This command sets a voice; it does not publish.
- Before putting a real name, address, account or résumé claim in a tracked file.

Spoken voice is a separate job: [`docs/SPOKEN-VOICE.md`](../../docs/SPOKEN-VOICE.md).
