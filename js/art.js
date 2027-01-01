'use strict';
/* ================= colour helpers ================= */
function hx(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
function toHsl(hex) {
  let [r, g, b] = hx(hex).map(v => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  let h = 0, s = 0; const l = (mx + mn) / 2;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s, l];
}
function toHex(h, s, l) {
  h = ((h % 360) + 360) % 360; s = clamp(s, 0, 1); l = clamp(l, 0, 1);
  const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return '#' + [f(0), f(8), f(4)].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
}
function hueTo(h, t, a) { const d = ((t - h + 540) % 360) - 180; return h + clamp(d, -a, a); }
function tone(hex, dl, warm) { const [h, s, l] = toHsl(hex); return toHex(warm ? hueTo(h, 55, 10) : hueTo(h, 255, 14), s * (warm ? 0.95 : 1.06), l + dl); }
const RAMPS = {};
function ramp(c) {
  if (RAMPS[c]) return RAMPS[c];
  const [h, s, l] = toHsl(c);
  return (RAMPS[c] = { hi: tone(c, 0.11, 1), b: c, sh: tone(c, -0.12), dk: tone(c, -0.27), ol: toHex(hueTo(h, 270, 25), Math.min(1, s * 0.9 + 0.1), Math.min(l * 0.3, 0.15)) });
}
const rgbStr = c => c;

/* ================= creature painter (vector shapes -> shaded pixel art) ================= */
const E = (cx, cy, rx, ry, rot = 0) => { const c = Math.cos(rot), s = Math.sin(rot); return (x, y) => { const dx = x - cx, dy = y - cy, u = dx * c + dy * s, v = -dx * s + dy * c; return (u * u) / (rx * rx) + (v * v) / (ry * ry) <= 1; }; };
const Pg = pts => (x, y) => { let ins = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins; } return ins; };
const K = (x1, y1, x2, y2, r1, r2 = r1) => (x, y) => { const dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy; let t = L ? ((x - x1) * dx + (y - y1) * dy) / L : 0; t = clamp(t, 0, 1); const px = x1 + dx * t, py = y1 + dy * t, r = r1 + (r2 - r1) * t; return (x - px) ** 2 + (y - py) ** 2 <= r * r; };
const Rc = (x, y, w, h) => (X, Y) => X >= x && X < x + w && Y >= y && Y < y + h;
const U = (...f) => (x, y) => f.some(g => g(x, y));
const Df = (a, b) => (x, y) => a(x, y) && !b(x, y);
const Ix = (a, b) => (x, y) => a(x, y) && b(x, y);
function line48(p, pts, c, step = 0.05) { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [c2, d] = pts[i + 1]; for (let t = 0; t <= 1.001; t += step) { const [X, Y] = p.P(a + (c2 - a) * t, b + (d - b) * t); p.set(X, Y, c); } } }
const chain = (pts, r0, r1) => { const n = pts.length - 1, fs = []; for (let i = 0; i < n; i++) fs.push(K(...pts[i], ...pts[i + 1], r0 + (r1 - r0) * i / n, r0 + (r1 - r0) * (i + 1) / n)); return U(...fs); };
const lnp = (p, pts, c, st = 0.05) => line48(p, pts, c, st);
const ringF = (cx, cy, rx, ry, rot, w) => Df(E(cx, cy, rx, ry, rot), E(cx, cy, rx - w, ry - w, rot));
const halfF = (cx, cy, rot, front) => (x, y) => { const v = -(x - cx) * Math.sin(rot) + (y - cy) * Math.cos(rot); return front ? v > 0 : v <= 0; };
const onRing = (cx, cy, rx, ry, rot, t) => [cx + rx * Math.cos(t) * Math.cos(rot) - ry * Math.sin(t) * Math.sin(rot), cy + rx * Math.cos(t) * Math.sin(rot) + ry * Math.sin(t) * Math.cos(rot)];
const OUTC = '#1d1626';
class Painter {
  // v = [x0, y0, size]: the square of drawing space (48 units across by default) that fills the n-pixel frame
  constructor(n, v = [0, 0, 48]) { this.n = n; this.ox = v[0]; this.oy = v[1]; this.s = n / v[2]; this.c = new Array(n * n).fill(null); }
  f(fn, col, o = {}) {
    const n = this.n, s = this.s, ox = this.ox, oy = this.oy, m = new Uint8Array(n * n);
    let cnt = 0, x0 = n, x1 = 0, y0 = n, y1 = 0;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (fn((x + 0.5) / s + ox, (y + 0.5) / s + oy)) { m[y * n + x] = 1; cnt++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (!cnt) return;
    const R = ramp(col), M = (x, y) => x >= 0 && y >= 0 && x < n && y < n && m[y * n + x];
    const k = o.k != null ? Math.max(1, Math.round(o.k * s)) : Math.max(1, Math.round(Math.min(x1 - x0 + 1, y1 - y0 + 1) * 0.2)), hk = Math.max(1, Math.round(k * 0.45));
    const out = [];
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      if (!m[y * n + x]) continue;
      let c = R.b;
      if (!o.flat) {
        if (!M(x + Math.round(k * 0.55), y + k)) c = R.sh;
        else if (o.hi !== false && (!M(x - hk, y - hk) || !M(x, y - hk - 1))) c = R.hi;
      }
      if (o.line !== false) {
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < n && ny < n && !m[ny * n + nx] && this.c[ny * n + nx] !== null) { c = o.lc || R.dk; break; }
        }
      }
      out.push(y * n + x, c);
    }
    for (let i = 0; i < out.length; i += 2) this.c[out[i]] = out[i + 1];
  }
  P(x, y) { return [Math.round((x - this.ox) * this.s), Math.round((y - this.oy) * this.s)]; }
  set(x, y, c) { if (x >= 0 && y >= 0 && x < this.n && y < this.n) this.c[y * this.n + x] = c; }
  eye(x, y, o = {}) {
    const s = this.s, w = Math.max(2, Math.round((o.w || 4) * s)), h = Math.max(2, Math.round((o.h || 5) * s));
    const [cx, cy] = this.P(x, y), X = cx - Math.floor(w / 2), Y = cy - Math.floor(h / 2), dark = o.c || '#1d1626';
    if (o.look === 'happy') {
      for (let i = 0; i < w; i++) { const t = (i / (w - 1)) * 2 - 1, yy = Math.round(Math.abs(t) * Math.max(1, h * 0.35)); this.set(X + i, Y + Math.floor(h / 2) + yy - 1, dark); if (w > 3) this.set(X + i, Y + Math.floor(h / 2) + yy, dark); }
      return;
    }
    if (o.look === 'shut') { for (let i = 0; i < w; i++) this.set(X + i, Y + h - 2, dark); return; }
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const u = (i + 0.5) / w * 2 - 1, v = (j + 0.5) / h * 2 - 1;
      if (u * u + v * v <= 1.15 || (w <= 3 && h <= 3)) this.set(X + i, Y + j, dark);
    }
    if (o.iris && w >= 3 && h >= 4) for (let j = Math.ceil(h * 0.5); j < h - 1; j++) for (let i = 1; i < w - 1; i++) this.set(X + i, Y + j, o.iris);
    if (o.lid) for (let j = 0; j < Math.ceil(h * (o.lidAmt || 0.4)); j++) for (let i = 0; i < w; i++) this.set(X + i, Y + j, o.lid);
    const wh = o.glow ? o.glow : '#ffffff';
    if (!o.lid) { this.set(X + Math.max(0, Math.round(w * 0.2)), Y + Math.max(0, Math.round(h * 0.18)), wh); if (w >= 4 && h >= 5) { this.set(X + Math.round(w * 0.2) + 1, Y + Math.round(h * 0.18), wh); this.set(X + Math.round(w * 0.2), Y + Math.round(h * 0.18) + 1, wh); } }
    if (w >= 4 && h >= 5) this.set(X + w - 2, Y + h - 2, o.glow ? '#fff8d0' : '#bcc8f5');
    if (o.look === 'angry') { const by = Y - 1, dir = o.flip ? -1 : 1; for (let i = -1; i <= w; i++) { const yy = by + Math.round((dir > 0 ? i : w - 1 - i) * 0.45) - 1; this.set(X + i, yy, dark); } }
  }
  mouth(x, y, type = 'smile', o = {}) {
    const s = this.s, [cx, cy] = this.P(x, y), d = o.c || '#1d1626', big = s > 1.1, tiny = s < 0.75;
    const S = (dx, dy, c = d) => this.set(cx + dx, cy + dy, c);
    if (tiny) { if (type === 'open') { S(0, 0); S(-1, 0); } else S(0, 0); return; }
    if (type === 'w') { S(-2, 0); S(-1, 1); S(0, 0); S(1, 1); S(2, 0); if (big) { S(-3, -1); S(3, -1); } }
    else if (type === 'smile') { S(-2, 0); S(-1, 1); S(0, 1); S(1, 1); S(2, 0); if (big) { S(-3, -1); S(3, -1); } }
    else if (type === 'open' || type === 'fang' || type === 'roar') {
      const w = big ? 3 : 2, h = big ? 3 : 2, hh = type === 'roar' ? h + 1 : h;
      for (let j = 0; j < hh; j++) { const ww = j === hh - 1 ? w - 1 : w; for (let i = -ww; i <= ww; i++) S(i, j); }
      if (hh >= 3) { for (let i = -w + 2; i <= w - 2; i++) S(i, hh - 2, '#ff7e9a'); S(0, hh - 1, '#ff7e9a'); }
      else S(0, 1, '#ff7e9a');
      if (type === 'fang' || type === 'roar') { S(-w + 1, 0, '#ffffff'); S(w - 1, 0, '#ffffff'); }
    } else if (type === 'flat') { S(-1, 0); S(0, 0); S(1, 0); if (big) { S(-2, 0); S(2, 0); } }
    else if (type === 'grr') { for (let i = -3; i <= 3; i++) { S(i, 0); S(i, 2); } for (let i = -2; i <= 2; i++) S(i, 1, i % 2 ? '#ffffff' : '#e8e8f0'); S(-3, 1); S(3, 1); }
  }
  blush(x, y, c = '#ff8fa3') { const [cx, cy] = this.P(x, y), w = this.s > 1.1 ? 3 : 2; for (let i = 0; i < w; i++) this.set(cx + i - (w >> 1), cy, c); if (this.s > 1.1) for (let i = 0; i < w - 1; i++) this.set(cx + i - (w >> 1) + 1, cy + 1, c); }
  dot(x, y, c, r = 0) { const [cx, cy] = this.P(x, y); for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + r) this.set(cx + i, cy + j, c); }
  done() {
    const n = this.n, src = this.c, out = src.slice();
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if (src[y * n + x] !== null) continue;
      let nb = null;
      for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < n && Y < n && src[Y * n + X] !== null) { nb = src[Y * n + X]; break; } }
      if (nb) out[y * n + x] = (RAMPS[nb] || ramp(nb)).ol;
    }
    const c = mk(n, n), x = c.getContext('2d'), id = x.createImageData(n, n);
    for (let i = 0; i < n * n; i++) if (out[i]) { const [r, g, b] = hx(out[i]); id.data[i * 4] = r; id.data[i * 4 + 1] = g; id.data[i * 4 + 2] = b; id.data[i * 4 + 3] = 255; }
    x.putImageData(id, 0, 0); return c;
  }
}
const SPR = {};
function monSprite(sp, n = 48, opt = '') {
  const key = sp + n + opt; if (SPR[key]) return SPR[key];
  const p = new Painter(n, typeof SPRITE_VIEW !== 'undefined' ? SPRITE_VIEW[sp] : undefined); SPECIES[sp].draw(p); let c = p.done();
  if (opt === 'flip') { const f = mk(n, n), x = f.getContext('2d'); x.translate(n, 0); x.scale(-1, 1); x.drawImage(c, 0, 0); c = f; }
  if (opt === 'white' || opt === 'sil') { const f = mk(n, n), x = f.getContext('2d'); x.drawImage(monSprite(sp, n), 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = opt === 'white' ? '#ffffff' : '#3d3550'; x.fillRect(0, 0, n, n); c = f; }
  return (SPR[key] = c);
}
function tint(c, col) { const f = mk(c.width, c.height), x = f.getContext('2d'); x.drawImage(c, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); return f; }

/* ================= characters (16x22 string art + palette swaps) ================= */
const CH_W = 16, CH_H = 22;
const CH_DOWN = [
  '.....kkkkkk.....',
  '...kkhhhhhhkk...',
  '..khhhhhhLLhhk..',
  '.khhhhhhhLLhhhk.',
  'khhhhhhhhhhhhhhk',
  'khhHhhhhhhhHhhhk',
  'khHhHhhhhHhHhHhk',
  'khHssHssssHssHhk',
  'kHhssssssssssHhk',
  'kHhswEssssEwshHk',
  'kHhswessssewshHk',
  '.khSsssmmsssShk.',
  '..kkSSssssSSkk..',
  '...kcwwSSwwck...',
  '..kccCwwwwCcck..',
  '.kcckcCwwCckcck.',
  '.kcckcccccckcck.',
  '.ksskggggggkssk.',
  '...kppppppppk...',
  '...kpppkkpppk...',
  '...kpppkkpppk...',
  '...kbbbkkbbbk...'];
const CH_UP = [
  '.....kkkkkk.....',
  '...kkhhhhhhkk...',
  '..khhLLhhhhhhk..',
  '.khhLLhhhhhhhhk.',
  'khhhhhhhhhhhhhhk',
  'khhhhhhhhhhhhhhk',
  'khHhhhhhhhhhhHhk',
  'kHhHhhhhhhhhHhHk',
  'kHhhHhhhhhhHhhHk',
  'kHhhhHhhhhHhhhHk',
  '.kHhhHHhhHHhhHk.',
  '.kSHhhhhhhhhHSk.',
  '..kkSHHHHHHSkk..',
  '...kcccSSccck...',
  '..kcccccccccck..',
  '.kcckcCccCckcck.',
  '.kcckcccccckcck.',
  '.ksskggggggkssk.',
  '...kppppppppk...',
  '...kpppkkpppk...',
  '...kpppkkpppk...',
  '...kbbbkkbbbk...'];
// side view (facing left; right is the mirror). Head rows 0-12, then a torso built per frame from SIDE_T
const CH_SIDE_HEAD = [
  '.....kkkkkk.....',
  '...kkhhhhhhkk...',
  '..khhhhhhhLLhk..',
  '.khhhhhhhLLhhhk.',
  '.khhhhhhhhhhhhhk',
  'khhhhhhhhhhhhhhk',
  'khHhhHhhhhhhhHhk',
  'kHssHssHhhhhHhhk',
  '.ksssssshhhhhHhk',
  '.ksEwssshsShhHk.',
  'kssewsssSkShhHk.',
  '.ksmssssSShhHk..',
  '..kSSSSSkkhhk...'];
// torso rows 13-17 for stand, stride A (arm back) and stride B (arm forward).
// F front edge, N neck, A upper arm, a forearm, H hem or belt, X hand
const SIDE_T = [
  ['....kFNNcccck...', '...kFccccccCk...', '...kFcckAAkCk...', '...kFcckaakCk...', '...kHHHkXXHCk...'],
  ['....kFNNcccck...', '...kFccccccCk...', '...kFccckAAkk...', '...kFcccckaak...', '...kHHHHHkXXk...'],
  ['....kFNNcccck...', '...kFccccccCk...', '...kFkAAkccCk...', '...kFkaakccCk...', '...kHkXXkHHCk...']];
const SIDE_LEGS = [
  ['....kppppppk....', '....kpppppPk....', '....kpppppPk....', '...kbbbbbbbk....'],
  ['....kppppppk....', '...kpppkPPPk....', '..kpppk.kPPPk...', '..kbbbk..kbbbk..'],
  ['....kppppppk....', '...kPPPkpppk....', '..kPPPk.kpppk...', '..kbbbk..kbbbk..']];
const sideTop = (fi, m) => SIDE_T[fi].map(r => r.replace(/[FNAaHX]/g, ch => m[ch] || ch));
const SIDE_BASE = { F: 'w', N: 'S', A: 'C', a: 'C', H: 'g', X: 's' };
const rowsWith = (f, rep) => f.map((r, i) => rep[i] != null ? rep[i] : r);
const WALK_FB = { 17: '.ksskggggggkcck.', 19: '...kpppkkpppk...', 20: '...kpppkkbbbk...', 21: '...kbbbk.kkk....' };
const CH_FR = {
  down: [CH_DOWN, rowsWith(CH_DOWN, WALK_FB)],
  up: [CH_UP, rowsWith(CH_UP, WALK_FB)],
  left: [0, 1, 2].map(fi => [...CH_SIDE_HEAD, ...sideTop(fi, SIDE_BASE), ...SIDE_LEGS[fi]])
};
const SKIN = { a: ['#f6cda5', '#d99d74'], b: ['#dba57a', '#b47a52'], c: ['#a56b48', '#7c4a30'], g: ['#cfc6dc', '#9d92b6'] };
const LOOKS = {
  player: { h: '#2fa08f', H: '#1d6b66', c: '#ef6a3a', C: '#b5452a', p: '#3c4a7c', custom: true },
  juno: { h: '#6b3f24', H: '#47281a', c: '#4b86d6', C: '#2f5ea6', p: '#4a4458', sk: 'b' },
  ivy: { h: '#e9e7ef', H: '#b2b0c6', c: '#f5f1e4', C: '#c2baa2', p: '#4f7a4a' },
  mom: { h: '#9a3e3a', H: '#6b2826', c: '#ec8fab', C: '#b9617e', p: '#5a4a6a' },
  kid: { h: '#f2c443', H: '#c0901f', c: '#69bf5a', C: '#3f8c3a', p: '#3b5a9a' },
  kid2: { h: '#2b2430', H: '#17121b', c: '#f2c443', C: '#c0901f', p: '#a2453a', sk: 'c' },
  girl: { h: '#d0603a', H: '#9a3f24', c: '#ffd27a', C: '#d6a44a', p: '#6a5aa8' },
  man: { h: '#5a4a3a', H: '#3a2e24', c: '#7fa65a', C: '#56783a', p: '#5a4a3a', sk: 'b' },
  elder: { h: '#c9c6cf', H: '#9894a4', c: '#8a6aa8', C: '#5f4680', p: '#4a3e52' },
  clerk: { h: '#2b2b3a', H: '#161622', c: '#3f9fd8', C: '#2b72a8', p: '#3a3a4a', sk: 'c' },
  inn: { h: '#f0d070', H: '#c4a242', c: '#c86ad0', C: '#8f4499', p: '#4a3a5a' },
  bram: { h: '#4a3a30', H: '#2d221c', c: '#8a7f74', C: '#615850', p: '#4a3f38', sk: 'b' },
  moss: { h: '#4f8f4a', H: '#356632', c: '#b6a284', C: '#8a7860', p: '#4a3f38' },
  hiker: { h: '#7a5232', H: '#52361f', c: '#d6833a', C: '#a45d22', p: '#4f5a3a' },
  lass: { h: '#3a2a4a', H: '#241a30', c: '#f07aa0', C: '#bf5478', p: '#f3efe6', sk: 'b' },
  bug: { h: '#6a8a3a', H: '#4a6224', c: '#e8e0b0', C: '#bfb382', p: '#5a6a3a' },
  guard: { h: '#3a3a5a', H: '#24243a', c: '#5a6aa8', C: '#3f4a80', p: '#2f2f44', sk: 'c' }
};
/* the player's chosen hair, skin and eye colors */
const HAIRS = [['TEAL', '#2fa08f', '#1d6b66'], ['BLACK', '#34303e', '#1c1924'], ['BROWN', '#7a4a2c', '#52301c'], ['BLONDE', '#f0c85a', '#c0962e'], ['RED', '#d0503a', '#9a3424'], ['PINK', '#f08ab4', '#c05a88'], ['VIOLET', '#8a5ad0', '#5e3a9a'], ['BLUE', '#3f74d0', '#284e9a'], ['SILVER', '#d8d6e2', '#a4a0b8']];
const SKINS = [['#f6cda5', '#d99d74'], ['#efb98e', '#cc8a60'], ['#dba57a', '#b47a52'], ['#b87a52', '#8a5534'], ['#8a5638', '#623a24'], ['#5e3a26', '#40261a']];
const EYES = [['BROWN', '#6a4028'], ['BLUE', '#3a78d8'], ['GREEN', '#3a9a4a'], ['TEAL', '#21a6a0'], ['AMBER', '#d8962a'], ['VIOLET', '#8a4ad0'], ['GREY', '#7a8494'], ['RED', '#c8343a']];
const myLook = () => Object.assign({ h: 0, s: 0, e: 0 }, (typeof S !== 'undefined' && S && S.look) || {});
function shadeHex(hex, f) { const [r, g, b] = hx(hex), m = v => Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); return '#' + [m(r), m(g), m(b)].map(v => v.toString(16).padStart(2, '0')).join(''); }
function lookKey(look) { const L = LOOKS[look]; if (!L || !L.custom) return ''; const m = myLook(); return `:${m.h},${m.s},${m.e}`; }
function lookPal(look) {
  const L = LOOKS[look], sk = SKIN[L.sk || 'a'];
  let h = L.h, H = L.H, s = sk[0], Sd = sk[1], e = L.e || '#3a2a3a';
  if (L.custom) { const m = myLook(), hr = HAIRS[m.h] || HAIRS[0], sn = SKINS[m.s] || SKINS[0]; h = hr[1]; H = hr[2]; s = sn[0]; Sd = sn[1]; e = (EYES[m.e] || EYES[0])[1]; }
  return { k: '#231a2b', h, H, L: shadeHex(h, 0.35), s, S: Sd, e, E: shadeHex(e, -0.5), w: '#f6f1e6', m: shadeHex(Sd, -0.3), c: L.c, C: L.C, p: L.p, P: shadeHex(L.p, -0.3), g: L.g || '#5a3a28', b: L.b || '#3b2a2c' };
}
/* ================= clothes ================= */
// Every wearable: slot, art style, colors (and an optional pattern). Shop stock lives in data (CLOTHES_SHOPS).
const wsh = (c, f = -0.3) => shadeHex(c, f);
const topC = (c, i = '#f6f1e6', C) => ({ c, C: C || wsh(c), i });
const botC = (p, u) => ({ p, P: wsh(p), u: u || wsh(p, 0.35) });
const hatC = (t, a, T) => ({ t, T: T || wsh(t, -0.22), a: a || wsh(t, 0.4) });
const glsC = (G, l, j = '#ffffff') => ({ G, l, j });
const WEAR = {};
const wear = (id, slot, st, n, col, price, o = {}) => { WEAR[id] = Object.assign({ id, slot, st, n, col, price }, o); };
// tops
wear('jacket_ember', 'top', 'jacket', 'Trail Jacket', topC('#ef6a3a', '#f6f1e6', '#b5452a'), 900, { d: 'Your trusty jacket. Ready for any trail.' });
wear('jacket_sky', 'top', 'jacket', 'Sky Jacket', topC('#4f9ae0'), 1000, { d: 'A light jacket the color of a clear morning.' });
wear('jacket_moss', 'top', 'jacket', 'Moss Jacket', topC('#5a9a4a', '#f2ecd8'), 1000, { d: 'Forest green, with deep pockets for berries.' });
wear('jacket_night', 'top', 'jacket', 'Night Jacket', topC('#3a3448', '#e8605a', '#26212f'), 1400, { d: 'Sleek city black with a red shirt underneath.' });
wear('jacket_copper', 'top', 'jacket', 'Copper Coat', topC('#c8783a', '#ffe08a', '#8a4e22'), 2400, { d: 'Stitched in the city with real copper thread. Only at Coppervale Outfitters!' });
wear('tee_white', 'top', 'tee', 'White Tee', topC('#f2efe8', '#d8d2c6', '#c9c2b4'), 300, { d: 'A crisp white tee. Goes with everything.' });
wear('tee_red', 'top', 'tee', 'Red Tee', topC('#e0483e'), 300, { d: 'A bold red tee.' });
wear('tee_blue', 'top', 'tee', 'Blue Tee', topC('#3f7fd0'), 300, { d: 'A cool blue tee.' });
wear('tee_green', 'top', 'tee', 'Green Tee', topC('#4fae46'), 300, { d: 'A fresh green tee.' });
wear('tee_yellow', 'top', 'tee', 'Yellow Tee', topC('#f2c443'), 300, { d: 'A sunny yellow tee.' });
wear('tee_pink', 'top', 'tee', 'Pink Tee', topC('#f08ab4'), 300, { d: 'A soft pink tee.' });
wear('tee_black', 'top', 'tee', 'Black Tee', topC('#34303e', '#f2c443', '#221f2a'), 300, { d: 'A plain black tee.' });
wear('tee_sand', 'top', 'tee', 'Sand Tee', topC('#e8c98a', '#c8783a'), 300, { d: 'A loose tee the color of warm sand.' });
wear('tee_leaf', 'top', 'tee', 'Leaf Tee', topC('#f2efe8', '#4fae46', '#c9c2b4'), 700, { pat: 'dot', d: 'A white tee with a little green leaf. Only at Fernwick Threads!' });
wear('tee_sailor', 'top', 'tee', 'Sailor Tee', topC('#f6f3ec', '#2f4f8f', '#cdc7ba'), 900, { pat: 'stripe', d: 'Navy and white stripes, straight off the docks. Only at Tidewear!' });
wear('tee_sunset', 'top', 'tee', 'Sunset Tee', topC('#f08a3a', '#ffe08a', '#c0602a'), 900, { pat: 'sun', d: 'Hand-dyed in desert sunset orange. Only at the Dune Bazaar!' });
wear('long_grey', 'top', 'longtee', 'Grey Long Tee', topC('#9a96a8'), 450, { d: 'A comfy grey long-sleeve tee.' });
wear('long_navy', 'top', 'longtee', 'Navy Long Tee', topC('#3a4a7c'), 450, { d: 'A navy long-sleeve tee.' });
wear('long_plum', 'top', 'longtee', 'Plum Long Tee', topC('#8a4a8a'), 450, { d: 'A plum long-sleeve tee.' });
wear('long_mint', 'top', 'longtee', 'Mint Long Tee', topC('#7fd0b0'), 450, { d: 'A minty long-sleeve tee.' });
wear('long_white', 'top', 'longtee', 'White Long Tee', topC('#f2efe8', '#d8d2c6', '#c9c2b4'), 450, { d: 'A white long-sleeve tee.' });
wear('long_rugby', 'top', 'longtee', 'Rugby Shirt', topC('#3f7f4a', '#f2c443', '#2a5a32'), 1100, { pat: 'stripe', d: 'Thick green and gold stripes. Only at Coppervale Outfitters!' });
wear('hood_grey', 'top', 'hoodie', 'Grey Hoodie', topC('#9a96a8', '#f6f1e6'), 800, { d: 'A cozy grey hoodie.' });
wear('hood_black', 'top', 'hoodie', 'Black Hoodie', topC('#34303e', '#e8e4ee', '#221f2a'), 800, { d: 'A black hoodie. Very mysterious.' });
wear('hood_red', 'top', 'hoodie', 'Red Hoodie', topC('#d0483e', '#f6f1e6'), 800, { d: 'A warm red hoodie.' });
wear('hood_teal', 'top', 'hoodie', 'Teal Hoodie', topC('#21a6a0', '#f6f1e6'), 800, { d: 'A teal hoodie with white strings.' });
wear('hood_moss', 'top', 'hoodie', 'Moss Hoodie', topC('#6f8f3a', '#f2e6b0'), 1100, { d: 'Mossy green and soft as a forest floor. Only at Fernwick Threads!' });
wear('hood_fleece', 'top', 'hoodie', 'Summit Fleece', topC('#e2603a', '#f6f1e6'), 1500, { pat: 'zig', d: 'A thick fleece for windy peaks, with a zigzag band. Only at Summit Gear!' });
wear('hood_dune', 'top', 'hoodie', 'Dune Hoodie', topC('#d8b070', '#8a4e22'), 1300, { pat: 'zig', d: 'Light as desert air. Only at the Dune Bazaar!' });
// bottoms
wear('pants_navy', 'bottom', 'pants', 'Navy Pants', botC('#3c4a7c'), 500, { d: 'Sturdy navy pants for long walks.' });
wear('pants_denim', 'bottom', 'pants', 'Jeans', botC('#4a6aa8'), 500, { d: 'Classic blue jeans.' });
wear('pants_khaki', 'bottom', 'pants', 'Khakis', botC('#b8a074'), 500, { d: 'Tan khaki pants.' });
wear('pants_black', 'bottom', 'pants', 'Black Pants', botC('#2f2b38'), 500, { d: 'Slim black pants.' });
wear('pants_white', 'bottom', 'pants', 'White Pants', botC('#ece6da'), 600, { d: 'Bright white pants. Try not to sit in the mud.' });
wear('pants_red', 'bottom', 'pants', 'Red Pants', botC('#a8403a'), 600, { d: 'Bold red pants.' });
wear('pants_cargo', 'bottom', 'pants', 'Cargo Pants', botC('#6a7448'), 700, { pat: 'pocket', d: 'Olive pants with big side pockets. Only at Summit Gear!' });
wear('shorts_khaki', 'bottom', 'shorts', 'Khaki Shorts', botC('#b8a074'), 350, { d: 'Cool tan shorts.' });
wear('shorts_denim', 'bottom', 'shorts', 'Jean Shorts', botC('#4a6aa8'), 350, { d: 'Blue jean shorts.' });
wear('shorts_red', 'bottom', 'shorts', 'Red Shorts', botC('#d0483e'), 350, { d: 'Bright red shorts.' });
wear('shorts_black', 'bottom', 'shorts', 'Black Shorts', botC('#2f2b38'), 350, { d: 'Plain black shorts.' });
wear('shorts_wave', 'bottom', 'shorts', 'Wave Trunks', botC('#2f8ad0', '#bfefff'), 900, { pat: 'dots', d: 'Splashy swim trunks with a wave pattern. Only at Tidewear!' });
wear('shorts_sand', 'bottom', 'shorts', 'Sand Shorts', botC('#e8c98a', '#c8783a'), 800, { pat: 'dots', d: 'Light desert shorts with a sun print. Only at the Dune Bazaar!' });
// hats
wear('cap_red', 'hat', 'cap', 'Red Cap', hatC('#d8403a', '#f6f1e6'), 400, { d: 'A sporty red cap.' });
wear('cap_blue', 'hat', 'cap', 'Blue Cap', hatC('#3f7fd0', '#f6f1e6'), 400, { d: 'A sporty blue cap.' });
wear('cap_black', 'hat', 'cap', 'Black Cap', hatC('#34303e', '#e8605a', '#221f2a'), 400, { d: 'A sporty black cap.' });
wear('cap_green', 'hat', 'cap', 'Green Cap', hatC('#4fae46', '#f6f1e6'), 400, { d: 'A sporty green cap.' });
wear('cap_leaf', 'hat', 'cap', 'Leafy Cap', hatC('#f2efe8', '#4fae46', '#cdc7ba'), 900, { d: 'A white cap with a leaf badge. Only at Fernwick Threads!' });
wear('cap_lantern', 'hat', 'cap', 'Lantern Cap', hatC('#2f3a5e', '#ffc24a', '#1f2742'), 1600, { d: 'With a glowing lantern badge. Only at Coppervale Outfitters!' });
wear('beanie_grey', 'hat', 'beanie', 'Grey Beanie', hatC('#8a8698'), 400, { d: 'A soft knit beanie.' });
wear('beanie_mustard', 'hat', 'beanie', 'Mustard Beanie', hatC('#d8a02a'), 400, { d: 'A mustard-yellow knit beanie.' });
wear('beanie_black', 'hat', 'beanie', 'Black Beanie', hatC('#34303e', '#5a5468', '#221f2a'), 400, { d: 'A black knit beanie.' });
wear('beanie_pom', 'hat', 'pom', 'Pom Beanie', hatC('#e2603a', '#f6f1e6'), 1200, { d: 'A toasty beanie with a fluffy pom-pom. Only at Summit Gear!' });
wear('sunhat_straw', 'hat', 'sunhat', 'Straw Hat', hatC('#e8c870', '#d0483e', '#c09a48'), 600, { d: 'A wide straw hat that keeps the sun off.' });
wear('sunhat_dune', 'hat', 'sunhat', 'Desert Hat', hatC('#f2e6c8', '#3f8fe0', '#cdbf9c'), 1400, { d: 'A wide pale hat with a sky-blue band. Only at the Dune Bazaar!' });
wear('cap_sailor', 'hat', 'sailor', 'Sailor Hat', hatC('#f6f3ec', '#2f4f8f', '#cdc7ba'), 1000, { d: 'A crisp white sailor hat. Only at Tidewear!' });
// glasses
wear('specs_black', 'glasses', 'specs', 'Black Specs', glsC('#2b2338', '#bfe6f5'), 500, { d: 'Smart black frames.' });
wear('specs_gold', 'glasses', 'specs', 'Gold Specs', glsC('#d8a02a', '#bfe6f5'), 1300, { d: 'Fancy gold frames. Only at Coppervale Outfitters!' });
wear('specs_red', 'glasses', 'specs', 'Red Specs', glsC('#c8343a', '#bfe6f5'), 500, { d: 'Bright red frames.' });
wear('shades_black', 'glasses', 'shades', 'Sunglasses', glsC('#231a2b', '#3a3448', '#9a96a8'), 700, { d: 'Cool dark shades.' });
wear('shades_pink', 'glasses', 'shades', 'Pink Shades', glsC('#c05a88', '#f08ab4', '#ffffff'), 700, { d: 'Rosy pink shades.' });
wear('shades_mirage', 'glasses', 'shades', 'Mirage Shades', glsC('#8a4e22', '#ff8a3a', '#ffe08a'), 1500, { d: 'Mirrored orange lenses that shimmer like heat. Only at the Dune Bazaar!' });
wear('goggles_works', 'glasses', 'goggles', 'Works Goggles', glsC('#7a5034', '#ffc24a', '#fff4c8'), 1800, { d: 'Real Lantern Works goggles, worn up on your head. Only at Coppervale Outfitters!' });
wear('goggles_snow', 'glasses', 'goggles', 'Snow Goggles', glsC('#e8e4ee', '#5ac8f0', '#ffffff'), 1400, { d: 'Glacier-blue goggles for the high peaks. Only at Summit Gear!' });
const FIT0 = { top: 'jacket_ember', bottom: 'pants_navy', hat: null, glasses: null };
const SLOTS = ['top', 'bottom', 'hat', 'glasses'];
let TRYON = null; // shop try-on: { slot: id } drawn over the player's own outfit
function myFit() {
  const f = Object.assign({}, FIT0, (typeof S !== 'undefined' && S && S.outfit) || {}, TRYON || {});
  for (const k of SLOTS) if (f[k] && !WEAR[f[k]]) f[k] = FIT0[k];
  return f;
}
function lookFit(look) { const L = LOOKS[look]; if (!L) return null; return L.custom ? myFit() : L.fit || null; }
const fitKey = f => f ? SLOTS.map(k => f[k] || '-').join(',') : '';

