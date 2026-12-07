// The top HUD bar: room, chapter, the one current objective, and the
// three state chips (tide, Memory Lens, satchel count). It is refreshed
// from state after every action, so what it says is always true.
import { SCENES } from '../config/gameConfig.js';
import { currentObjective } from '../state/gameState.js';

export function refreshHud(state, els) {
  const scene = SCENES[state.scene];
  els.room.textContent = scene.room;
  els.chapter.textContent = scene.chapter;
  els.objective.textContent = currentObjective(state);
  els.tide.textContent = state.tideOut ? 'TIDE: OUT — THE GATE STANDS IN MUD' : 'TIDE: IN';
  els.echo.textContent = state.echoOn ? 'MEMORY LENS: ON — 1912 SHOWING' : 'MEMORY LENS: OFF';
  els.echo.classList.toggle('hud-chip-off', !state.echoOn);
  els.items.textContent = `${state.inventory.length} ITEM${state.inventory.length === 1 ? '' : 'S'}`;
}
