'use strict';
/* ================= Hearthmane: the heart of the First Flame ================= */
// The first flame ever lit in a lantern burned so bright that it woke up. The Summit Hall was built around it so it
// could sleep, and every Lightbearer since has kept watch over that sleep. It wakes for a light brighter than its own.

Object.assign(MV, {
  firstflame: { n: 'First Flame', t: 'ember', p: 100, a: 100, pp: 5, me: ['atk', 1] },
  lanterncage: { n: 'Lantern Cage', t: 'iron', p: 80, a: 100, pp: 10, foe: ['spd', -1] }
});
SPECIES.hearthmane = {
  n: 'Hearthmane', t: 'ember', t2: 'iron', b: [110, 120, 110, 95], cr: 6, xp: 330,
  learn: [[1, 'cinder'], [1, 'rivet'], [1, 'howl'], [24, 'flamelash'], [32, 'ironbash'], [40, 'ironclad'], [48, 'quake'], [54, 'anvildrop'], [60, 'lanterncage'], [64, 'firstflame']],
  d: 'The first flame ever lit in a lantern burned so bright that it woke up. It sleeps in the Summit Hall\'s tower, and wakes only for a light brighter than its own.',
  draw(p) {
    const Fu = '#e8a84a', Fu2 = '#c88a34', Ru = '#f8e6bc', Ir = '#4e4e6e', Ir2 = '#2c2c46', Rv = '#d8d8f0', F1 = '#ff6a24', F2 = '#ffb43a', F3 = '#fff0b0', Mz = '#f6e2b8', Ey = '#ffcc3a', Nz = '#3a2230';
    // a tail curling up behind, a flame for its tuft
    p.f(U(K(37, 42, 43.5, 38, 1.6, 1.3), K(43.5, 38, 44.5, 31, 1.3, 1.1)), Fu2, { k: 1.2 });
    p.f(Pg([[44.6, 33], [47.6, 27.5], [46.2, 24.5], [45.2, 27], [43.6, 22.5], [42, 27.5], [41.6, 31.5]]), F1, { k: 1 }); p.f(E(44.6, 29, 1.2, 2), F3, { flat: true, line: false });
    // haunches tucked under, then the chest with a cream ruff
    p.f(E(15.5, 40, 5.4, 5.4), Fu2, { k: 1.8 }); p.f(E(32.5, 40, 5.4, 5.4), Fu2, { k: 1.8 });
    p.f(E(24, 35, 8.2, 8.4), Fu, { k: 2 });
    p.f(Pg([[18, 29], [30, 29], [28.5, 35], [26, 39], [24, 37.5], [22, 39], [19.5, 35]]), Ru, { k: 1.2 });
    // front legs bound in iron bracers, iron-shod paws
    for (const s of [1, -1]) {
      const X = x => 24 + (x - 24) * s;
      p.f(K(X(19.6), 35, X(19.4), 44, 2.8, 2.5), Fu, { k: 1.6 });
      p.f(Ix(K(X(19.6), 35, X(19.4), 44, 2.8, 2.5), Rc(0, 38.6, 48, 2.2)), Ir, { k: 1 });
      p.f(E(X(19.2), 45.2, 3.6, 2.2), Ir, { k: 1.4 }); p.dot(X(19.2), 44.6, Rv);
      for (const d of [-1.8, 0, 1.8]) p.dot(X(19.2 + d), 46.8, Ir2);
    }
    // the lantern mane: the First Flame behind its face, held in by iron bars and rings
    const cage = Pg([[19, 2.5], [29, 2.5], [35, 6], [39, 12], [40, 19], [38, 25], [33, 29.5], [15, 29.5], [10, 25], [8, 19], [9, 12], [13, 6]]);
    p.f(cage, F1, { k: 2 });
    p.f(Ix(cage, E(24, 17, 13.6, 12.6)), F2, { flat: true, line: false });
    p.f(Ix(cage, E(24, 16.5, 10, 9.6)), F3, { flat: true, line: false });
    for (const [x, y] of [[11.5, 8.5], [36.5, 8.5], [8.4, 16], [39.6, 16]]) p.f(Pg([[x - 1.6, y + 1.5], [x, y - 3.2], [x + 1.6, y + 1.5]]), F2, { flat: true });
    for (const f of [-0.92, -0.62, -0.3, 0.3, 0.62, 0.92]) {
      const pts = [[24 + f * 5, 2.8], [24 + f * 11.5, 6.4], [24 + f * 15.2, 12.5], [24 + f * 16, 19], [24 + f * 14, 25], [24 + f * 9, 29.2]];
      for (let i = 0; i < pts.length - 1; i++) p.f(K(...pts[i], ...pts[i + 1], 0.75, 0.75), Ir, { flat: true });
    }
    p.f(Rc(17, 0.8, 14, 3), Ir, { k: 1.2 }); p.f(Rc(13.5, 28, 21, 2.6), Ir, { k: 1.2 });
    for (const x of [18.5, 24, 29.5]) p.dot(x, 2.2, Rv);
    for (const x of [15.5, 20, 24, 28, 32.5]) p.dot(x, 29.2, Rv);
    p.f(Df(E(24, -1, 3, 2.4), E(24, -1, 1.7, 1.3)), Ir, { k: 1 });
    // the face, framed by the flame
    p.f(E(17.8, 10.6, 2.2, 2.6), Fu, { k: 1.2 }); p.f(E(30.2, 10.6, 2.2, 2.6), Fu, { k: 1.2 });
    p.f(E(17.8, 11, 1.1, 1.4), F1, { flat: true, line: false }); p.f(E(30.2, 11, 1.1, 1.4), F1, { flat: true, line: false });
    p.f(E(24, 17, 7.6, 7.2), Fu, { k: 1.8 });
    p.f(U(E(24, 21.4, 4.6, 3.3), E(24, 24.2, 2.6, 1.6)), Mz, { k: 1.2 });
    p.f(Pg([[22.1, 19], [25.9, 19], [24, 21]]), Nz, { flat: true });
    line48(p, [[24, 21], [24, 22.6]], Nz, 0.04); line48(p, [[24, 22.6], [22.4, 23.4]], Nz, 0.04); line48(p, [[24, 22.6], [25.6, 23.4]], Nz, 0.04);
    p.eye(20.7, 16.2, { w: 3, h: 3, iris: Ey }); p.eye(27.3, 16.2, { w: 3, h: 3, iris: Ey });
    line48(p, [[18.6, 14], [22.4, 14.6]], Fu2, 0.04); line48(p, [[29.4, 14], [25.6, 14.6]], Fu2, 0.04);
  }
};
DEX.push('hearthmane');
if (typeof NO_BREED !== 'undefined') NO_BREED.add('hearthmane');