/* garment art. Rows 12-17 are the torso for each top; '?' keeps the pixel under it, '.' clears it. */
const TOP_ART = {
  jacket: { hem: 'g',
    down: ['..kkSSssssSSkk..', '...kciiSSiick...', '..kccCiiiiCcck..', '.kcckcCiiCckcck.', '.kcckcccccckcck.', '.ksskggggggkssk.'],
    up: ['..kkSHHHHHHSkk..', '...kcccSSccck...', '..kcccccccccck..', '.kcckcCccCckcck.', '.kcckcccccckcck.', '.ksskggggggkssk.'],
    side: { F: 'i', H: 'g' } },
  tee: { hem: 'c', short: true,
    down: ['..kkSSssssSSkk..', '...kccCSSCcck...', '..kcccccccccck..', '.kCckcccccckcCk.', '.ksskcccccckssk.', '.ksskCCCCCCkssk.'],
    up: ['..kkSHHHHHHSkk..', '...kcccSSccck...', '..kcccccccccck..', '.kCckcccccckcCk.', '.ksskcccccckssk.', '.ksskCCCCCCkssk.'],
    side: { F: 'c', a: 's', H: 'C' } },
  longtee: { hem: 'c',
    down: ['..kkSSssssSSkk..', '...kccCSSCcck...', '..kcccccccccck..', '.kcckcccccckcck.', '.kCCkcccccckCCk.', '.ksskCCCCCCkssk.'],
    up: ['..kkSHHHHHHSkk..', '...kcccSSccck...', '..kcccccccccck..', '.kcckcccccckcck.', '.kCCkcccccckCCk.', '.ksskCCCCCCkssk.'],
    side: { F: 'c', H: 'C' } },
  hoodie: { hem: 'C',
    down: ['..kcSSssssSSck..', '..kccCiSSiCcck..', '..kccCicciCcck..', '.kcckcccccckcck.', '.kcckCCCCCCkcck.', '.ksskCccccCkssk.'],
    up: ['..kkcCCCCCCckk..', '..kcCcccccccCk..', '..kccCCCCCCcck..', '.kcckcccccckcck.', '.kcckcccccckcck.', '.ksskCCCCCCkssk.'],
    side: { F: 'c', H: 'C', r12: '?????????kcCk???', r13: '....kiSkcCCCk...' } }
};
// side overlays: the shared side torso, recoloured per top (rows 12-17; '?' keeps the head above)
for (const st in TOP_ART) {
  const A = TOP_ART[st], m = Object.assign({}, SIDE_BASE, A.side);
  const fr = [0, 1, 2].map(fi => { const t = sideTop(fi, m); if (m.r13) t[0] = m.r13; return [m.r12 || '????????????????', ...t]; });
  A.left = fr[0]; A.lw = [fr[1], fr[2]];
}
// hats: rows from the top of the head
const HAT_ART = {
  cap: { down: ['.....kkkkkk.....', '...kkttttttkk...', '..kttttaatttTk..', '.kttttaatttttTk.', 'kTTTTTTTTTTTTTTk', 'kkkkkkkkkkkkkkkk'],
    up: ['.....kkkkkk.....', '...kkttttttkk...', '..ktttttttttTk..', '.kttttttttttttk.', 'kTTTTTTaaTTTTTTk'],
    left: ['.....kkkkkk.....', '...kkttttttkk...', '..kttttttttTTk..', '.kttttaattttTTk.', 'TTTTTTTTTTTTTTTk', 'kkkkkk??????????'] },
  beanie: { down: ['.....kkkkkk.....', '...kkttttttkk...', '..kttttttttTtk..', '.kTtTtTtTtTtTtk.', 'kTTTTTTTTTTTTTTk'],
    up: ['.....kkkkkk.....', '...kkttttttkk...', '..kttttttttTtk..', '.kTtTtTtTtTtTtk.', 'kTTTTTTTTTTTTTTk'],
    left: ['.....kkkkkk.....', '...kkttttttkk...', '..kttttttttTtk..', '.kTtTtTtTtTtTtk.', '.kTTTTTTTTTTTTTk'] },
  pom: { down: ['......kaak......', '...kkkkaakkkk...', '..kttttttttTtk..', '.kTtTtTtTtTtTtk.', 'kTTTTTTTTTTTTTTk'],
    up: ['......kaak......', '...kkkkaakkkk...', '..kttttttttTtk..', '.kTtTtTtTtTtTtk.', 'kTTTTTTTTTTTTTTk'],
    left: ['......kaak......', '...kkkkaakkkk...', '..kttttttttTtk..', '.kTtTtTtTtTtTtk.', '.kTTTTTTTTTTTTTk'] },
  sunhat: { down: ['....kkkkkkkk....', '...kttttttttk...', '..kaaaaaaaaaak..', 'kkttttttttttttkk', 'kTTTTTTTTTTTTTTk', '.kkkkkkkkkkkkkk.'],
    up: ['....kkkkkkkk....', '...kttttttttk...', '..kaaaaaaaaaak..', 'kkttttttttttttkk', 'kTTTTTTTTTTTTTTk', '.kkkkkkkkkkkkkk.'],
    left: ['....kkkkkkkk....', '...kttttttttk...', '..kaaaaaaaaaak..', 'kkttttttttttttkk', 'kTTTTTTTTTTTTTTk', '.kkkkkkkkkkkkkk.'] },
  sailor: { down: ['................', '....kkkkkkkk....', '..kkttttttttkk..', '.kttttttttttttk.', 'kaaaaaaaaaaaaaak'],
    up: ['................', '....kkkkkkkk....', '..kkttttttttkk..', '.kttttttttttttk.', 'kaaaaaaaaaaaaaak'],
    left: ['................', '....kkkkkkkk....', '..kkttttttttkk..', '.kttttttttttttk.', 'kaaaaaaaaaaaaaak'] }
};
// glasses: rows starting at row y ('?' keeps)
const GLS_ART = {
  specs: { down: [8, ['????GG????GG????', '???G??GGGG??G???', '???G??G??G??G???']],
    left: [8, ['???GG???????????', '??G??GGGG???????', '??G??G??????????']] },
  shades: { down: [9, ['???ljllGGljll???', '???llll??llll???']],
    left: [9, ['??ljlGGGG???????', '??lll???????????']] },
  goggles: { down: [3, ['???kkkk??kkkk???', 'kGGkjlkGGkjlkGGk', 'kGGkllkGGkllkGGk', '???kkkk??kkkk???']],
    up: [4, ['kGGGGGGGGGGGGGGk', 'kGGGGGGGGGGGGGGk']],
    left: [3, ['kkkk????????????', 'jlkGGGGGGGGGGGGk', 'llkGGGGGGGGGGGGk', 'kkkk????????????']] }
};
function overlay(rows, y0, art) {
  art.forEach((r, j) => { const y = y0 + j; if (y < 0 || y >= rows.length) return; for (let i = 0; i < r.length; i++) if (r[i] !== '?') rows[y][i] = r[i]; });
}
function dressRows(base, d, fi, fit) {
  const rows = base.map(r => r.split(''));
  const top = WEAR[fit.top], bot = WEAR[fit.bottom], hat = fit.hat && WEAR[fit.hat], gl = fit.glasses && WEAR[fit.glasses];
  if (top) {
    const A = TOP_ART[top.st] || TOP_ART.jacket;
    overlay(rows, 12, d === 'left' && fi > 0 ? A.lw[fi - 1] : A[d]);
    if (top.pat === 'stripe') for (const y of [14, 16]) rows[y] = rows[y].map(ch => ch === 'c' ? 'i' : ch);
    if (top.pat === 'zig') for (let x = 0; x < 16; x++) { if (rows[14][x] === 'c' && x % 2 === 0) rows[14][x] = 'i'; if (rows[15][x] === 'c' && x % 2 === 1) rows[15][x] = 'i'; }
    if (top.pat === 'dot' && d === 'down') { rows[15][7] = 'i'; rows[15][8] = 'i'; rows[14][8] = 'i'; }
    if (top.pat === 'sun' && d === 'down') { rows[15][7] = 'i'; rows[15][8] = 'i'; rows[16][7] = 'i'; rows[16][8] = 'i'; rows[14][6] = 'i'; rows[14][9] = 'i'; }
    if (fi > 0 && d !== 'left') { rows[17][12] = rows[16][12]; rows[17][13] = rows[16][13]; }
  }
  if (bot) {
    if (bot.st === 'shorts') rows[20] = rows[20].map(ch => ch === 'p' ? 's' : ch === 'P' ? 'S' : ch);
    if (bot.pat === 'dots') for (const y of [18, 19]) for (let x = 0; x < 16; x++) if (rows[y][x] === 'p' && (x + y) % 3 === 0) rows[y][x] = 'u';
    if (bot.pat === 'pocket') for (const [x, y] of d === 'left' ? [[5, 19], [6, 19]] : [[4, 19], [11, 19]]) if (rows[y][x] === 'p') rows[y][x] = 'u';
  }
  if (hat) { const H = HAT_ART[hat.st]; if (H) overlay(rows, 0, H[d]); }
  if (gl) { const G = GLS_ART[gl.st]; if (G && G[d]) overlay(rows, G[d][0], G[d][1]); }
  return rows.map(r => r.join(''));
}
function dressPal(pal, fit, L) {
  for (const k of SLOTS) { const it = fit[k] && WEAR[fit[k]]; if (it) Object.assign(pal, it.col); }
  if (L && L.keep) for (const k of L.keep) pal[k] = L[k];
  return pal;
}

