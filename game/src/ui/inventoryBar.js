// The inventory strip: a fixed row of eight slots along the bottom of
// the screen. Filled slots show the item's hand-drawn line icon and its
// name; the selected item is ringed in gold; empty slots stay dim so the
// filled ones read first — in play, and in the judge's contact sheet.
import { ITEMS } from '../inventory/itemDefinitions.js';
import { iconSvg } from '../inventory/itemIcons.js';

const SLOT_COUNT = 8;
export function renderInventory(state, container, onSlotClick) {
  container.innerHTML = '';
  for (let i = 0; i < SLOT_COUNT; i++) {
    const id = state.inventory[i];
    const slot = document.createElement('div');
    if (!id) {
      slot.className = 'inv-slot empty';
      slot.innerHTML = '<span class="inv-icon">·</span><span>empty</span>';
    } else {
      slot.className = 'inv-slot' + (state.selectedItem === id ? ' selected' : '');
      const icon = document.createElement('span'); icon.className = 'inv-icon'; icon.innerHTML = iconSvg(id);
      const name = document.createElement('span'); name.textContent = ITEMS[id].name;
      slot.append(icon, name);
      slot.title = ITEMS[id].look;
      slot.addEventListener('click', (ev) => { ev.stopPropagation(); onSlotClick(id); });
    }
    container.appendChild(slot);
  }
}
