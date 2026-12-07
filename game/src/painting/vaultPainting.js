// The Tide Vault: the painted chamber — carved pictogram wall left,
// the great green bell on its stepped pedestal under the shaft of light,
// the breathing pool, the wave-carved door right, crystals in the
// corners. Live paint is what changes: the honest darkness when Mira
// brings no lit lantern, the lantern's warm pool of light when she
// does, and the empty pedestal once the bell is hers.
import { drawSceneArt } from './sceneArt.js';
import { glowCircle } from './paintHelpers.js';

export function paintVault(ctx, state, t) {
  drawSceneArt(ctx, 'vault');
  if (state.flags.bellTaken) {
    // the bell is gone: a soft veil of settled dust where it stood, and
    // the pedestal's own words — the painting keeps the chamber, the
    // story keeps the bell
    ctx.fillStyle = 'rgba(16,24,32,.55)'; ctx.beginPath(); ctx.ellipse(745, 240, 105, 108, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd97a'; ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('THE PEDESTAL IS EMPTY — THE BELL IS YOURS', 745, 240);
  }
  const lit = state.inventory.includes('litLantern');
  if (!lit) {
    const dark = ctx.createRadialGradient(640, 300, 130, 640, 300, 560);
    dark.addColorStop(0, 'rgba(4,8,14,0)'); dark.addColorStop(1, 'rgba(4,8,14,.72)');
    ctx.fillStyle = dark; ctx.fillRect(0, 0, 1280, 494);
  } else {
    glowCircle(ctx, state.mira.x + 26, 330, 120, 'rgba(255,190,80,.25)', 'rgba(255,190,80,0)');
  }
}