const CHC = {};
// f: 0 stand, 1 walk A, 2 walk B (front/back: mirrored walk A; sides: their own second stride)
function charFrame(look, dir, f) {
  const fit = lookFit(look), key = look + dir + f + lookKey(look) + '|' + fitKey(fit); if (CHC[key]) return CHC[key];
  const L = LOOKS[look], d = dir === 'right' ? 'left' : dir, set = CH_FR[d], fi = Math.min(f, set.length - 1);
  const pal = fit ? dressPal(lookPal(look), fit, L) : lookPal(look);
  const rows = fit ? dressRows(set[fi], d, fi, fit) : set[fi];
  let flip = dir === 'right';
  if (f === 2 && set.length === 2) flip = !flip;
  const c = mk(CH_W, CH_H), x = c.getContext('2d');
  rows.forEach((r, y) => { for (let i = 0; i < CH_W; i++) { const ch = r[i]; if (ch !== '.' && pal[ch]) { x.fillStyle = pal[ch]; x.fillRect(i, y, 1, 1); } } });
  let out = c;
  if (flip) { const m = mk(CH_W, CH_H), mx = m.getContext('2d'); mx.translate(CH_W, 0); mx.scale(-1, 1); mx.drawImage(c, 0, 0); out = m; }
  return (CHC[key] = out);
}
const charImg = (look, dir, f) => charFrame(look, dir, f);

