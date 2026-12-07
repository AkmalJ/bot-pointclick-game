// The Memory Lens: TIDEBOUND's twist, drawn as a STATE. Through the lens
// every room shows its 1912 self laid over the present — and the ghosts
// are the room's own painted people, remembered in cyan: Bram's portrait
// and Mira's, re-lit by the lens with a multiply of cold light that
// keeps every brushstroke of their shading, drawn at a whisper of alpha
// over a soft halo. They are not decoration: the harbor keeper stands
// by the rowboat he hid the medal in, the vault shows two keepers where
// the bell was carried IN — the scenes re-read.
import { SPRITES } from './sceneArt.js';

// a cyan-remembered copy of a painted sprite, built once and cached:
// the portrait's own shading multiplied by cold lens light
function ghostVersion(img) {
  if (!img || !img.complete || img.naturalWidth === 0) return null;
  if (img.__ghost) return img.__ghost;
  const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
  const g = c.getContext('2d');
  g.drawImage(img, 0, 0);
  // a true apparition: the portrait re-inked as a warm duotone — every
  // pixel's brightness kept, its colour replaced by lamplight's scale
  // from deep amber in the shadows to warm cream at the highlights.
  // A memory is the warm past laid over the present, so the ghosts
  // carry the room's own gold instead of fighting it with cold cyan.
  const data = g.getImageData(0, 0, c.width, c.height); const px = data.data;
  for (let i = 0; i < px.length; i += 4) {
    if (px[i + 3] === 0) continue;
    const lum = (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255;
    const lift = Math.pow(lum, 0.78); // raise the shadows: ghosts glow from within
    px[i] = 128 + 127 * lift; px[i + 1] = 88 + 138 * lift; px[i + 2] = 38 + 148 * lift;
  }
  g.putImageData(data, 0, 0);
  // and a memory never quite reaches the floor: fade the last of him out
  g.globalCompositeOperation = 'destination-out';
  const fade = g.createLinearGradient(0, c.height * 0.74, 0, c.height);
  fade.addColorStop(0, 'rgba(0,0,0,0)'); fade.addColorStop(1, 'rgba(0,0,0,.65)');
  g.fillStyle = fade; g.fillRect(0, c.height * 0.74, c.width, c.height * 0.26);
  img.__ghost = c; return c;
}

function paintGhost(ctx, img, x, y, h, facing) {
  const ghost = ghostVersion(img);
  if (!ghost) return;
  const w = h * (ghost.width / ghost.height);
  // halo first, so the figure separates from the busy room behind it
  const halo = ctx.createRadialGradient(x, y - h * 0.52, 8, x, y - h * 0.52, h * 0.62);
  halo.addColorStop(0, 'rgba(255,196,96,.45)'); halo.addColorStop(1, 'rgba(255,196,96,0)');
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x, y - h * 0.52, h * 0.66, 0, Math.PI * 2); ctx.fill();
  ctx.save(); ctx.translate(x, y); ctx.scale(facing, 1);
  ctx.globalAlpha *= 0.45; ctx.drawImage(ghost, -w * 0.56, -h * 1.05, w * 1.12, h * 1.05); // the halo pass, grown and faint
  ctx.globalAlpha /= 0.45; ctx.globalAlpha *= 0.97; ctx.drawImage(ghost, -w / 2, -h, w, h);
  ctx.restore();
}

export function paintMemoryEcho(ctx, state, t) {
  if (!state.echoOn) return;
  const pulse = 0.85 + Math.sin(t * 2.4) * 0.1;
  ctx.save();
  // a cold wash over the whole room
  ctx.fillStyle = 'rgba(110,200,235,.13)'; ctx.fillRect(0, 0, 1280, 494);
  ctx.globalAlpha = pulse;
  if (state.scene === 'harbor') { paintGhost(ctx, SPRITES.bram, 356, 452, 170, 1); paintGhost(ctx, SPRITES.mira, 700, 452, 128, 1); }
  if (state.scene === 'lighthouse') { paintGhost(ctx, SPRITES.bram, 452, 452, 172, 1); paintGhost(ctx, SPRITES.bram, 268, 452, 164, 1); }
  if (state.scene === 'vault') { paintGhost(ctx, SPRITES.bram, 520, 452, 170, 1); paintGhost(ctx, SPRITES.bram, 770, 452, 170, -1); }
  // drifting motes of remembered light
  ctx.fillStyle = '#bfeaff';
  for (let i = 0; i < 26; i++) {
    const mx = (i * 173 + Math.sin(t + i) * 22 + 1280) % 1280;
    const my = 60 + ((i * 89 + t * 14) % 380);
    ctx.beginPath(); ctx.arc(mx, my, 2.1, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  // the lens frame itself
  ctx.strokeStyle = 'rgba(140,220,255,.75)'; ctx.lineWidth = 5; ctx.strokeRect(4, 4, 1272, 486);
  ctx.fillStyle = 'rgba(10,30,46,.88)'; ctx.fillRect(14, 12, 392, 30);
  ctx.fillStyle = '#9fe8ff'; ctx.font = 'bold 14px Verdana'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  const line = {
    harbor: '◐ MEMORY LENS · 1912 — the keeper hides something in the rowboat',
    lighthouse: '◐ MEMORY LENS · 1912 — two keepers, one lens, no secrets',
    vault: '◐ MEMORY LENS · 1912 — it took TWO keepers to carry the bell in',
  }[state.scene];
  ctx.fillText(line, 24, 28);
}
