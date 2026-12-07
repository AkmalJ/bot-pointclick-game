// The inventory store: the only place items enter or leave Mira's satchel.
// Combinations replace their two ingredients with the result, in place, so
// the strip never shows ghosts of things already used up.
import { ITEMS } from './itemDefinitions.js';

export function hasItem(state, id) { return state.inventory.includes(id); }

export function giveItem(state, id) {
  if (!ITEMS[id] || state.inventory.includes(id)) return false;
  state.inventory.push(id);
  return true;
}

export function takeItem(state, id) {
  const i = state.inventory.indexOf(id);
  if (i === -1) return false;
  state.inventory.splice(i, 1);
  if (state.selectedItem === id) state.selectedItem = null;
  return true;
}

export function replaceItem(state, fromId, toId) {
  const i = state.inventory.indexOf(fromId);
  if (i === -1) return false;
  state.inventory[i] = toId;
  if (state.selectedItem === fromId) state.selectedItem = toId;
  return true;
}

export function combineItems(state, a, b) {
  const pair = [a, b].sort().join('+');
  if (pair === 'hook+rope') {
    takeItem(state, 'hook'); takeItem(state, 'rope'); giveItem(state, 'grapple');
    return { result: 'grapple', line: 'Rope meets hook: a grapple. High shelves everywhere just got nervous.' };
  }
  if (pair === 'lantern+oilCan') {
    takeItem(state, 'oilCan'); replaceItem(state, 'lantern', 'fullLantern');
    return { result: 'fullLantern', line: 'Oil glugs into the lantern. Now it needs a flame — the lighthouse stove never goes out.' };
  }
  return null;
}