/* ---------- its signature moves ---------- */
Object.assign(SIG_FX, {
  // the First Flame: its mane blazes, then a lion's head of fire roars across the field
  async firstflame(b, side, from, to) {
    Snd.sfx('ember'); tones([[110, 0, 0.9, 0.5], [165, 0.05, 0.8, 0.6], [220, 0.4, 0.6, 1.4]], 'sawtooth', 0.06);
    await fxOverlay(b, 1100, t => {
      // the mane flares
      const g = Math.min(1, t * 3), r = 10 + g * 16;
      ctx.fillStyle = `rgba(255,120,40,${(0.35 * (1 - t)).toFixed(2)})`; ctx.beginPath(); ctx.arc(from[0], from[1] - 10, r, 0, 7); ctx.fill();
      // a great head of flame rushes from it to the target
      const u = Math.max(0, Math.min(1, (t - 0.25) / 0.5)), x = from[0] + (to[0] - from[0]) * u, y = from[1] - 10 + (to[1] - from[1] + 10) * u, s = 8 + u * 10;
      if (t > 0.25 && t < 0.9) {
        for (let i = 0; i < 10; i++) { const k = i / 10; ctx.fillStyle = ['#ff6a24', '#ffb43a', '#fff0b0'][i % 3]; ctx.fillRect(Math.round(x - (to[0] - from[0]) * 0.08 * k * 3 + Math.sin(t * 30 + i) * 2), Math.round(y - (to[1] - from[1]) * 0.08 * k * 3 + Math.cos(t * 26 + i) * 2), 3, 3); }
        ctx.fillStyle = '#ff6a24'; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill();
        ctx.fillStyle = '#ffb43a'; ctx.beginPath(); ctx.arc(x, y, s * 0.72, 0, 7); ctx.fill();
        // mane points and a pair of blazing eyes
        for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + t * 4; ctx.fillStyle = '#ff6a24'; ctx.fillRect(Math.round(x + Math.cos(a) * s * 1.2) - 1, Math.round(y + Math.sin(a) * s * 1.2) - 1, 3, 3); }
        ctx.fillStyle = '#fff0b0'; ctx.fillRect(Math.round(x - s * 0.4), Math.round(y - 2), 3, 2); ctx.fillRect(Math.round(x + s * 0.4) - 2, Math.round(y - 2), 3, 2);
      }
      if (t > 0.75) { const k = (t - 0.75) / 0.25; ctx.fillStyle = `rgba(255,200,120,${(0.6 * (1 - k)).toFixed(2)})`; ctx.fillRect(0, 0, W, H); }
    });
    b.flash = { c: '#ffd080', t: G.time }; b.shake = 0.6; Snd.sfx('super');
    b.burst(to, ['#ff6a24', '#ffb43a', '#fff0b0', '#ffffff'], 28, 90);
    await wait(200);
  },
  // Lantern Cage: iron bars slam down around the target, one after another
  async lanterncage(b, side, from, to) {
    const n = 6;
    for (let i = 0; i < n; i++) tones([[1046 + i * 90, i * 0.09, 0.12, 0.8], [523, i * 0.09, 0.08]], 'square', 0.04);
    await fxOverlay(b, 900, t => {
      const cx = to[0], cy = to[1] - 6;
      for (let i = 0; i < n; i++) {
        const u = Math.max(0, Math.min(1, t * 2.2 - i * 0.12)), x = Math.round(cx - 20 + i * 8), top = cy - 22, y = Math.round(top - 60 * (1 - u * u));
        if (u <= 0) continue;
        R(ctx, x - 1, y, 3, 40, '#2c2c46'); R(ctx, x, y, 1, 40, '#8a8aa8');
      }
      if (t > 0.5) { R(ctx, cx - 24, cy - 24, 49, 3, '#2c2c46'); R(ctx, cx - 24, cy - 23, 49, 1, '#8a8aa8'); R(ctx, cx - 24, cy + 16, 49, 3, '#2c2c46'); R(ctx, cx - 24, cy + 17, 49, 1, '#8a8aa8');
        ctx.fillStyle = `rgba(255,180,80,${(0.25 * Math.sin(t * 20) + 0.25).toFixed(2)})`; ctx.fillRect(cx - 4, cy - 30, 9, 6); }
    });
    b.shake = 0.5; Snd.sfx('hit');
    b.burst(to, ['#8a8aa8', '#d8d8f0', '#ffb43a'], 14, 60);
  }
});

