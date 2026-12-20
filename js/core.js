'use strict';
/* ---------- basics ---------- */
const W = 176, H = 176, TS = 16, INK = '#2b2338';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const irnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[Math.floor(Math.random() * a.length)];
function hash(x, y, s) { let h = (x * 374761393 + y * 668265263 + (s | 0) * 1442695041) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function c2d(c) { const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return x; }
const scr = document.getElementById('screen'), sx = c2d(scr), buf = mk(W, H), ctx = c2d(buf);
const G = { scenes: [], time: 0, timers: [], tw: [], hits: [], drawing: null, fade: { a: 0, c: '#000' }, post: null };
let S = null; // save data

function push(s) { G.scenes.push(s); if (s.enter) s.enter(); return s; }
function pop(s) { const i = G.scenes.lastIndexOf(s); if (i >= 0) G.scenes.splice(i, 1); }
const topS = () => G.scenes[G.scenes.length - 1];
function wait(ms) { return new Promise(r => G.timers.push({ t: G.time + ms / 1000, r })); }
function tween(ms, fn) { return new Promise(r => { fn(0); G.tw.push({ t0: G.time, d: Math.max(ms, 1) / 1000, fn, r }); }); }
function fade(to, ms = 250, c) { if (c) G.fade.c = c; const a0 = G.fade.a; return tween(ms, t => G.fade.a = lerp(a0, to, t)); }

/* ---------- input ---------- */
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const OPP = { up: 'down', down: 'up', left: 'right', right: 'left' };
const I = { held: {}, pr: new Set(), rep: new Set(), hold: {}, tap: null, ds: [] };
function btnDown(b) {
  if (!I.held[b]) { I.pr.add(b); I.hold[b] = 0; if (DIRS[b]) { I.ds = I.ds.filter(d => d !== b); I.ds.push(b); } }
  I.held[b] = true; Snd.unlock();
}
function btnUp(b) { I.held[b] = false; if (DIRS[b]) I.ds = I.ds.filter(d => d !== b); }
const curDir = () => I.ds[I.ds.length - 1] || null;
const P = b => I.pr.has(b);
const N = b => I.pr.has(b) || I.rep.has(b);
function inputFrame(dt) {
  I.rep.clear();
  for (const d in DIRS) if (I.held[d]) {
    const h0 = I.hold[d], h = (I.hold[d] += dt), D = 0.3, per = 0.085;
    if (h > D && (h0 <= D || Math.floor((h - D) / per) !== Math.floor((h0 - D) / per))) I.rep.add(d);
  }
}
function inputEnd() { I.pr.clear(); I.tap = null; }
const KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right', z: 'a', Z: 'a', ' ': 'a', Enter: 'a', j: 'a', J: 'a', x: 'b', X: 'b', Escape: 'b', Backspace: 'b', k: 'b', K: 'b', Shift: 'b', m: 'menu', M: 'menu', Tab: 'menu', c: 'menu', C: 'menu' };
const inField = e => !!(e.target && e.target.closest && e.target.closest('textarea,input,#xfer'));
addEventListener('keydown', e => {
  if (inField(e)) return;
  // while a name is being typed, real keyboard letters go to the name instead of the controls
  if (I.typing && !e.metaKey && !e.ctrlKey && !e.altKey && (/^[A-Za-z-]$/.test(e.key) || e.key === 'Backspace' || e.key === 'Enter')) {
    e.preventDefault(); if (!e.repeat || e.key === 'Backspace') I.typing(e.key); Snd.unlock(); return;
  }
  const b = KEYS[e.key]; if (!b || e.metaKey || e.ctrlKey || e.altKey) return; e.preventDefault(); if (!e.repeat) btnDown(b); });
addEventListener('keyup', e => { if (inField(e)) return; const b = KEYS[e.key]; if (b) btnUp(b); });
addEventListener('blur', () => { for (const b in I.held) btnUp(b); padSet(null); I.scrHeld = false; });
const pad = document.getElementById('pad');
let padPid = null, padDir = null;
function padSet(d) { if (d === padDir) return; if (padDir) btnUp(padDir); padDir = d; if (d) btnDown(d); pad.dataset.d = d || ''; }
function padPos(e) {
  const r = pad.getBoundingClientRect(), x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
  if (Math.hypot(x, y) < r.width * 0.09) return padDir;
  return Math.abs(x) > Math.abs(y) ? (x < 0 ? 'left' : 'right') : (y < 0 ? 'up' : 'down');
}
pad.addEventListener('pointerdown', e => { e.preventDefault(); padPid = e.pointerId; try { pad.setPointerCapture(e.pointerId); } catch (_) {} padSet(padPos(e)); });
pad.addEventListener('pointermove', e => { if (e.pointerId === padPid) padSet(padPos(e)); });
const padEnd = e => { if (e.pointerId === padPid) { padPid = null; padSet(null); } };
pad.addEventListener('pointerup', padEnd); pad.addEventListener('pointercancel', padEnd);
for (const [id, b] of [['bA', 'a'], ['bB', 'b'], ['bM', 'menu']]) {
  const el = document.getElementById(id);
  el.addEventListener('pointerdown', e => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (_) {} el.classList.add('on'); btnDown(b); });
  const up = () => { el.classList.remove('on'); btnUp(b); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('click', e => e.preventDefault());
}
const bS = document.getElementById('bS');
bS.addEventListener('click', () => { Snd.unlock(); Snd.toggle(); });
scr.addEventListener('pointerdown', e => {
  e.preventDefault(); Snd.unlock(); scr.focus({ preventScroll: true });
  const r = scr.getBoundingClientRect();
  I.tap = { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
  I.scrHeld = true; I.scrPid = e.pointerId; // a finger held on the screen (used by the fishing reel)
});
const scrUp = e => { if (e.pointerId === I.scrPid) { I.scrHeld = false; I.scrPid = null; } };
addEventListener('pointerup', scrUp); addEventListener('pointercancel', scrUp);
document.addEventListener('contextmenu', e => { if (!inField(e)) e.preventDefault(); });

/* tap hit regions (registered while drawing, tested on next update) */
function hit(x, y, w, h, v) { G.hits.push({ x, y, w, h, v, s: G.drawing }); }
function tapped(s) {
  if (!I.tap) return undefined;
  for (let i = G.hits.length - 1; i >= 0; i--) {
    const r = G.hits[i];
    if (r.s === s && I.tap.x >= r.x && I.tap.x < r.x + r.w && I.tap.y >= r.y && I.tap.y < r.y + r.h) return r.v;
  }
  return null;
}

/* ---------- sound ---------- */
const NOTE = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
function nf(n) { const m = /^([A-G][#b]?)(\d)$/.exec(n); return m ? 440 * 2 ** (((+m[2] + 1) * 12 + NOTE[m[1]] - 69) / 12) : 0; }
function prepSong(def) {
  const ch = def.ch.map(c => {
    const tk = c.s.split(/\s+/).filter(t => t && t !== '|'), at = new Array(tk.length).fill(null);
    let cur = null;
    tk.forEach((t, i) => {
      if (t === '.') { if (cur) cur.len++; }
      else if (t === '-') cur = null;
      else { cur = { f: nf(t), len: 1 }; at[i] = cur; }
    });
    return { w: c.w || 'square', v: c.v || 0.08, at, L: tk.length };
  });
  return { bpm: def.bpm, ch, loop: def.loop !== false, L: Math.max(...ch.map(c => c.L)) };
}
const Snd = {
  ac: null, out: null, on: true, song: null, name: null, step: 0, next: 0, hold: 0, nb: null, tracks: [],
  unlock() {
    if (!this.ac) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        this.ac = new AC(); this.out = this.ac.createGain(); this.out.gain.value = this.on ? 0.22 : 0; this.out.connect(this.ac.destination);
        if (!this.iv) this.iv = setInterval(() => this.tick(), 40);
        if (this.name) { const n = this.name; this.name = null; this.play(n); }
      } catch (e) { this.ac = null; return; }
    }
    // iPhones can pause the sound engine ('suspended' or 'interrupted', e.g. after a call or while muted); a tap wakes it
    if (this.ac.state !== 'running' && this.ac.state !== 'closed') this.ac.resume().catch(() => {});
    if (this.ac.state === 'closed') { this.ac = null; this.tracks = []; const n = this.name; this.name = null; this.unlock(); if (n && !this.name) this.play(n); }
  },
  setVol() {
    if (!this.out) return; const g = this.out.gain, t = this.ac.currentTime;
    g.cancelScheduledValues(t); g.setValueAtTime(this.on ? 0.22 : 0, t);
  },
  toggle() {
    this.on = !this.on; this.setVol();
    if (this.on && this.ac) { this.ac.resume().catch(() => {}); for (const k of this.tracks) if (k.next < this.ac.currentTime) k.next = this.ac.currentTime + 0.05; }
    bS.setAttribute('aria-pressed', this.on); bS.textContent = this.on ? 'SOUND' : 'MUTED';
    try { localStorage.setItem('lanternwilds.sound', this.on ? '1' : '0'); } catch (e) {}
  },
  note(f, t, d, w = 'square', v = 0.1, slide, dest) {
    if (!f || !this.on) return; // muted: nothing is made at all, so nothing piles up to play the moment sound comes back
    const o = this.ac.createOscillator(), g = this.ac.createGain();
    o.type = w; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f * slide), t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.01);
    g.gain.setValueAtTime(v, t + Math.max(0.012, d * 0.55)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(dest || this.out); o.start(t); o.stop(t + d + 0.03);
  },
  noise(t, d, v = 0.2, hp = 0) {
    const ac = this.ac; if (!this.on) return;
    if (!this.nb) { const b = ac.createBuffer(1, ac.sampleRate * 0.6, ac.sampleRate), a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; this.nb = b; }
    const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = this.nb;
    let node = s;
    if (hp) { const fl = ac.createBiquadFilter(); fl.type = 'highpass'; fl.frequency.value = hp; s.connect(fl); node = fl; }
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    node.connect(g); g.connect(this.out); s.start(t); s.stop(t + d + 0.02);
  },
  // songs play on their own volume bus, so walking from one area into the next can blend one tune into the other
  play(name, blend) {
    if (this.name === name) return; this.name = name;
    if (!this.ac) return;
    const t = this.ac.currentTime, fade = blend ? 1.1 : 0.04;
    for (const k of this.tracks) if (!k.until) { k.until = t + fade; k.bus.gain.cancelScheduledValues(t); k.bus.gain.setValueAtTime(k.bus.gain.value, t); k.bus.gain.linearRampToValueAtTime(0.0001, t + fade); }
    const song = SONGS[name] ? prepSong(SONGS[name]) : null; this.song = song; if (!song) return;
    const bus = this.ac.createGain(); bus.connect(this.out);
    if (blend) { bus.gain.setValueAtTime(0.0001, t); bus.gain.linearRampToValueAtTime(1, t + fade); }
    this.tracks.push({ song, step: 0, next: t + (blend ? 0.02 : 0.06), bus, until: 0 });
  },
  tick() {
    if (!this.ac) return;
    const now = this.ac.currentTime;
    for (const k of this.tracks) {
      const s = k.song, sd = 60 / s.bpm / 2;
      if (k.next < now - 0.5) k.next = now + 0.05;
      while (k.next < now + 0.2 && (!k.until || k.next < k.until)) {
        if (k.next < this.hold) { k.next = this.hold; continue; }
        if (!s.loop && k.step >= s.L) { k.until = now; break; }
        for (const c of s.ch) { const e = c.at[k.step % c.L]; if (e) this.note(e.f, k.next, e.len * sd * 0.92, c.w, c.v, 0, k.bus); }
        k.step++; k.next += sd;
      }
    }
    // a tune that has faded out (or run to its end) lets go of its bus once its last notes are done
    this.tracks = this.tracks.filter(k => { if (k.until && now > k.until + 0.4) { k.bus.disconnect(); if (this.song === k.song) this.song = null; return false; } return true; });
  },
  stop() {
    this.song = null; this.name = null; if (!this.ac) return;
    const t = this.ac.currentTime; for (const k of this.tracks) if (!k.until) { k.until = t + 0.04; k.bus.gain.setValueAtTime(k.bus.gain.value, t); k.bus.gain.linearRampToValueAtTime(0.0001, t + 0.04); }
  },
  jingle(name) {
    const def = SONGS[name]; if (!def) return 0;
    const s = prepSong(def), sd = 60 / s.bpm / 2, dur = s.L * sd;
    if (!this.ac) return dur * 1000;
    const t0 = this.ac.currentTime + 0.05;
    for (const c of s.ch) c.at.forEach((e, i) => { if (e) this.note(e.f, t0 + i * sd, e.len * sd * 0.92, c.w, c.v * 1.2); });
    this.hold = t0 + dur + 0.25; this.next = Math.max(this.next, this.hold);
    return dur * 1000 + 250;
  },
  sfx(n) {
    if (!this.ac) return;
    const t = this.ac.currentTime + 0.005, T = (f, o, d, w = 'square', v = 0.09, sl) => this.note(f, t + o, d, w, v, sl);
    switch (n) {
      case 'sel': T(1046, 0, 0.035, 'square', 0.05); break;
      case 'ok': T(784, 0, 0.05, 'square', 0.07); T(1175, 0.05, 0.07, 'square', 0.07); break;
      case 'back': T(660, 0, 0.05, 'square', 0.06); T(440, 0.05, 0.07, 'square', 0.06); break;
      case 'tick': T(880, 0, 0.03, 'square', 0.04); break;
      case 'bump': T(110, 0, 0.09, 'triangle', 0.25); break;
      case 'door': this.noise(t, 0.12, 0.12, 900); T(220, 0, 0.08, 'triangle', 0.2); T(330, 0.07, 0.1, 'triangle', 0.2); break;
      case 'ledge': T(260, 0, 0.18, 'square', 0.07, 2.2); break;
      case 'hit': this.noise(t, 0.16, 0.3); T(180, 0, 0.12, 'square', 0.1, 0.4); break;
      case 'weak': this.noise(t, 0.08, 0.16); T(150, 0, 0.08, 'triangle', 0.15, 0.6); break;
      case 'super': this.noise(t, 0.26, 0.38); T(220, 0, 0.18, 'square', 0.12, 0.3); T(110, 0.08, 0.2, 'square', 0.1, 0.4); break;
      case 'faint': T(520, 0, 0.5, 'square', 0.08, 0.2); break;
      case 'throw': T(300, 0, 0.3, 'triangle', 0.25, 3); break;
      case 'pop': this.noise(t, 0.1, 0.18, 2000); T(900, 0, 0.12, 'square', 0.07, 0.5); break;
      case 'wobble': T(160, 0, 0.06, 'square', 0.1); T(120, 0.08, 0.06, 'square', 0.1); break;
      case 'up': for (let i = 0; i < 5; i++) T(440 * 2 ** (i * 3 / 12), i * 0.05, 0.06, 'square', 0.06); break;
      case 'down': for (let i = 0; i < 5; i++) T(880 * 2 ** (-i * 3 / 12), i * 0.05, 0.06, 'square', 0.06); break;
      case 'exclaim': T(1318, 0, 0.07, 'square', 0.08); T(1760, 0.08, 0.12, 'square', 0.08); break;
      case 'buy': T(1318, 0, 0.06, 'square', 0.07); T(1976, 0.06, 0.12, 'square', 0.07); break;
      case 'enc': for (let i = 0; i < 8; i++) T(330 * 2 ** ((i % 4) * 4 / 12), i * 0.045, 0.05, 'square', 0.07); break;
      case 'grow': for (let i = 0; i < 4; i++) T(523 * 2 ** (i * 4 / 12), i * 0.06, 0.1, 'triangle', 0.2); break;
      case 'xp': T(1568, 0, 0.03, 'square', 0.03); break;
      case 'ember': this.noise(t, 0.35, 0.18, 300); T(200, 0, 0.3, 'sawtooth', 0.05, 2); break;
      case 'tide': for (let i = 0; i < 4; i++) T(600 + i * 140, i * 0.06, 0.07, 'sine', 0.15, 1.6); break;
      case 'leaf': for (let i = 0; i < 3; i++) this.noise(t + i * 0.07, 0.06, 0.12, 3000); T(700, 0, 0.2, 'triangle', 0.12, 1.5); break;
      case 'spark': for (let i = 0; i < 6; i++) T(irnd(500, 1600), i * 0.04, 0.04, 'square', 0.06); this.noise(t + 0.1, 0.2, 0.2, 1500); break;
      case 'stone': this.noise(t, 0.3, 0.35); T(90, 0, 0.3, 'triangle', 0.3, 0.5); break;
      case 'gust': this.noise(t, 0.4, 0.15, 1200); T(400, 0, 0.35, 'sine', 0.08, 1.8); break;
      case 'plain': this.noise(t, 0.1, 0.22); break;
      case 'ghost': for (let i = 0; i < 3; i++) T(520 - i * 60, i * 0.12, 0.3, 'sine', 0.12, 0.7); T(260, 0.05, 0.45, 'triangle', 0.08, 1.4); break;
      case 'ground': this.noise(t, 0.45, 0.4, 220); T(70, 0, 0.4, 'triangle', 0.35, 0.6); T(55, 0.12, 0.35, 'square', 0.05, 0.7); break;
      case 'dragon': this.noise(t, 0.4, 0.22, 700); T(140, 0, 0.45, 'sawtooth', 0.07, 2.4); T(210, 0.08, 0.4, 'square', 0.05, 2); break;
      case 'heart': T(62, 0, 0.13, 'sine', 0.55, 0.55); T(54, 0.2, 0.16, 'sine', 0.45, 0.55); break;
      case 'crack': this.noise(t, 0.06, 0.22, 2800); T(2600 + Math.random() * 900, 0, 0.04, 'square', 0.04, 0.5); break;
      case 'scare': this.noise(t, 1.1, 0.6, 300); T(880, 0, 1.0, 'sawtooth', 0.16, 0.42); T(933, 0, 1.0, 'sawtooth', 0.16, 0.47); T(1318, 0, 0.9, 'square', 0.09, 0.38); T(92, 0, 1.2, 'sawtooth', 0.22, 0.5); T(1976, 0.03, 0.5, 'square', 0.06, 0.6); break;
      case 'shatter': this.noise(t, 0.7, 0.4, 2400); for (let i = 0; i < 14; i++) T(irnd(1800, 5200), i * 0.03 + Math.random() * 0.03, 0.09, 'triangle', 0.09, 0.6); T(180, 0, 0.3, 'triangle', 0.25, 0.4); break;
    }
  }
};
try { if (localStorage.getItem('lanternwilds.sound') === '0') { Snd.on = true; Snd.toggle(); } } catch (e) {}

/* original chiptune loops (each token = one eighth note; "." holds, "-" rests) */
const SONGS = {
  town: { bpm: 100, ch: [
    { v: 0.055, s: 'E5 . G5 . C6 . B5 A5 | G5 . E5 . C5 . D5 E5 | F5 . A5 . C6 . A5 F5 | G5 . . . D5 . . - | E5 . G5 . C6 . D6 E6 | D6 . C6 . A5 . G5 . | A5 G5 F5 E5 D5 . F5 . | E5 . D5 . C5 . . -' },
    { w: 'triangle', v: 0.16, s: 'C3 . G3 . E3 . G3 . | A2 . E3 . C3 . E3 . | F2 . C3 . A2 . C3 . | G2 . D3 . B2 . D3 . | C3 . G3 . E3 . G3 . | A2 . E3 . C3 . E3 . | F2 . C3 . A2 . C3 . | G2 . D3 . C3 . . .' }] },
  route: { bpm: 132, ch: [
    { v: 0.05, s: 'D5 G5 . B5 . A5 G5 . | F#5 . A5 . D6 . A5 . | G5 . E5 . B4 . E5 G5 | A5 . G5 . E5 . D5 . | D5 G5 . B5 . D6 . B5 | A5 . F#5 . A5 . D6 . | C6 B5 A5 G5 E5 . G5 . | A5 . . . F#5 . D5 -' },
    { w: 'triangle', v: 0.16, s: 'G2 . G3 . G2 . G3 . | D2 . D3 . D2 . D3 . | E2 . E3 . E2 . E3 . | C2 . C3 . C2 . C3 . | G2 . G3 . G2 . G3 . | D2 . D3 . D2 . D3 . | C2 . C3 . C2 . C3 . | D2 . D3 . D2 . F#2 .' }] },
  forest: { bpm: 88, ch: [
    { w: 'triangle', v: 0.13, s: 'D5 . F5 . A5 . G5 F5 | E5 . G5 . C5 . . . | D5 . F5 . A5 . C6 . | B5 . A5 . E5 . . . | F5 . E5 . D5 . A4 . | C5 . D5 . E5 . G5 . | F5 . E5 . D5 . C5 . | D5 . . . . . - -' },
    { w: 'triangle', v: 0.12, s: 'D3 . A3 . D3 . A3 . | C3 . G3 . C3 . G3 . | D3 . A3 . D3 . A3 . | A2 . E3 . A2 . E3 . | Bb2 . F3 . Bb2 . F3 . | C3 . G3 . C3 . G3 . | A2 . E3 . A2 . E3 . | D3 . A3 . D3 . . .' },
    { v: 0.025, s: '- - - - A5 - - - | - - - - G5 - - - | - - - - A5 - - - | - - - - E6 - - - | - - - - F5 - - - | - - - - G5 - - - | - - - - E5 - - - | - - - - D6 - - -' }] },
  battle: { bpm: 168, ch: [
    { v: 0.05, s: 'A4 C5 E5 A5 G5 E5 C5 E5 | F5 . A5 . C6 . A5 F5 | G5 . B5 . D6 . B5 G5 | G#5 . B5 . E6 . . - | A5 . E5 . A5 . C6 . | C6 . A5 . F5 . A5 . | D6 C6 B5 A5 G5 . B5 . | E6 . D6 . B5 . G#5 .' },
    { w: 'triangle', v: 0.17, s: 'A2 A3 A2 A3 A2 A3 A2 A3 | F2 F3 F2 F3 F2 F3 F2 F3 | G2 G3 G2 G3 G2 G3 G2 G3 | E2 E3 E2 E3 E2 E3 E2 E3 | A2 A3 A2 A3 A2 A3 A2 A3 | F2 F3 F2 F3 F2 F3 F2 F3 | G2 G3 G2 G3 G2 G3 G2 G3 | E2 E3 E2 E3 E2 E3 E2 E3' }] },
  boss: { bpm: 176, ch: [
    { v: 0.05, s: 'E5 E5 G5 E5 A5 . G5 E5 | D5 D5 F5 D5 G5 . F5 D5 | C5 C5 E5 C5 F5 . E5 C5 | B4 . D5 . E5 . B5 . | E6 . D6 . B5 . G5 . | F5 . A5 . D6 . C6 . | C6 B5 A5 G5 F5 E5 D5 C5 | B4 . C5 . D5 . E5 .' },
    { w: 'triangle', v: 0.17, s: 'E2 E3 E2 E3 E2 E3 E2 E3 | D2 D3 D2 D3 D2 D3 D2 D3 | C2 C3 C2 C3 C2 C3 C2 C3 | B1 B2 B1 B2 E2 E3 E2 E3 | E2 E3 E2 E3 E2 E3 E2 E3 | D2 D3 D2 D3 D2 D3 D2 D3 | A1 A2 A1 A2 A1 A2 A1 A2 | B1 B2 B1 B2 B1 B2 B1 B2' }] },
  title: { bpm: 84, ch: [
    { w: 'triangle', v: 0.14, s: 'G4 . C5 . E5 . G5 . | F5 . E5 . D5 . . . | E5 . G5 . C6 . B5 . | A5 . . . G5 . . . | F5 . A5 . C6 . A5 . | G5 . E5 . C5 . E5 . | D5 . E5 . F5 . A5 . | G5 . . . . . - -' },
    { w: 'triangle', v: 0.1, s: 'C3 . G3 . C4 . G3 . | G2 . D3 . G3 . D3 . | A2 . E3 . A3 . E3 . | F2 . C3 . F3 . C3 . | F2 . C3 . F3 . C3 . | C3 . G3 . C4 . G3 . | D3 . A3 . F3 . A3 . | G2 . D3 . G3 . D3 .' },
    { v: 0.02, s: 'C6 - G5 - E6 - G5 - | B5 - G5 - D6 - G5 - | C6 - A5 - E6 - A5 - | C6 - A5 - F6 - A5 - | C6 - A5 - F6 - A5 - | C6 - G5 - E6 - G5 - | D6 - A5 - F6 - A5 - | B5 - G5 - D6 - G5 -' }] },
  win: { bpm: 150, loop: false, ch: [{ v: 0.07, s: 'C5 E5 G5 C6 . . G5 . | A5 . B5 . C6 . . . . -' }, { w: 'triangle', v: 0.16, s: 'C3 . . . E3 . . . | F3 . G3 . C3 . . . . -' }] },
  heal: { bpm: 140, loop: false, ch: [{ v: 0.07, s: 'C5 E5 G5 E5 C6 . G5 . C6 . . -' }, { w: 'triangle', v: 0.15, s: 'C3 . . . F3 . G3 . C3 . . -' }] },
  level: { bpm: 170, loop: false, ch: [{ v: 0.07, s: 'G5 B5 D6 G6 . . -' }, { w: 'triangle', v: 0.15, s: 'G3 . D3 . G2 . -' }] },
  caught: { bpm: 150, loop: false, ch: [{ v: 0.07, s: 'E5 G5 C6 . G5 C6 E6 . . . - -' }, { w: 'triangle', v: 0.15, s: 'C3 . . . G3 . C4 . . . - -' }] },
  item: { bpm: 150, loop: false, ch: [{ v: 0.07, s: 'G5 A5 B5 D6 . G6 . . -' }, { w: 'triangle', v: 0.15, s: 'G3 . . . D3 . G3 . -' }] },
  evolve: { bpm: 120, loop: false, ch: [{ v: 0.07, s: 'C5 E5 G5 C6 E6 G6 . . E6 . G6 . . . . -' }, { w: 'triangle', v: 0.15, s: 'C3 . G3 . C4 . . . A3 . F3 . G3 . . -' }] },
  crest: { bpm: 120, loop: false, ch: [{ v: 0.07, s: 'G5 . G5 G5 C6 . . . D6 . E6 . F6 . E6 . G6 . . . . -' }, { w: 'triangle', v: 0.16, s: 'C3 . . . E3 . . . F3 . . . G3 . . . C3 . . . . -' }] }
};

/* ---------- pixel font: hand-drawn 1px-stroke glyphs on an 8px grid (rows 0-6 caps, 7-8 descenders) ---------- */
const FCH = ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~';
const GL = {
  A: ['..##..', '.#..#.', '#....#', '#....#', '######', '#....#', '#....#'], B: ['#####.', '#....#', '#....#', '#####.', '#....#', '#....#', '#####.'],
  C: ['.####.', '#....#', '#.....', '#.....', '#.....', '#....#', '.####.'], D: ['####..', '#...#.', '#....#', '#....#', '#....#', '#...#.', '####..'],
  E: ['######', '#.....', '#.....', '#####.', '#.....', '#.....', '######'], F: ['######', '#.....', '#.....', '#####.', '#.....', '#.....', '#.....'],
  G: ['.####.', '#....#', '#.....', '#..###', '#....#', '#....#', '.####.'], H: ['#....#', '#....#', '#....#', '######', '#....#', '#....#', '#....#'],
  I: ['.#####', '...#..', '...#..', '...#..', '...#..', '...#..', '.#####'], J: ['...###', '.....#', '.....#', '.....#', '#....#', '#....#', '.####.'],
  K: ['#....#', '#...#.', '#..#..', '###...', '#..#..', '#...#.', '#....#'], L: ['#.....', '#.....', '#.....', '#.....', '#.....', '#.....', '######'],
  M: ['#....#', '##..##', '#.##.#', '#....#', '#....#', '#....#', '#....#'], N: ['#....#', '##...#', '#.#..#', '#..#.#', '#...##', '#....#', '#....#'],
  O: ['.####.', '#....#', '#....#', '#....#', '#....#', '#....#', '.####.'], P: ['#####.', '#....#', '#....#', '#####.', '#.....', '#.....', '#.....'],
  Q: ['.####.', '#....#', '#....#', '#....#', '#..#.#', '#...#.', '.###.#'], R: ['#####.', '#....#', '#....#', '#####.', '#..#..', '#...#.', '#....#'],
  S: ['.####.', '#....#', '#.....', '.####.', '.....#', '#....#', '.####.'], T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  U: ['#....#', '#....#', '#....#', '#....#', '#....#', '#....#', '.####.'], V: ['#....#', '#....#', '#....#', '#....#', '.#..#.', '.#..#.', '..##..'],
  W: ['#....#', '#....#', '#....#', '#....#', '#.##.#', '##..##', '#....#'], X: ['#....#', '#....#', '.#..#.', '..##..', '.#..#.', '#....#', '#....#'],
  Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'], Z: ['######', '....#.', '...#..', '..#...', '.#....', '#.....', '######'],
  a: ['', '', '.####.', '.....#', '.#####', '#....#', '.#####'], b: ['#.....', '#.....', '#####.', '#....#', '#....#', '#....#', '#####.'],
  c: ['', '', '.####.', '#.....', '#.....', '#.....', '.####.'], d: ['.....#', '.....#', '.#####', '#....#', '#....#', '#....#', '.#####'],
  e: ['', '', '.####.', '#....#', '######', '#.....', '.####.'], f: ['...###', '..#...', '..#...', '#####.', '..#...', '..#...', '..#...'],
  g: ['', '', '.#####', '#....#', '#....#', '#....#', '.#####', '.....#', '.####.'], h: ['#.....', '#.....', '#####.', '#....#', '#....#', '#....#', '#....#'],
  i: ['...#..', '', '.###..', '...#..', '...#..', '...#..', '.#####'], j: ['.....#', '', '...###', '.....#', '.....#', '.....#', '.....#', '#....#', '.####.'],
  k: ['#.....', '#.....', '#...#.', '#..#..', '###...', '#..#..', '#...#.'], l: ['.###..', '...#..', '...#..', '...#..', '...#..', '...#..', '.#####'],
  m: ['', '', '##.#.', '#.#.#', '#.#.#', '#.#.#', '#.#.#'], n: ['', '', '#.###.', '##...#', '#....#', '#....#', '#....#'],
  o: ['', '', '.####.', '#....#', '#....#', '#....#', '.####.'], p: ['', '', '#####.', '#....#', '#....#', '#....#', '#####.', '#.....', '#.....'],
  q: ['', '', '.#####', '#....#', '#....#', '#....#', '.#####', '.....#', '.....#'], r: ['', '', '#.###.', '##...#', '#.....', '#.....', '#.....'],
  s: ['', '', '.#####', '#.....', '.####.', '.....#', '#####.'], t: ['', '..#...', '#####.', '..#...', '..#...', '..#..#', '...##.'],
  u: ['', '', '#....#', '#....#', '#....#', '#...##', '.###.#'], v: ['', '', '#....#', '#....#', '#....#', '.#..#.', '..##..'],
  w: ['', '', '#...#', '#...#', '#.#.#', '#.#.#', '.#.#.'], x: ['', '', '#....#', '.#..#.', '..##..', '.#..#.', '#....#'],
  y: ['', '', '#....#', '#....#', '#....#', '#....#', '.#####', '.....#', '.####.'], z: ['', '', '######', '....#.', '..##..', '.#....', '######'],
  0: ['.####.', '#....#', '#...##', '#..#.#', '#.#..#', '##...#', '.####.'], 1: ['..#..', '.##..', '#.#..', '..#..', '..#..', '..#..', '#####'],
  2: ['.####.', '#....#', '.....#', '...##.', '.##...', '#.....', '######'], 3: ['.####.', '#....#', '.....#', '..###.', '.....#', '#....#', '.####.'],
  4: ['...##.', '..#.#.', '.#..#.', '#...#.', '######', '....#.', '....#.'], 5: ['######', '#.....', '#####.', '.....#', '.....#', '#....#', '.####.'],
  6: ['..###.', '.#....', '#.....', '#####.', '#....#', '#....#', '.####.'], 7: ['######', '.....#', '....#.', '...#..', '..#...', '..#...', '..#...'],
  8: ['.####.', '#....#', '#....#', '.####.', '#....#', '#....#', '.####.'], 9: ['.####.', '#....#', '#....#', '.#####', '.....#', '....#.', '.###..'],
  '!': ['..#', '..#', '..#', '..#', '..#', '', '..#'], '"': ['.#.#', '.#.#'], '#': ['', '.#..#.', '######', '.#..#.', '.#..#.', '######', '.#..#.'],
  '$': ['..#..', '.####', '#.#..', '.###.', '..#.#', '####.', '..#..'], '%': ['##...#', '##..#.', '...#..', '..#...', '.#....', '#..##.', '#..##.'],
  '&': ['.##...', '#..#..', '.##...', '.#.#.#', '#...#.', '#...#.', '.###.#'], "'": ['..#', '..#'],
  '(': ['...#', '..#.', '.#..', '.#..', '.#..', '..#.', '...#'], ')': ['.#..', '..#.', '...#', '...#', '...#', '..#.', '.#..'],
  '*': ['', '.#.#.', '..#..', '#####', '..#..', '.#.#.'], '+': ['', '..#..', '..#..', '#####', '..#..', '..#..'],
  ',': ['', '', '', '', '', '..#', '..#', '.#.'], '-': ['', '', '', '.####'], '.': ['', '', '', '', '', '', '..#'],
  '/': ['', '.....#', '....#.', '...#..', '..#...', '.#....', '#.....'], ':': ['', '', '..#', '', '', '..#'], ';': ['', '', '..#', '', '', '..#', '.#.'],
  '<': ['....#', '...#.', '..#..', '.#...', '..#..', '...#.', '....#'], '=': ['', '', '######', '', '######'], '>': ['.#...', '..#..', '...#.', '....#', '...#.', '..#..', '.#...'],
  '?': ['.####.', '#....#', '.....#', '...##.', '..#...', '', '..#...'], '@': ['.####.', '#....#', '#.##.#', '#.#.##', '#..##.', '#.....', '.####.'],
  '[': ['.###', '.#..', '.#..', '.#..', '.#..', '.#..', '.###'], '\\': ['', '#.....', '.#....', '..#...', '...#..', '....#.', '.....#'], ']': ['.###', '...#', '...#', '...#', '...#', '...#', '.###'],
  '^': ['..#..', '.#.#.', '#...#'], '_': ['', '', '', '', '', '', '', '######'], '`': ['.#', '..#'],
  '{': ['...##', '..#..', '..#..', '.#...', '..#..', '..#..', '...##'], '|': ['..#', '..#', '..#', '..#', '..#', '..#', '..#'], '}': ['##...', '..#..', '..#..', '...#.', '..#..', '..#..', '##...'],
  '~': ['', '', '.##..#', '#..##.'],
  '▶': ['#....', '##...', '###..', '####.', '###..', '##...', '#....'], '▼': ['', '', '#######', '.#####.', '..###..', '...#...'],
  '×': ['', '#...#', '.#.#.', '..#..', '.#.#.', '#...#'], '¢': ['..#..', '.####', '#.#..', '#.#..', '#.#..', '.####', '..#..'],
  '♥': ['', '.#.#.', '#####', '#####', '.###.', '..#..'], '★': ['..#..', '..#..', '#####', '.###.', '.#.#.', '#...#'], '…': ['', '', '', '', '', '', '#.#.#'],
  '→': ['', '...#..', '....#.', '######', '....#.', '...#..'], '↑': ['..#..', '.###.', '#.#.#', '..#..', '..#..', '..#..'], '↓': ['..#..', '..#..', '..#..', '#.#.#', '.###.', '..#..']
};
const FH = 10; // atlas rows per glyph
const F = { atlas: null, bold: null, map: {}, col: {} };
async function fontInit() {
  const all = FCH + '▶▼×¢♥…→↑↓★', a = mk(all.length * 8, FH), ax = a.getContext('2d');
  ax.fillStyle = '#fff';
  [...all].forEach((ch, i) => { F.map[ch] = i; (GL[ch] || []).forEach((row, y) => { for (let x = 0; x < row.length; x++) if (row[x] === '#') ax.fillRect(i * 8 + x, y, 1, 1); }); });
  F.atlas = a;
  // the chunky arcade face is kept only for the title logo
  try { await Promise.race([document.fonts.load('8px "Press Start 2P"'), new Promise(r => setTimeout(r, 3000))]); } catch (e) {}
  try {
    if (!document.fonts.check('8px "Press Start 2P"')) return;
    const c = mk(FCH.length * 8, 12), x = c.getContext('2d');
    x.font = '8px "Press Start 2P", monospace'; x.textBaseline = 'top'; x.fillStyle = '#fff';
    for (let i = 0; i < FCH.length; i++) x.fillText(FCH[i], i * 8, 2);
    const d = x.getImageData(0, 0, c.width, 12);
    for (let i = 3; i < d.data.length; i += 4) { d.data[i] = d.data[i] > 100 ? 255 : 0; d.data[i - 1] = d.data[i - 2] = d.data[i - 3] = 255; }
    const ai = FCH.indexOf('A'); let topRow = 2;
    outer: for (let y = 0; y < 12; y++) for (let xx = ai * 8; xx < ai * 8 + 8; xx++) if (d.data[(y * c.width + xx) * 4 + 3]) { topRow = y; break outer; }
    x.putImageData(d, 0, 0);
    const b = mk(all.length * 8, FH); b.getContext('2d').drawImage(c, 0, -topRow); F.bold = b;
  } catch (e) {}
}
function fontCol(col, bold) {
  const src = bold && F.bold ? F.bold : F.atlas, key = (src === F.bold ? 'b' : '') + col;
  if (F.col[key]) return F.col[key];
  const c = mk(src.width, FH), x = c.getContext('2d');
  x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, c.width, FH);
  return (F.col[key] = c);
}
function text(s, x, y, col = INK, c = ctx, bold = false) {
  if (!F.atlas) return;
  s = String(s); const a = fontCol(col, bold);
  for (let i = 0; i < s.length; i++) { const k = F.map[s[i]]; if (k === undefined || s[i] === ' ') continue; c.drawImage(a, k * 8, 0, 8, FH, Math.round(x + i * 8), Math.round(y), 8, FH); }
}
const textR = (s, x, y, col) => text(s, x - String(s).length * 8, y, col);
const textC = (s, x, y, col) => text(s, x - String(s).length * 4, y, col);
function textO(s, x, y, col, ol) { for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) text(s, x + dx, y + dy, ol); text(s, x, y, col); }

