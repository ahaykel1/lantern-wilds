'use strict';
/* ================= Rillmouth harbor: moored boats and the lighthouse beam ================= */
function drawHarbor(c, cx, cy) {
  const b = t => Math.round(Math.sin(G.time * 1.7 + t) * 1);
  // (Ned's red skiff, the LAMPLIGHT, is drawn by boat.js wherever it's tied up)
  boat(c, 20 * 16 - cx + 4, 3 * 16 - cy + 6 + b(1.3), '#3f7fd0', '#f6f1e6');
  boat(c, 21 * 16 - cx, 10 * 16 - cy + 2 + b(2.1), '#f6f1e6', '#3f7fd0', '#f6efe0');
  boat(c, 3 * 16 - cx, -2 * 16 - cy + 6 + b(0.7), '#4fae46', '#f2c443', '#f2c443');
  // the old angler's line off the end of the pier
  if (World.npcs.some(n => n.id === 'angler')) {
    const ax = 22 * 16 - cx, ay = 5 * 16 - cy, bob = Math.round(Math.sin(G.time * 2.3) * 1.2);
    c.fillStyle = '#6a4024'; for (let i = 0; i < 12; i++) c.fillRect(ax + 12 + i, ay - 1 - Math.round(i * 0.75), 1, 1);
    c.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 14; i++) c.fillRect(ax + 24, ay - 9 + i, 1, 1);
    c.fillStyle = '#2b2338'; c.fillRect(ax + 22, ay + 5 + bob, 5, 4); c.fillStyle = '#e8483e'; c.fillRect(ax + 23, ay + 5 + bob, 3, 2); c.fillStyle = '#ffffff'; c.fillRect(ax + 23, ay + 7 + bob, 3, 1);
    c.fillStyle = 'rgba(255,255,255,.5)'; const r = (G.time * 0.8) % 1; c.fillRect(ax + 21 - Math.round(r * 4), ay + 9 + bob, 7 + Math.round(r * 8), 1);
  }
  // the lamp sweeps slowly across the sea
  const lx = 17 * 16 + 8 - cx, ly = 1 * 16 - 30 - cy, a = G.time * 0.7;
  c.save(); c.globalAlpha = 0.16 + 0.05 * Math.sin(G.time * 3); c.fillStyle = '#fff2b0';
  c.beginPath(); c.moveTo(lx, ly); c.lineTo(lx + Math.cos(a - 0.16) * 150, ly + Math.sin(a - 0.16) * 150); c.lineTo(lx + Math.cos(a + 0.16) * 150, ly + Math.sin(a + 0.16) * 150); c.closePath(); c.fill();
  c.globalAlpha = 0.5; c.fillStyle = '#fff8d0'; c.fillRect(lx - 3, ly - 3, 6, 6); c.restore();
}