/* ================= world tiles ================= */
const PAL = {
  g: '#7cc95c', gd: '#5fae48', gl: '#a6e07a', gk: '#3f8a3d',
  tg: '#479e3f', tgd: '#2c7134', tgl: '#8fdb64', tgm: '#5fbf4c', tgk: '#1f5528',
  d: '#e6c891', dd: '#caa46a', dl: '#f4dfb0',
  w: '#4aa4e0', wd: '#2f7fc2', wl: '#86cdf3', wf: '#d4f1ff',
  tr: '#3f9446', trd: '#2b6e3c', trl: '#69bf55', trk: '#173f26', trn: '#7a5232', trnd: '#4f3420'
};
function R(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
function grass(c, X, Y, tx, ty, alt) {
  R(c, X, Y, 16, 16, PAL.g);
  const n = alt ? 3 : (hash(tx, ty, 3) < 0.5 ? 1 : 2);
  for (let k = 0; k < n; k++) {
    const x = X + 1 + Math.floor(hash(tx, ty, 10 + k) * 12), y = Y + 2 + Math.floor(hash(tx, ty, 20 + k) * 11);
    R(c, x, y, 1, 1, PAL.gd); R(c, x + 2, y, 1, 1, PAL.gd); R(c, x + 1, y + 1, 1, 1, PAL.gd); R(c, x + 1, y - 1, 1, 1, PAL.gl);
  }
  if (hash(tx, ty, 7) < 0.35) R(c, X + Math.floor(hash(tx, ty, 8) * 15), Y + Math.floor(hash(tx, ty, 9) * 15), 1, 1, PAL.gl);
}
const TALLG = new Map();
function tallGrass(c, X, Y, front, PL = PAL) {
  let m = TALLG.get(PL); if (!m) TALLG.set(PL, m = {});
  const k = front ? 'f' : 'b';
  if (!m[k]) { m[k] = mk(20, 16); tallGrassDraw(c2d(m[k]), 0, 0, front, PL); }
  c.drawImage(m[k], X, Y);
}
function tallGrassDraw(c, X, Y, front, PL) {
  const PAL = PL;
  if (!front) R(c, X, Y, 16, 16, PAL.tg);
  const rows = front ? [[15, 7]] : [[8, 6], [15, 7]];
  for (const [base, hgt] of rows) for (let i = 0; i < 6; i++) {
    const bx = X + ((i * 3 + (base === 8 ? 1 : 0)) % 16), h = hgt - (i % 2);
    for (let j = 0; j < h; j++) { const yy = Y + base - j; const col = j >= h - 2 ? PAL.tgl : j >= h - 4 ? PAL.tgm : PAL.tg; R(c, bx, yy, 1, 1, col); }
    R(c, bx, Y + base - h, 1, 1, PAL.tgk);
    R(c, bx + 1, Y + base - Math.floor(h / 2), 1, 1, PAL.tgd); R(c, bx + 1, Y + base, 1, 1, PAL.tgd);
    if (front) R(c, bx + 2, Y + base, 1, 1, PAL.tgd);
  }
  if (!front) for (let x = 0; x < 16; x++) R(c, X + x, Y + 15, 1, 1, x % 3 ? PAL.tgd : PAL.tgk);
}
function pathT(c, X, Y, tx, ty, nb, edge = PAL.g, PL = PAL) {
  const PAL = PL;
  R(c, X, Y, 16, 16, PAL.d);
  for (let k = 0; k < 3; k++) { const x = X + 1 + Math.floor(hash(tx, ty, 40 + k) * 13), y = Y + 1 + Math.floor(hash(tx, ty, 50 + k) * 13); R(c, x, y, 2, 1, PAL.dd); R(c, x, y - 1, 1, 1, PAL.dl); }
  const e = (side, i) => 1 + (hash(tx * 3 + i, ty * 5 + side, 60) < 0.45 ? 1 : 0);
  const ec = typeof edge === 'string' ? [edge, edge, edge, edge] : edge; // one colour, or one per side (u, d, l, r)
  for (let i = 0; i < 16; i++) {
    if (!nb.u) { const d = e(0, i); R(c, X + i, Y, 1, d, ec[0]); R(c, X + i, Y + d, 1, 1, PAL.dd); }
    if (!nb.d) { const d = e(1, i); R(c, X + i, Y + 16 - d, 1, d, ec[1]); R(c, X + i, Y + 15 - d, 1, 1, PAL.dl); }
    if (!nb.l) { const d = e(2, i); R(c, X, Y + i, d, 1, ec[2]); R(c, X + d, Y + i, 1, 1, PAL.dd); }
    if (!nb.r) { const d = e(3, i); R(c, X + 16 - d, Y + i, d, 1, ec[3]); R(c, X + 15 - d, Y + i, 1, 1, PAL.dd); }
  }
}
// a crown's shape and shading never change from tree to tree, only its wobble (five kinds), so they are worked out once
const TREE_T = [-2, -1, 0, 1, 2].map(k => {
  const t = [];
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    const dx = (x + 0.5 - 8) / 6.5, dy = (y + 0.5 - 7.4) / 6.35, r = dx * dx + dy * dy; // a round crown, outline and all, inside the tile
    const bump = 0.08 * Math.sin(Math.atan2(dy, dx) * 6 + k);
    if (r <= 1 + bump) { const lit = -(dx * 0.6 + dy * 0.8); t.push([1, lit > 0.5 ? 'trl' : lit > -0.15 ? 'tr' : 'trd', ((x + y * 3) % 7 === 0) && lit < 0.3 && lit > -0.4]); }
    else t.push([r <= 1.32 + bump && y < 14 ? 2 : 0]);
  }
  return t;
});
function tree(c, X, Y, tx, ty, PL = PAL) {
  const PAL = PL, T = TREE_T[(tx + ty) % 3 + 2];
  for (let y = 0; y < 16; y++) {
    let rc = null, rx = 0; // runs of one colour go down as one strip
    for (let x = 0; x < 16; x++) {
      const e = T[y * 16 + x]; let col = null;
      if (e[0] === 1) {
        col = PAL[e[1]];
        const h = hash(tx * 16 + x, ty * 16 + y, 77);
        if (h < 0.1 && col === PAL.tr) col = PAL.trl; else if (h > 0.92 && col !== PAL.trd) col = PAL.trd;
        if (e[2]) col = PAL.trd;
      } else if (e[0] === 2) col = PAL.trk;
      if (col !== rc) { if (rc) R(c, X + rx, Y + y, x - rx, 1, rc); rc = col; rx = x; }
    }
    if (rc) R(c, X + rx, Y + y, 16 - rx, 1, rc);
  }
  R(c, X + 6, Y + 13, 4, 3, PAL.trn); R(c, X + 6, Y + 13, 1, 3, PAL.trnd); R(c, X + 9, Y + 13, 1, 3, PAL.trnd); R(c, X + 7, Y + 15, 2, 1, PAL.trnd);
}
function flowers(c, X, Y, tx, ty, f) {
  grass(c, X, Y, tx, ty, false);
  const cols = [['#f4f0f6', '#f2c443'], ['#ff6f7d', '#ffe08a'], ['#ffd84a', '#f08a3a'], ['#9fb0ff', '#ffffff']];
  for (let k = 0; k < 2; k++) {
    const [pc, cc] = cols[Math.floor(hash(tx, ty, 90 + k) * 4)];
    const x = X + 3 + k * 8 - (k ? 0 : 0), y = Y + 4 + k * 6 + (f && k === 0 ? -1 : 0) + (!f && k === 1 ? -1 : 0);
    R(c, x, y - 1, 1, 1, pc); R(c, x - 1, y, 1, 1, pc); R(c, x + 1, y, 1, 1, pc); R(c, x, y + 1, 1, 1, pc); R(c, x, y, 1, 1, cc);
    R(c, x, y + 2, 1, 2, PAL.gk);
  }
}
function water(c, X, Y, tx, ty, nb, f) {
  R(c, X, Y, 16, 16, PAL.w);
  for (let k = 0; k < 2; k++) {
    const ph = (f + k * 2) % 4, x = X + ((Math.floor(hash(tx, ty, 30 + k) * 10) + ph) % 12) + 1, y = Y + 3 + k * 7 + Math.floor(hash(tx, ty, 31 + k) * 3);
    R(c, x, y, 3, 1, PAL.wl); if (ph % 2) R(c, x + 1, y - 1, 2, 1, PAL.wl);
  }
  if (!nb.u) { R(c, X, Y, 16, 3, PAL.wd); R(c, X, Y + 3, 16, 1, '#3b8fce'); }
  if (!nb.d) { R(c, X, Y + 15, 16, 1, PAL.wf); R(c, X, Y + 14, 16, 1, PAL.wl); }
  if (!nb.l) { R(c, X, Y, 1, 16, PAL.wf); R(c, X + 1, Y, 1, 16, PAL.wl); if (!nb.u) R(c, X, Y, 2, 3, PAL.wd); }
  if (!nb.r) { R(c, X + 15, Y, 1, 16, PAL.wf); R(c, X + 14, Y, 1, 16, PAL.wl); if (!nb.u) R(c, X + 14, Y, 2, 3, PAL.wd); }
}
function fence(c, X, Y, nb) {
  const w = '#c48a52', wd = '#8a5a32', k = '#3a2618';
  if (nb.l) { R(c, X, Y + 5, 8, 3, k); R(c, X, Y + 6, 8, 1, w); R(c, X, Y + 10, 8, 3, k); R(c, X, Y + 11, 8, 1, w); }
  if (nb.r) { R(c, X + 8, Y + 5, 8, 3, k); R(c, X + 8, Y + 6, 8, 1, w); R(c, X + 8, Y + 10, 8, 3, k); R(c, X + 8, Y + 11, 8, 1, w); }
  R(c, X + 5, Y + 2, 6, 13, k); R(c, X + 6, Y + 3, 4, 11, w); R(c, X + 9, Y + 3, 1, 11, wd); R(c, X + 6, Y + 3, 4, 1, '#e2b07a');
  R(c, X + 5, Y + 15, 6, 1, 'rgba(0,0,0,.18)');
}
function gate(c, X, Y) {
  R(c, X, Y + 2, 16, 13, '#3a2618'); R(c, X + 1, Y + 3, 14, 11, '#a8703f');
  for (let i = 0; i < 4; i++) R(c, X + 2 + i * 4, Y + 3, 1, 11, '#7a4a28');
  R(c, X + 1, Y + 6, 14, 1, '#7a4a28'); R(c, X + 1, Y + 10, 14, 1, '#7a4a28'); R(c, X + 1, Y + 3, 14, 1, '#d29a60');
}
function rock(c, X, Y) {
  const fill = (x, y) => { const dx = (x + 0.5 - 8) / 6.5, dy = (y + 0.5 - 9) / 5.8; return dx * dx + dy * dy <= 1; };
  R(c, X + 3, Y + 14, 11, 1, 'rgba(0,0,0,.2)');
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    if (fill(x, y)) { const lit = -((x - 8) / 6.5 * 0.6 + (y - 9) / 5.8 * 0.8); R(c, X + x, Y + y, 1, 1, lit > 0.45 ? '#d6d2dc' : lit > -0.2 ? '#aca6b8' : '#7f7890'); }
    else if (fill(x - 1, y) || fill(x + 1, y) || fill(x, y - 1) || fill(x, y + 1)) R(c, X + x, Y + y, 1, 1, '#3b3448');
  }
  R(c, X + 7, Y + 8, 3, 1, '#7f7890'); R(c, X + 9, Y + 9, 1, 2, '#7f7890');
}
function ledge(c, X, Y, tx, ty, nb) {
  grass(c, X, Y, tx, ty, false);
  R(c, X, Y + 9, 16, 1, PAL.gl); R(c, X, Y + 10, 16, 4, '#b98a52'); R(c, X, Y + 10, 16, 1, '#d6a86a'); R(c, X, Y + 13, 16, 1, '#8a6038'); R(c, X, Y + 14, 16, 2, PAL.gd);
  for (let i = 0; i < 16; i += 4) R(c, X + i + ((ty % 2) * 2), Y + 11, 1, 2, '#8a6038');
  if (!nb.l) { R(c, X, Y + 9, 1, 5, '#8a6038'); } if (!nb.r) { R(c, X + 15, Y + 9, 1, 5, '#8a6038'); }
}
function sign(c, X, Y) {
  R(c, X + 7, Y + 9, 2, 6, '#3a2618'); R(c, X + 7, Y + 9, 1, 5, '#8a5a32');
  R(c, X + 2, Y + 2, 12, 9, '#3a2618'); R(c, X + 3, Y + 3, 10, 7, '#d8a464'); R(c, X + 3, Y + 3, 10, 1, '#f0c88a'); R(c, X + 3, Y + 9, 10, 1, '#a8743f');
  R(c, X + 5, Y + 5, 6, 1, '#8a5a32'); R(c, X + 5, Y + 7, 4, 1, '#8a5a32'); R(c, X + 4, Y + 15, 8, 1, 'rgba(0,0,0,.18)');
}
// palms are drawn every frame (they stand over the animated water and sand), so each of the two ways a palm can
// lean is drawn once into a little picture, and every palm after that is a single copy of it
const PALM_IMG = {};
function palmTree(c, X, Y, tx, ty) {
  const lean = hash(tx, ty, 77) < 0.5 ? 1 : -1;
  let img = PALM_IMG[lean];
  if (!img) { img = PALM_IMG[lean] = mk(40, 32); palmDraw(img.getContext('2d'), 8, 14, lean); }
  c.drawImage(img, X - 8, Y - 14);
}
function palmDraw(c, X, Y, lean) {
  const k = '#2e2016';
  R(c, X + 2, Y + 12, 12, 3, 'rgba(150,110,50,.35)');
  const seg = []; for (let i = 0; i < 7; i++) seg.push([X + 6 + Math.round(i * 0.6 * lean) + (lean < 0 ? 2 : 0), Y + 11 - i * 3]);
  for (const [x, y] of seg) R(c, x - 1, y - 1, 5, 5, k);
  seg.forEach(([x, y], i) => { R(c, x, y, 3, 3, i % 2 ? '#a8763e' : '#c8935a'); R(c, x, y, 1, 3, '#dcae74'); });
  const [hx, hy] = seg[6], cx = hx + 1, cy = hy - 1;
  const fronds = [[-2.75, 11], [-2.2, 9], [-1.2, 7], [-0.45, 10], [0.1, 12], [2.6, 8], [0.75, 8]];
  const pts = fr => { const out = []; for (let t = 0; t <= 1.001; t += 0.1) out.push([Math.round(cx + Math.cos(fr[0]) * fr[1] * t), Math.round(cy + Math.sin(fr[0]) * fr[1] * t + t * t * 5), t]); return out; };
  for (const fr of fronds) for (const [x, y, t] of pts(fr)) R(c, x - 1, y - 1, t < 0.7 ? 4 : 3, 3, k);
  for (const fr of fronds) for (const [x, y, t] of pts(fr)) { R(c, x, y, t < 0.7 ? 2 : 1, 1, '#3f9a4a'); R(c, x, y - (t < 0.5 ? 0 : 0), 1, 1, t < 0.4 ? '#7fd06a' : '#4fae46'); }
  R(c, cx - 2, cy + 1, 3, 3, k); R(c, cx + 1, cy + 1, 3, 3, k); R(c, cx - 1, cy + 2, 2, 2, '#7a4e2c'); R(c, cx + 2, cy + 2, 2, 2, '#6a4224');
}
function lighthouse(c, X, Y) {
  const k = '#2a1f2a', x0 = X + 2;
  R(c, X, Y + 11, 16, 5, 'rgba(120,90,40,.3)');
  R(c, x0 - 1, Y + 11, 14, 5, k); R(c, x0, Y + 12, 12, 3, '#9a92a2'); R(c, x0, Y + 12, 12, 1, '#c6bfcc');
  for (let y = Y + 12, i = 0; y > Y - 26; y -= 6, i++) {
    const w = 10 - Math.floor(i / 2) * 1, xx = X + 8 - w / 2;
    R(c, xx - 1, y - 6, w + 2, 7, k); R(c, xx, y - 6, w, 6, i % 2 ? '#d8403a' : '#f6f1e6'); R(c, xx, y - 6, 2, 6, i % 2 ? '#e86a5a' : '#ffffff'); R(c, xx + w - 2, y - 6, 2, 6, i % 2 ? '#a82e2a' : '#d8d0c4');
  }
  R(c, X + 6, Y + 6, 4, 6, k); R(c, X + 7, Y + 7, 2, 5, '#7a4e2c');
  R(c, X + 2, Y - 27, 12, 3, k); R(c, X + 3, Y - 26, 10, 1, '#5a5468');
  R(c, X + 4, Y - 35, 8, 9, k); R(c, X + 5, Y - 34, 6, 7, '#ffe08a'); R(c, X + 6, Y - 33, 2, 5, '#fff8d0');
  R(c, X + 3, Y - 39, 10, 5, k); R(c, X + 4, Y - 38, 8, 3, '#a82e2a'); R(c, X + 7, Y - 41, 2, 3, k);
}
function boat(c, x, y, hull, trim, sail) {
  const k = '#2a1f2a';
  R(c, x, y + 3, 22, 6, k); R(c, x + 2, y + 9, 18, 1, k);
  R(c, x + 1, y + 4, 20, 4, hull); R(c, x + 3, y + 8, 16, 1, hull); R(c, x + 1, y + 4, 20, 1, trim); R(c, x + 4, y + 5, 14, 2, '#8a5a32'); R(c, x + 6, y + 5, 1, 2, '#b97f4a'); R(c, x + 12, y + 5, 1, 2, '#b97f4a');
  R(c, x - 1, y + 9, 24, 1, 'rgba(255,255,255,.55)');
  if (sail) { R(c, x + 10, y - 16, 2, 20, k); R(c, x + 10, y - 15, 1, 19, '#7a4e2c'); R(c, x + 12, y - 14, 8, 15, k); R(c, x + 12, y - 13, 7, 13, sail); R(c, x + 13, y - 13, 2, 12, '#ffffff'); R(c, x + 3, y - 10, 7, 11, k); R(c, x + 4, y - 9, 6, 9, sail); }
}
function sand(c, X, Y, tx, ty) { R(c, X, Y, 16, 16, '#efdca2'); for (let k = 0; k < 4; k++) R(c, X + Math.floor(hash(tx, ty, k) * 15), Y + Math.floor(hash(tx, ty, k + 9) * 15), 1, 1, '#d8bf80'); }

