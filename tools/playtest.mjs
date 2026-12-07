// Logic playtest for TIDEBOUND's puzzle chain: drives the real interaction
// module headlessly through the full story and asserts every state change.
// Run with: node tools/playtest.mjs
import { createGameState } from '../game/src/state/gameState.js';
import { createInteractions } from '../game/src/puzzles/puzzleChain.js';
import { combineItems, hasItem, giveItem, takeItem } from '../game/src/inventory/inventoryStore.js';
import { HOTSPOTS } from '../game/src/scenes/sceneDefinitions.js';

const spot = (id) => HOTSPOTS.find((s) => s.id === id);
const lines = [];
const dlg = {
  say(s, t) { lines.push(s + ': ' + t); },
  sayAll(ls) { for (const [s, t] of ls) lines.push(s + ': ' + t); },
  ask(s, t, choices) { lines.push(s + ': ' + t); this.lastChoices = choices; },
};
const state = createGameState(); state.mode = 'play';
let endingOffered = false;
const env = {
  state, dlg, refresh() {},
  goScene(scene) { state.scene = scene; },
  keeperHooks: { onGiveMedal() { takeItem(state, 'medal'); giveItem(state, 'wrench'); }, onTalkEnd() {} },
  offerEndingChoice() { endingOffered = true; },
};
const ix = createInteractions(env);
const assert = (cond, msg) => { if (!cond) { console.error('FAIL:', msg); process.exitCode = 1; } else console.log('ok:', msg); };

ix.interact(spot('noticeBoard'), null); assert(state.flags.readNotice, 'notice read');
ix.interact(spot('rowboat'), null); assert(hasItem(state, 'medal') && hasItem(state, 'hook'), 'boat gives medal + hook');
ix.interact(spot('ropeCoil'), null); assert(hasItem(state, 'rope'), 'rope taken');
assert(combineItems(state, 'rope', 'hook') && hasItem(state, 'grapple'), 'rope+hook = grapple');
ix.interact(spot('fishCrate'), null); assert(hasItem(state, 'fish'), 'fish taken');
ix.interact(spot('crabBasket'), 'fish'); assert(state.flags.fedCrab && !hasItem(state, 'fish'), 'crab fed');
ix.interact(spot('crabBasket'), null); assert(hasItem(state, 'tideKey'), 'tide key from basket');
ix.interact(spot('lanternPost'), null); assert(hasItem(state, 'lantern'), 'lantern taken');
ix.interact(spot('keeper'), null);
assert(dlg.lastChoices && dlg.lastChoices.length === 3, 'keeper offers 3 dialogue choices');
dlg.lastChoices[1].onPick();
assert(state.keeper.gaveMedal && hasItem(state, 'wrench') && !hasItem(state, 'medal'), 'medal returned, wrench given');
const before = lines.length; ix.interact(spot('keeper'), null);
assert(lines.slice(before).join(' ').includes('Wrench'), 'keeper remembers giving the wrench');
ix.interact(spot('logbook'), null); assert(state.echoUnlocked, 'logbook unlocks memory lens');
ix.interact(spot('oilShelf'), 'grapple'); assert(hasItem(state, 'oilCan'), 'grapple gets oil can');
assert(combineItems(state, 'lantern', 'oilCan') && hasItem(state, 'fullLantern'), 'lantern filled');
ix.interact(spot('stove'), null); assert(hasItem(state, 'litLantern') && state.flags.lanternLit, 'lantern lit at stove');
ix.interact(spot('tideLever'), 'wrench'); assert(state.tideOut, 'lever drops the tide');
state.scene = 'harbor';
ix.interact(spot('tideGate'), null); assert(state.scene === 'vault', 'gate opens into the vault');
ix.interact(spot('carvedWall'), null); assert(state.flags.readCarving, 'carving read');
ix.interact(spot('bellPedestal'), null); assert(state.flags.bellTaken && hasItem(state, 'bell') && endingOffered, 'bell taken, ending offered');
console.log('PLAYTEST DONE');