/* ================= fishing-only wildlings ================= */
const Isect = (a, b) => (x, y) => a(x, y) && b(x, y);
Object.assign(SPECIES, {
  glimfin: { n: 'Glimfin', t: 'tide', t2: 'spark', b: [42, 54, 40, 58], cr: 190, xp: 58, evo: [24, 'lumangler'],
    learn: [[1, 'bump'], [1, 'dazzle'], [5, 'bubble'], [9, 'static'], [13, 'clamp'], [18, 'ripple'], [23, 'zapbolt']],
    d: 'Its little lure glows to light the way home. Only ever seen by anglers - it never leaves the water.',
    draw(p) {
      const Bd = '#3f62c4', Bl = '#a8c4f4', Fn = '#5f86e6', St = '#2a3a7a', Gl = '#ffe27a';
      p.f(Pg([[35, 29], [46, 19], [43.5, 30], [46, 41]]), Fn, { k: 2.5 });
      p.f(Pg([[20, 20], [29, 13], [35, 22]]), Fn, { k: 2 });
      p.f(E(25, 30, 14, 11.5), Bd);
      p.f(E(23, 36, 9.5, 4.8), Bl, { line: false });
      p.f(Pg([[10, 29], [19.5, 32.5], [10.5, 37.5]]), '#3a1430', { flat: true, line: false });
      p.f(Pg([[12, 29.6], [13.4, 29.9], [12.8, 31.6]]), '#ffffff', { flat: true, line: false });
      p.f(Pg([[15, 30.6], [16.4, 31], [15.6, 32.6]]), '#ffffff', { flat: true, line: false });
      p.f(Pg([[12.3, 37], [13.6, 36.6], [13, 35]]), '#ffffff', { flat: true, line: false });
      p.f(E(31, 33, 4.5, 2.6, 0.6), Fn, { k: 1.4 });
      p.f(U(K(21, 20, 17, 11, 1), K(17, 11, 12, 8.5, 1)), St, { flat: true });
      p.f(E(9, 8, 3.8, 3.8), Gl, { k: 1.5 });
      p.dot(8, 7, '#fffbe6', 1);
      p.dot(3, 4, '#fff2a0'); p.dot(14, 3, '#fff2a0'); p.dot(4, 13, '#fff2a0');
      p.eye(22, 25.5, { w: 5, h: 6, iris: '#2a6a9a' });
      p.blush(27, 30);
    } },
  lumangler: { n: 'Lumangler', t: 'tide', t2: 'spark', b: [88, 94, 70, 60], cr: 60, xp: 168,
    learn: [[1, 'bump'], [1, 'dazzle'], [5, 'bubble'], [9, 'static'], [13, 'clamp'], [18, 'ripple'], [24, 'glare'], [28, 'zapbolt'], [34, 'torrent']],
    d: 'It waits in the darkest water with its lamp swaying, and swallows anything that swims up to look.',
    draw(p) {
      const Bd = '#283478', Bl = '#6a80c8', Fn = '#3e4ea8', St = '#1a2050', Gl = '#ffe27a', Sp = '#8af6e0';
      p.f(Pg([[40, 25], [47.5, 13], [46, 29], [47.5, 44], [40, 34]]), Fn, { k: 2.5 });
      p.f(Pg([[19, 18], [23, 7], [27, 16]]), Fn); p.f(Pg([[26, 16], [32, 6], [34, 17]]), Fn); p.f(Pg([[33, 18], [40, 10], [40, 22]]), Fn);
      p.f(E(28, 29, 17, 14), Bd);
      p.f(E(26, 37, 12, 5.5), Bl, { line: false });
      p.f(Pg([[5, 27], [21, 30], [20, 36], [6, 40]]), '#3a0e2a', { flat: true, line: false });
      p.f(Pg([[4, 39], [21, 35.5], [22, 41], [10, 44]]), Bd, { k: 2 });
      for (const x of [7, 10.5, 14, 17.5]) { p.f(Pg([[x, 27.4 + (x - 5) * 0.18], [x + 2.4, 28 + (x - 5) * 0.18], [x + 1.2, 31.5 + (x - 5) * 0.18]]), '#ffffff', { flat: true, line: false }); p.f(Pg([[x, 39.6 - (x - 5) * 0.25], [x + 2.4, 39.2 - (x - 5) * 0.25], [x + 1.2, 35.8 - (x - 5) * 0.25]]), '#ffffff', { flat: true, line: false }); }
      p.f(E(34, 34, 5, 3, 0.5), Fn, { k: 1.4 });
      p.f(U(K(23, 16, 18, 4, 1.2), K(18, 4, 10, 2.5, 1.2)), St, { flat: true });
      p.f(E(7, 4.5, 4.6, 4.6), Gl, { k: 1.6 });
      p.dot(6, 3.5, '#fffbe6', 1);
      p.dot(1, 9, '#fff2a0'); p.dot(13, 9, '#fff2a0');
      for (const [x, y] of [[31, 24], [36, 28], [32, 31], [39, 23], [27, 21]]) p.dot(x, y, Sp);
      p.eye(19, 23, { w: 4.4, h: 4.6, glow: '#ffe27a', look: 'angry' });
    } },
  pearlet: { n: 'Pearlet', t: 'tide', b: [52, 40, 92, 32], cr: 110, xp: 72, evo: [28, 'nacrelle'],
    learn: [[1, 'shellup'], [1, 'bubble'], [6, 'dazzle'], [11, 'clamp'], [16, 'brace'], [22, 'ripple'], [30, 'torrent']],
    d: 'It polishes its pearl for hours on the seabed. A rare catch - anglers say finding one brings a week of luck.',
    draw(p) {
      const Sh = '#efb6d6', Sd = '#c884b0', In2 = '#6a2a5a', Pr = '#f6f2ff';
      const top = Df(E(24, 27, 17, 13), Rc(0, 27, 48, 30)), bot = Df(E(24, 31, 17, 11), Rc(0, 0, 48, 31));
      p.f(top, Sh, { k: 3 });
      for (const [x, y] of [[9, 23], [14, 16.5], [24, 14], [34, 16.5], [39, 23]]) p.f(Isect(top, K(24, 26.5, x, y, 0.55)), Sd, { flat: true, line: false });
      p.f(E(24, 29, 15, 3.4), In2, { flat: true, line: false });
      p.f(bot, Sh, { k: 3 });
      p.f(E(24, 27.5, 4.6, 4.6), Pr, { k: 1.5 });
      p.dot(22.5, 26, '#ffffff', 1); p.dot(26, 29.5, '#d8d0f4');
      p.dot(17, 23, '#fff8ff'); p.dot(33, 21, '#fff8ff');
      p.eye(16.5, 35, { w: 3.6, h: 4.4, iris: '#7a2a62' }); p.eye(31.5, 35, { w: 3.6, h: 4.4, iris: '#7a2a62' });
      p.mouth(24, 37.5, 'w'); p.blush(12.5, 38); p.blush(35.5, 38);
    } },
  nacrelle: { n: 'Nacrelle', t: 'tide', b: [82, 70, 124, 44], cr: 45, xp: 174,
    learn: [[1, 'shellup'], [1, 'bubble'], [6, 'dazzle'], [11, 'clamp'], [16, 'brace'], [22, 'ripple'], [28, 'coralspike'], [33, 'torrent'], [40, 'tsunami']],
    d: 'Its pearl shines like a full moon. Old sailors steered by its glow when the lighthouse lamps went out.',
    draw(p) {
      const Sh = '#b48ae6', Sl = '#e6ccff', Rm = '#f2c443', In2 = '#3e1a4e', Pr = '#eef6ff';
      const scal = [];
      for (let i = 0; i <= 8; i++) { const a = Math.PI + i * Math.PI / 8; scal.push(E(24 + Math.cos(a) * 19, 25 + Math.sin(a) * 15, 3.6, 3.6)); }
      const top = Df(U(E(24, 25, 19, 15), ...scal), Rc(0, 25, 48, 30));
      const bot = Df(U(E(24, 30, 20, 13), E(5, 30, 3, 3), E(43, 30, 3, 3)), Rc(0, 0, 48, 30));
      p.f(top, Sh, { k: 3 });
      p.f(Isect(top, E(24, 25, 14, 10)), Sl, { flat: true, line: false });
      for (const [x, y] of [[8, 19], [13, 12], [24, 9], [35, 12], [40, 19]]) p.f(Isect(top, K(24, 24.5, x, y, 0.6)), Sh, { flat: true, line: false });
      for (let i = 0; i <= 8; i += 2) { const a = Math.PI + i * Math.PI / 8; p.dot(24 + Math.cos(a) * 20.5, 25 + Math.sin(a) * 16.5, Pr, 1); }
      p.f(E(24, 27.5, 17, 3.4), In2, { flat: true, line: false });
      p.f(bot, Sh, { k: 3 });
      p.f(Isect(bot, Rc(0, 30, 48, 2)), Rm, { flat: true, line: false });
      p.f(E(24, 25, 6, 6), Pr, { k: 1.5 });
      p.dot(22, 23, '#ffffff', 1); p.dot(27, 28, '#c8d8f4');
      p.dot(15, 21, '#fffbe0'); p.dot(33, 20, '#fffbe0'); p.dot(24, 16, '#fffbe0');
      p.eye(16, 35.5, { w: 4, h: 4.6, iris: '#6a2a8a', lid: Sh, lidAmt: 0.35 }); p.eye(32, 35.5, { w: 4, h: 4.6, iris: '#6a2a8a', lid: Sh, lidAmt: 0.35 });
      p.mouth(24, 39, 'smile');
    } },
  sunkoi: { n: 'Sunkoi', t: 'tide', b: [95, 100, 90, 105], cr: 15, xp: 232,
    learn: [[1, 'bubble'], [1, 'dash'], [8, 'ripple'], [16, 'dazzle'], [24, 'torrent'], [32, 'sunflare'], [40, 'tsunami']],
    d: 'A golden koi said to swim up waterfalls of light. Seeing one is a once-in-a-lifetime event for any angler.',
    draw(p) {
      const Gd = '#f6c13a', Gl = '#fff0b0', Or = '#ff7a2a', Wh = '#fff8e8', Fn = '#ffd86a';
      p.f(Pg([[35, 25], [45, 13], [47, 21], [42, 27], [47, 34], [45, 41], [35, 31]]), Fn, { k: 2.5 });
      p.f(Pg([[38, 25], [44, 17], [41, 26], [44, 37], [38, 30]]), Gl, { flat: true, line: false });
      p.f(Pg([[13, 21], [20, 12], [31, 13], [33, 20]]), Fn, { k: 2 });
      p.f(Pg([[18, 15], [22, 13.5], [27, 14], [23, 18]]), Gl, { flat: true, line: false });
      const body = E(22, 27, 16, 8.6, -0.06);
      p.f(body, Gd, { k: 3 });
      p.f(Isect(body, E(22, 22, 5, 3)), Wh, { flat: true, line: false });
      p.f(Isect(body, E(30, 28, 4.5, 3.6)), Or, { flat: true, line: false });
      p.f(Isect(body, E(16, 30, 3.6, 2.4)), Or, { flat: true, line: false });
      p.f(Pg([[19, 31], [15, 41], [24, 34]]), Fn, { k: 1.6 });
      p.f(Pg([[29, 33], [28, 40], [33, 34]]), Fn, { k: 1.4 });
      p.f(U(K(7, 29.5, 3.5, 31, 0.5), K(3.5, 31, 2, 33.5, 0.5)), '#d89a2a', { flat: true, line: false });
      for (const [x, y] of [[24, 26], [27, 24], [21, 29], [33, 25]]) p.dot(x, y, '#fffbe0');
      const star = (x, y, r) => p.f(U(K(x - r, y, x + r, y, 0.7), K(x, y - r, x, y + r, 0.7), E(x, y, 1.3, 1.3)), '#fff3b0', { flat: true });
      star(40, 6, 3.6); star(5, 13, 2.8); star(31, 44, 2.6);
      p.eye(11.5, 25, { w: 3.8, h: 4.6, iris: '#a8481a' });
      p.mouth(6.5, 28, 'open'); p.blush(15, 28.5);
    } }
});
DEX.push('glimfin', 'lumangler', 'pearlet', 'nacrelle', 'sunkoi');

