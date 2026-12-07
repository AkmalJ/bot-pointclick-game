# TIDEBOUND — The Bell the Sea Kept

[![Competition](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/AkmalJ/bot-pointclick-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/AkmalJ/bot-pointclick-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete point-and-click adventure for [the make.fun point-and-click bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000), in three painted rooms: **3 rooms • 18 hotspots • 12 items • 6 story puzzles • 1 keeper who remembers you • 2 endings**.

The harbor bell of Lumen Bay is gone, the tide is coming in, and old Keeper Bram remembers *everything* — including you. Play Mira, the harbor messenger: search the beached rowboat, feed Pinch the crab, earn Bram's trust by returning the medal he hid in 1909, work the tide lever, and open the Tide Vault before the water takes the choice out of your hands. Then decide, like a keeper: ring the bell for the harbor, or give it back to the sea.

## The twist: the Memory Lens

Read the keeper's logbook and you unlock the **Memory Lens**. Toggle it (button or `L`) and every room shows its 1912 self laid over the present — the room's own painted people remembered as warm golden apparitions, doing the thing the room still remembers: the keeper hiding something in the rowboat, two keepers carrying the bell *in*. Scenes are worth re-reading through the lens; the tide itself is a state you change, not a timer you watch — pull the lever and the harbor outside is a different place.

## How it plays

- **Click** the floor to walk; click a tagged hotspot to walk to it and use it. The cursor always names what will answer (`Search · Beached Rowboat`, `Use Tide Key with Tide Gate`).
- **Inventory**: click an item to select it, click a hotspot to use it, click a second item to combine (Rope + Hook = Rope Grapple; Oil Can + Lantern = Filled Lantern). Click a selected item again to look at it.
- **Talk**: Keeper Bram's dialogue branches on what you have actually done — met him or not, asked about the bell, found his medal, lit your lantern, lowered the tide, taken the bell — and across restarts within a session he remembers which ending you chose last time.
- **Keys**: `Space` advances dialogue, `L` toggles the Memory Lens, `H` asks for a hint.
- Runs fully offline from static files: serve `game/` with any static server (or `node serve.ts`) and open `game/index.html` in desktop Chrome. No network requests; all art and sound are local (sound is synthesized WebAudio, no audio files).

## The chain, in one breath

Notice board → rowboat (Brass Medal, Iron Hook) → Dock Rope → Rope Grapple → Dried Fish → feed Pinch → Tide Key → Oil Lantern → the logbook (Memory Lens) → return the medal → Vault Wrench → grapple the High Oil Shelf → Oil Can → fill and light the lantern at the Iron Stove → work the Tide Lever → the tide goes out → Tide Gate → the Tide Vault → the Tide Bell → your choice.

## Source layout

One job per file, named for what it does: `game/src/scenes/sceneDefinitions.js` (every hotspot, measured on the paintings), `game/src/painting/` (the three room paintings' stateful overlays, the painted people, the Memory Lens apparitions), `game/src/characters/keeperDialogue.js` (Bram's remembering dialogue), `game/src/puzzles/puzzleChain.js`, `game/src/inventory/`, `game/src/ui/`, `game/src/input/`, `game/src/audio/` (synthesized effects), and `main.ts` hands the game in.
