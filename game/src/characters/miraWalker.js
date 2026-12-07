// Mira's walking: click a place and she goes there — at a brisk pace,
// facing her direction of travel, and the thing you clicked happens the
// moment she arrives, never after a wait. Clicking the floor just walks.
import { WALK_SPEED, ARRIVE_EPSILON, FLOOR_Y } from '../config/gameConfig.js';

export function walkMiraTo(state, targetX, afterArrive) {
  const m = state.mira;
  m.targetX = Math.max(30, Math.min(1250, targetX));
  m.afterArrive = afterArrive || null;
  m.walking = Math.abs(m.targetX - m.x) > ARRIVE_EPSILON;
  if (m.targetX !== m.x) m.facing = m.targetX > m.x ? 1 : -1;
  if (!m.walking && m.afterArrive) { const cb = m.afterArrive; m.afterArrive = null; cb(); }
}

export function stepMira(state, dtSeconds) {
  const m = state.mira;
  if (!m.walking) return;
  const dx = m.targetX - m.x;
  const step = WALK_SPEED * dtSeconds;
  if (Math.abs(dx) <= Math.max(ARRIVE_EPSILON, step)) {
    m.x = m.targetX; m.walking = false;
    if (m.afterArrive) { const cb = m.afterArrive; m.afterArrive = null; cb(); }
  } else {
    m.x += Math.sign(dx) * step;
    m.facing = dx > 0 ? 1 : -1;
  }
  m.y = FLOOR_Y;
}