/* ================= where you can fish, and what bites ================= */
// tier: 0 common, 1 uncommon, 2 rare, 3 ultra rare. [species, weight, tier, min spot level]
const FISH_POOLS = {
  pond: [['gloop', 34, 0], ['glimfin', 30, 0], ['deluglop', 8, 1, 20], ['pearlet', 7, 2], ['lumangler', 3, 2, 18], ['sunkoi', 1.2, 3]],
  sea: [['shellsnap', 28, 0], ['glimfin', 22, 0], ['gloop', 10, 0], ['kitefin', 16, 1], ['reefclaw', 6, 1, 20], ['pearlet', 7, 2], ['lumangler', 4, 2], ['nacrelle', 2, 2, 28], ['sunkoi', 1.2, 3]],
  dark: [['glimfin', 32, 0], ['gloop', 18, 0], ['deluglop', 8, 1, 20], ['lumangler', 10, 2], ['pearlet', 6, 2], ['nacrelle', 3, 2, 28], ['sunkoi', 1.2, 3]]
};
const FISH_SPOTS = {
  hollow: ['pond', 4, 7], fernwick: ['pond', 6, 9], whisper: ['pond', 8, 11], rillmouth: ['sea', 14, 18], ridgeway: ['pond', 18, 22, x => x < 3 ? 'sea' : null],
  deepwood: ['dark', 25, 29], sandmere: ['pond', 28, 32], wyrm2: ['dark', 31, 35], coppervale: ['pond', 18, 22]
};
const NO_FISH = { coppervale: x => x > 15 ? "You can't fish in the fountain! People are tossing coins in it." : null, veilmere: 'The water shimmers strangely... Nothing living swims here.', dreamhollow: 'The water shimmers strangely... Nothing living swims here.' };
const FISH_TREASURE = [['lantern', 30, 2], ['tonic', 26, 1], ['spring', 14, 1], ['bigtonic', 12, 1], ['sunlantern', 9, 1], ['dusklantern', 3, 1], ['starlantern', 3, 1]];
const FISH_JUNK = ['an OLD BOOT', 'a RUSTY CAN', 'a TANGLE OF KELP', 'a SOGGY MAP', 'a CRACKED BUCKET'];
const TIER_COL = ['#8ac8f0', '#5ad07a', '#c07aff', '#ffcf3a'];
const TIER_TAG = ['', 'UNCOMMON!', 'RARE CATCH!', 'ULTRA RARE!'];
const FISH_STYLE = { pearlet: 'sinker', nacrelle: 'sinker', shellsnap: 'sinker', lumangler: 'heavy', reefclaw: 'heavy', sunkoi: 'dart', kitefin: 'dart' };
const fishLog = () => S.fish || (S.fish = { n: 0, log: {} });
const hasRod = () => fl('rod') || fl('glowrod');

