<div align="center">

# Voice Seed ✨

![MIT](https://img.shields.io/badge/license-MIT-6b3db5?style=flat-square&labelColor=1a1a2e)
![Type](https://img.shields.io/badge/type-register%20map-205697?style=flat-square&labelColor=1a1a2e)
![Deps](https://img.shields.io/badge/dependencies-zero--deps-6b3db5?style=flat-square&labelColor=1a1a2e)
![Mode](https://img.shields.io/badge/mode-public--safe-8e3678?style=flat-square&labelColor=1a1a2e)

**Design how your brand, characters and posts sound.**

</div>

A résumé, a Patreon post and a Discord character should not sound the same. Voice Seed is a small map that says which voice belongs to which kind of writing, and which file owns it. Your private details stay in your own files.

| You write | Its voice lives in |
|---|---|
| Résumés and letters | Your PDF Designer profile |
| Patreon, Discord and news posts | Your brand's format file |
| Bot greetings | Your bot's `greeting.md` |
| AI agent chat | The agent's own page in Agency |

## Quick start

1. Clone it: `git clone https://github.com/jenninexus/voice-seed.git`
2. Copy `registry.example.json` to `registry.json`. This is your map.
3. Copy a card from [`characters/`](characters/), drop `.example` from its name and write your own voice in it.
4. Point the map at your files, then run `node scripts/check-registry.mjs` to check the paths.

Nothing to install. The check needs [Node.js](https://nodejs.org/). AI assistants can start at
[`AGENTS.md`](AGENTS.md) or `/voice-design`.

## Your voices stay yours

Git ignores your map and your cards, so only the `.example` files are ever shared. Before you push
a fork, run `node scripts/check-public.mjs`. It looks for emails, phone numbers, keys, full computer
paths and any words you list in `private/blocked-terms.txt`.

## Want to hear it out loud?

Voice Seed is about words and holds no audio. The [spoken voice guide](docs/SPOKEN-VOICE.md) compares
tools for designing a voice, with the license and consent checks to make first.

## Works well with

| Seed | Together |
|---|---|
| [Agency](https://github.com/jenninexus/agency) | Give each AI agent its own way of speaking. |
| [Bot Seed](https://github.com/jenninexus/bot-seed) | Write a greeting that sounds like your community. |
| [PDF Designer](https://github.com/jenninexus/pdf-designer) | Write résumés and letters in the right voice. |
| [Theme Designer](https://github.com/jenninexus/theme-designer) | Does for your colors what Voice Seed does for your words. |

See all seven on the [public seed network](https://github.com/jenninexus#public-seed-network). Each one works on its own.

## Docs

[Which file do I edit?](docs/REGISTERS.md#which-file-do-i-edit) · [What never mixes](docs/REGISTERS.md#never-mix) · [Spoken voice](docs/SPOKEN-VOICE.md) · [Starters](templates/)

MIT — use, fork, customize. See [`LICENSE`](LICENSE).

---

<div align="center">

If you enjoyed this repo: ✨

[Star this repo](https://github.com/jenninexus/voice-seed) · [Links](https://jenninexus.com/links) · [Patreon](https://www.patreon.com/c/JenniNexus) · [PayPal](https://paypal.me/jenninexus)

Made with 💚 by [Jenni](https://github.com/jenninexus) at [Monofinity Studio](https://github.com/monofinitystudio)

</div>