/* ---------- its battle theme ---------- */
Object.assign(SONGS, {
  hearth: { bpm: 176, ch: [
    { v: 0.05, s: 'E5 . B5 . E6 . D6 . | C6 . B5 . A5 . B5 . | G5 . B5 . E6 . G6 . | F#6 . . . B5 . . . | E6 . D6 . B5 . G5 . | A5 . C6 . E6 . A6 . | G6 F#6 E6 D6 C6 B5 A5 G5 | F#5 . . . B5 . E6 .' },
    { w: 'triangle', v: 0.17, s: 'E2 E3 E2 E3 E2 E3 E2 E3 | C2 C3 C2 C3 C2 C3 C2 C3 | G1 G2 G1 G2 G1 G2 G1 G2 | B1 B2 B1 B2 B1 B2 B1 B2 | E2 E3 E2 E3 E2 E3 E2 E3 | A1 A2 A1 A2 A1 A2 A1 A2 | C2 C3 C2 C3 D2 D3 D2 D3 | B1 B2 B1 B2 B1 B2 B1 B2' },
    { w: 'sine', v: 0.03, s: 'B6 - - - G6 - - - | E6 - - - G6 - - - | B6 - - - G6 - - - | D#7 - - - B6 - - - | B6 - - - G6 - - - | C7 - - - A6 - - - | E7 - - - F#6 - - - | D#7 - - - B6 - - -' }] }
});