function wpick(list, w) { const tot = list.reduce((a, e) => a + w(e), 0); let r = Math.random() * tot; for (const e of list) if ((r -= w(e)) < 0) return e; return list[list.length - 1]; }
function fishSpot(M, id, tx) {
  const s = FISH_SPOTS[id];
  if (s) return { pool: (s[3] && s[3](tx)) || s[0], lo: s[1], hi: s[2] };
  const avg = S.party.length ? Math.round(S.party.reduce((a, m) => a + m.lvl, 0) / S.party.length) : 5;
  return { pool: M.dark ? 'dark' : 'pond', lo: Math.max(3, avg - 4), hi: Math.max(5, avg - 1) };
}
// decide what is on the hook before the bobber even dips
function rollCatch(spot) {
  const glow = fl('glowrod'), r = Math.random();
  if (r < (glow ? 0.12 : 0.1)) { const t = wpick(FISH_TREASURE, e => e[1]); return { kind: 'item', item: t[0], qty: t[2] === 2 ? irnd(1, 2) : 1, d: 0.38 }; }
  if (r < (glow ? 0.15 : 0.17)) return { kind: 'junk', what: pick(FISH_JUNK), d: 0.08 };
  const list = FISH_POOLS[spot.pool].filter(e => !e[3] || spot.hi >= e[3]);
  const e = wpick(list, e => e[1] * (glow ? [1, 1.1, 2, 2.5][e[2]] : 1));
  const lvl = clamp(irnd(spot.lo, spot.hi) + [0, 1, 3, 5][e[2]], 2, 70);
  return { kind: 'mon', sp: e[0], tier: e[2], lvl, d: FISH_TUNE.tierD[e[2]], style: FISH_STYLE[e[0]] || 'calm' };
}