function gravel(c, X, Y, tx, ty) {
  R(c, X, Y, 16, 16, '#cdbd9f');
  for (let k = 0; k < 6; k++) { const x = X + Math.floor(hash(tx, ty, 70 + k) * 15), y = Y + Math.floor(hash(tx, ty, 80 + k) * 15); R(c, x, y, 1, 1, k % 2 ? '#b2a080' : '#e0d4bb'); }
  for (let k = 0; k < 2; k++) { const x = X + 1 + Math.floor(hash(tx, ty, 90 + k) * 12), y = Y + 1 + Math.floor(hash(tx, ty, 95 + k) * 12); R(c, x, y, 2, 2, '#a8957a'); R(c, x, y, 1, 1, '#d8ccb4'); }
}
const CLIFF = { b: '#a5845f', d: '#7e6146', l: '#c4a47c', k: '#4e3a2a', g: '#7cc95c', gk: '#3f8a3d', gl: '#a6e07a' };
function cliff(c, X, Y, tx, ty, nb, cp = CLIFF) {
  const { b, d, l, k } = cp, PAL = { g: cp.g, gk: cp.gk, gl: cp.gl };
  R(c, X, Y, 16, 16, b);
  for (let r = 0; r < 3; r++) { const yy = Y + 4 + r * 5; R(c, X, yy, 16, 1, d); R(c, X, yy - 1, 16, 1, l); const cx = X + Math.floor(hash(tx, ty * 3 + r, 61) * 13); R(c, cx, yy + 1, 1, 3, d); R(c, cx + 1, yy + 1, 1, 2, l); }
  if (!nb.u) { R(c, X, Y, 16, 4, PAL.g); R(c, X, Y + 4, 16, 1, PAL.gk); for (let i = 0; i < 16; i += 3) R(c, X + i + (tx % 2), Y + 4, 1, 2, PAL.gk); R(c, X, Y, 16, 1, PAL.gl); }
  if (!nb.d) { R(c, X, Y + 13, 16, 3, d); R(c, X, Y + 15, 16, 1, k); }
  if (!nb.l) { R(c, X, Y + (nb.u ? 0 : 4), 1, 16, k); R(c, X + 1, Y + (nb.u ? 0 : 5), 1, 16, l); }
  if (!nb.r) { R(c, X + 15, Y + (nb.u ? 0 : 4), 1, 16, k); R(c, X + 14, Y + (nb.u ? 0 : 5), 1, 16, d); }
}
function cloudT(c, X, Y, tx, ty, f) {
  R(c, X, Y, 16, 16, '#c7b6e6');
  for (let k = 0; k < 3; k++) {
    const x = X + ((Math.floor(hash(tx, ty, 20 + k) * 16) + f) % 16), y = Y + 2 + k * 5;
    R(c, Math.max(X, x - 3), y, Math.min(7, X + 16 - Math.max(X, x - 3)), 2, '#e9e0fa'); R(c, Math.max(X, x - 2), y + 2, Math.min(5, X + 16 - Math.max(X, x - 2)), 1, '#ab9ad4');
  }
}
function plank(c, X, Y, tx, ty, nb, wn, f) {
  water(c, X, Y, tx, ty, { u: 1, d: 1, l: 1, r: 1 }, f);
  const wood = '#b97f4a', wd = '#7a4e2c', wl = '#dcaa70', rail = '#5a3a20', horiz = nb.l || nb.r || (!nb.u && !nb.d);
  const t = nb.u ? 0 : 2, bt = nb.d ? 16 : 14, lf = nb.l ? 0 : 2, rt = nb.r ? 16 : 14;
  if (horiz) {
    R(c, X, Y + t, 16, bt - t, wd);
    for (let i = 0; i < 16; i += 4) { R(c, X + i, Y + t, 3, bt - t, wood); R(c, X + i, Y + t, 3, 1, wl); }
    if (!nb.u) { R(c, X, Y + 1, 16, 2, rail); R(c, X, Y + 1, 16, 1, '#8a5a32'); }
    if (!nb.d) { R(c, X, Y + 13, 16, 2, rail); R(c, X, Y + 15, 16, 1, 'rgba(0,0,0,.25)'); }
    if (!nb.r && !nb.l) {} else if (!nb.r) { R(c, X + 13, Y + 1, 3, 14, rail); }
  } else {
    R(c, X + lf, Y, rt - lf, 16, wd);
    for (let j = 0; j < 16; j += 4) { R(c, X + lf, Y + j, rt - lf, 3, wood); R(c, X + lf, Y + j, rt - lf, 1, wl); }
    if (!nb.l) R(c, X + 1, Y, 2, 16, rail); if (!nb.r) R(c, X + 13, Y, 2, 16, rail);
  }
}
// a small cobbled pad for a city lamp post to stand on, instead of bare grass
function lampPad(c, X, Y, tx, ty) {
  R(c, X + 1, Y + 7, 14, 9, '#6e6a76'); R(c, X, Y + 8, 16, 7, '#6e6a76');
  const st = [[1, 8, 5, 3], [6, 8, 4, 3], [10, 8, 5, 3], [0, 11, 4, 4], [4, 11, 5, 4], [9, 11, 4, 4], [13, 11, 3, 4]];
  for (const [i, [x, y, w, h]] of st.entries()) {
    const v = Math.floor(hash(tx * 7 + i, ty * 5 + i) * 3), col = ['#a8a4b0', '#9a96a4', '#b4b0ba'][v];
    R(c, X + x, Y + y, w - 1, h - 1, col); R(c, X + x, Y + y, w - 1, 1, '#c8c4cc');
  }
  R(c, X + 1, Y + 15, 14, 1, '#56525e');
}
function lampPost(c, X, Y, lit, f) {
  R(c, X + 4, Y + 14, 8, 2, 'rgba(0,0,0,.2)');
  R(c, X + 6, Y + 6, 4, 10, '#231a2b'); R(c, X + 7, Y + 6, 1, 9, '#5a5468'); R(c, X + 5, Y + 13, 6, 3, '#231a2b'); R(c, X + 6, Y + 13, 4, 1, '#5a5468');
  R(c, X + 3, Y, 10, 8, '#231a2b'); R(c, X + 5, Y - 1, 6, 1, '#231a2b');
  if (lit) {
    const g = ['#ffd866', '#ffe48a', '#ffcd4a'][f % 3];
    R(c, X + 4, Y + 1, 8, 6, g); R(c, X + 5, Y + 2, 2, 2, '#fffbe0'); R(c, X + 4, Y + 1, 8, 1, '#fff3b0');
    c.fillStyle = 'rgba(255,220,120,.16)'; c.fillRect(X, Y, 16, 12);
  } else { R(c, X + 4, Y + 1, 8, 6, '#4a4260'); R(c, X + 5, Y + 2, 2, 1, '#6a6284'); R(c, X + 9, Y + 4, 2, 2, '#3a3250'); }
  R(c, X + 3, Y + 7, 10, 1, '#231a2b');
}
function gateOpen(c, X, Y, left) {
  const px = left ? X : X + 13;
  R(c, px, Y + 1, 3, 15, '#3a2618'); R(c, px + 1, Y + 2, 1, 13, '#a8703f');
  const gx = left ? X + 3 : X + 11;
  R(c, gx, Y + 3, 2, 12, '#3a2618'); R(c, gx + (left ? 0 : 1), Y + 4, 1, 10, '#c48a52');
}
function machine(c, X, Y, tx, ty, f) {
  const k = '#231a2b';
  R(c, X + 1, Y - 3, 14, 18, k); R(c, X + 2, Y - 2, 12, 16, '#6a7080'); R(c, X + 2, Y - 2, 12, 2, '#8a90a2'); R(c, X + 2, Y + 11, 12, 3, '#4a5060');
  R(c, X + 3, Y + 1, 10, 7, '#3a3f4c'); R(c, X + 4, Y + 2, 4, 4, '#f4efe2'); R(c, X + 5, Y + 4, 2, 1, '#e8402a'); R(c, X + 6, Y + 3, 1, 1, '#e8402a');
  const on = (f + tx + ty) % 3; R(c, X + 10, Y + 2, 2, 2, on === 0 ? '#ff6a4a' : '#7a2a2a'); R(c, X + 10, Y + 5, 2, 2, on === 1 ? '#6aff8a' : '#2a6a3a');
  R(c, X + 4, Y + 9, 8, 1, '#c8783a'); R(c, X + 3, Y + 14, 10, 2, 'rgba(0,0,0,.25)');
}
function coreLamp(c, X, Y, lit, f) {
  const k = '#231a2b';
  R(c, X + 2, Y + 11, 12, 5, k); R(c, X + 3, Y + 12, 10, 3, '#a8643a');
  R(c, X + 3, Y - 4, 10, 16, k); R(c, X + 4, Y - 3, 8, 14, lit ? ['#ffe27a', '#fff0a8', '#ffd24a'][f % 3] : '#3a3450'); R(c, X + 5, Y - 2, 2, 4, lit ? '#fffbe0' : '#55507a');
  R(c, X + 2, Y - 6, 12, 3, k); R(c, X + 3, Y - 5, 10, 1, '#c8783a'); R(c, X + 7, Y - 3, 2, 14, 'rgba(0,0,0,.18)');
}

