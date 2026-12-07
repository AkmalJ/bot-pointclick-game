// Tiny WebAudio sound effects, synthesized — no audio files, so the game
// stays fully offline. A click for footsteps of the UI, a soft chime when
// an item is gained, a low bell toll for the ending. All best-effort: a
// browser that refuses audio never breaks the game.
export class SoundEffects {
  constructor() { this.ctx = null; }
  ensure() {
    if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { this.ctx = null; } }
    return this.ctx;
  }
  blip(freq, dur, type, gain) {
    const ctx = this.ensure(); if (!ctx) return;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.05, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur);
  }
  click() { this.blip(660, 0.06, 'triangle', 0.04); }
  pickup() { this.blip(880, 0.12, 'sine', 0.06); setTimeout(() => this.blip(1320, 0.16, 'sine', 0.05), 70); }
  splash() { this.blip(220, 0.25, 'sawtooth', 0.02); }
  bellToll() { this.blip(392, 1.4, 'sine', 0.09); this.blip(587, 1.1, 'sine', 0.04); }
}
