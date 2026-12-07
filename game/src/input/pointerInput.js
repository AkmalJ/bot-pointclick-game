// Pointer input: the cursor is the game's voice. It hides the system
// arrow over the scene and replaces it with a brass tag that always says
// what will answer back — "Search · Beached Rowboat", "Use Tide Key with
// Tide Gate", or a plain "Walk here" over open floor.
import { hotspotAt } from '../scenes/sceneDefinitions.js';
import { ITEMS } from '../inventory/itemDefinitions.js';

export function attachPointer(canvas, tagEl, state, handlers) {
  let hover = null;
  function pos(ev) {
    const r = canvas.getBoundingClientRect();
    return { x: (ev.clientX - r.left) * (canvas.width / r.width), y: (ev.clientY - r.top) * (canvas.height / r.height), cx: ev.clientX - r.left, cy: ev.clientY - r.top };
  }
  canvas.addEventListener('mousemove', (ev) => {
    const p = pos(ev);
    hover = state.mode === 'play' ? hotspotAt(state.scene, p.x, p.y) : null;
    handlers.onHover(hover);
    if (state.mode !== 'play') { tagEl.style.display = 'none'; return; }
    tagEl.style.display = 'block';
    tagEl.style.left = Math.min(1130, p.cx + 16) + 'px';
    tagEl.style.top = (p.cy + 14) + 'px';
    if (hover) {
      tagEl.textContent = state.selectedItem
        ? `Use ${ITEMS[state.selectedItem].name} with ${hover.tag}`
        : `${hover.verb} · ${hover.tag}`;
    } else {
      tagEl.textContent = state.selectedItem ? `Use ${ITEMS[state.selectedItem].name}… (pick a hotspot)` : 'Walk here';
    }
  });
  canvas.addEventListener('mouseleave', () => { tagEl.style.display = 'none'; handlers.onHover(null); });
  canvas.addEventListener('click', (ev) => {
    const p = pos(ev);
    handlers.onClick(p.x, p.y, hotspotAt(state.scene, p.x, p.y));
  });
  return { getHover: () => hover };
}