/* ---------- chapter 3 terrain ---------- */
const SPOOK = { tr: '#3d6670', trd: '#2a4752', trl: '#5f8f94', trk: '#0f1f28', trn: '#4a3a40', trnd: '#2e2228', tg: '#3a6a5e', tgd: '#24483f', tgl: '#7ac0a4', tgm: '#4f8a76', tgk: '#14302a', d: '#8a7a62', dd: '#6a5a46', dl: '#a8987e' };
const DRY = { tg: '#b89a4a', tgd: '#8a6e30', tgl: '#ead08a', tgm: '#ccb060', tgk: '#5a4420', d: '#d8b47a', dd: '#b8915a', dl: '#ecd2a0' };
const CANYON = { b: '#c98a5a', d: '#9a5e3a', l: '#e4ae7a', k: '#5a3020', g: '#efdca2', gk: '#c8ac6a', gl: '#fff0c4' };
const CAVE = { b: '#5e5068', d: '#43384e', l: '#7a6c86', k: '#1d1626', g: '#6e6078', gk: '#352a40', gl: '#8a7c96' };
function moss(c, X, Y, tx, ty, alt) {
  R(c, X, Y, 16, 16, '#47645a');
  for (let k = 0; k < (alt ? 4 : 2); k++) { const x = X + 1 + Math.floor(hash(tx, ty, 10 + k) * 12), y = Y + 2 + Math.floor(hash(tx, ty, 20 + k) * 11); R(c, x, y, 1, 1, '#36504a'); R(c, x + 2, y, 1, 1, '#36504a'); R(c, x + 1, y - 1, 1, 1, '#618478'); }
  if (hash(tx, ty, 7) < 0.4) R(c, X + Math.floor(hash(tx, ty, 8) * 15), Y + Math.floor(hash(tx, ty, 9) * 15), 1, 1, '#5f7f72');
}
function caveFloor(c, X, Y, tx, ty) {
  R(c, X, Y, 16, 16, '#4d4258');
  for (let k = 0; k < 5; k++) { const x = X + Math.floor(hash(tx, ty, 70 + k) * 15), y = Y + Math.floor(hash(tx, ty, 80 + k) * 15); R(c, x, y, 1, 1, k % 2 ? '#3d3448' : '#5e536c'); }
  if (hash(tx, ty, 91) < 0.4) { const x = X + 2 + Math.floor(hash(tx, ty, 92) * 10), y = Y + 2 + Math.floor(hash(tx, ty, 93) * 10); R(c, x, y, 3, 2, '#3d3448'); R(c, x, y, 2, 1, '#6a5e78'); }
}
function crystal(c, X, Y, tx, f) {
  const k = '#1d1626', g = ['#7ae8f0', '#9af4fa', '#6adce8'][f % 3];
  c.fillStyle = 'rgba(122,232,240,.18)'; c.fillRect(X, Y, 16, 16);
  const sh = [[3, 6, 4, 9], [7, 1, 4, 14], [11, 5, 3, 10]];
  for (const [x, y, w, h] of sh) { R(c, X + x - 1, Y + y, w + 2, h + 1, k); R(c, X + x + Math.floor(w / 2) - 1, Y + y - 2, 2, 2, k); }
  for (const [x, y, w, h] of sh) { R(c, X + x, Y + y, w, h, g); R(c, X + x + Math.floor(w / 2) - 1, Y + y - 1, 2, 1, g); R(c, X + x, Y + y, 1, h, '#d8ffff'); R(c, X + x + w - 1, Y + y + 1, 1, h - 1, '#3aa0b8'); }
  R(c, X + 2, Y + 14, 12, 2, '#2a2236');
}
function ladderT(c, X, Y, down) {
  if (down) { R(c, X + 1, Y + 2, 14, 13, '#1d1626'); R(c, X + 2, Y + 3, 12, 11, '#0c0812'); R(c, X + 2, Y + 3, 12, 2, '#2a2236'); }
  else { c.fillStyle = 'rgba(255,240,200,.22)'; c.fillRect(X + 2, Y, 12, 16); }
  for (const x of [4, 11]) { R(c, X + x, Y + (down ? 3 : -4), 1, down ? 11 : 18, '#3a2618'); R(c, X + x, Y + (down ? 3 : -4), 1, down ? 3 : 18, '#a8703f'); }
  for (let y = down ? 4 : -2; y < (down ? 9 : 14); y += 4) R(c, X + 4, Y + y, 8, 1, '#c48a52');
}
function caveMouth(c, X, Y) {
  R(c, X + 2, Y + 5, 12, 11, '#1d1626'); R(c, X + 4, Y + 3, 8, 2, '#1d1626');
  R(c, X + 3, Y + 6, 10, 10, '#0c0812'); R(c, X + 5, Y + 4, 6, 2, '#0c0812');
  R(c, X + 2, Y + 15, 12, 1, '#3a2a30');
}
function cactus(c, X, Y, tx) {
  const k = '#1f3a24', g = '#4f9a4a', l = '#7ac46a', d = '#356e36';
  R(c, X + 3, Y + 14, 10, 2, 'rgba(0,0,0,.18)');
  R(c, X + 5, Y + 1, 6, 14, k); R(c, X + 6, Y + 2, 4, 13, g); R(c, X + 6, Y + 2, 1, 13, l); R(c, X + 9, Y + 3, 1, 12, d);
  const L = tx % 2;
  R(c, X + 1, Y + 5 + L, 4, 7, k); R(c, X + 2, Y + 6 + L, 2, 5, g); R(c, X + 2, Y + 10 + L, 4, 2, k); R(c, X + 3, Y + 10 + L, 2, 1, g);
  R(c, X + 11, Y + 3 + (1 - L) * 2, 4, 6, k); R(c, X + 12, Y + 4 + (1 - L) * 2, 2, 4, g); R(c, X + 10, Y + 7 + (1 - L) * 2, 3, 2, k);
  R(c, X + 7, Y, 2, 1, '#ff7e9a'); for (const [a, b] of [[7, 5], [8, 9], [3, 8], [12, 6]]) R(c, X + a, Y + b, 1, 1, '#d8f0c0');
}
function wispStone(c, X, Y, tx) {
  const k = '#1d1626', s = '#8a8aa0', l = '#aeb0c4', d = '#62627a';
  R(c, X + 3, Y + 14, 11, 2, 'rgba(0,0,0,.22)');
  R(c, X + 3, Y + 4, 10, 12, k); R(c, X + 4, Y + 2, 8, 2, k); R(c, X + 5, Y + 1, 6, 1, k);
  R(c, X + 4, Y + 4, 8, 11, s); R(c, X + 5, Y + 2, 6, 2, s); R(c, X + 4, Y + 4, 2, 11, l); R(c, X + 10, Y + 5, 2, 10, d);
  R(c, X + 7, Y + 5, 2, 1, d); R(c, X + 6, Y + 6, 4, 4, d); R(c, X + 7, Y + 7, 2, 2, '#c8b8f0'); R(c, X + 6, Y + 10, 4, 1, d);
  if (tx % 3 === 0) R(c, X + 5, Y + 12, 2, 2, '#4f7a5a');
}
function shrooms(c, X, Y, tx, ty, f) {
  const g = ['#7af0d0', '#a8fff0', '#5ad8b8'][f % 3];
  c.fillStyle = 'rgba(122,240,208,.16)'; c.fillRect(X + 1, Y + 3, 14, 12);
  for (const [x, y, r] of [[4, 10, 3], [10, 8, 2], [11, 13, 2]]) {
    R(c, X + x, Y + y, 1, 4, '#d8e8e0'); R(c, X + x - r, Y + y - 1, r * 2 + 1, 2, '#1d2a2a'); R(c, X + x - r + 1, Y + y - 2, r * 2 - 1, 1, '#1d2a2a');
    R(c, X + x - r + 1, Y + y - 1, r * 2 - 1, 1, g); R(c, X + x - r + 2, Y + y - 2, Math.max(1, r * 2 - 3), 1, '#e8fff8');
  }
}
function vines(c, X, Y, tx, ty, f) {
  for (let i = 0; i < 16; i += 2) { const h = 4 + Math.floor(hash(tx * 9 + i, ty, 3) * 9); R(c, X + i, Y, 2, 16, '#2a1f38'); R(c, X + i + (i % 4 ? 1 : 0), Y + h, 1, 16 - h, '#4a3a62'); }
  for (let k = 0; k < 5; k++) { const x = X + 1 + Math.floor(hash(tx, ty, 40 + k) * 13), y = Y + 1 + Math.floor(hash(tx, ty, 50 + k) * 13); R(c, x, y, 3, 1, '#5e4a7a'); R(c, x + 1, y - 1, 1, 3, '#5e4a7a'); }
  const glow = ['#c89af0', '#e8c8ff', '#a87ae0'];
  for (let k = 0; k < 4; k++) { const x = X + 2 + Math.floor(hash(tx, ty, 60 + k) * 11), y = Y + 2 + Math.floor(hash(tx, ty, 70 + k) * 11); R(c, x, y, 2, 2, glow[(f + k) % 3]); }
}
function flagstone(c, X, Y, tx, ty) {
  R(c, X, Y, 16, 16, '#a8a2c0');
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const o = (j + ty) % 2 ? 4 : 0, x = X + ((i * 8 + o) % 16); R(c, x + 1, Y + j * 8 + 1, 7, 6, hash(tx * 2 + i, ty * 2 + j, 4) < 0.5 ? '#b8b2d0' : '#aea8c6'); R(c, x + 1, Y + j * 8 + 1, 7, 1, '#cac4e0'); }
  R(c, X, Y + 7, 16, 1, '#8a84a4'); R(c, X, Y + 15, 16, 1, '#8a84a4');
}
function pillarT(c, X, Y, f) {
  const k = '#1d1626';
  R(c, X + 2, Y + 13, 12, 3, k); R(c, X + 3, Y + 13, 10, 2, '#8a84a4');
  R(c, X + 3, Y - 6, 10, 20, k); R(c, X + 4, Y - 5, 8, 18, '#d8d4e8'); R(c, X + 4, Y - 5, 2, 18, '#f2f0fa'); R(c, X + 10, Y - 5, 2, 18, '#aaa4c4');
  for (let y = -2; y < 12; y += 4) R(c, X + 7, Y + y, 1, 3, '#b8b2d0');
  const g = ['#b89af0', '#d8c0ff', '#9a7ae0'][f % 3];
  R(c, X + 5, Y - 11, 6, 6, k); R(c, X + 6, Y - 12, 4, 1, k); R(c, X + 6, Y - 11, 4, 5, g); R(c, X + 6, Y - 11, 1, 3, '#f4eaff');
}
function altarT(c, X, Y, tx) {
  const k = '#1d1626';
  R(c, X, Y + 3, 16, 13, k); R(c, X + 1, Y + 4, 14, 11, '#9a94b8'); R(c, X + 1, Y + 4, 14, 2, '#c8c2e0'); R(c, X + 1, Y + 13, 14, 2, '#6a6488');
  for (let i = 3; i < 13; i += 4) R(c, X + i, Y + 8, 2, 2, '#c8a8ff');
}

/* indoor */
function floorT(c, X, Y, tx, ty) {
  R(c, X, Y, 16, 16, '#d49c62');
  for (let r = 0; r < 4; r++) { R(c, X, Y + r * 4 + 3, 16, 1, '#ad7442'); const off = Math.floor(hash(tx, ty * 4 + r, 5) * 12) + 2; R(c, X + off, Y + r * 4, 1, 3, '#b98048'); R(c, X, Y + r * 4, 16, 1, '#e2b07a'); }
}
function stoneT(c, X, Y, tx, ty) {
  R(c, X, Y, 16, 16, '#c8c0b6');
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const sh = (i + j + tx + ty) % 2; R(c, X + i * 8 + 1, Y + j * 8 + 1, 7, 7, sh ? '#bdb4a8' : '#cfc8be'); R(c, X + i * 8 + 1, Y + j * 8 + 1, 7, 1, '#ddd6cd'); }
  R(c, X, Y, 16, 1, '#a39a8e'); R(c, X, Y + 8, 16, 1, '#a39a8e'); R(c, X, Y, 1, 16, '#a39a8e'); R(c, X + 8, Y, 1, 16, '#a39a8e');
}
function wallTop(c, X, Y) { R(c, X, Y, 16, 16, '#4b3442'); R(c, X, Y + 12, 16, 3, '#6b4a58'); R(c, X, Y + 15, 16, 1, '#2f1f2a'); for (let i = 0; i < 16; i += 8) R(c, X + i, Y + 2, 6, 1, '#5a3f4e'); }
function wallFace(c, X, Y, style) {
  const st = { paper: ['#f2e1bf', '#e5cfa6', '#9a6a46'], stone: ['#b9b1a8', '#a49c92', '#6f675f'], log: ['#c9915a', '#a8743f', '#6f4a2a'], inn: ['#f6dcc0', '#ecc9a4', '#8a4a3a'] }[style || 'paper'];
  R(c, X, Y, 16, 16, st[0]);
  if (style === 'stone') { for (let r = 0; r < 3; r++) { R(c, X, Y + r * 5 + 1, 16, 1, st[1]); R(c, X + (r % 2 ? 4 : 10), Y + r * 5 + 1, 1, 5, st[1]); } }
  else if (style === 'log') { for (let r = 0; r < 4; r++) { R(c, X, Y + r * 4 + 3, 16, 1, st[1]); R(c, X, Y + r * 4, 16, 1, '#dca56c'); } }
  else for (let i = 1; i < 16; i += 4) R(c, X + i, Y, 1, 13, st[1]);
  R(c, X, Y, 16, 2, 'rgba(0,0,0,.18)'); R(c, X, Y + 13, 16, 3, st[2]); R(c, X, Y + 13, 16, 1, '#c79a6c');
}
function windowT(c, X, Y, style) { wallFace(c, X, Y, style); R(c, X + 2, Y + 2, 12, 10, '#5a3e36'); R(c, X + 3, Y + 3, 10, 8, '#9fd8f2'); R(c, X + 3, Y + 3, 10, 2, '#c9ecff'); R(c, X + 8, Y + 3, 1, 8, '#5a3e36'); R(c, X + 3, Y + 7, 10, 1, '#5a3e36'); R(c, X + 4, Y + 4, 2, 1, '#fff'); R(c, X + 1, Y + 12, 14, 1, '#8a5a3a'); }
function shelfT(c, X, Y, tx) {
  R(c, X, Y, 16, 16, '#5a3a28'); R(c, X + 1, Y + 1, 14, 14, '#7a5034');
  const bc = ['#d4574a', '#4f7fc9', '#e8b84a', '#4f9a5a', '#9a6ac0', '#e0e0e0'];
  for (let r = 0; r < 2; r++) { let x = X + 2; let i = 0; while (x < X + 14) { const w = 1 + Math.floor(hash(tx, r * 9 + i, 4) * 2), h = 4 + Math.floor(hash(tx, r * 7 + i, 5) * 2); R(c, x, Y + 2 + r * 7 + (6 - h), w, h, bc[Math.floor(hash(tx * 3 + i, r, 6) * 6)]); x += w + (hash(tx, i, 8) < 0.2 ? 1 : 0); i++; } R(c, X + 1, Y + 8 + r * 7, 14, 1, '#4a2e20'); }
}
function hearth(c, X, Y, f) {
  R(c, X, Y, 16, 16, '#8a8290'); for (let r = 0; r < 4; r++) for (let i = 0; i < 2; i++) R(c, X + (r % 2 ? 0 : 4) + i * 8, Y + r * 4, 7, 3, r % 2 ? '#a69eac' : '#9a92a2');
  R(c, X + 3, Y + 5, 10, 11, '#2b1d22'); R(c, X + 2, Y + 3, 12, 2, '#6a626e');
  const fl = [[5, 9, '#ff7a2a'], [8, 7, '#ffb33a'], [10, 10, '#ff7a2a'], [7, 11, '#fff0a0']];
  fl.forEach(([x, y, col], i) => { const h = 4 + ((f + i) % 3); R(c, X + x, Y + 15 - h + (i === 3 ? 2 : 0), 2, h - (i === 3 ? 2 : 0), col); });
  R(c, X + 4, Y + 14, 8, 2, '#5a3a28');
}
function tableT(c, X, Y, nb, top = '#c07a40', face = '#8a5228') {
  R(c, X, Y, 16, 16, top); R(c, X, Y, 16, 1, tone(top, 0.08, 1));
  if (!nb.l) R(c, X, Y, 1, 16, '#3a2618'); if (!nb.r) R(c, X + 15, Y, 1, 16, '#3a2618'); if (!nb.u) R(c, X, Y, 16, 1, '#3a2618');
  if (!nb.d) { R(c, X, Y + 11, 16, 4, face); R(c, X, Y + 11, 16, 1, '#3a2618'); R(c, X, Y + 15, 16, 1, '#3a2618'); if (!nb.l) R(c, X, Y + 11, 1, 5, '#3a2618'); if (!nb.r) R(c, X + 15, Y + 11, 1, 5, '#3a2618'); }
}
function rugT(c, X, Y, nb) {
  R(c, X, Y, 16, 16, '#c8504a');
  for (let i = 2; i < 16; i += 4) for (let j = 2; j < 16; j += 4) R(c, X + i, Y + j, 1, 1, '#e88a6a');
  const t = '#f2c443';
  if (!nb.u) R(c, X, Y + 1, 16, 1, t); if (!nb.d) R(c, X, Y + 14, 16, 1, t); if (!nb.l) R(c, X + 1, Y, 1, 16, t); if (!nb.r) R(c, X + 14, Y, 1, 16, t);
}
function lanternIcon(c, x, y, glow) {
  R(c, x + 2, y, 4, 1, '#3a2618'); R(c, x + 3, y - 1, 2, 1, '#3a2618');
  R(c, x, y + 1, 8, 2, '#5a3a28'); R(c, x + 1, y + 3, 6, 6, '#3a2618'); R(c, x + 2, y + 3, 4, 6, glow); R(c, x + 2, y + 3, 2, 2, '#fffbe0'); R(c, x, y + 9, 8, 2, '#5a3a28');
}

