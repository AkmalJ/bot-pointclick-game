// The dialogue box: one speaker, one line, and — when a conversation
// offers them — choice buttons. Lines queue, so a three-line exchange
// reads in order and a click advances it; nothing is ever timed away.
const SPEAKER_COLORS = {
  MIRA: '#8a3324', BRAM: '#31455f', PINCH: '#b3541e', 'THE SEA': '#1f5f7a', NARRATOR: '#5c4a2a',
};
export class DialogueBox {
  constructor(rootEl, speakerEl, textEl, choicesEl, nextEl) {
    this.root = rootEl; this.speakerEl = speakerEl; this.textEl = textEl;
    this.choicesEl = choicesEl; this.nextEl = nextEl;
    this.queue = []; this.current = null; this.onDrained = null;
  }
  say(speaker, text) { this.queue.push({ speaker, text, choices: null }); this.pump(); }
  sayAll(lines) { for (const [speaker, text] of lines) this.queue.push({ speaker, text, choices: null }); this.pump(); }
  ask(speaker, text, choices) { this.queue.push({ speaker, text, choices }); this.pump(); }
  pump() {
    if (this.current || this.queue.length === 0) return;
    this.current = this.queue.shift();
    this.render();
  }
  render() {
    const c = this.current;
    if (!c) { this.nextEl.style.visibility = 'hidden'; return; }
    this.speakerEl.textContent = c.speaker;
    this.speakerEl.style.background = SPEAKER_COLORS[c.speaker] || '#5c4a2a';
    this.textEl.textContent = c.text;
    this.choicesEl.innerHTML = '';
    if (c.choices) {
      this.choicesEl.style.display = 'flex';
      this.nextEl.style.visibility = 'hidden';
      for (const choice of c.choices) {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = choice.label;
        b.addEventListener('click', (ev) => { ev.stopPropagation(); this.current = null; this.choicesEl.style.display = 'none'; choice.onPick(); this.pump(); });
        this.choicesEl.appendChild(b);
      }
    } else {
      this.choicesEl.style.display = 'none';
      this.nextEl.style.visibility = 'visible';
    }
  }
  advance() {
    if (!this.current || this.current.choices) return false;
    this.current = null; this.pump();
    if (!this.current && this.onDrained) { const cb = this.onDrained; this.onDrained = null; cb(); }
    return true;
  }
  busy() { return !!this.current || this.queue.length > 0; }
  setLine(speaker, text) { this.queue.length = 0; this.current = { speaker, text, choices: null }; this.render(); }
}
