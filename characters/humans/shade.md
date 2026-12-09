# Shade — human voice card

**Family:** human · **IDs:** `shade` · synephi  
**Network registry:** [`../../registry.json`](../../registry.json)

> Public-safe overview. **Deep edit** → private pdf-designer SSOTs (gitignored).

## Authoring voice: categories

Pick the category first. Every row is written voice; the spoken voice is at the end and rarely used.

| Category | Use it for | Register | Edit here |
|---|---|---|---|
| **Professional: résumé, cover letter** | Applications (default track AI) | `application` (+ `mission`) | pdf-designer `vaults/shade.json#voice`, `#mission` |
| **Professional: LinkedIn** | Network replies as Shade Muse | `professionalNetwork` | `private/studio-voice.md` § LinkedIn |
| **Professional: investor** | Fund, VC and grant letters | `investorSpeech` | `private/studio-voice.md` § Shade |
| **Studio dev-log** | Engine and game progress posts in Discord with her face | `socialMarketing` (studio) | `socials/content/martiangames/format-manifest.json` ([studio card](../brands/martiangames.md), Engineering or Games category) |
| **Lore** | In-world posts, character canon (Phaela, Waeria) | `studioLore` | [studio card § Lore](../brands/martiangames.md#lore-the-studio-storyteller) |
| **Personal** | Family and friends, casual Discord | `character` | pdf-designer `users/shade.json#characterVoice` |
| **Work platforms: Handshake** | Task authoring, reviewer replies | `technicalAuthorship` | Handshake hub `Voice/shade-handshake.md`, never this repo |

---

---

## Personality (summary)

**Default = AI-primary.** Assured senior research engineer — Principal ML who ships
systems. Names deep math then lands the engineering outcome. Long-running studio
as the live testbed; recent years concentrated on memory architectures.

| Register mode | Catchphrase energy |
|---|---|
| **Default / AI** | *Theory → Implementation → Impact — holographic depth with an engineering landing.* |
| **Non-AI tracks** | *From the arts, then earn the technical claim.* |

Identity on public surfaces: preferred name **Synephi** · professional display
**Shade Muse** · pronouns **she/her/they** (default she/her).

---

## Registers (edit paths)

| Register | Path |
|---|---|
| **character** | `pdf-designer/users/shade.json#characterVoice` |
| **application** | `pdf-designer/vaults/shade.json#voice` |
| **mission** | `pdf-designer/vaults/shade.json#mission` |
| **socialMarketing** (studio “we”) | `socials/content/martiangames/format-manifest.json#patreon_format.voice` |
| **discordVisual** | `{bot}/docs/STYLE-SPEC.md` |
| **agencyStudioShared** | `agency/docs/STUDIO-VOICE.md` (fiction — not applicant) |

⚠ **Lead identity changes by track** — vault `voice.leadIdentityByTrack` before every résumé.  
⚠ **Default track = `ai`** — do not rewrite Default as a games CV.

---

## Contrast with Jenni (never flatten)

| Lead with | Avoid conflating |
|---|---|
| AI / memory architectures on Default | Tenure: **25 years**; Jenni is 15 |
| Audio specialty on non-AI tracks | Hearts / loft face on Shade apps |
| Founder spine | Unscoped studio “we” that obscures Shade as the individual applicant |
| Arts → tech only when track is non-AI | UI/UX-first framing (prefer Jenni) |

For a role hiring one person, Shade's qualifications, decisions, and ownership stay in **“I.”**
**“We / our studio” is welcome when the sentence explicitly names Martian Games and truthfully describes
team capability or a relevant studio engagement.** It must never imply Shade personally performed another
founder's work or turn an individual candidacy into an ambiguous studio pitch.

---

## Audio voice (spoken; rarely used)

calm, low and assured · unhurried, precise consonants · lets a technical term land, then pauses · warm, never salesy
Tool profile: shade-designed

A *designed* voice from this brief — not a recording or clone of Shade's own voice. Cloning needs her
consent and her own recordings ([`../../docs/SPOKEN-VOICE.md`](../../docs/SPOKEN-VOICE.md)).

---

## How to refresh

1. Update `characterVoice` for personality / samples / emoji.
2. Update vault `mission` + `voice` for application prose.
3. Leave Agency agent sheets alone — they are not Shade.
