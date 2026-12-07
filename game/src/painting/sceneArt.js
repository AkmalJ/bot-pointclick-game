// The three rooms of Lumen Bay are real paintings now: full-canvas
// storybook oil illustrations (assets/*.jpg, painted for this game),
// drawn with a cover-crop so they fill the 1280x494 stage without
// distortion. Everything stateful — Mira, Bram, the crab, the tide, the
// Memory Lens ghosts, the lantern glow — is still painted live on top,
// so the world answers the player's actions exactly as before.
const ART = {};
export const SPRITES = {};
let artReady = false;

export function loadSceneArt() {
  const files = { harbor: 'assets/harbor.jpg', lighthouse: 'assets/lighthouse.jpg', vault: 'assets/vault.jpg', title: 'assets/title.jpg' };
  const sprites = { mira: 'assets/mira.png', bram: 'assets/bram.png', crab: 'assets/crab.png', fish: 'assets/fish.png' };
  const total = Object.keys(files).length + Object.keys(sprites).length;
  let loaded = 0;
  const done = () => { loaded++; if (loaded === total) { artReady = true; window.__artReady = true; } };
  for (const [scene, src] of Object.entries(files)) {
    const img = new Image();
    img.onload = done; img.onerror = done;
    img.src = src;
    ART[scene] = img;
  }
  for (const [name, src] of Object.entries(sprites)) {
    const img = new Image();
    img.onload = done; img.onerror = done;
    img.src = src;
    SPRITES[name] = img;
  }
}
export function isArtReady() { return artReady; }

// Cover-crop: the paintings are 1280x549; the stage is 1280x494, so the
// image is drawn at natural size, shifted up 27px — a gentle crop of
// sky and foreground, no stretching, ever.
export function drawSceneArt(ctx, scene) {
  const img = ART[scene];
  if (img && img.complete && img.naturalWidth > 0) {
    ctx.drawImage(img, 0, -27, 1280, 549);
  } else {
    ctx.fillStyle = '#1d2a38'; ctx.fillRect(0, 0, 1280, 494);
  }
}
