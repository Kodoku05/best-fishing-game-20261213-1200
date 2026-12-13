# TIDELEDGER — One Day on the Water

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
![rank](https://make.fun/badge/best-fishing-game-20261213-1200/Kodoku05/best-fishing-game-20261213-1200/rank.svg)
![reward](https://make.fun/badge/best-fishing-game-20261213-1200/Kodoku05/best-fishing-game-20261213-1200/reward.svg)

An illustrated fishing game about the worth of a day, made for [Make the best fishing game](https://make.fun/c/best-fishing-game-20261213-1200). Work a wooden jetty from morning to dusk. Read the float, follow a fish’s run, give the line room, then enter the catch in your tide ledger. Reach 900 coins in cash and unsold fish before 19:00. Each new day raises the goal by 25% and makes fish warier.

## Play

Run `node serve.ts`, then open the local address on port 4173. Everything in `game/` works offline on any static web server. No dependencies, assets to download, network calls, or build step. Node 22+ is sufficient for the build script.

- Hold **Space** or the mouse to charge a cast; release in the green sweet zone. **A/D** or arrows aim; mouse position also aims.
- Wait through small nibbles. Press **Space** or click on the **red BITE** ring to hook.
- Hold to reel, release to ease. Keep tension out of red; avoid prolonged slack. **A/D**, arrows, or mouse follow the fish’s left/right run. Diving fish ask for extra restraint.
- **1–4** or panel buttons change spots between casts. **S** sells all fish. Click a gear price to buy; **B** buys the first available upgrade in Lure/Line/Rod order.
- **M** toggles synthesized audio, **P** pauses, **H** opens help. Click buttons for all these actions. Space or click advances a day summary.

## What changes the fishing

- **4 waters:** calm Dawn Pier, snag-prone Kelp Shallows, heavy-fish Lantern Deep, and windy Storm Rocks with extra strain.
- **12 illustrated species**, **4 rarities**, **3 fight personalities**, and **3 light phases**. Each species has its own weight, price, habitat, markings, and preferred light. The legendary Moon Koi only bites at Lantern Deep at dusk.
- **3 cast bands** influence rarity. Sweet casts improve weight. Dusk increases bite speed and weight by 10%.
- **3 gear lines × 3 purchasable tiers:** rods increase reach, sweet zone and reel strength; lures improve bite speed and rare-fish odds; line slows tension changes and increases strain tolerance. **9 upgrades** total.
- Fake nibbles, timed hooks, directional runs, diving, line strain, hook slips, catch weights and values, a persistent-within-session ledger, sell-all, an escalating day cycle, and best-catch summaries.
- Synthesized waves, gulls, cast, plop, nibble, bite, reel, strain, snap, landing and shop sounds. Audio starts on your first input.

The game runs in memory; reloading begins a fresh day. `?seed=91273` selects a repeatable random sequence. `?shot=cover`, `bite`, `landed`, or `shop` renders frozen exhibition states using the same illustration and interface as play. These are the four supplied screenshots; the normal URL always opens the playable game.

## Source map

| File | Job |
| --- | --- |
| `game/main.js` | Input, canvas frame loop, audio activation |
| `game/simulation.js` | Cast, bite, fight, catch, economy, days, deterministic shot setup |
| `game/species.js` | 12 species, 4 habitats, equipment prices, seeded ecology |
| `game/renderer.js` | Procedural coastal illustration, fish anatomy, ledger and controls |
| `game/audio.js` | WebAudio instruments and ambient soundscape |
| `main.ts` | Deterministic static-output copy and official dossier generation |
| `serve.ts` | Small Node standard-library static server |
| `shots.json` | Four reproducible screenshot views |

Build the entry with `MAKEFUN_OUTPUT_DIR=out node main.ts`. The official library requires an explicit `text_max_bytes`; the build passes the competition’s 163,840-byte text cap and four-image limits. Original code and canvas art written for this entry. MIT licensed. The unchanged official dossier library is in `vendor/makefun-game.ts`.
