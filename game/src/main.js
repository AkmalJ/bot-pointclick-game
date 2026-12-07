// TIDEBOUND — bootstrap and render loop. This file owns no story and no
// art: it wires the painted scenes, the walker, the dialogue box, the
// inventory strip and the puzzle chain together, and it draws each frame
// in a fixed order — room, Memory Echo, people, hotspot tags.
import { SCENE_W, SCENE_H, START_DIALOGUE } from './config/gameConfig.js';
import { createGameState } from './state/gameState.js';
import { paintHarbor } from './painting/harborPainting.js';
import { paintLighthouse } from './painting/lighthousePainting.js';
import { paintVault } from './painting/vaultPainting.js';
import { paintMira, paintKeeperBram } from './painting/characterPainting.js';
import { paintMemoryEcho } from './painting/memoryEchoPainting.js';
import { drawHotspotTag } from './painting/paintHelpers.js';
import { hotspotsIn } from './scenes/sceneDefinitions.js';
import { DialogueBox } from './dialogue/dialogueBox.js';
import { renderInventory } from './ui/inventoryBar.js';
import { refreshHud } from './ui/hudBar.js';
import { walkMiraTo, stepMira } from './characters/miraWalker.js';
import { createInteractions } from './puzzles/puzzleChain.js';
import { combineItems, hasItem, takeItem, giveItem } from './inventory/inventoryStore.js';
import { ITEMS } from './inventory/itemDefinitions.js';
import { attachPointer } from './input/pointerInput.js';
import { SoundEffects } from './audio/soundEffects.js';
import { applyStagedShot } from './shots/stagedShots.js';
import { loadSceneArt, isArtReady } from './painting/sceneArt.js';
import { rememberEnding } from './characters/keeperDialogue.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const els = {
  room: document.getElementById('hud-room'), chapter: document.getElementById('hud-chapter'),
  objective: document.getElementById('hud-objective-text'), tide: document.getElementById('hud-tide'),
  echo: document.getElementById('hud-echo'), items: document.getElementById('hud-items'),
  inv: document.getElementById('inv-slots'), tag: document.getElementById('cursor-tag'),
  title: document.getElementById('title-screen'), ending: document.getElementById('ending-card'),
  endingName: document.getElementById('ending-name'), endingText: document.getElementById('ending-text'),
  endingStats: document.getElementById('ending-stats'),
  lensBtn: document.getElementById('btn-lens'), lookBtn: document.getElementById('btn-look'), hintBtn: document.getElementById('btn-hint'),
};
let state = createGameState();
const sfx = new SoundEffects();
const dlg = new DialogueBox(
  document.getElementById('dialogue'), document.getElementById('dlg-speaker'),
  document.getElementById('dlg-text'), document.getElementById('dlg-choices'), document.getElementById('dlg-next'),
);
let hoverSpot = null;

const env = {
  get state() { return state; }, dlg,
  refresh,
  goScene(scene, entryX) {
    state.scene = scene; state.mira.x = entryX; state.mira.targetX = entryX; state.mira.walking = false;
    sfx.splash(); refresh();
  },
  keeperHooks: {
    onGiveMedal() { takeItem(state, 'medal'); giveItem(state, 'wrench'); sfx.pickup(); },
    onTalkEnd() { refresh(); },
  },
  offerEndingChoice,
};
let interactions = createInteractions(env);
els.title.addEventListener('click', () => onCanvasClick(0, 0, null));

function refresh() {
  refreshHud(state, els);
  renderInventory(state, els.inv, onSlotClick);
  els.title.style.display = state.mode === 'title' ? 'block' : 'none';
  els.ending.style.display = state.mode === 'ending' ? 'block' : 'none';
  els.lensBtn.classList.toggle('on', state.echoOn);
  els.lookBtn.classList.toggle('on', state.lookMode);
}

