// Screenshot capture for TIDEBOUND's judged frames: drives the headless
// Chromium shell over CDP, loads each staged shot on a FRESH tab (a reused
// tab left later pages starved in earlier projects), waits until the game
// has really rendered (frame counter advanced AND the HUD has children),
// then saves a quality-82 JPEG under screenshots/.
// Usage: node tools/capture.mjs [cover|harbor|memory|vault ...]
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const CHROME = process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell';
const NAMES = { cover: '1-cover.jpg', harbor: '2-harbor.jpg', memory: '3-memory.jpg', vault: '4-vault.jpg' };
const jobs = [];
for (const a of process.argv.slice(2)) if (NAMES[a]) jobs.push({ shot: a, out: new URL(`../screenshots/${NAMES[a]}`, import.meta.url), name: NAMES[a] });
if (!jobs.length) for (const k of Object.keys(NAMES)) jobs.push({ shot: k, out: new URL(`../screenshots/${NAMES[k]}`, import.meta.url), name: NAMES[k] });

const chrome = spawn(CHROME, ['--headless', '--disable-gpu-sandbox', '--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--remote-debugging-port=9334', '--window-size=1280,720', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function wsUrl() {
  for (let i = 0; i < 40; i++) {
    try { const r = await fetch('http://localhost:9334/json/version'); const j = await r.json(); if (j.webSocketDebuggerUrl) return j.webSocketDebuggerUrl; } catch { /* not up */ }
    await sleep(250);
  }
  throw new Error('chrome did not start');
}
const url = await wsUrl();
const ws = new WebSocket(url);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let seq = 0; const pending = new Map(); const errors = [];
ws.addEventListener('message', (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') { const d = m.params.exceptionDetails; errors.push(d.exception?.description || d.text); }
});
const send = (method, params = {}, sessionId) => new Promise((res) => { const id = ++seq; pending.set(id, res); ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) })); });

for (const job of jobs) {
  const { result: { targetId } } = await send('Target.createTarget', { url: 'about:blank' });
  const { result: { sessionId } } = await send('Target.attachToTarget', { targetId, flatten: true });
  await send('Page.enable', {}, sessionId); await send('Runtime.enable', {}, sessionId);
  // Pin the layout viewport to exactly 1280x720: the window size alone left
  // the shell's inner viewport a few pixels short, which cropped the
  // inventory strip and painted a scrollbar into the judged frames.
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false }, sessionId);
  await send('Page.navigate', { url: `http://localhost:8080/?shot=${job.shot}` }, sessionId);
  let ready = false;
  for (let i = 0; i < 40 && !ready; i++) {
    const r = await send('Runtime.evaluate', { expression: `JSON.stringify({ f: window.__frameCount || 0, inv: document.getElementById('inv-slots') ? document.getElementById('inv-slots').children.length : 0 })`, returnByValue: true }, sessionId);
    try { const v = JSON.parse(r.result.result.value); ready = v.f > 30 && v.inv > 0; } catch { /* not up */ }
    if (!ready) await sleep(500);
  }
  console.log(job.name, 'ready:', ready);
  await sleep(600);
  const shotRes = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 }, sessionId);
  writeFileSync(job.out, Buffer.from(shotRes.result.data, 'base64'));
  console.log('captured', job.name);
  await send('Target.closeTarget', { targetId });
}
console.log('console errors:', errors.length ? errors.join(' | ').slice(0, 500) : 'none');
chrome.kill('SIGKILL');
process.exit(0);