/* ---------- where it fights: the Lightbearer's floor, with the great lantern burst open ---------- */
{
  const bg0 = battleBg;
  battleBg = function (kind) {
    if (kind !== 'hearth') return bg0(kind);
    if (BGC[kind]) return BGC[kind];
    const c = mk(W, H), x = c2d(c);
    x.drawImage(bg0('light'), 0, 0);
    x.fillStyle = 'rgba(200,50,20,.28)'; x.fillRect(0, 0, W, 76);
    // the great lantern hangs empty, its door blown open
    x.fillStyle = '#231a2b'; x.fillRect(72, 14, 32, 40); x.fillStyle = '#3a2420'; x.fillRect(74, 16, 28, 36);
    x.fillStyle = '#e8c050'; for (const bx of [73, 80, 87, 94, 101]) x.fillRect(bx, 15, 2, 38);
    x.fillStyle = '#231a2b'; x.fillRect(104, 18, 14, 3); x.fillRect(116, 18, 3, 30); x.fillStyle = '#e8c050'; x.fillRect(105, 19, 12, 1); x.fillRect(117, 21, 1, 26);
    for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? '#ff9a2a' : '#ffd25a'; x.fillRect(76 + Math.floor(hash(i, 1, 61) * 24), 20 + Math.floor(hash(i, 2, 61) * 30), 1, 1); }
    // fire running along the foot of every wall
    for (let i = 0; i < W; i += 4) {
      const h = 5 + Math.floor(hash(i, 3, 61) * 9);
      x.fillStyle = '#c8302a'; x.fillRect(i, 76 - h, 4, h);
      x.fillStyle = '#ff8a2a'; x.fillRect(i + 1, 76 - h + 2, 2, h - 2);
      if (h > 9) { x.fillStyle = '#ffe27a'; x.fillRect(i + 1, 76 - h + 5, 2, 3); }
    }
    for (let i = 0; i < 30; i++) { x.fillStyle = i % 3 ? '#ffb43a' : '#fff0b0'; x.fillRect(Math.floor(hash(i, 4, 61) * W), Math.floor(hash(i, 5, 61) * 60), 1, 1); }
    // scorch marks across the gold carpet
    for (let i = 0; i < 14; i++) { x.fillStyle = 'rgba(60,20,10,.35)'; x.fillRect(66 + Math.floor(hash(i, 6, 61) * 40), 80 + Math.floor(hash(i, 7, 61) * 90), 6, 2); }
    const pc = ['#d8a068', '#ffe0a8', '#8a4a2a'];
    platC(x, 136, 66, 34, 8, pc); platC(x, 48, 132, 46, 10, pc);
    return (BGC[kind] = c);
  };
}

/* ---------- drawing it out in the world: a big sprite in a halo of fire, sparks rising ---------- */
function drawHearth(c, X, Y, e) {
  const t = G.time, z = 64, drop = e.drop || 0, cx = X + 8, base = Y + 12 - drop, a = e.alpha == null ? 1 : e.alpha;
  if (a <= 0) return;
  c.globalAlpha = a;
  // a halo of firelight behind it
  const pulse = 0.22 + Math.sin(t * 5) * 0.05 + (e.flare || 0) * 0.4;
  c.fillStyle = `rgba(255,140,50,${pulse.toFixed(2)})`; c.beginPath(); c.arc(cx, base - 30, 30 + (e.flare || 0) * 10, 0, 7); c.fill();
  c.fillStyle = `rgba(255,210,120,${(pulse * 0.8).toFixed(2)})`; c.beginPath(); c.arc(cx, base - 34, 18, 0, 7); c.fill();
  if (!drop) { c.fillStyle = 'rgba(20,10,40,.32)'; c.fillRect(cx - 20, base, 40, 3); c.fillRect(cx - 14, base - 1, 28, 5); }
  const bob = drop ? 0 : Math.round(Math.sin(t * 2.4) * 1);
  c.drawImage(monSprite('hearthmane', z), Math.round(cx - z / 2), Math.round(base - z + 2 + bob));
  // sparks climbing out of its mane
  for (let i = 0; i < 10; i++) {
    const k = (t * (0.5 + hash(i, 1, 63) * 0.5) + hash(i, 2, 63)) % 1, sx = Math.round(cx - 22 + hash(i, 3, 63) * 44 + Math.sin(t * 3 + i) * 3), sy = Math.round(base - 40 - k * 40);
    c.fillStyle = k < 0.5 ? '#ffd25a' : '#ff8a2a'; c.fillRect(sx, sy, 1, k < 0.3 ? 2 : 1);
  }
  c.globalAlpha = 1;
}
// shake the whole screen for a moment (out in the world there is no camera shake of its own)
function screenShake(ms, amp) {
  const t0 = G.time, d = ms / 1000, prev = G.post;
  G.post = c => {
    if (prev) prev(c);
    const k = (G.time - t0) / d; if (k >= 1) return;
    const a = amp * (1 - k), dx = Math.round((hash(Math.floor(G.time * 40), 1, 3) - 0.5) * 2 * a), dy = Math.round((hash(Math.floor(G.time * 40), 2, 3) - 0.5) * 2 * a * 0.6);
    if (dx || dy) { c.drawImage(c.canvas, dx, dy); }
  };
  return wait(ms).then(() => { G.post = prev; });
}
const roar = (v = 0.08) => { tones([[82, 0, 1.3, 0.55], [123, 0.02, 1.2, 0.6], [62, 0.1, 1.4, 0.7]], 'sawtooth', v); Snd.sfx('dragon'); };

