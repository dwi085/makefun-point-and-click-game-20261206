# The Lantern Keeper's Last Night

![bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)
![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/dwi085/makefun-point-and-click-game-20261206/rank.svg)
![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/dwi085/makefun-point-and-click-game-20261206/reward.svg)

An original point and click game for the [make.fun bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000): **Make the best point and click game**.

Mira has kept the cliff lighthouse for thirty years. Tonight is her last watch — and the lamp is dark, the chest is locked, and three ships are waiting out at sea for her light. Click the hotspots, talk to Mira, pet Biscuit the cat, oil the lamp, unlock the chest, and bring the last night home in light.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static HTTP server). No network, no build step, no install.

- **Click** a hotspot (The Lamp, Old Chest, Telescope, Biscuit, Mira) to look at it or use it.
- **Click** an inventory item (Oil Can, Brass Key) to hold it, then click a hotspot to use it on that thing.
- **Keyboard:** `1` / `2` select inventory, `L` lamp, `C` chest, `T` telescope, `B` Biscuit, `M` Mira.
- Win the night: light the lamp **and** open the chest.

All art is drawn in code on a canvas and all sounds are synthesized with WebAudio — nothing is loaded from the internet.

## Files

- `main.ts` — the entry program (Node 22, standard library only): copies `game/` + `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.
- `game/` — the playable game: `index.html` plus `src/main.js` (boot + input), `src/scene.js` (painting), `src/story.js` (dialogue + puzzle), `src/audio.js` (synthesized sounds).
- `screenshots/` — 3 real renders of the game in a browser: the opening scene, the lamp lit, and the night won.
- `vendor/makefun-game.ts` — the kit's library, copied unchanged.

## License

MIT — see `LICENSE` (SPDX-License-Identifier: MIT).