function onSlotClick(id) {
  sfx.click();
  if (state.selectedItem && state.selectedItem !== id) {
    const combo = combineItems(state, state.selectedItem, id);
    if (combo) { dlg.say('MIRA', combo.line); sfx.pickup(); state.selectedItem = null; refresh(); return; }
    dlg.say('MIRA', `The ${ITEMS[state.selectedItem].name} and the ${ITEMS[id].name} do not combine. Some things are just two things.`);
    state.selectedItem = null; refresh(); return;
  }
  if (state.selectedItem === id) { dlg.say('MIRA', ITEMS[id].look); state.selectedItem = null; }
  else state.selectedItem = id;
  refresh();
}

function onCanvasClick(x, y, spot) {
  sfx.click();
  if (state.mode === 'title') {
    state.mode = 'play'; state.startedAt = performance.now();
    dlg.setLine(START_DIALOGUE.speaker, START_DIALOGUE.text); refresh(); return;
  }
  if (state.mode === 'ending') { restart(); return; }
  if (dlg.busy() && dlg.current && !dlg.current.choices) { dlg.advance(); return; }
  if (!spot) { walkMiraTo(state, x, null); state.selectedItem = null; refresh(); return; }
  state.hotspotsExamined += 1;
  const itemId = state.selectedItem;
  walkMiraTo(state, spot.standX, () => {
    interactions.interact(spot, itemId);
    if (itemId && !hasItem(state, itemId)) state.selectedItem = null;
    refresh();
  });
}

function offerEndingChoice() {
  dlg.ask('MIRA', 'The bell is in my hands. What does a keeper do?', [
    { label: '🔔 Ring it for the harbor', onPick: () => endGame('ring') },
    { label: '🌊 Return it to the sea', onPick: () => endGame('sea') },
  ]);
}

function endGame(kind) {
  state.mode = 'ending'; state.ending = kind; rememberEnding(kind); sfx.bellToll();
  const minutes = Math.max(1, Math.round((performance.now() - (state.startedAt || performance.now())) / 60000));
  if (kind === 'ring') {
    els.endingName.textContent = 'THE BELL RINGS AGAIN';
    els.endingText.textContent = 'Mira hauls the Tide Bell up the cliff and rings it over Lumen Bay. Ships answer. Bram cries, and denies it, and rings it once himself — forty years of light, and one good morning.';
  } else {
    els.endingName.textContent = 'THE SEA KEEPS IT — BY CHOICE';
    els.endingText.textContent = 'Mira carries the bell to the breathing pool and lets the tide take it home. The harbor is quieter now, and safer, and a little sadder. Bram nods, slowly. "A keeper knows when to let the sea keep a thing."';
  }
  els.endingStats.textContent = `⏱ ${minutes} MIN · 🧩 ${state.puzzlesSolved} PUZZLES & CLUES SOLVED · 👁 ${state.hotspotsExamined} HOTSPOTS EXAMINED · 🎒 ${state.inventory.length} ITEMS CARRIED`;
  dlg.setLine('BRAM', kind === 'ring' ? 'That\'s my bell. That\'s my harbor. …Thank you, girl.' : 'You gave it back. Huh. The sea will remember that. So will I.');
  refresh();
}

function restart() {
  // Mutate in place: the pointer handlers and the puzzle chain hold this
  // exact state object, so a restart refreshes its fields, never swaps it.
  const fresh = createGameState();
  fresh.mode = 'play'; fresh.startedAt = performance.now();
  Object.assign(state, fresh);
  dlg.setLine('MIRA', 'Again, then. The bell is gone, the tide is coming in — and this time, I know where the medal is.');
  refresh();
}