/* ================= the catch-bar minigame ================= */
const FT = { x: 126, y: 12, w: 18, h: 148 }; // the tall reel meter
// how lively a hooked fish is: d is 0 (lazy) .. 1 (wild), set per rarity tier
const FISH_TUNE = { tierD: [0.2, 0.42, 0.66, 0.86], spd: [1.6, 5.2], mul: { dart: 1.15, heavy: 0.85 }, iv: [1.5, 0.55], dartIv: 0.9, rise: [0.25, 0.35], fill: [0.29, 0.33], drain: [0.15, 0.3] };
class FishGame {
  constructor(res, o) {
    this.res = res; this.o = o; this.c = o.catch; this.pool = o.pool;
    this.glow = fl('glowrod'); this.barH = this.glow ? 46 : 34;
    this.ph = 'cast'; this.t = 0; this.wait = 1.2 + Math.random() * 2.6; this.nibbles = [];
    this.by = FT.h - this.barH; this.bv = 0;                 // bar top (px inside the track) and its speed
    this.fy = 0.75; this.ty = 0.75; this.ft = 0.6;          // fish position 0..1 (top..bottom), target, retarget timer
    this.prog = 0.3; this.perfect = true; this.inside = false; this.tick = 0; this.shake = 0; this.flip = false; this.sx = 0;
    this.bubbles = [];
    Snd.sfx('throw');
  }
  get opaque() { return true; }
  holding() { return I.held.a || I.scrHeld; }
  done(r) { if (this.ph === 'end') return; this.ph = 'end'; this.endR = r; this.t = 0; }
  update(dt) {
    this.t += dt; this.shake = Math.max(0, this.shake - dt);
    for (const b of this.bubbles) { b.y -= dt * b.v; b.x += Math.sin(G.time * 4 + b.p) * 0.15; }
    this.bubbles = this.bubbles.filter(b => b.y > 44);
    if (Math.random() < dt * 1.6) this.bubbles.push({ x: 8 + Math.random() * 96, y: 132, v: 10 + Math.random() * 14, p: Math.random() * 6 });
    const tap = I.tap != null;
    if (this.ph === 'cast') { if (this.t > 0.7) { this.ph = 'wait'; this.t = 0; Snd.sfx('tide'); } return; }
    if (this.ph === 'wait') {
      if (P('b')) { Snd.sfx('back'); return this.done('cancel'); }
      if (P('a') || tap) { Snd.sfx('back'); this.early = true; return this.done('early'); }
      if (Math.random() < dt * 0.9 && this.t < this.wait - 0.4) { this.nibbles.push(G.time); Snd.sfx('tick'); }
      if (this.t >= this.wait) { this.ph = 'bite'; this.t = 0; Snd.sfx('exclaim'); }
      return;
    }
    if (this.ph === 'bite') {
      if (P('a') || tap) { this.ph = 'reel'; this.t = 0; Snd.sfx('ok'); this.shake = 0.3; return; }
      if (this.t > (this.glow ? 1.25 : 0.95)) { Snd.sfx('back'); return this.done('missed'); }
      return;
    }
    if (this.ph === 'reel') return this.reel(dt);
    if (this.ph === 'end' && !this.sent && this.t > (this.endR === 'caught' ? 1.3 : 0.9)) { this.sent = true; this.res({ r: this.endR, perfect: this.endR === 'caught' && this.perfect }); }
  }
  reel(dt) {
    const c = this.c, d = c.d, st = c.style || 'calm', T = FISH_TUNE, R = Math.random;
    // --- the fish darts about the meter
    if ((this.ft -= dt) <= 0) {
      const iv = lerp(T.iv[0], T.iv[1], d) * (0.65 + R() * 0.7);
      if (st === 'dart') { this.ty = 0.04 + R() * 0.92; this.ft = iv * T.dartIv; }
      else if (st === 'sinker') { this.ty = R() < T.rise[0] + d * T.rise[1] ? 0.06 + R() * 0.4 : 0.6 + R() * 0.37; this.ft = iv; }
      else if (st === 'heavy') { this.ty = clamp(this.fy + (R() < 0.5 ? -1 : 1) * (0.3 + R() * 0.4), 0.04, 0.96); this.ft = iv * 1.2; }
      else { this.ty = clamp(this.fy + (R() * 2 - 1) * (0.25 + d * 0.55), 0.04, 0.96); this.ft = iv; }
    }
    const spd = lerp(T.spd[0], T.spd[1], d) * (T.mul[st] || 1);
    const prev = this.fy;
    this.fy += (this.ty - this.fy) * (1 - Math.exp(-dt * spd));
    this.fy = clamp(this.fy + Math.sin(G.time * 13 + d * 5) * 0.004 * d, 0.03, 0.97);
    if (Math.abs(this.fy - prev) > 0.0005) this.flip = this.fy < prev;
    // --- the green bar rises while you hold, sinks when you let go
    if (this.holding()) this.bv -= 540 * dt; else this.bv += 470 * dt;
    this.bv = clamp(this.bv, -250, 250); this.by += this.bv * dt;
    const bot = FT.h - this.barH;
    if (this.by > bot) { this.by = bot; this.bv = this.bv > 70 ? -this.bv * 0.35 : 0; }
    if (this.by < 0) { this.by = 0; this.bv = Math.max(0, this.bv) * 0.2; }
    // --- reel progress
    const fpx = this.fy * FT.h;
    this.inside = fpx >= this.by - 2 && fpx <= this.by + this.barH + 2;
    if (this.inside) { this.prog += dt * (this.glow ? T.fill[1] : T.fill[0]) * lerp(1.15, 0.8, d); if ((this.tick += dt) > 0.22) { this.tick = 0; Snd.sfx('xp'); } }
    else if (this.t > 0.5) { this.prog -= dt * lerp(T.drain[0], T.drain[1], d); this.perfect = false; }
    if (this.prog >= 1) { this.prog = 1; Snd.jingle('item'); this.done('caught'); }
    else if (this.prog <= 0) { this.prog = 0; Snd.sfx('faint'); this.done('lost'); }
  }
  /* ---- drawing ---- */
  drawScene() {
    const pool = this.pool, t = G.time, SY = 42; // water surface y
    const sky = pool === 'dark' ? ['#18121f', '#2e2540'] : pool === 'sea' ? ['#7fc8f0', '#d9f1ff'] : ['#8fd0f0', '#e6f6ff'];
    let g = ctx.createLinearGradient(0, 0, 0, SY); g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, 116, SY);
    if (pool === 'dark' && this.o.bg === 'cave') { ctx.fillStyle = '#0e0a14'; for (let x = 0; x < 116; x += 6) { const h = 4 + Math.floor(hash(x, 3, 1) * 12); ctx.fillRect(x, 0, 6, h); ctx.fillRect(x + 2, h, 2, 3); } }
    else if (pool === 'dark') {
      for (let i = 0; i < 14; i++) { ctx.fillStyle = (Math.floor(t * 1.5) + i) % 4 ? '#e8e0ff' : '#8a80b0'; ctx.fillRect(Math.floor(hash(i, 1, 4) * 114), Math.floor(hash(i, 2, 4) * 24), 1, 1); }
      ctx.fillStyle = '#0e1a18'; for (let x = 0; x < 116; x += 7) { const h = 12 + Math.floor(hash(x, 5, 3) * 14); ctx.fillRect(x, SY - h, 7, h); ctx.fillRect(x + 2, SY - h - 3, 3, 3); }
    }
    else if (pool === 'sea') { ctx.fillStyle = '#5aa8e0'; ctx.fillRect(0, SY - 8, 116, 8); ctx.fillStyle = '#ffffff'; ctx.fillRect(14, 10, 12, 2); ctx.fillRect(18, 8, 8, 2); ctx.fillRect(70, 16, 14, 2); ctx.fillRect(74, 14, 6, 2); }
    else { ctx.fillStyle = '#4f9a4a'; for (let x = 0; x < 116; x += 8) { const h = 10 + Math.floor(hash(x, 7, 2) * 9); ctx.fillRect(x, SY - h, 8, h); } ctx.fillStyle = '#3f7a3a'; for (let x = 4; x < 116; x += 8) { const h = 6 + Math.floor(hash(x, 9, 2) * 6); ctx.fillRect(x, SY - h, 6, h); } }
    const wc = pool === 'dark' ? ['#2a3a6a', '#0c1024'] : pool === 'sea' ? ['#3f9ae0', '#123a7a'] : ['#4fb0d8', '#1a5a7a'];
    g = ctx.createLinearGradient(0, SY, 0, 140); g.addColorStop(0, wc[0]); g.addColorStop(1, wc[1]); ctx.fillStyle = g; ctx.fillRect(0, SY, 116, 140 - SY);
    if (pool !== 'dark') { ctx.save(); ctx.globalAlpha = 0.09; ctx.fillStyle = '#ffffff'; for (let i = 0; i < 4; i++) { const x = 10 + i * 28 + Math.sin(t * 0.6 + i) * 6; ctx.beginPath(); ctx.moveTo(x, SY); ctx.lineTo(x + 10, SY); ctx.lineTo(x + 26, 140); ctx.lineTo(x + 12, 140); ctx.fill(); } ctx.restore(); }
    ctx.fillStyle = pool === 'dark' ? '#3a3048' : '#d8c088'; ctx.fillRect(0, 130, 116, 10);
    ctx.fillStyle = pool === 'dark' ? '#4a4058' : '#e8d4a0'; for (let x = 0; x < 116; x += 9) ctx.fillRect(x + (x % 2), 130 - (x % 3), 7, 2);
    for (let i = 0; i < 7; i++) { const x = 6 + i * 17 + (i % 2) * 5, h = 12 + (i * 7) % 14; ctx.fillStyle = pool === 'dark' ? '#2a5a5a' : '#3f9a5a'; for (let y = 0; y < h; y += 2) ctx.fillRect(x + Math.round(Math.sin(t * 2 + y * 0.3 + i) * 1.5), 130 - y, 2, 2); }
    if (pool === 'dark') for (let i = 0; i < 5; i++) { ctx.fillStyle = '#8af6e0'; if ((Math.floor(t * 2) + i) % 3) ctx.fillRect(12 + i * 21, 60 + (i * 23) % 60, 1, 1); }
    ctx.fillStyle = 'rgba(255,255,255,.55)'; for (const b of this.bubbles) ctx.fillRect(Math.round(b.x), Math.round(b.y), 2, 2);
    // surface shimmer
    for (let x = 0; x < 116; x += 4) { ctx.fillStyle = (Math.floor(x / 4 + t * 3) % 5) ? 'rgba(255,255,255,.35)' : 'rgba(255,255,255,.8)'; ctx.fillRect(x, SY + Math.round(Math.sin(t * 2.5 + x * 0.2)), 3, 1); }
    // the rod and line
    const bx = 60, dip = this.ph === 'bite' ? 3 : this.ph === 'reel' ? 2 + Math.round(Math.sin(t * 20)) : this.nibbles.some(n => t - n < 0.25) ? 1 : 0;
    let by = SY - 2 + dip + Math.round(Math.sin(t * 2.4) * 1);
    if (this.ph === 'cast') { const k = clamp(this.t / 0.6, 0, 1); by = Math.round(lerp(8, SY - 2, k) - Math.sin(k * Math.PI) * 22); }
    const tipX = 14, tipY = 6, bxx = this.ph === 'cast' ? Math.round(lerp(tipX, bx, clamp(this.t / 0.6, 0, 1))) : bx;
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(tipX + 0.5, tipY + 0.5);
    ctx.quadraticCurveTo((tipX + bxx) / 2, this.ph === 'reel' ? tipY + 6 : by + 10, bxx + 0.5, by + 0.5); ctx.stroke();
    ctx.fillStyle = '#6a4024'; for (let i = 0; i < 16; i++) ctx.fillRect(tipX - 14 + i, tipY + 12 - Math.round(i * 0.75), 2, 2);
    if (this.glow) { ctx.fillStyle = '#ffe27a'; ctx.fillRect(tipX - 1, tipY - 1, 3, 3); }
    ctx.fillStyle = INK; ctx.fillRect(bxx - 3, by - 3, 7, 7); ctx.fillStyle = '#e8483e'; ctx.fillRect(bxx - 2, by - 2, 5, 2); ctx.fillStyle = '#ffffff'; ctx.fillRect(bxx - 2, by, 5, 2); ctx.fillRect(bxx - 2, by - 2, 1, 1);
    if (this.ph === 'wait' || this.ph === 'bite') { const r = (t * 0.9) % 1; ctx.fillStyle = `rgba(255,255,255,${0.6 - r * 0.5})`; ctx.fillRect(bxx - 4 - Math.round(r * 8), SY + 2, 9 + Math.round(r * 16), 1); }
    // the shadow under the water
    if (this.ph === 'reel' || (this.ph === 'end' && this.endR === 'lost')) {
      const fle = this.ph === 'end' ? this.t * 90 : 0, sy = 56 + this.fy * 58 + fle * 0.3, sx = bx + Math.sin(t * 1.7) * 26 + fle;
      if (this.ph === 'reel') { ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.moveTo(bxx + 0.5, by + 3); ctx.lineTo(Math.round(sx) + 0.5, Math.round(sy) + 0.5); ctx.stroke(); }
      this.drawShadow(Math.round(sx), Math.round(sy));
    } else if (this.ph === 'end' && this.endR === 'caught') {
      // the catch leaps out of the water
      const k = clamp(this.t / 0.55, 0, 1), jy = Math.round(lerp(SY + 10, 16, Math.sin(k * Math.PI / 2))), c = this.c;
      ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.moveTo(tipX + 0.5, tipY + 0.5); ctx.lineTo(bx + 0.5, jy - 6.5); ctx.stroke();
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI, r = 6 + k * 14; ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(bx + Math.cos(a) * r), Math.round(SY - Math.sin(a) * r * 0.6 * (1 - k)), 2, 2); }
      if (c.kind === 'mon') { if (c.tier >= 2) { ctx.save(); ctx.globalAlpha = 0.35 + 0.2 * Math.sin(t * 10); ctx.fillStyle = TIER_COL[c.tier]; ctx.beginPath(); ctx.arc(bx, jy + 2, 20, 0, 7); ctx.fill(); ctx.restore(); } ctx.drawImage(monSprite(c.sp, 32), bx - 16, jy - 14); }
      else { ctx.save(); ctx.translate(bx, jy); ctx.scale(2, 2); this.fishIcon(0, 0); ctx.restore(); }
    } else if (this.ph === 'wait') {
      const k = clamp(this.t / this.wait, 0, 1), sx = lerp(10, bx, k * 0.85) + Math.sin(t * 2) * 4, sy = lerp(116, 70, k);
      ctx.save(); ctx.globalAlpha = 0.35 * k; this.drawShadow(Math.round(sx), Math.round(sy)); ctx.restore();
    }
  }
  drawShadow(x, y) {
    const c = this.c;
    ctx.save(); ctx.globalAlpha *= 0.62;
    if (c.kind === 'mon') { const n = ['lumangler', 'nacrelle', 'sunkoi', 'reefclaw', 'deluglop'].includes(c.sp) ? 40 : 28, im = monSprite(c.sp, n, 'sil'); if (this.flip) { ctx.translate(x, 0); ctx.scale(-1, 1); ctx.drawImage(im, -n / 2, y - n / 2); } else ctx.drawImage(im, x - n / 2, y - n / 2); }
    else { ctx.fillStyle = '#1a1430'; ctx.fillRect(x - 7, y - 5, 14, 10); ctx.fillRect(x - 8, y - 4, 16, 8); }
    ctx.restore();
  }
  fishIcon(x, y) {
    const c = this.c, k = INK;
    if (c.kind === 'item') { ctx.fillStyle = k; ctx.fillRect(x - 6, y - 5, 12, 10); ctx.fillStyle = '#a8662a'; ctx.fillRect(x - 5, y - 4, 10, 8); ctx.fillStyle = '#d88a3a'; ctx.fillRect(x - 5, y - 4, 10, 2); ctx.fillStyle = '#f2c443'; ctx.fillRect(x - 5, y - 1, 10, 1); ctx.fillRect(x - 1, y - 2, 2, 3); return; }
    if (c.kind === 'junk') { ctx.fillStyle = k; ctx.fillRect(x - 5, y - 6, 7, 12); ctx.fillRect(x - 5, y + 1, 11, 5); ctx.fillStyle = '#7a5a3a'; ctx.fillRect(x - 4, y - 5, 5, 10); ctx.fillRect(x - 4, y + 2, 9, 3); return; }
    const col = TIER_COL[c.tier], f = this.flip ? -1 : 1, wig = Math.floor(G.time * 10) % 2;
    ctx.fillStyle = k; ctx.fillRect(x - 6, y - 4, 10, 8); ctx.fillRect(x - 7, y - 3, 12, 6);
    ctx.fillRect(f > 0 ? x + 4 : x - 8, y - 4 - wig, 4, 9 + wig * 0);
    ctx.fillStyle = col; ctx.fillRect(x - 5, y - 3, 8, 6); ctx.fillRect(x - 6, y - 2, 10, 4);
    ctx.fillRect(f > 0 ? x + 4 : x - 7, y - 3 - wig, 2, 7);
    ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(x - 4, y - 3, 5, 1);
    ctx.fillStyle = k; ctx.fillRect(f > 0 ? x - 4 : x + 2, y - 1, 2, 2);
    if (c.tier >= 2 && Math.floor(G.time * 6) % 2) { ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 9, y - 7, 1, 1); ctx.fillRect(x + 7, y + 5, 1, 1); }
  }
  drawMeter() {
    const { x, y, w, h } = FT, live = this.ph === 'reel' || this.ph === 'end';
    // wooden frame
    ctx.fillStyle = INK; ctx.fillRect(x - 5, y - 6, w + 10, h + 12); ctx.fillRect(x - 6, y - 5, w + 12, h + 10);
    ctx.fillStyle = '#9a6234'; ctx.fillRect(x - 4, y - 5, w + 8, h + 10); ctx.fillStyle = '#c8884a'; ctx.fillRect(x - 4, y - 5, w + 8, 2); ctx.fillRect(x - 4, y - 5, 2, h + 10);
    ctx.fillStyle = INK; ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#5ab8e8'); g.addColorStop(1, '#1a4a8a'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < h; i += 12) ctx.fillRect(x, y + i + Math.floor(G.time * 8) % 12, w, 1);
    // the green catch bar
    const by = y + Math.round(this.by), hot = this.inside && live;
    ctx.globalAlpha = live ? 1 : 0.45;
    ctx.fillStyle = hot ? '#7af07a' : '#46c85a'; ctx.fillRect(x + 1, by, w - 2, this.barH);
    ctx.fillStyle = hot ? '#d8ffd0' : '#9ae88a'; ctx.fillRect(x + 1, by, w - 2, 2); ctx.fillRect(x + 1, by, 2, this.barH);
    ctx.fillStyle = '#2a8a3a'; ctx.fillRect(x + 1, by + this.barH - 2, w - 2, 2);
    ctx.globalAlpha = 1;
    if (live) this.fishIcon(x + w / 2, y + Math.round(this.fy * h));
    // reel progress
    const px = x + w + 7, ph = Math.round(h * this.prog);
    ctx.fillStyle = INK; ctx.fillRect(px - 1, y - 1, 8, h + 2); ctx.fillStyle = '#3a3048'; ctx.fillRect(px, y, 6, h);
    ctx.fillStyle = this.prog > 0.66 ? '#46cf62' : this.prog > 0.33 ? '#f3c331' : '#ee6b3b'; if (live) ctx.fillRect(px, y + h - ph, 6, ph);
    ctx.fillStyle = 'rgba(255,255,255,.45)'; if (live) ctx.fillRect(px, y + h - ph, 2, ph);
    // little reel handle
    if (live && this.holding()) this.spin = (this.spin || 0) + G.dt * 16;
    const a = this.spin || 0, rx = 167, ry = y + h - 10;
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(rx, ry, 6, 0, 7); ctx.fill(); ctx.fillStyle = '#c8c0d8'; ctx.beginPath(); ctx.arc(rx, ry, 5, 0, 7); ctx.fill();
    ctx.fillStyle = '#8a82a0'; ctx.beginPath(); ctx.arc(rx, ry, 2, 0, 7); ctx.fill();
    const kx = Math.round(rx + Math.cos(a) * 6), ky = Math.round(ry + Math.sin(a) * 6);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(kx, ky); ctx.stroke(); ctx.lineWidth = 1;
    ctx.fillStyle = INK; ctx.fillRect(kx - 2, ky - 2, 4, 4); ctx.fillStyle = '#e8483e'; ctx.fillRect(kx - 1, ky - 1, 2, 2);
  }
  draw() {
    const sh = this.shake > 0 ? Math.round(Math.sin(G.time * 60) * 2) : 0;
    ctx.fillStyle = '#2a2238'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(sh, 0);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 116, 140); ctx.clip(); this.drawScene(); ctx.restore();
    ctx.fillStyle = INK; ctx.fillRect(116, 0, 2, 140);
    this.drawMeter();
    ctx.restore();
    // status box
    box(0, 140, 118, 36);
    const c = this.c, L1 = 6, L2 = 15, X = 8, Y = 148;
    let a = '', b = '', ac = INK;
    if (this.ph === 'cast') a = 'Casting...';
    else if (this.ph === 'wait') { a = 'Waiting' + '.'.repeat(1 + Math.floor(G.time * 2) % 3); b = 'B: REEL IN'; }
    else if (this.ph === 'bite') { a = Math.floor(G.time * 8) % 2 ? '! A BITE !' : ''; b = 'PRESS A NOW!'; ac = '#d8403a'; }
    else if (this.ph === 'reel') { a = c.kind === 'mon' && c.tier ? TIER_TAG[c.tier] : c.kind === 'item' ? 'TREASURE!' : this.t < 1.5 ? 'HOOKED IT!' : 'Reel it in!'; ac = c.kind === 'mon' && c.tier ? ['', '#2a8a3a', '#7a3ab8', '#b8861a'][c.tier] : INK; b = this.inside ? 'Keep it in!' : 'HOLD A: RISE'; }
    else if (this.ph === 'end') { a = { caught: 'GOT IT!', lost: 'It got away...', missed: 'Too slow...', early: 'Too soon!', cancel: 'Reeled in.' }[this.endR]; b = this.endR === 'caught' && this.perfect ? 'PERFECT!' : ''; ac = this.endR === 'caught' ? '#2a8a3a' : INK; }
    text(a, X, Y, ac); text(b, X, Y + 10, b === 'PERFECT!' ? '#b8861a' : '#6a6078');
  }
}

