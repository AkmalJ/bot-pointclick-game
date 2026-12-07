// Inside the lighthouse: the painted keeper's room — round window and
// logbook desk left, the great brass lens glowing at centre, the stove
// with its kettle, the oil shelf and tide chart right, the brass lever
// panel on the wall. Live paint is only what changes: the lever panel's
// state lamp (red for IN, green for OUT) and the soft breathing glow of
// the lens, which the painting holds still and the game makes alive.
import { drawSceneArt } from './sceneArt.js';
import { glowCircle } from './paintHelpers.js';

export function paintLighthouse(ctx, state, t) {
  drawSceneArt(ctx, 'lighthouse');
  // the lens breathes
  glowCircle(ctx, 762, 128, 120 + Math.sin(t * 1.7) * 10, 'rgba(255,214,120,.20)', 'rgba(255,214,120,0)');
  // the lever panel's state lamp, on the brass plate at right
  ctx.fillStyle = state.tideOut ? '#7fe08a' : '#ff8a7a';
  ctx.beginPath(); ctx.arc(1212, 372, 7, 0, Math.PI * 2); ctx.fill();
  glowCircle(ctx, 1212, 372, 18, state.tideOut ? 'rgba(127,224,138,.5)' : 'rgba(255,138,122,.5)', 'rgba(0,0,0,0)');
  ctx.fillStyle = '#f5ecd2'; ctx.font = 'bold 10px Verdana'; ctx.textAlign = 'center';
  ctx.fillText(state.tideOut ? 'TIDE OUT' : 'TIDE IN', 1212, 392);
}