/* ================= buildings ================= */
function building(c, b) {
  const X = b.x * 16, Y = b.y * 16, w = b.w * 16, h = b.h * 16, k = '#2a1f2a';
  const wallH = b.kind === 'store' ? 60 : b.kind === 'hall' || b.kind === 'lodge' ? 34 : 26, roofH = h - wallH;
  const th = b.kind === 'hall' && b.theme && typeof HALL_T !== 'undefined' ? HALL_T[b.theme].ext : null;
  const rc = (th && th.roof) || b.roof, rr = ramp(rc);
  const wall = th ? th.wall : { house: ['#f4e7cc', '#d9c6a2'], lodge: ['#c48a52', '#9a6434'], inn: ['#f8e0c2', '#e2bf98'], shop: ['#eef0f4', '#c8ccd8'], hall: ['#b8b2aa', '#958e86'], boutique: ['#fbf1f2', '#e2c8cc'], store: ['#ece4d4', '#cdbfa6'] }[b.kind];
  // walls
  R(c, X + 1, Y + roofH - 2, w - 2, wallH + 2, k); R(c, X + 2, Y + roofH, w - 4, wallH - 1, wall[0]);
  if (b.kind === 'lodge') for (let yy = Y + roofH + 3; yy < Y + h - 2; yy += 4) { R(c, X + 2, yy, w - 4, 1, wall[1]); R(c, X + 2, yy - 2, w - 4, 1, '#dca56c'); }
  else if (th) th.pat(c, X + 2, Y + roofH, w - 4, wallH - 1);
  else if (b.kind === 'hall') for (let r = 0, yy = Y + roofH + 2; yy < Y + h - 3; yy += 6, r++) { R(c, X + 2, yy, w - 4, 1, wall[1]); for (let xx = X + 4 + (r % 2) * 6; xx < X + w - 3; xx += 12) R(c, xx, yy, 1, 6, wall[1]); }
  else if (b.kind === 'store') { for (let yy = Y + roofH + 4; yy < Y + h - 4; yy += 5) R(c, X + 2, yy, w - 4, 1, wall[1]); R(c, X + 2, Y + roofH, 4, wallH - 1, '#8a6a4a'); R(c, X + w - 6, Y + roofH, 4, wallH - 1, '#8a6a4a'); }
  else { R(c, X + 2, Y + roofH, 3, wallH - 1, '#9a6a46'); R(c, X + w - 5, Y + roofH, 3, wallH - 1, '#9a6a46'); }
  R(c, X + 2, Y + h - 4, w - 4, 3, '#a2968a'); R(c, X + 2, Y + h - 4, w - 4, 1, '#c6bcb0');
  R(c, X + 2, Y + roofH, w - 4, 3, 'rgba(0,0,0,.22)');
  // roof
  R(c, X, Y + 2, w, roofH - 2, k); R(c, X + 1, Y, w - 2, roofH, k);
  R(c, X + 1, Y + 3, w - 2, roofH - 5, rc);
  for (let yy = Y + 6, r = 0; yy < Y + roofH - 3; yy += 5, r++) { R(c, X + 1, yy, w - 2, 1, rr.sh); for (let xx = X + 3 + (r % 2) * 4; xx < X + w - 2; xx += 8) R(c, xx, yy - 4, 1, 4, rr.sh); }
  R(c, X + 1, Y + 1, w - 2, 3, rr.hi); R(c, X + 1, Y + 1, w - 2, 1, tone(rc, 0.2, 1));
  R(c, X + 1, Y + roofH - 3, w - 2, 2, rr.dk);
  if (b.kind === 'house' || b.kind === 'inn') { const cx = X + w - 22; R(c, cx, Y - 6, 9, 10, k); R(c, cx + 1, Y - 5, 7, 9, '#b25a46'); R(c, cx + 1, Y - 5, 7, 2, '#d8826a'); R(c, cx + 1, Y - 1, 7, 1, '#8a4032'); }
  // door
  const dx = (b.door[0] - b.x) * 16 + X, dy = Y + h - 20;
  const doorC = (th && th.door) || (b.kind === 'hall' ? '#6a5a80' : '#9a5f34');
  R(c, dx + 2, dy - 1, 12, 20, k); R(c, dx + 3, dy, 10, 18, doorC);
  R(c, dx + 3, dy, 10, 1, tone(doorC, 0.12, 1)); R(c, dx + 7, dy + 1, 1, 17, 'rgba(0,0,0,.25)'); R(c, dx + 10, dy + 9, 2, 2, '#ffd25a');
  R(c, dx + 1, Y + h - 2, 14, 2, '#8a8078');
  // windows
  const winY = Y + roofH + Math.max(4, Math.floor((wallH - 16) / 2));
  const wins = [];
  for (let tx = b.x; tx < b.x + b.w; tx++) { if (Math.abs(tx - b.door[0]) >= 1 && tx > b.x - 1 && tx < b.x + b.w) { if (b.w <= 5 ? (tx === b.x + 1 || tx === b.x + b.w - 2) && tx !== b.door[0] : (tx - b.x) % 2 === 1 && tx !== b.door[0] && Math.abs(tx - b.door[0]) > 0) wins.push(tx); } }
  if (b.kind === 'store') {
    // four big display windows with dressed mannequins
    const tees = b.tees || ['#c8783a', '#3f7f4a', '#34303e', '#4f9ae0'];
    [8, 40, w - 66, w - 34].forEach((ox, i) => {
      const wx = X + ox, wy = Y + roofH + 26, col = tees[i % tees.length], pc = ['#4a4458', '#b8a074', '#3c4a7c', '#2f2b38'][i % 4];
      R(c, wx, wy, 26, 28, k); R(c, wx + 1, wy + 1, 24, 26, '#f6efe0'); R(c, wx + 1, wy + 1, 24, 4, '#fff8ea'); R(c, wx + 1, wy + 21, 24, 6, '#d8c4a4');
      R(c, wx + 3, wy + 2, 1, 6, '#ffffff'); R(c, wx + 5, wy + 2, 1, 3, '#ffffff');
      const mx = wx + 9;
      R(c, mx + 3, wy + 4, 4, 4, '#231a2b'); R(c, mx + 3, wy + 5, 4, 3, '#e8dcc8');
      R(c, mx, wy + 8, 10, 7, '#231a2b'); R(c, mx + 1, wy + 9, 8, 5, col); R(c, mx + 2, wy + 9, 6, 1, tone(col, 0.1, 1));
      R(c, mx + 2, wy + 15, 6, 5, '#231a2b'); R(c, mx + 3, wy + 15, 4, 4, pc); R(c, mx + 4, wy + 20, 2, 2, '#5a5468'); R(c, mx + 1, wy + 22, 8, 1, '#3a3448');
      if (i === 3) { R(c, mx + 2, wy + 2, 6, 2, '#231a2b'); R(c, mx + 3, wy + 2, 4, 1, '#d8403a'); }
      if (i === 0) { R(c, mx + 3, wy + 6, 4, 1, '#3a3448'); }
    });
    const ay = Y + roofH + 19; R(c, X + 2, ay, w - 4, 5, k); for (let xx = X + 3; xx < X + w - 3; xx += 4) R(c, xx, ay + 1, 2, 4, ((xx - X) >> 2) % 2 ? '#fff6e2' : b.aw || '#c8783a');
  }
  for (const tx of (b.kind === 'store' ? [] : wins)) {
    const wx = (tx - b.x) * 16 + X + 2;
    R(c, wx, winY, 12, 12, k); R(c, wx + 1, winY + 1, 10, 10, b.kind === 'hall' ? (th && th.win) || '#8ab0d8' : '#9fd8f2'); R(c, wx + 1, winY + 1, 10, 3, '#cfeeff'); R(c, wx + 6, winY + 1, 1, 10, k); R(c, wx + 1, winY + 6, 10, 1, k); R(c, wx + 2, winY + 2, 2, 1, '#fff');
    if (b.kind === 'shop') { for (let i = 0; i < 14; i += 2) R(c, wx - 1 + i, winY - 4, 2, 3, i % 4 ? '#ffffff' : '#4a86d0'); R(c, wx - 1, winY - 1, 14, 1, '#2f5ea6'); }
    else if (b.kind === 'boutique' || b.kind === 'store') {
      // a little shirt (or a mannequin in the big store) in each display window, under a striped awning
      const tc = (b.tees || ['#e0483e', '#3f7fd0', '#f2c443', '#4fae46'])[(tx * 7 + b.y) % (b.tees || [0, 0, 0, 0]).length];
      R(c, wx + 1, winY + 1, 10, 10, '#f6efe0'); R(c, wx + 1, winY + 8, 10, 3, '#e2d2b8');
      if (b.kind === 'store') { R(c, wx + 5, winY + 1, 2, 2, '#c8b49a'); R(c, wx + 3, winY + 3, 6, 4, tc); R(c, wx + 4, winY + 7, 4, 3, '#4a4458'); R(c, wx + 5, winY + 10, 2, 1, '#8a7a6a'); }
      else { R(c, wx + 2, winY + 3, 8, 2, tc); R(c, wx + 3, winY + 5, 6, 4, tc); R(c, wx + 5, winY + 3, 2, 1, '#f6efe0'); }
      const aw = b.aw || '#e05a7a';
      for (let i = 0; i < 14; i += 2) R(c, wx - 1 + i, winY - 4, 2, 4, (i / 2) % 2 ? '#ffffff' : aw); R(c, wx - 1, winY, 14, 1, tone(aw, -0.25, 1));
    }
    else if (b.kind !== 'hall') { R(c, wx - 1, winY + 12, 14, 3, '#8a5a3a'); R(c, wx, winY + 11, 3, 2, '#ff6f7d'); R(c, wx + 5, winY + 11, 3, 2, '#ffd84a'); R(c, wx + 9, winY + 11, 3, 2, '#ff6f7d'); }
  }
  // signage
  if (b.label || b.kind === 'inn' || b.kind === 'shop' || b.kind === 'hall' || b.kind === 'boutique' || b.kind === 'store') {
    const label = b.label || (b.kind === 'inn' ? 'INN' : b.kind === 'shop' ? 'SHOP' : b.kind === 'boutique' ? 'CLOTHES' : b.kind === 'store' ? 'OUTFITTERS' : 'TRIAL'), lw = label.length * 8 + 6, lx = b.kind === 'store' ? X + w / 2 - lw / 2 : dx + 8 - lw / 2, ly = b.kind === 'store' ? Y + roofH + 4 : dy - 13;
    R(c, lx, ly, lw, 12, k); R(c, lx + 1, ly + 1, lw - 2, 10, b.lc || (b.kind === 'inn' ? '#e8693a' : b.kind === 'shop' ? '#3f7fd0' : b.kind === 'boutique' ? (b.aw || '#e05a7a') : b.kind === 'store' ? '#8a5a3a' : (th && th.sign) || '#6a4a9a'));
    text(label, lx + 3, ly + 2, '#fff6e2', c);
  }
  if (b.kind === 'lodge') { lanternIcon(c, dx + 17, dy - 2, '#ffc24a'); const sx2 = X + 6; R(c, sx2, Y + roofH + 6, 20, 12, k); R(c, sx2 + 1, Y + roofH + 7, 18, 10, '#e9d3a3'); R(c, sx2 + 6, Y + roofH + 9, 8, 6, '#4f9a5a'); R(c, sx2 + 9, Y + roofH + 8, 2, 8, '#2f6a3a'); }
  if (b.kind === 'hall') for (const bx of [X + 8, X + w - 20]) { R(c, bx, Y + roofH + 4, 12, 20, k); R(c, bx + 1, Y + roofH + 5, 10, 17, b.banner || '#7a4ab0'); if (th) hallEmblem(c, b.theme, bx + 2, Y + roofH + 8, '#f2c443'); else { R(c, bx + 4, Y + roofH + 9, 4, 6, '#f2c443'); R(c, bx + 3, Y + roofH + 12, 6, 2, '#f2c443'); } R(c, bx + 1, Y + roofH + 20, 3, 3, b.banner || '#7a4ab0'); R(c, bx + 8, Y + roofH + 20, 3, 3, b.banner || '#7a4ab0'); }
  if (th && th.deco) th.deco(c, { X, Y, w, h, roofH, wallH, dx, dy, k, b });
}

/* ================= little sprites ================= */
function itemBall(c, x, y) {
  R(c, x + 3, y + 12, 10, 2, 'rgba(0,0,0,.2)');
  R(c, x + 4, y + 4, 8, 9, '#3a2618'); R(c, x + 3, y + 6, 10, 6, '#3a2618');
  R(c, x + 5, y + 5, 6, 7, '#e8a24a'); R(c, x + 4, y + 7, 8, 4, '#e8a24a'); R(c, x + 5, y + 5, 3, 2, '#ffd58a'); R(c, x + 4, y + 9, 8, 1, '#b5452a'); R(c, x + 7, y + 3, 2, 2, '#3a2618');
}
function bubble(c, x, y, ch = '!') {
  R(c, x + 3, y, 10, 11, '#231a2b'); R(c, x + 2, y + 1, 12, 9, '#231a2b'); R(c, x + 4, y + 1, 8, 9, '#fff'); R(c, x + 3, y + 2, 10, 7, '#fff'); R(c, x + 7, y + 11, 2, 2, '#231a2b');
  if (ch === '!') { R(c, x + 7, y + 2, 2, 4, '#e8402a'); R(c, x + 7, y + 7, 2, 2, '#e8402a'); } else { R(c, x + 5, y + 5, 2, 2, '#ff6f8a'); R(c, x + 9, y + 5, 2, 2, '#ff6f8a'); R(c, x + 6, y + 7, 4, 1, '#ff6f8a'); R(c, x + 7, y + 8, 2, 1, '#ff6f8a'); }
}
const LANT = {};
function lanternSpr(open) {
  const k = open ? 'o' : 'c'; if (LANT[k]) return LANT[k];
  const c = mk(12, 14), x = c.getContext('2d');
  R(x, 4, 0, 4, 1, '#231a2b'); R(x, 3, 1, 1, 2, '#231a2b'); R(x, 8, 1, 1, 2, '#231a2b');
  R(x, 1, 3, 10, 2, '#231a2b'); R(x, 2, 3, 8, 1, '#b5452a');
  R(x, 1, 5, 10, 7, '#231a2b'); R(x, 2, 5, 8, 7, open ? '#fff6c0' : '#ffc24a'); R(x, 2, 5, 3, 3, '#fffbe6'); R(x, 6, 5, 1, 7, '#e0902a');
  R(x, 1, 12, 10, 2, '#231a2b'); R(x, 2, 12, 8, 1, '#b5452a');
  return (LANT[k] = c);
}