attachPointer(canvas, els.tag, state, {
  onHover(spot) { hoverSpot = spot; },
  onClick: onCanvasClick,
});
document.getElementById('dialogue').addEventListener('click', () => { if (state.mode === 'play') dlg.advance(); });
els.lensBtn.addEventListener('click', () => {
  if (!state.echoUnlocked) { dlg.say('MIRA', 'A lens for seeing rooms as they were. Bram\'s logbook knows more — the lighthouse, second room.'); return; }
  state.echoOn = !state.echoOn; sfx.click();
  dlg.say('NARRATOR', state.echoOn ? 'Through the Memory Lens, the room shows its 1912 self.' : 'The lens comes away. The present settles back, a little lonelier.');
  refresh();
});
els.lookBtn.addEventListener('click', () => { state.lookMode = !state.lookMode; dlg.say('MIRA', state.lookMode ? 'Looking carefully, then. Every tag in the room, read twice.' : 'Enough looking. Doing, now.'); refresh(); });
els.hintBtn.addEventListener('click', () => { dlg.say('✦ HINT', interactions.hint()); });
window.addEventListener('keydown', (ev) => {
  if (ev.key === ' ') { ev.preventDefault(); if (state.mode === 'title') onCanvasClick(0, 0, null); else dlg.advance(); }
  if (ev.key.toLowerCase() === 'l') els.lensBtn.click();
  if (ev.key.toLowerCase() === 'h') els.hintBtn.click();
});

// ——— render loop ———
const PAINTERS = { harbor: paintHarbor, lighthouse: paintLighthouse, vault: paintVault };
let lastTs = performance.now();
function frame(ts) {
  const dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
  stepMira(state, dt);
  const t = ts / 1000;
  PAINTERS[state.scene](ctx, state, t);
  paintMemoryEcho(ctx, state, t);
  if (state.scene === 'lighthouse') paintKeeperBram(ctx, state, t);
  paintMira(ctx, state, t);
  // a soft painted vignette over the scene: it deepens the corners and
  // pulls the eye to the lit centre — the cheapest honest cure for a
  // flat-looking frame
  const vig = ctx.createRadialGradient(640, 235, 330, 640, 235, 780);
  vig.addColorStop(0, 'rgba(8,12,18,0)'); vig.addColorStop(1, 'rgba(8,12,18,.22)');
  ctx.fillStyle = vig; ctx.fillRect(0, 0, 1280, 494);
  // film grain over the whole scene, characters included: the classic
  // adventure games were paintings run through a scanner and a camera,
  // and it is the grain — not the paint — that makes a frame feel
  // photographed instead of rendered. One noise tile, re-offset every
  // frame, at a whisper of alpha.
  if (!frame.grain) {
    const tile = document.createElement('canvas'); tile.width = 256; tile.height = 256;
    const g = tile.getContext('2d'); const id = g.createImageData(256, 256);
    for (let i = 0; i < id.data.length; i += 4) { const v = 118 + Math.random() * 90; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
    g.putImageData(id, 0, 0); frame.grain = ctx.createPattern(tile, 'repeat');
  }
  ctx.save(); ctx.globalAlpha = 0.07; ctx.globalCompositeOperation = 'overlay';
  ctx.translate(-(Math.random() * 256 | 0), -(Math.random() * 256 | 0));
  ctx.fillStyle = frame.grain; ctx.fillRect(0, 0, 1536, 750);
  ctx.restore();
  if (state.mode === 'play' || state.mode === 'title') {
    // On the title cover only three story hotspots are tagged — the cover
    // stays clean; in play every hotspot in the room wears its brass tag.
    const spots = state.mode === 'title'
      ? hotspotsIn(state.scene).filter((s) => ['rowboat', 'crabBasket', 'tideGate'].includes(s.id))
      : hotspotsIn(state.scene);
    for (const spot of spots) drawHotspotTag(ctx, spot, spot === hoverSpot, t);
  }
  if (isArtReady()) window.__frameCount = (window.__frameCount || 0) + 1;
  requestAnimationFrame(frame);
}

loadSceneArt();
const staged = applyStagedShot(state, dlg);
if (!staged) dlg.setLine(START_DIALOGUE.speaker, START_DIALOGUE.text);
refresh();
requestAnimationFrame(frame);
