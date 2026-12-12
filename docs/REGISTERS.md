# Voice rules

A **register** is one kind of writing plus the one file that owns its voice. Name the register
before you write, then edit the file that owns it.

## Which file do I edit?

| Register | Used for | Speaks as | Edit here |
|---|---|---|---|
| `character` | Personality, sample lines | The person | `pdf-designer/users/<user>.json#characterVoice` |
| `application` | Résumés, cover letters | The applicant, "I" | `pdf-designer/vaults/<user>.json#voice` |
| `socialMarketing` | Patreon, Discord and news posts | The brand | `socials/content/<brand>/format-manifest.json` |
| `botGreeter` | Welcome message | The bot | `{bot}/content/greeting.md` |
| `discordVisual` | Embed colors, emoji, layout | Not a voice | `{bot}/docs/STYLE-SPEC.md` |
| `agencyAudit` | An AI agent's reports | The agent | `agency/agents/<Name>.md` |
| `agencyStudioShared` | What all agents share | The crew | `agency/docs/STUDIO-VOICE.md` |
| `agencyDiscordChat` | An agent chatting on Discord | The agent | `{bot}/resources/agency-profiles.json` |
| `supportChat` | Public support replies | Support | Your project's support guide |

These are sibling folders next to this one. `{bot}` is your Discord bot's folder, for example a
copy of [Bot Seed](https://github.com/jenninexus/bot-seed). `socials` is whatever folder holds your
post settings. Use your own names; only `registry.json` needs to know them.

## Never mix

1. An AI agent never claims to be a real person.
2. No emoji or slang on a résumé.
3. A brand's "we" is not a solo applicant's "I".
4. A welcome message stays at four or five lines. Long posts belong to the brand voice.
5. Support replies carry no role-play, and never a login.
6. A color theme changes colors, never words.
7. One home per voice. Link to it instead of copying it.

## Email

Email is a route, not a register. Decide in this order: which account, which register, which
signature. Start from the [signature template](../templates/email-signature.example.md).

## Posting

1. Pick the register, then draft.
2. Preview before it goes live.
3. For an AI agent, change its Agency page first, then the bot's copy.

## What stays on your machine

| Local only | Public |
|---|---|
| `registry.json` | `registry.example.json` |
| `characters/*.md` | `characters/*.example.md` |
| `private/`, `storage/`, `Plans/` | `docs/`, `templates/` |

Never commit real names, addresses, account keys, résumé claims, webhook URLs or full computer
paths. `node scripts/check-public.mjs` checks the tracked files before you push.
