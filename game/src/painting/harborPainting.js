// The harbor at Lumen Bay: a painted dawn seascape — notice board and
// lantern post on the dock, the beached rowboat centre, crates and the
// crab's basket right, the cliff with its striped lighthouse, the stone
// arch of the Tide Gate and Bram's cottage at its base. The painting is
// the room; what the code still paints live is everything that changes:
// the medal's glint in the boat, the fish on the crate, Pinch the crab
// himself, and the tide — at high tide a wash of water covers the mud
// foreground and the gate's feet, at low tide the painting's own mud,
// pools and shells stand bare. The twist is a state you can see.
import { drawSceneArt, SPRITES } from './sceneArt.js';
import { glowCircle, waveLine } from './paintHelpers.js';
import { paintCrabPinch } from './characterPainting.js';

export function paintHarbor(ctx, state, t) {
  drawSceneArt(ctx, 'harbor');
  if (!state.tideOut) {
    // high tide: a thin wash of water over the lowest mud only — the
    // painting does the heavy lifting; the overlay just raises the
    // waterline and sets it moving, it never repaints the shore
    const wash = ctx.createLinearGradient(0, 428, 0, 494);
    wash.addColorStop(0, 'rgba(52,104,142,0)'); wash.addColorStop(1, 'rgba(52,104,142,.42)');
    ctx.fillStyle = wash; ctx.fillRect(0, 428, 1280, 66);
    waveLine(ctx, 8, 462, 1250, 2.4, 'rgba(235,250,255,.35)', t, 9);
    waveLine(ctx, 8, 482, 1250, 2, 'rgba(235,250,255,.25)', t, 60);
  } else {
    glowCircle(ctx, 1082, 250, 46, 'rgba(255,215,110,.22)', 'rgba(255,215,110,0)');
  }
  // the medal, glinting in the rowboat until Mira searches it
  if (!state.flags.searchedBoat) {
    glowCircle(ctx, 545, 322, 17, 'rgba(255,240,180,.9)', 'rgba(255,240,180,0)');
    ctx.fillStyle = '#ffd94d'; ctx.beginPath(); ctx.arc(545, 322, 5 + Math.sin(t * 4) * 1.3, 0, Math.PI * 2); ctx.fill();
  }
  // a dried fish laid across the left-hand crates, until it is taken —
  // shaded in the painting's own light (bright spine, dark belly, soft
  // shadow on the wood) so it belongs to the room, and kept clear of
  // Pinch's basket beside it
  if (!state.flags.tookFish) {
    ctx.save(); ctx.translate(685, 334); ctx.rotate(-0.07);
    ctx.fillStyle = 'rgba(10,8,4,.35)'; ctx.beginPath(); ctx.ellipse(2, 7, 30, 5, 0, 0, Math.PI * 2); ctx.fill();
    const fishImg = SPRITES.fish;
    if (fishImg && fishImg.complete && fishImg.naturalWidth > 0) {
      ctx.drawImage(fishImg, -38, -19, 76, 24);
    }
    ctx.restore();
  }
  // Pinch, on his basket, until he is fed
  if (!state.flags.fedCrab) paintCrabPinch(ctx, 862, 382, t);
  else if (!state.inventory.includes('tideKey') && !state.flags.usedTideKey) {
    glowCircle(ctx, 862, 392, 16, 'rgba(255,230,130,.85)', 'rgba(255,230,130,0)');
    ctx.fillStyle = '#ffd94d'; ctx.fillRect(857, 384, 10, 14);
  }
}