/* ================= battle backgrounds ================= */
const BGC = {};
function battleBg(kind) {
  if (!['field', 'forest', 'hall', 'shore', 'peak', 'works', 'quarry', 'cave', 'canyon', 'dusk', 'shrine'].includes(kind)) kind = 'field';
  if (BGC[kind]) return BGC[kind];
  const c = mk(W, H), x = c2d(c);
  const sky = { field: ['#9fd6f2', '#e6f6ff'], forest: ['#5f9a7a', '#a8d8a0'], hall: ['#6a5a78', '#9a8aa8'], shore: ['#7fc8f0', '#e9f7ff'], peak: ['#4a3a7a', '#f2a07a'], works: ['#3a3446', '#5a5268'], quarry: ['#c9a27a', '#f4dcb0'], cave: ['#1d1626', '#3a3048'], canyon: ['#e8804a', '#ffe0a0'], dusk: ['#2a2050', '#d88aa0'], shrine: ['#0c0a22', '#3a2a6a'] }[kind];
  for (let y = 0; y < 80; y++) { const t = y / 80, band = Math.floor(t * 6) / 6; x.fillStyle = lerpHex(sky[0], sky[1], band); x.fillRect(0, y, W, 1); }
  if (kind === 'field') {
    x.fillStyle = '#ffffff'; for (const [cx, cy, r] of [[30, 18, 8], [40, 15, 9], [52, 19, 7], [130, 30, 6], [140, 27, 8], [150, 31, 6]]) { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }
    hills(x, 52, '#b6dcc0', 0.05, 10, 1); hills(x, 62, '#8cc888', 0.08, 8, 2); hills(x, 70, '#6fb860', 0.12, 5, 3);
    x.fillStyle = '#86cc62'; x.fillRect(0, 74, W, H - 74);
    for (let i = 0; i < 90; i++) { x.fillStyle = i % 3 ? '#76bd54' : '#9ad874'; x.fillRect(Math.floor(hash(i, 1, 2) * W), 76 + Math.floor(hash(i, 2, 2) * 100), 2, 1); }
  } else if (kind === 'forest') {
    for (let i = 0; i < 9; i++) { const tx = i * 22 - 6 + (i % 2) * 6; x.fillStyle = '#3c6a4c'; x.fillRect(tx, 10, 7, 66); x.fillStyle = '#2f5a3e'; x.fillRect(tx + 5, 10, 2, 66); }
    x.fillStyle = '#2f6a42'; for (let i = 0; i < 14; i++) { x.beginPath(); x.arc(i * 14, 6 + (i % 3) * 4, 14, 0, 7); x.fill(); }
    x.fillStyle = '#3f8a52'; for (let i = 0; i < 14; i++) { x.beginPath(); x.arc(i * 14 + 7, 2 + (i % 2) * 4, 10, 0, 7); x.fill(); }
    hills(x, 70, '#4f9a5a', 0.1, 4, 5);
    x.fillStyle = '#5ea85a'; x.fillRect(0, 74, W, H - 74);
    x.fillStyle = 'rgba(255,250,200,.18)'; for (const [a, b] of [[30, 60], [110, 150]]) { x.beginPath(); x.moveTo(a, 0); x.lineTo(a + 12, 0); x.lineTo(b + 20, 120); x.lineTo(b, 120); x.fill(); }
    for (let i = 0; i < 90; i++) { x.fillStyle = i % 3 ? '#4f9a4c' : '#78c06a'; x.fillRect(Math.floor(hash(i, 4, 2) * W), 76 + Math.floor(hash(i, 5, 2) * 100), 2, 1); }
  } else if (kind === 'shore') {
    x.fillStyle = '#ffffff'; for (const [cx, cy, r] of [[24, 14, 7], [34, 12, 8], [44, 15, 6], [120, 24, 6], [131, 22, 7]]) { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }
    x.fillStyle = '#3f8fd0'; x.fillRect(0, 48, W, 30); x.fillStyle = '#5aa8e2'; for (let i = 0; i < 40; i++) x.fillRect(Math.floor(hash(i, 7, 3) * W), 50 + Math.floor(hash(i, 8, 3) * 24), 6, 1);
    x.fillStyle = '#d8f0ff'; for (let i = 0; i < 18; i++) x.fillRect(Math.floor(hash(i, 9, 3) * W), 52 + Math.floor(hash(i, 3, 3) * 20), 3, 1);
    x.fillStyle = '#f0e2b4'; x.fillRect(0, 76, W, H - 76); x.fillStyle = '#ffffff'; x.fillRect(0, 75, W, 2);
    for (let i = 0; i < 80; i++) { x.fillStyle = i % 3 ? '#dcc890' : '#fff4d0'; x.fillRect(Math.floor(hash(i, 6, 2) * W), 78 + Math.floor(hash(i, 5, 2) * 100), 2, 1); }
  } else if (kind === 'peak') {
    for (let y = 0; y < 80; y++) { const t = y / 80, band = Math.floor(t * 8) / 8; x.fillStyle = lerpHex(sky[0], sky[1], band); x.fillRect(0, y, W, 1); }
    x.fillStyle = '#fff3d0'; for (let i = 0; i < 16; i++) x.fillRect(Math.floor(hash(i, 3, 4) * W), Math.floor(hash(i, 4, 4) * 30), 1, 1);
    hills(x, 58, '#7a5a8a', 0.04, 14, 4); hills(x, 66, '#9a76a2', 0.07, 8, 7);
    x.fillStyle = '#e8dcf6'; for (let i = 0; i < 12; i++) { x.beginPath(); x.arc(i * 16, 74 + (i % 2) * 2, 10, 0, 7); x.fill(); }
    x.fillStyle = '#b8a8c8'; x.fillRect(0, 78, W, H - 78);
    for (let i = 0; i < 90; i++) { x.fillStyle = i % 3 ? '#a898ba' : '#d0c4dc'; x.fillRect(Math.floor(hash(i, 4, 7) * W), 80 + Math.floor(hash(i, 5, 7) * 100), 2, 1); }
  } else if (kind === 'works') {
    for (let r = 0; r < 8; r++) for (let i = 0; i < 12; i++) { x.fillStyle = (r + i) % 2 ? '#4a4458' : '#524c62'; x.fillRect(i * 16 - (r % 2) * 8, r * 10, 15, 9); }
    for (const px of [20, 70, 150]) { x.fillStyle = '#231a2b'; x.fillRect(px, 0, 8, 76); x.fillStyle = '#c8783a'; x.fillRect(px + 1, 0, 6, 76); x.fillStyle = '#e8a060'; x.fillRect(px + 2, 0, 1, 76); }
    x.fillStyle = '#231a2b'; x.fillRect(96, 12, 34, 40); x.fillStyle = '#3a3450'; x.fillRect(98, 14, 30, 36); x.fillStyle = '#7a6aa8'; x.fillRect(104, 20, 18, 24); x.fillStyle = '#a898d8'; x.fillRect(106, 22, 4, 8);
    x.fillStyle = '#6a6478'; x.fillRect(0, 76, W, H - 76);
    for (let r = 0; r < 7; r++) for (let i = 0; i < 12; i++) { x.fillStyle = (r + i) % 2 ? '#5e586c' : '#726c80'; x.fillRect(i * 16, 76 + r * 16, 15, 15); }
  } else if (kind === 'quarry') {
    hills(x, 50, '#b48a62', 0.05, 14, 2); hills(x, 62, '#9a7452', 0.09, 9, 5); hills(x, 70, '#c4a27a', 0.14, 4, 3);
    x.fillStyle = '#d8c6a4'; x.fillRect(0, 74, W, H - 74);
    for (let i = 0; i < 90; i++) { x.fillStyle = i % 3 ? '#c0ac88' : '#eadcc0'; x.fillRect(Math.floor(hash(i, 1, 6) * W), 76 + Math.floor(hash(i, 2, 6) * 100), 2, 1); }
  } else if (kind === 'cave') {
    for (let i = 0; i < 12; i++) { const x0 = i * 16 + (i % 3) * 3, h = 14 + Math.floor(hash(i, 3, 5) * 26); x.fillStyle = '#2a2236'; x.beginPath(); x.moveTo(x0 - 6, 0); x.lineTo(x0 + 6, 0); x.lineTo(x0, h); x.fill(); x.fillStyle = '#3d3448'; x.fillRect(x0 - 1, 0, 2, h - 6); }
    hills(x, 66, '#2e2640', 0.06, 10, 3); hills(x, 72, '#3a3050', 0.1, 6, 8);
    for (const [cx, cy, h] of [[24, 60, 12], [150, 56, 16], [112, 64, 9]]) { x.fillStyle = 'rgba(122,232,240,.25)'; x.beginPath(); x.arc(cx, cy, h + 6, 0, 7); x.fill(); x.fillStyle = '#1d1626'; x.fillRect(cx - 4, cy - h - 1, 8, h + 2); x.fillStyle = '#7ae8f0'; x.fillRect(cx - 3, cy - h, 6, h); x.fillStyle = '#d8ffff'; x.fillRect(cx - 3, cy - h, 2, h); }
    x.fillStyle = '#4d4258'; x.fillRect(0, 76, W, H - 76);
    for (let i = 0; i < 90; i++) { x.fillStyle = i % 3 ? '#3d3448' : '#5e536c'; x.fillRect(Math.floor(hash(i, 1, 8) * W), 78 + Math.floor(hash(i, 2, 8) * 100), 2, 1); }
  } else if (kind === 'canyon') {
    x.fillStyle = '#fff0c0'; x.beginPath(); x.arc(132, 30, 10, 0, 7); x.fill();
    for (const [a, b, top, col] of [[0, 46, 34, '#c46a3a'], [60, 104, 42, '#b85e34'], [120, 176, 30, '#c46a3a']]) { x.fillStyle = col; x.fillRect(a, top, b - a, 80); x.fillStyle = '#e08a52'; x.fillRect(a, top, b - a, 2); x.fillStyle = '#9a4a28'; for (let yy = top + 8; yy < 76; yy += 7) x.fillRect(a, yy, b - a, 1); }
    hills(x, 72, '#d8a060', 0.08, 4, 2);
    x.fillStyle = '#e8c890'; x.fillRect(0, 74, W, H - 74);
    for (let i = 0; i < 90; i++) { x.fillStyle = i % 3 ? '#d4b070' : '#f6e0b0'; x.fillRect(Math.floor(hash(i, 1, 9) * W), 76 + Math.floor(hash(i, 2, 9) * 100), 2, 1); }
  } else if (kind === 'dusk') {
    x.fillStyle = '#fff6e0'; x.beginPath(); x.arc(40, 22, 9, 0, 7); x.fill(); x.fillStyle = '#d88aa0'; x.beginPath(); x.arc(44, 20, 8, 0, 7); x.fill();
    x.fillStyle = '#ffe8c0'; for (let i = 0; i < 14; i++) x.fillRect(Math.floor(hash(i, 3, 6) * W), Math.floor(hash(i, 4, 6) * 34), 1, 1);
    hills(x, 62, '#4a3a6a', 0.05, 10, 2);
    for (let i = 0; i < 8; i++) { const tx = i * 24 + (i % 2) * 8; x.fillStyle = '#231a38'; x.fillRect(tx + 6, 34, 4, 42); x.beginPath(); x.arc(tx + 8, 34, 11, 0, 7); x.fill(); x.fillRect(tx + 2, 46, 4, 2); x.fillRect(tx + 10, 40, 5, 2); }
    for (const gx of [20, 70, 132]) { x.fillStyle = '#2e2444'; x.fillRect(gx, 62, 10, 14); x.fillRect(gx + 1, 60, 8, 2); }
    x.fillStyle = '#3e5450'; x.fillRect(0, 74, W, H - 74);
    for (let i = 0; i < 90; i++) { x.fillStyle = i % 3 ? '#34484a' : '#5a7470'; x.fillRect(Math.floor(hash(i, 4, 3) * W), 76 + Math.floor(hash(i, 5, 3) * 100), 2, 1); }
  } else if (kind === 'shrine') {
    for (let y = 0; y < 76; y++) { const t = y / 76, band = Math.floor(t * 8) / 8; x.fillStyle = lerpHex(sky[0], sky[1], band); x.fillRect(0, y, W, 1); }
    for (let i = 0; i < 40; i++) { x.fillStyle = i % 5 ? '#e8e0ff' : '#ffe8a0'; x.fillRect(Math.floor(hash(i, 3, 2) * W), Math.floor(hash(i, 4, 2) * 60), 1, 1); }
    x.globalAlpha = 0.35; for (let i = 0; i < W; i++) { const yy = 18 + Math.sin(i * 0.05) * 8; x.fillStyle = i % 4 < 2 ? '#8af0e0' : '#b89af0'; x.fillRect(i, yy, 1, 10 + Math.sin(i * 0.11) * 4); } x.globalAlpha = 1;
    for (const px of [10, 58, 110, 156]) { x.fillStyle = '#1d1626'; x.fillRect(px, 30, 12, 46); x.fillStyle = '#4a4468'; x.fillRect(px + 1, 31, 10, 45); x.fillStyle = '#b89af0'; x.fillRect(px + 3, 24, 6, 6); }
    x.fillStyle = '#26305a'; x.fillRect(0, 76, W, H - 76);
    for (let i = 0; i < 60; i++) { x.fillStyle = i % 3 ? '#3a4a80' : '#c8c0ff'; x.fillRect(Math.floor(hash(i, 6, 4) * W), 78 + Math.floor(hash(i, 7, 4) * 98), i % 3 ? 6 : 1, 1); }
  } else {
    x.fillStyle = '#7a6a88'; x.fillRect(0, 0, W, 76);
    for (let r = 0; r < 8; r++) for (let i = 0; i < 12; i++) { x.fillStyle = (r + i) % 2 ? '#857593' : '#8f80a0'; x.fillRect(i * 16 - (r % 2) * 8, r * 10, 15, 9); }
    for (const bx of [16, 136]) { x.fillStyle = '#231a2b'; x.fillRect(bx, 6, 24, 46); x.fillStyle = '#7a4ab0'; x.fillRect(bx + 1, 7, 22, 40); x.fillStyle = '#f2c443'; x.fillRect(bx + 8, 16, 8, 12); x.fillRect(bx + 6, 22, 12, 4); x.fillStyle = '#7a4ab0'; x.fillRect(bx + 1, 47, 8, 4); x.fillRect(bx + 15, 47, 8, 4); }
    x.fillStyle = '#c8c0b6'; x.fillRect(0, 76, W, H - 76);
    for (let r = 0; r < 7; r++) for (let i = 0; i < 12; i++) { x.fillStyle = (r + i) % 2 ? '#bdb4a8' : '#d2cbc1'; x.fillRect(i * 16, 76 + r * 16, 15, 15); }
  }
  // platforms
  plat(x, 136, 66, 34, 8, kind); plat(x, 48, 132, 46, 10, kind);
  return (BGC[kind] = c);
}
function lerpHex(a, b, t) { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], t)).toString(16).padStart(2, '0')).join(''); }
function hills(x, base, col, f, amp, seed) { x.fillStyle = col; for (let i = 0; i < W; i++) { const h = Math.sin(i * f + seed) * amp + Math.sin(i * f * 2.3 + seed * 2) * amp * 0.4; x.fillRect(i, base - amp - h, 1, H); } }
function plat(x, cx, cy, rx, ry, kind) {
  const cols = { field: ['#5fa648', '#9ad874', '#3f7a3a'], forest: ['#3f8048', '#6fb466', '#2a5a34'], hall: ['#9a92a2', '#c6bfcc', '#6f6878'], shore: ['#d8c088', '#fff0c4', '#a88a5a'], peak: ['#8a7aa2', '#c8bcdc', '#5a4a72'], works: ['#4a4458', '#7a7490', '#2a2438'], quarry: ['#a8906a', '#e0cca4', '#7a6446'], cave: ['#4a4058', '#6e6280', '#231a2b'], canyon: ['#c8a060', '#f0d8a0', '#8a6a3a'], dusk: ['#4a6058', '#6a8a7a', '#22302e'], shrine: ['#8a84a8', '#c8c4e0', '#3a3458'] }[kind];
  for (let y = -ry - 1; y <= ry + 1; y++) for (let i = -rx - 1; i <= rx + 1; i++) {
    const d = (i * i) / (rx * rx) + (y * y) / (ry * ry);
    if (d <= 1) { x.fillStyle = d > 0.6 && y > 0 ? cols[0] : y < -ry * 0.4 && d > 0.5 ? cols[1] : lerpHex(cols[0], cols[1], 0.55); x.fillRect(cx + i, cy + y, 1, 1); }
    else if (d <= 1.25) { x.fillStyle = cols[2]; x.fillRect(cx + i, cy + y, 1, 1); }
  }
}