/* ---------- ui primitives ---------- */
function box(x, y, w, h, fill = '#fffaf0', c = ctx) {
  c.fillStyle = INK; c.fillRect(x + 2, y, w - 4, h); c.fillRect(x, y + 2, w, h - 4); c.fillRect(x + 1, y + 1, w - 2, h - 2);
  c.fillStyle = fill; c.fillRect(x + 2, y + 1, w - 4, h - 2); c.fillRect(x + 1, y + 2, w - 2, h - 4);
  c.fillStyle = '#d7c39b'; c.fillRect(x + 3, y + 3, w - 6, 1); c.fillRect(x + 3, y + h - 4, w - 6, 1); c.fillRect(x + 3, y + 3, 1, h - 6); c.fillRect(x + w - 4, y + 3, 1, h - 6);
}
function hpCol(f) { return f > 0.5 ? '#46cf62' : f > 0.2 ? '#f3c331' : '#ee4b3b'; }
function bar(x, y, w, f, col, c = ctx) {
  c.fillStyle = INK; c.fillRect(x, y, w, 5); c.fillStyle = '#5a5168'; c.fillRect(x + 1, y + 1, w - 2, 3);
  const ww = Math.round((w - 2) * clamp(f, 0, 1)); if (ww > 0) { c.fillStyle = col || hpCol(f); c.fillRect(x + 1, y + 1, ww, 3); c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(x + 1, y + 1, ww, 1); }
}
function cursor(x, y) { text('▶', x + (Math.floor(G.time * 4) % 2 ? 1 : 0), y); }
