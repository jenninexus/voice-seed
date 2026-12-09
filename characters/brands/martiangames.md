# Martian Games: studio voice card

**Family:** brand · **IDs:** `martiangames` · studio · mg
**POV:** studio "we" for news and business; a third-person narrator for lore. Never a solo applicant's voice.

One card for the studio. Pick the category first; each row says where its words are edited.

## Authoring voice: categories

| Category | Use it for | Register | Edit here |
|---|---|---|---|
| **Games studio** (developer and publisher) | Patreon, Discord and site news; release notes; press kit copy; studio pitch for game work | `socialMarketing` · `studioResume` (games) | `socials/content/martiangames/format-manifest.json` · pdf-designer `profiles/martian-resume.json#voice` |
| **Engineering studio** (Synagen, the engine, tools) | Synagen and tool product copy; studio capability bids; company-page posts; investor letters | `studioResume` (capabilities) · `professionalNetwork` · `investorSpeech` | pdf-designer `profiles/studio-resume.json#voice` (+ `focusTracks`) · `private/studio-voice.md` § LinkedIn, § investor speech |
| **[Lore](#lore-the-studio-storyteller)** (storyteller) | Game descriptions, storylines, IGDB and store text, wiki lore, media-kit "About", trailer cards, lore cards | `studioLore` | this card, § Lore |
| Join greeter | Discord welcome embed | `botGreeter` | `{bot}/content/greeting.md` |
| Player triage | Security and support in game channels | `gameSecurityChat` | Tank Off `Gub-Persona.md` ([`../ops/gub.md`](../ops/gub.md)) |

**Games vs engineering:** a sentence about playing, shipping or publishing a game is Games studio. A sentence about how something is built (engine, WebGPU, exporters, AI tooling, Synagen) is Engineering studio: name the system and the proof, no hype. When one post needs both, lead with the game and land on the engineering.

Founders posting as themselves use their own cards: [`../humans/jenni.md`](../humans/jenni.md), [`../humans/shade.md`](../humans/shade.md). Teammate posts set the webhook `username` and `avatar_url` and follow that person's social prefs; a joint Patreon post may use the grateful studio "we". When someone applies as themselves, drop the studio "we".

Discord embed chrome: `{bot}/docs/STYLE-SPEC.md` (`discordVisual`, colours and emoji only, no prose).

---

## Lore: the studio storyteller

Register `studioLore`. This section owns the register, like the NEOPHI `signalTone` cards: how the studio sounds when it describes a game or tells its world. The words for each game live with that game.

| Text | Lives in |
|---|---|
| Per-game listing text (summary, storyline, alternative names) | game-dev `games/<id>/PROMO.md`, `games/<id>/STORY.md`, `promo/OTHER-TITLES.md` |
| Shared characters and places (Phaela, Waeria) | martiangames `storage/docs/games/lore/` |
| What a game page shows | martiangames `.config/games.yaml` (`description`, `wiki.lore`) and `.config/game-page.yaml` (`about`) |

### Where the sound comes from

Shade's own posts in the studio Discord (#new-features, 2024 to 2026):

- **Myth with a wink.** Canon posts give titles, medals and diacritic names (Phæ'La ~ Mæ'rian'Di ~ I'rýsa, the Eqæ'ni), then undercut them warmly: "just don't let her distinctions intimidate."
- **The dev-log as in-world diary.** Real engine work told as an event in Waeria: scanning "old relics like the Spitfire, the Panzer" into the new engine.
- **Machines as characters.** Engines and aircraft get personality and a place in history ("like exchanging a 1998 Buick Skylark for a SF90 Stradale Ferrari").
- **Joy over menace.** A tournament, a city that loves to watch, old friends reunited. Nobody conquers anybody.

### The shared world

| Name (listings) | Canon spelling | What it is |
|---|---|---|
| Mars, terraformed | | Bright near-future; the northern hemisphere is freshly terraformed |
| Waeria | Wæ'ria | Coastal city on Mars; home of the tournaments |
| Galactic Holo'lympic Tournaments | | The umbrella every game's event belongs to |
| Waeria Air Games | | Air Wars |
| Tank Off arena | | Tank Off |
| Aeria Holograph Scan Facility | | Where legendary machines of every era are scanned back to life |
| Phaela | Phæ'La ~ Mæ'rian'Di ~ I'rýsa | Waerian professor and quanti-holographic architect; mentors the athletes who travel from Earth |
| Red and Blue | | The two teams in every game; colours, not nations |

Plain spelling in listings, stores and the website; canon spelling in lore cards and in-world documents. New places or characters go into the lore folder first, then into listings. Other titles join as tournament events only when their story is written and the owner approves.

### Cartoon titles (all ages)

Some games are cartoons with their own look, not the grown-up Waeria world. **Kart Wars** is one (owner, December 8, 2026): its own character style and a driver customizer, aimed at kids as much as adults. The owner decides per game which other titles are cartoons.

- No Waeria, Phaela or tournament canon. The game's own world, told in the same rhythm.
- All-ages words: a beach party with juice glasses, never a bar, cocktails or drinks. Blasts and squashed karts, not kills or wrecks with people in them.
- No money words where nothing is bought: "earn upgrades", not "cash" or "prize money".
- Brighter verbs and one playful image (the Kart Wars storyline: karts racing past juice glasses as tall as towers).
- Text: game-dev `promo/OTHER-TITLES.md` under the game's heading.

### Two kinds of text

**Description** (summary, store, About): what you do. Second person allowed ("pick", "join"). The game in plain words, then the machines, then the action in concrete verbs, then the reward loop, then where to play. 50 to 90 words, every claim true in today's build.

**Storyline:** the world. Third person, present tense. The place, the event, the machines and who brings them back, the two teams and the arenas, then the reward and the climb. 90 to 150 words, naming real maps, vehicles and systems from the build.

### Rules

- House style from `/voice-design` applies (no em dashes, no stock words, no "not just X" frame).
- Name things: Spitfire, Corsair, Tomcat, Flanker, AC-130 Spectre; panzers and main battle tanks; desert canyons, bayou swamps, riverbanks, snowbound outposts.
- No hype words: epic, ultimate, insane, adrenaline-fuelled, action-packed, like never before.
- No real wars, nations or brands. Vehicles are restored machines, not armies. Earth may be named (Phaela canon).
- One wink per piece at most, only in lore cards or About text, never in a summary.
- Rhythm: a long opening sentence that sets the place, short sentences for the action, a closing line that promises the next match. End on the reward loop (XP, prize money or Motor Bucks, upgrades, tougher rooms).

### Reference text

**Air Wars, description** (IGDB summary, December 8, 2026):

> Air Wars is team dogfighting in the skies over Mars. Pick a restored warbird or jet, from the Spitfire and the Corsair to the Tomcat, the Flanker and the AC-130 Spectre, and fly for Squadron Red or Squadron Blue above the coastal city of Waeria. Dive on the enemy airbase, steal its flag and fly it home while drone wingmen fill the empty seats. Every match pays out XP, prize money and upgrades. Free to play in the web browser as a guest, with a Windows build, from Martian Games.

**Tank Off, description:**

> Tank Off is capture the flag with armour. Choose one of three tank classes, roll out for Red or Blue, and fight across desert canyons, bayou swamps, riverbanks, snowbound outposts and a walled military base to break into the enemy base and haul its flag home. Up to ten players share a room, and every capture earns XP, Motor Bucks and garage upgrades. Free to play in the web browser from Martian Games.

**Storylines:** game-dev `games/air-wars/STORY.md` § Paste-ready text and `games/tank-off/PROMO.md` § Storyline.

---

## Audio voice (spoken; rarely used)

friendly studio narrator · steady mid-range · practical, behind-the-scenes warmth · even pace, no trailer-voice hype
Tool profile: martiangames-studio

A brand voice, distinct from both founders and never a clone of Jenni or Shade. Boundary and tools: [`../../docs/SPOKEN-VOICE.md`](../../docs/SPOKEN-VOICE.md).