/* ---------- the cutscene: the First Flame wakes up ---------- */
class HearthWake {
  constructor() { this.t0 = G.time; this.grow = 0; this.bars = 0; this.sil = 0; this.eyes = 0; this.ring = 0; this.reveal = 0; this.leap = 0; this.shake = 0; this.flash = 0; this.red = 0; this.embers = []; }
  get opaque() { return true; }
  draw() {
    const t = G.time - this.t0, dt = G.dt || 0.016, c = ctx;
    const sh = this.shake > 0 ? (hash(Math.floor(G.time * 30), 1, 5) - 0.5) * 6 * this.shake : 0;
    c.save(); c.translate(Math.round(sh), Math.round(sh * 0.4)); c.imageSmoothingEnabled = false;
    // dawn over the sea of clouds, burning redder as the Flame wakes
    const top = ['#3a2a6a', '#6a3a7a', '#c8587a', '#f08a5a', '#ffc070', '#ffe2a0'], hot = ['#3a0a1a', '#7a1a1a', '#c8381a', '#f0601a', '#ff9a3a', '#ffd070'];
    for (let i = 0; i < 6; i++) { c.fillStyle = lerpHex(top[i], hot[i], this.red); c.fillRect(0, i * 20, W, 20); }
    c.fillStyle = lerpHex('#ffe2a0', '#ffd070', this.red); c.fillRect(0, 120, W, 56);
    for (let i = 0; i < 16; i++) { c.fillStyle = `rgba(255,243,208,${(0.7 * (1 - this.red)).toFixed(2)})`; c.fillRect(Math.floor(hash(i, 2, 71) * W), Math.floor(hash(i, 3, 71) * 50), 1, 1); }
    // clouds drifting below the summit
    for (const [y, col, sp] of [[122, '#f4c8b0', 4], [134, '#fce0cc', 7], [150, '#fff0e0', 11]]) {
      c.fillStyle = lerpHex(col, '#ffb080', this.red * 0.6);
      for (let i = -1; i < 9; i++) { const x = ((i * 26 + t * sp) % 234) - 30; c.beginPath(); c.arc(x, y, 16, Math.PI, 0); c.fill(); c.fillRect(x - 16, y, 32, 40); }
    }
    // the Summit Hall's tower, rising out of the clouds
    const k = '#2a1f2a', tx = 73, tw = 30, ty = 92;
    R(c, tx - 1, ty, tw + 2, H - ty, k); R(c, tx, ty + 1, tw, H - ty, '#c8c0b4');
    for (let r = 0, yy = ty + 6; yy < H; yy += 6, r++) { R(c, tx, yy, tw, 1, '#a69e92'); for (let xx = tx + 3 + (r % 2) * 5; xx < tx + tw; xx += 10) R(c, xx, yy, 1, 6, '#a69e92'); }
    R(c, tx, ty + 1, 3, H - ty, '#ddd6cc'); R(c, tx + tw - 3, ty + 1, 3, H - ty, '#a69e92');
    R(c, 82, ty + 14, 12, 20, k); R(c, 83, ty + 15, 10, 18, this.grow > 0.3 ? '#ffe27a' : '#ffb84a'); R(c, 87, ty + 15, 2, 18, '#e8803a');
    R(c, tx - 4, ty - 4, tw + 8, 6, k); R(c, tx - 3, ty - 3, tw + 6, 4, '#e8c050'); R(c, tx - 3, ty - 3, tw + 6, 1, '#fff0a0');
    R(c, 79, ty - 16, 18, 13, k); R(c, 80, ty - 15, 16, 12, '#8a6a3a'); R(c, 82, ty - 14, 12, 10, '#ffcf5a'); R(c, 84, ty - 12, 8, 7, '#fff2b0');
    R(c, 78, ty - 19, 20, 4, k); R(c, 79, ty - 18, 18, 2, '#e8c050');
    R(c, 155, 150, 21, 26, '#6a3a3a'); R(c, 0, 156, 30, 20, '#6a3a3a'); R(c, 0, 155, 30, 1, '#e8c050'); R(c, 155, 149, 21, 1, '#e8c050');
    // the First Flame: a little flame, then a pillar, then a great blaze
    const gk = this.leap > 0.15 ? this.grow * (1 - Math.min(1, (this.leap - 0.15) * 3) * 0.55) : this.grow;
    const fy = ty - 20, fh = 12 + gk * 54, fw = 8 + gk * 34, fc = 88, mid = fy - fh * 0.55;
    // firelight thrown across the sky
    if (gk > 0.05) { const gr = c.createRadialGradient(fc, mid, 4, fc, mid, 30 + gk * 60); gr.addColorStop(0, `rgba(255,220,140,${(0.55 * gk).toFixed(2)})`); gr.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = gr; c.fillRect(0, 0, W, H); }
    {
      for (let i = 0; i < 3; i++) {
        const s = 1 - i * 0.28, col = ['#ff6a24', '#ffb43a', '#fff0b0'][i];
        c.fillStyle = col; c.beginPath();
        c.moveTo(fc - fw * 0.5 * s, fy);
        for (let j = 0; j <= 12; j++) { const u = j / 12, a = Math.PI * u, wob = Math.sin(t * 9 + j * 1.7 + i) * 2.5 * (0.4 + this.grow); c.lineTo(fc - Math.cos(a) * fw * 0.5 * s + wob, fy - Math.sin(a) * fh * s * (0.7 + 0.3 * Math.abs(Math.sin(u * 9 + t * 6))) ); }
        c.closePath(); c.fill();
      }
      // a dark shape inside the fire, and two eyes that open
      if (this.sil > 0 && this.leap < 0.15) {
        c.globalAlpha = this.sil * (1 - this.reveal); c.drawImage(monSprite('hearthmane', 48, 'sil'), fc - 24, Math.round(mid - 26)); c.globalAlpha = 1;
        if (this.reveal > 0) { c.globalAlpha = this.reveal; c.drawImage(monSprite('hearthmane', 48), fc - 24, Math.round(mid - 26)); c.globalAlpha = 1; }
        if (this.eyes > 0 && this.reveal < 1) { const ey = Math.round(mid - 26 + 16), w = Math.max(1, Math.round(3 * this.eyes)); R(c, fc - 4 - 1, ey - Math.floor(w / 2), 3, w, '#fff6a0'); R(c, fc + 3 - 1, ey - Math.floor(w / 2), 3, w, '#fff6a0'); }
      }
      // the iron cage forming around it, bar by bar
      for (let i = 0; i < 6; i++) {
        if (this.bars <= i || this.leap >= 0.15) break;
        const side = i % 2 ? 1 : -1, n = Math.floor(i / 2), rx = (fw * 0.5 + 3) * (1 - n * 0.28), ap = Math.min(1, this.bars - i);
        c.strokeStyle = '#4e4e6e'; c.lineWidth = 2; c.beginPath();
        for (let j = 0; j <= 10 * ap; j++) { const u = j / 10, yy = fy - u * fh * 0.92, xx = fc + side * rx * Math.sin(Math.PI * (0.15 + u * 0.7)); j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
        c.stroke();
      }
      if (this.bars >= 6 && this.leap < 0.15) { R(c, fc - fw * 0.3, fy - fh * 0.94, fw * 0.6, 3, '#4e4e6e'); R(c, fc - fw * 0.45, fy - 2, fw * 0.9, 3, '#4e4e6e'); }
    }
    // embers streaming up into the sky
    const want = 10 + Math.floor(this.grow * 50);
    while (this.embers.length < want) this.embers.push({ x: fc + (Math.random() - 0.5) * fw, y: fy - Math.random() * fh, v: 20 + Math.random() * 50 });
    for (const m of this.embers) { m.y -= m.v * dt; m.x += Math.sin(m.y * 0.1) * 0.3; if (m.y < -4) { m.y = fy - Math.random() * 10; m.x = fc + (Math.random() - 0.5) * fw; } c.fillStyle = m.v > 50 ? '#fff0b0' : '#ffb43a'; c.fillRect(Math.round(m.x), Math.round(m.y), 1, m.v > 45 ? 2 : 1); }
    // the roar: a ring of heat rolling out across the clouds
    if (this.ring > 0 && this.ring < 1) {
      const r = this.ring * 150; c.strokeStyle = `rgba(255,230,160,${(1 - this.ring).toFixed(2)})`; c.lineWidth = 4 * (1 - this.ring) + 1;
      c.beginPath(); c.ellipse(fc, mid, r, r * 0.6, 0, 0, 7); c.stroke();
    }
    // the leap: up out of the flame, then down, straight at you
    if (this.leap > 0) {
      const u = this.leap, s = u < 0.4 ? 1 : 1 + (u - 0.4) / 0.6 * 4.5, y = u < 0.4 ? mid - 26 - u / 0.4 * 30 : mid - 56 + (u - 0.4) / 0.6 * 150, z = 48 * s;
      c.drawImage(monSprite('hearthmane', 48), Math.round(fc - z / 2), Math.round(y - z * 0.3), Math.round(z), Math.round(z));
      if (u < 0.4) { c.fillStyle = 'rgba(255,200,120,.35)'; c.beginPath(); c.arc(fc, y + 20, 30, 0, 7); c.fill(); }
    }
    c.restore();
    if (this.red > 0) { c.fillStyle = `rgba(255,80,20,${(0.12 * this.red).toFixed(2)})`; c.fillRect(0, 0, W, H); }
    // letterbox bars, like a film
    R(c, 0, 0, W, 14, '#0c0810'); R(c, 0, H - 14, W, 14, '#0c0810');
    if (this.flash > 0) { c.globalAlpha = Math.min(1, this.flash); c.fillStyle = '#fff4d8'; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
  }
}
async function hearthWakeScene() {
  await fade(1, 260, '#fff0d0');
  const s = push(new HearthWake());
  await fade(0, 600); G.fade.c = '#000';
  await wait(700);
  // the Flame swells into a pillar of fire
  s.shake = 0.35; tones([[55, 0, 2.2, 0.4], [82, 0.3, 1.9, 0.5]], 'sawtooth', 0.05);
  await tween(1700, t => { s.grow = t * t * (3 - 2 * t); s.red = t * 0.7; s.shake = 0.35 + t * 0.4; });
  s.shake = 0.25;
  // iron bars draw themselves around the blaze
  for (let i = 0; i < 6; i++) { tones([[1318 - i * 60, 0, 0.18, 0.9], [659, 0, 0.12]], 'square', 0.05); await tween(170, t => s.bars = i + t); }
  s.bars = 6; await wait(250);
  // something is inside it... and it opens its eyes
  await tween(700, t => s.sil = t);
  tones([[220, 0, 0.6, 1.5], [330, 0.05, 0.5, 1.5]], 'sine', 0.08);
  await tween(380, t => s.eyes = t);
  await wait(500);
  // ROAR
  roar(0.09); s.flash = 0.8; s.shake = 1.4;
  await tween(1000, t => { s.ring = t; s.reveal = Math.min(1, t * 2); s.flash = Math.max(0, 0.8 - t * 2.4); s.red = 0.7 + t * 0.3; s.shake = 1.4 * (1 - t) + 0.2; });
  await wait(300);
  // it leaps
  Snd.sfx('gust'); s.shake = 0.3;
  await tween(1100, t => { s.leap = t; if (t > 0.85) s.flash = (t - 0.85) / 0.15; });
  s.flash = 1;
  return s;
}

/* ---------- the story: it interrupts the Lightbearer ---------- */
async function hearthWake(n) {
  const p = World.p, first = !fl('ch5');
  p.moving = false;
  setf('hearth_met'); saveGame();
  // the floor shakes; every brazier in the chamber flares
  Snd.stop();
  tones([[49, 0, 1.6, 0.5], [73, 0.1, 1.4, 0.6]], 'sawtooth', 0.06);
  const flick = (async () => { for (let i = 0; i < 8; i++) { World.tint = i % 2 ? 'rgba(255,120,40,.22)' : 'rgba(255,200,120,.10)'; await wait(140); } World.tint = null; })();
  await screenShake(1200, 3); await flick;
  if (n) { faceTo(n, { x: n.x, y: n.y - 1 }); await emote(n, '!'); }
  await say(first ? "ALDRA: ...The First Flame? It has never burned like this. Not once in thirty years!" : "ALDRA: The First Flame...! {P}, it's happening again. It's never been this wild!");
  await screenShake(700, 4);
  // up in the tower, the Flame wakes
  const s = await hearthWakeScene();
  // ...and comes down through the roof of the chamber
  p.x = 5; p.y = 5; p.dir = 'up'; p.mv = null;
  if (n) { n.x = 3; n.y = 5; n.dir = 'up'; n.mv = null; }
  const h = spawn({ id: 'hearthL', x: 5, y: 3, px: 8, dir: 'down', paintE: drawHearth });
  h.drop = 220; h.flare = 1;
  G.fade.c = '#fff4d8'; G.fade.a = 1; pop(s);
  await fade(0, 400); G.fade.c = '#000';
  Snd.sfx('gust');
  await tween(420, t => h.drop = 220 * (1 - t * t));
  h.drop = 0; Snd.sfx('stone'); tones([[60, 0, 0.6, 0.5]], 'sawtooth', 0.08);
  await screenShake(600, 5);
  await tween(500, t => h.flare = 1 - t);
  await wait(300);
  roar(0.07); h.flare = 1;
  const flare = tween(900, t => h.flare = 1 - t);
  await screenShake(900, 4); await flare;
  if (n) n.dir = 'right';
  await say("Out of the heart of the First Flame stepped a great beast, its mane an iron lantern with the fire still roaring inside!");
  await say(first
    ? "ALDRA: The old songs were true...|They say the first flame ever lit in a lantern burned so bright that it woke up. That the Summit Hall was built so it could sleep.|Every Lightbearer has kept watch over that sleep. I thought it was a story we told children on the climb."
    : "ALDRA: The old songs were true...|They say the first flame ever lit in a lantern burned so bright that it woke up, and the Summit Hall was built so it could sleep.|That's why it's been so restless. It's been waiting for your light to come back.");
  await say("ALDRA: HEARTHMANE. The heart of the First Flame.|It has slept for longer than the valley has had a name... and it woke up for you, {P}.");
  if (n) { faceTo(n, p); faceTo(p, n); }
  await say("ALDRA: Our battle took everything your wildlings had. Here, let the Flame mend them.");
  await healAll();
  await say("Your wildlings are bathed in warm firelight. They are back to full strength!");
  if (n) n.dir = 'right';
  p.dir = 'up';
  await say("ALDRA: It doesn't want a Lightbearer, {P}. It wants to see your light for itself.|Show it.");
  await say("Hearthmane's eyes burn like two small suns. It has made up its mind. There's no turning back!");
  const lv = first ? 65 : 70;
  const r = await fight({ wild: mkMon('hearthmane', lv), bg: 'hearth', music: 'hearth', intro: 'Hearthmane leapt down from the First Flame!', noRun: true, canLose: true });
  World.p.dir = 'up';
  if (r === 'caught') {
    setf('hearth_caught'); hide('hearthL'); saveGame();
    await say("The lantern blazes in your hands, warm as a sunrise. The heart of the First Flame has chosen you.");
    if (n) { faceTo(n, World.p); await say("ALDRA: Thirty years I kept watch over its sleep... and it chose you in a single morning.|Ha! Ivy will never believe me."); }
  } else {
    setf('hearth_rest'); saveGame();
    await say(r === 'lose' ? "Hearthmane looks down at your wildlings for a long moment. Then it lifts its great head..." : "Hearthmane's fire burns low. It shakes its iron mane...");
    roar(0.05);
    Snd.sfx('gust');
    await tween(700, t => { h.drop = t * t * 240; h.alpha = 1 - t * 0.3; });
    hide('hearthL');
    await say("...and with one leap, it is gone, back up into the First Flame.");
    if (n) { faceTo(n, World.p); await say("ALDRA: It isn't gone, {P}. The First Flame never goes out, and neither will it.|Look for it where the very first lantern was lit, in front of the Summit Hall. It will be waiting for you."); }
  }
  Snd.play(World.map.music);
}

/* ---------- once it has gone back into the Flame, it waits for you on Kindle Summit ---------- */
MAPS.kindle.npcs.push({ id: 'hearthK', x: 11, y: 11, px: 8, dir: 'down', paintE: drawHearth, cond: () => fl('hearth_met') && !fl('hearth_caught') && fl('ch5'), talk: () => talkHearth() });
async function talkHearth() {
  const h = npc('hearthK'); World.p.moving = false;
  await say("Hearthmane stands where the very first lantern was lit, its iron mane glowing with the First Flame.|It turns its burning eyes on you.");
  const q = await ask('Hearthmane is waiting. Challenge it?', ['YES', 'NO']);
  if (q !== 0) return say("Hearthmane lies down in the dawn light, patient as the mountain.");
  roar(0.06);
  const r = await fight({ wild: mkMon('hearthmane', 70), bg: 'summit', music: 'hearth', intro: 'Hearthmane let out a roar that shook the summit!', canLose: true });
  if (r === 'caught') { setf('hearth_caught'); hide('hearthK'); saveGame(); return say("The lantern blazes in your hands, warm as a sunrise. The heart of the First Flame has chosen you."); }
  if (r === 'run') return say("Hearthmane watches you go. It isn't going anywhere.");
  if (h) { Snd.sfx('gust'); await tween(600, t => { h.drop = t * t * 240; }); hide('hearthK'); }
  return say("Hearthmane leaps back up into the First Flame.|Somehow you know it will be waiting here again the next time you come back.");
}

/* ---------- a few people notice the Flame stirring, for anyone who became Lightbearer before it woke ---------- */
{
  const m = MAPS.kindle.npcs.find(n => n.id === 'kmonk');
  if (m) { const t0 = m.talk; m.talk = async () => fl('ch5') && !fl('hearth_met') ? say("The First Flame has been restless ever since you became Lightbearer. At night it roars, like something inside it is waiting.|Perhaps it wants to see your light again. The Summit Hall is always open to you.") : t0(); }
}