/* ================= going fishing ================= */
async function goFish() {
  const M = World.map, spot = fishSpot(M, World.mid, World.p.x + DIRS[World.p.dir][0]);
  await fade(1, 200);
  const g = push(new FishGame(null, { catch: rollCatch(spot), pool: spot.pool, bg: M.bg }));
  const res = await new Promise(r => { g.res = r; fade(0, 200); });
  await fade(1, 220); pop(g); await fade(0, 220);
  const c = g.c;
  if (res.r === 'cancel') return;
  if (res.r === 'early') return say('{P} reeled in too soon! The fish swam off.|Wait for the bobber to dip, then press A.');
  if (res.r === 'missed') return say('The bobber dipped, but {P} was too slow!|Press A as soon as you see "! A BITE !"');
  if (res.r === 'lost') return say(pick(['Argh! It slipped off the hook...', 'The line went slack. It got away...', 'Snap! It wriggled free...']) + '|Keep the fish inside the green bar to reel it in.');
  const F = fishLog(); F.n++;
  if (c.kind === 'junk') {
    await say(`{P} fished up ${c.what}...`);
    if (Math.random() < 0.35) { const n = irnd(5, 30); S.coins += n; Snd.sfx('buy'); await say(`Oh! There were ${n} coins hidden inside!`); }
    else await say('{P} tossed it back.');
  } else if (c.kind === 'item') {
    await say(`{P} fished up a soggy treasure chest!` + (res.perfect ? '|PERFECT CATCH! There is extra loot inside!' : ''));
    await give(c.item, c.qty * (res.perfect ? 2 : 1));
  } else {
    F.log[c.sp] = (F.log[c.sp] || 0) + 1;
    const m = mkMon(c.sp, c.lvl);
    if (res.perfect) m.hp = Math.max(1, Math.ceil(m.mhp * 0.5));
    if (c.tier === 3) await say('The water is glowing gold...!');
    await fight({ wild: m, bg: World.map.bg || 'shore', intro: res.perfect ? `PERFECT CATCH! The wild ${mname(m)} is worn out from the struggle!` : `{P} hooked a wild ${mname(m)}!` });
  }
  if (F.n === 10 && !fl('glowrod')) await say("That's 10 catches! The angler on the Rillmouth pier would love to hear about it.");
  saveGame();
}
async function fishHere() {
  const id = World.mid, M = World.map;
  if (!hasRod()) {
    if (id === 'rillmouth') return say('Fish are splashing out past the pier!|If only {P} had a fishing rod...');
    return say('The water is crystal clear. Tiny fish dart between the reeds.');
  }
  const tx = World.p.x + DIRS[World.p.dir][0], nf = typeof NO_FISH[id] === 'function' ? NO_FISH[id](tx) : NO_FISH[id];
  if (M.indoor || nf) return say(nf || 'This is no place to fish.');
  if (!S.party.some(m => m.hp > 0)) return say('Your wildlings are too tired to deal with anything that bites. Rest up first!');
  const r = await ask(`Cast your ${fl('glowrod') ? 'Glow Rod' : 'Old Rod'} here?`, ['YES', 'NO']);
  if (r === 0) await goFish();
}

