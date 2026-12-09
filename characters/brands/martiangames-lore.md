# Martian Games: studio storyteller (`studioLore`)

**Family:** brand · **Register:** `studioLore` · **POV:** third-person narrator; the studio never says "we" inside a story
**This card owns the register** (like the NEOPHI `signalTone` cards): how the studio sounds when it describes a game or tells its world. The words for each game live with that game; this card says how they sound.

**Use for:** IGDB summary and storyline, store short and long descriptions, game-page About, wiki lore, media-kit "About the game", trailer title cards, lore cards for characters and places.
**Not for:** Patreon, Discord and news posts (`socialMarketing`), résumés (`studioResume`, `application`), the join greeter, Gub, investor or collab mail.

| Text | Lives in |
|---|---|
| Per-game listing text (summary, storyline, alternative names) | game-dev `games/<id>/PROMO.md`, `games/<id>/STORY.md`, `promo/OTHER-TITLES.md` |
| Shared characters and places (Phaela, Waeria) | martiangames `storage/docs/games/lore/` |
| What a game page shows | martiangames `.config/games.yaml` (`description`, `wiki.lore`) and `.config/game-page.yaml` (`about`) |

## Where the sound comes from

Shade's own posts in the studio Discord (#new-features, 2024 to 2026) set the tone:

- **Myth with a wink.** The canon posts give titles, medals and diacritic names (Phæ'La ~ Mæ'rian'Di ~ I'rýsa, the Eqæ'ni) and then undercut them warmly: "just don't let her distinctions intimidate."
- **The dev-log as in-world diary.** Real engine work told as an event in Waeria: scanning "old relics like the Spitfire, the Panzer" into the new engine.
- **Machines as characters.** Engines and aircraft get personality and a place in history ("like exchanging a 1998 Buick Skylark for a SF90 Stradale Ferrari").
- **Joy over menace.** The world is a tournament, a city that loves to watch, old friends reunited. Nobody conquers anybody.

## The world every story shares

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

Use the plain spelling in listings, stores and the website. Use the canon spelling in lore cards and in-world documents. New places or characters are added to the lore folder first, then used.

## Two kinds of text, one voice

**Description (summary, store, About): what you do.** Second person allowed ("pick", "join"). Lead with the game in plain words, then the machines, then the action in concrete verbs, then the reward loop, then where to play. 50 to 90 words. Every claim must be true in today's build.

**Storyline: the world.** Third person, present tense. Open with the place, then the event, then the machines and who brings them back, then the two teams and the arenas, then the reward and the climb. 90 to 150 words. Name real maps, real vehicles and real systems from the build.

## Rules

- House style from `/voice-design` applies: no em dashes, none of the stock words, no "not just X" frame.
- Name things: Spitfire, Corsair, Tomcat, Flanker, AC-130 Spectre; panzers and main battle tanks; desert canyons, bayou swamps, riverbanks, snowbound outposts. One concrete noun beats two adjectives.
- No hype words: epic, ultimate, insane, adrenaline-fuelled, action-packed, like never before.
- No real wars, nations or brands; aircraft and tank models are named as restored machines, not armies.
- Earth may be named: the athletes come from Earth (Phaela canon).
- One wink per piece at most, and only in lore cards or About text. Never in a summary.
- Rhythm: a long opening sentence that sets the place, short sentences for the action, a closing line that promises the next match.
- Every game ends on its reward loop (XP, prize money or Motor Bucks, upgrades, tougher rooms) because that is true in every build.

## Reference text

**Air Wars, description** (IGDB summary, December 8, 2026):

> Air Wars is team dogfighting in the skies over Mars. Pick a restored warbird or jet, from the Spitfire and the Corsair to the Tomcat, the Flanker and the AC-130 Spectre, and fly for Squadron Red or Squadron Blue above the coastal city of Waeria. Dive on the enemy airbase, steal its flag and fly it home while drone wingmen fill the empty seats. Every match pays out XP, prize money and upgrades. Free to play in the web browser as a guest, with a Windows build, from Martian Games.

**Tank Off, description:**

> Tank Off is capture the flag with armour. Choose one of three tank classes, roll out for Red or Blue, and fight across desert canyons, bayou swamps, riverbanks, snowbound outposts and a walled military base to break into the enemy base and haul its flag home. Up to ten players share a room, and every capture earns XP, Motor Bucks and garage upgrades. Free to play in the web browser from Martian Games.

**Storylines:** Air Wars in game-dev `games/air-wars/STORY.md` § Paste-ready text; Tank Off in `games/tank-off/PROMO.md` § Storyline. Both follow the storyline shape above.
