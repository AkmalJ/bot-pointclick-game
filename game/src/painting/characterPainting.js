// The people of Lumen Bay are painted portraits now, cut from the same
// storybook oil paintings as the rooms: Mira by her red coat, yellow
// scarf and satchel; Bram by his tall frame, white beard and keeper's
// cap with its anchor badge; Pinch the crab by his one huge claw. They
// are drawn as sprites over the painted rooms, with a soft ground
// shadow and a gentle breathing bob, so they live in the paintings
// instead of standing on them. Mira still carries the lit lantern in
// her hand once it is lit, and Bram wears his medal once it is his.
import { SPRITES } from './sceneArt.js';

function drawSprite(ctx, img, x, y, h, facing, bob) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const w = h * (img.naturalWidth / img.naturalHeight);
  // grounding: a wide soft pool of ambient occlusion under the feet plus
  // a tight dark contact patch right at the boots — painted figures
  // float without both, and the eye reads the contact patch first
  ctx.save(); ctx.translate(x, y + 3); ctx.scale(1, 0.26);
  const ao = ctx.createRadialGradient(0, 0, 2, 0, 0, w * 0.62);
  ao.addColorStop(0, 'rgba(8,6,3,.52)'); ao.addColorStop(0.55, 'rgba(8,6,3,.28)'); ao.addColorStop(1, 'rgba(8,6,3,0)');
  ctx.fillStyle = ao; ctx.beginPath(); ctx.arc(0, 0, w * 0.62, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.fillStyle = 'rgba(8,6,3,.42)';
  ctx.beginPath(); ctx.ellipse(x, y + 2, w * 0.3, 5.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.save(); ctx.translate(x, y - bob); ctx.scale(facing, 1);
  ctx.drawImage(img, -w / 2, -h, w, h);
  ctx.restore();
}

export function paintMira(ctx, state, t) {
  const { x, y } = state.mira;
  const walking = state.mira.walking;
  const bob = walking ? Math.abs(Math.sin(t * 11)) * 3.4 : Math.sin(t * 2.2) * 1.2;
  drawSprite(ctx, SPRITES.mira, x, y, 172, state.mira.facing, bob);
  // the lit lantern rides in her hand once it is lit — a small brave sun
  if (state.inventory.includes('litLantern')) {
    const lx = x + state.mira.facing * 34, ly = y - 62 - bob;
    ctx.fillStyle = 'rgba(255,190,80,.28)'; ctx.beginPath(); ctx.arc(lx, ly + 8, 17, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c9973f'; ctx.fillRect(lx - 6, ly, 12, 16);
    ctx.strokeStyle = '#26303e'; ctx.lineWidth = 1.6; ctx.strokeRect(lx - 6, ly, 12, 16);
    ctx.fillStyle = '#ffe9ad'; ctx.fillRect(lx - 3, ly + 4, 6, 8);
  }
}

export function paintKeeperBram(ctx, state, t) {
  const bob = Math.sin(t * 1.8) * 1.1;
  drawSprite(ctx, SPRITES.bram, 941, 452, 197, -1, bob);
  // if you returned his medal, he wears it — his memory, made visible
  if (state.keeper.gaveMedal) {
    ctx.fillStyle = '#ffd94d'; ctx.beginPath(); ctx.arc(933, 452 - 118, 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a6a24'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(933, 452 - 118, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#8a3324'; ctx.fillRect(930, 452 - 132, 6, 9);
  }
}

export function paintCrabPinch(ctx, x, y, t) {
  const bob = Math.abs(Math.sin(t * 3)) * 2.4;
  const img = SPRITES.crab;
  if (!img || !img.complete || img.naturalWidth === 0) return;
  ctx.fillStyle = 'rgba(8,6,3,.45)';
  ctx.beginPath(); ctx.ellipse(x, y + 24, 42, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.drawImage(img, x - 52, y - 68 - bob, 104, 104);
}