/* ================= the old angler on the Rillmouth pier ================= */
Object.assign(LOOKS, { angler: npcLook('#d8d4dc', '#a8a2b4', 'c', { top: 'jacket_moss', bottom: 'pants_cargo', hat: 'beanie_mustard' }) });
async function anglerTalk() {
  const F = fishLog();
  if (!hasRod()) {
    await say("ANGLER: Ahoy there! Ever tried fishing?|Some wildlings never leave the water. You'll only ever meet them on the end of a line!|Here, I've got a spare. Take it!");
    setf('rod'); Snd.jingle('item'); await say('{P} received the OLD ROD!');
    await say("ANGLER: Face any water and press A to cast. When the bobber dips and you see '! A BITE !', press A quick!|Then HOLD A to lift the green bar, and let go to let it sink.|Keep the fish inside the bar and your reel fills up. If it fills, you've landed it!");
    return say("ANGLER: Watch the fish's color. Green is uncommon, purple is RARE...|And gold? Gold means a SUNKOI. I've only ever seen one.");
  }
  if (!fl('glowrod')) {
    if (F.n >= 10) {
      await say(`ANGLER: ${F.n} catches already? You've got the touch, kid!|You've earned this. My old GLOW ROD!`);
      setf('glowrod'); Snd.jingle('item'); await say('{P} received the GLOW ROD!');
      return say("ANGLER: Its lamp-lure draws in RARE wildlings, and its green bar is bigger and easier to steer.|Oh, and land a catch without ever letting it slip, and that's a PERFECT catch. They tire out fast after one of those!");
    }
    return say(`ANGLER: You've landed ${F.n} so far. Bring that up to 10 and I'll give you something special.|Tip: Pearlets hide in the deep. They love to sink to the bottom of the bar!`);
  }
  return say(pick([
    "ANGLER: Lumanglers lurk where it's dark. Try the pools in the deep woods and caves.",
    "ANGLER: Treasure chests turn up now and then. Folks drop all sorts off the pier!",
    `ANGLER: ${F.n} catches! At this rate you'll be the one teaching me.`,
    "ANGLER: A PERFECT catch tires a wildling out. It's the best time to toss a Lantern!",
    "ANGLER: Sunkoi... the gold one. They say it bites anywhere, if your luck is good."]));
}
MAPS.rillmouth.npcs.push({ id: 'angler', look: 'angler', x: 22, y: 5, dir: 'right', talk: () => anglerTalk() });
