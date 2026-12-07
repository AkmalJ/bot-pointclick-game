// Shared painting helpers for TIDEBOUND's three hand-drawn rooms: gradients,
// wood, stone, water and light. Every scene is painted with these same
// brushes so the harbor, the lighthouse and the vault feel like one place.
export function vGrad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
}
export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
export function glowCircle(ctx, x, y, r, inner, outer) {
  const g = ctx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, inner); g.addColorStop(1, outer);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
export function plankWall(ctx, x, y, w, h, base, dark) {
  ctx.fillStyle = base; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = dark; ctx.lineWidth = 2;
  for (let px = x; px <= x + w; px += 34) { ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px, y + h); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(0,0,0,.18)';
  for (let py = y + 12; py < y + h; py += 26) { ctx.beginPath(); ctx.moveTo(x, py); ctx.lineTo(x + w, py); ctx.stroke(); }
}
export function stoneWall(ctx, x, y, w, h, base) {
  ctx.fillStyle = base; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.lineWidth = 2;
  let row = 0;
  for (let py = y + 8; py < y + h; py += 30, row++) {
    ctx.beginPath(); ctx.moveTo(x, py); ctx.lineTo(x + w, py); ctx.stroke();
    for (let px = x + (row % 2 ? 30 : 62); px < x + w; px += 64) {
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, Math.min(py + 30, y + h)); ctx.stroke();
    }
  }
}
export function waveLine(ctx, x, y, w, amp, color, t, phase) {
  ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.beginPath();
  for (let px = 0; px <= w; px += 14) {
    const py = y + Math.sin((px + phase + t * 40) / 26) * amp;
    if (px === 0) ctx.moveTo(x + px, py); else ctx.lineTo(x + px, py);
  }
  ctx.stroke();
}
// A brass name-tag over a hotspot: the thing that makes a painted object
// read as usable at a glance, in play and in a screenshot alike. One
// uniform design for every hotspot in the game — a small gold diamond,
// then the name in clean capitals — so a row of tags reads as one
// designed system, not a sticker sheet of mixed emoji glyphs.
export function drawHotspotTag(ctx, spot, hovered, t) {
  const label = spot.tag.toUpperCase();
  ctx.font = 'bold 11.5px Verdana, sans-serif';
  const w = ctx.measureText(label).width + 36;
  // THE one placement rule, the same for every hotspot in the game:
  // the diamond sits ON the object's own top-centre (ax, ay, measured
  // on the painting); the tag floats a fixed 26px above the diamond,
  // centred on it — unless the scene's label layout (tagCx, resolved
  // once in sceneDefinitions) slid the tag sideways so two neighbouring
  // labels never collide. No per-object improvisation, ever.
  const hasAnchor = typeof spot.ax === 'number';
  const centerX = typeof spot.tagCx === 'number' ? spot.tagCx : (hasAnchor ? spot.ax : spot.x + spot.w / 2);
  const x = Math.max(6, Math.min(1274 - w, centerX - w / 2));
  const bob = hovered ? Math.sin(t * 6) * 2 : 0;
  // the tag rides above its diamond — unless the diamond sits so high
  // there is no room above, in which case the tag hangs BELOW it, at
  // the very same 14px distance. One gap, two directions, no stacking.
  const aboveY = hasAnchor ? spot.ay - 38 + (spot.tagDy || 0) : spot.y - 34;
  const y = hasAnchor && aboveY < 10 ? spot.ay + 14 + bob : Math.max(8, aboveY + bob);
  ctx.fillStyle = hovered ? '#ffd97a' : 'rgba(16,24,36,.88)';
  ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, 24, 6); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(x + 13, y + 12); ctx.rotate(Math.PI / 4);
  ctx.fillStyle = hovered ? '#16202e' : '#ffd97a'; ctx.fillRect(-4, -4, 8, 8); ctx.restore();
  ctx.fillStyle = hovered ? '#16202e' : '#f5ecd2';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 24, y + 12.5);
  // the little diamond anchor that ties the tag to its object
  const cx = hasAnchor ? spot.ax : spot.x + spot.w / 2, cy = (hasAnchor ? spot.ay : spot.y + (spot.anchorDy || 6)) + bob;
  ctx.fillStyle = '#ffd97a'; ctx.strokeStyle = '#7a4d16'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(cx, cy - 6); ctx.lineTo(cx + 6, cy); ctx.lineTo(cx, cy + 6); ctx.lineTo(cx - 6, cy); ctx.closePath(); ctx.fill(); ctx.stroke();
}
export function drawSpeechBubble(ctx, x, y, text) {
  ctx.font = 'bold 14px Georgia, serif';
  const w = ctx.measureText(text).width + 26;
  const bx = Math.max(8, Math.min(1272 - w, x - w / 2));
  ctx.fillStyle = 'rgba(255,248,225,.96)'; ctx.strokeStyle = '#8a6a24'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(bx, y, w, 32, 9); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 7, y + 31); ctx.lineTo(x + 7, y + 31); ctx.lineTo(x, y + 43); ctx.closePath();
  ctx.fillStyle = 'rgba(255,248,225,.96)'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#26303e'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + 13, y + 17);
}
