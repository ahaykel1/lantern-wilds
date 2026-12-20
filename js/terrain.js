/* ================= mountains and deserts ================= */
// Starfall Ridge is a real climb now: meadow, then scree, then snow, with cliffs, carved steps and a rope bridge.
// The roads to Hourwell are real desert: dunes, bones, dead trees, heat haze, blowing sand and a mirage.
['i', 'k', 'c', 'd', 'e', 'p', 'q'].forEach(ch => SOLID_OUT.add(ch));

/* ---------- mountain tiles ---------- */
function snowT(c, X, Y, tx, ty) {
  R(c, X, Y, 16, 16, '#e6edf7');
  for (let k = 0; k < 5; k++) { const x = X + Math.floor(hash(tx, ty, 200 + k) * 15), y = Y + Math.floor(hash(tx, ty, 210 + k) * 15); R(c, x, y, k < 3 ? 2 : 1, 1, k < 3 ? '#c9d5ea' : '#ffffff'); }
  if (hash(tx, ty, 220) < 0.35) { const x = X + 2 + Math.floor(hash(tx, ty, 221) * 9), y = Y + 3 + Math.floor(hash(tx, ty, 222) * 9); R(c, x, y, 5, 1, '#d4deef'); R(c, x + 1, y + 1, 4, 1, '#b8c6de'); }
}
function screeT(c, X, Y, tx, ty) {
  R(c, X, Y, 16, 16, '#a89e9a');
  for (let k = 0; k < 8; k++) {
    const x = X + Math.floor(hash(tx, ty, 230 + k) * 14), y = Y + Math.floor(hash(tx, ty, 240 + k) * 13), big = k < 3;
    if (big) { R(c, x, y, 3, 2, '#c6bcb6'); R(c, x, y + 2, 3, 1, '#7a706e'); R(c, x, y, 1, 1, '#ddd4ce'); }
    else R(c, x, y, 1, 1, k % 2 ? '#8a807e' : '#c4bab4');
  }
}
function stepsT(c, X, Y, nb) {
  R(c, X, Y, 16, 16, '#6a6078');
  for (let i = 0; i < 4; i++) { const y = Y + i * 4; R(c, X, y, 16, 3, '#c8c0cc'); R(c, X, y, 16, 1, '#e8e2ec'); R(c, X, y + 3, 16, 1, '#5a5068'); }
  if (!nb.l) { R(c, X, Y, 2, 16, '#3a3448'); R(c, X + 2, Y, 1, 16, '#8a8496'); }
  if (!nb.r) { R(c, X + 14, Y, 2, 16, '#3a3448'); R(c, X + 13, Y, 1, 16, '#8a8496'); }
}
// a fir tree: three stacked tiers, its tip reaching into the tile above
function pineT(c, X, Y, tx, snow) {
  const k = '#14302a', lean = hash(tx, Y, 260) < 0.5 ? 0 : 1;
  R(c, X + 3, Y + 13, 11, 3, 'rgba(0,0,0,.22)');
  R(c, X + 6, Y + 10, 4, 6, k); R(c, X + 7, Y + 10, 2, 5, '#6a4a32');
  const tiers = [[-7, 3], [-2, 5], [3, 7]];
  for (const [t0, hw] of tiers) for (let r = 0; r < 8; r++) { const w = Math.max(1, Math.round(hw * (r + 1) / 8)); R(c, X + 8 - w - 1 + lean * 0, Y + t0 + r - 1, w * 2 + 2, 2, k); }
  tiers.forEach(([t0, hw], i) => {
    for (let r = 0; r < 8; r++) {
      const w = Math.max(1, Math.round(hw * (r + 1) / 8)), y = Y + t0 + r;
      R(c, X + 8 - w, y, w * 2, 1, '#2c6448'); R(c, X + 8 - w, y, Math.max(1, w - 1), 1, '#438a5e');
      if (r === 7) { R(c, X + 8 - w, y, w * 2, 1, '#1f4a38'); }
      if (snow && r < 3 + i) { const sw = Math.max(1, w - (r > 1 ? 1 : 0)); R(c, X + 8 - sw, y, sw + (r < 2 ? sw : Math.floor(sw / 2)), 1, r === 0 ? '#ffffff' : '#e6edf7'); }
    }
    if (snow) { R(c, X + 8 - hw, Y + t0 + 7, 2, 1, '#e6edf7'); R(c, X + 8 + hw - 3, Y + t0 + 6, 2, 1, '#d4deef'); }
  });
}
function snowRock(c, X, Y) {
  rock(c, X, Y);
  const fill = (x, y) => { const dx = (x + 0.5 - 8) / 6.5, dy = (y + 0.5 - 9) / 5.8; return dx * dx + dy * dy <= 1; };
  for (let y = 3; y < 8; y++) for (let x = 0; x < 16; x++) if (fill(x, y) && (y < 6 || (x * 7 + y) % 3)) R(c, X + x, Y + y, 1, 1, y === 3 || (y === 4 && x < 8) ? '#ffffff' : '#e6edf7');
}
// a deep gap in the mountain, with clouds drifting far below
function chasmT(c, X, Y, tx, ty, nb) {
  R(c, X, Y, 16, 16, '#1c1a3e');
  for (let k = 0; k < 3; k++) { const x = X + Math.floor(hash(tx, ty, 270 + k) * 14), y = Y + 5 + k * 4; R(c, Math.max(X, x - 3), y, Math.min(8, X + 16 - Math.max(X, x - 3)), 2, '#4a4a7c'); R(c, Math.max(X, x - 2), y, Math.min(5, X + 16 - Math.max(X, x - 2)), 1, '#6a6a9e'); }
  if (hash(tx, ty, 279) < 0.4) R(c, X + Math.floor(hash(tx, ty, 278) * 15), Y + 9, 1, 1, '#c8d0ff');
  if (!nb.u) { R(c, X, Y, 16, 2, '#e6edf7'); R(c, X, Y + 2, 16, 3, '#8a8496'); R(c, X, Y + 5, 16, 2, '#4a4458'); R(c, X, Y + 7, 16, 1, '#2a2846'); }
  if (!nb.d) { R(c, X, Y + 12, 16, 1, '#2a2846'); R(c, X, Y + 13, 16, 3, '#a8a2b4'); R(c, X, Y + 13, 16, 1, '#e6edf7'); }
  if (!nb.l) { R(c, X, Y, 3, 16, '#6a6478'); R(c, X, Y, 1, 16, '#3a3448'); R(c, X + 3, Y, 1, 16, '#2a2846'); }
  if (!nb.r) { R(c, X + 13, Y, 3, 16, '#6a6478'); R(c, X + 15, Y, 1, 16, '#3a3448'); R(c, X + 12, Y, 1, 16, '#2a2846'); }
}
function ropeBridge(c, X, Y, tx, ty, nb) {
  chasmT(c, X, Y, tx, ty, { u: 1, d: 1, l: 1, r: 1 });
  R(c, X, Y + 13, 16, 3, 'rgba(0,0,0,.25)');
  R(c, X, Y + 3, 16, 10, '#3a2618');
  for (let i = 0; i < 16; i += 4) { R(c, X + i, Y + 4, 3, 8, '#b0784a'); R(c, X + i, Y + 4, 3, 1, '#d8a46a'); R(c, X + i, Y + 11, 3, 1, '#7a4e2c'); }
  const sag = x => Math.round(Math.sin((tx * 16 + x) / 64 * Math.PI) * 1.5);
  for (let x = 0; x < 16; x++) { R(c, X + x, Y + 1 + sag(x), 1, 1, '#e0c890'); R(c, X + x, Y + 13 + sag(x), 1, 1, '#c8b078'); }
  if (!nb.l) { R(c, X, Y - 2, 3, 17, '#2a1a10'); R(c, X + 1, Y - 1, 1, 15, '#8a5a32'); }
  if (!nb.r) { R(c, X + 13, Y - 2, 3, 17, '#2a1a10'); R(c, X + 14, Y - 1, 1, 15, '#8a5a32'); }
}
const ROCKP = { b: '#8a8496', d: '#6a6478', l: '#a8a2b4', k: '#3a3448' };
const FROST = { g: '#dfe8f4', gd: '#c9d5ea', gl: '#ffffff', gk: '#9aaac4', tg: '#6f9a86', tgd: '#3f6a58', tgl: '#e8f6f2', tgm: '#9cc2b0', tgk: '#24443a' };
// what a cliff on the mountain has on top: snow, scree or grass, whatever is just above it
function alpineCliff(c, M, x, y, X, Y) {
  let yy = y - 1; while (yy > 0 && tileOf(M, x, yy) === '^') yy--;
  const t0 = tileOf(M, x, yy), t = t0 && 'ikoSKBb*,"=xc'.includes(t0) ? baseUnder(M, x, yy) : t0, top = 'wh'.includes(t) ? { g: '#e6edf7', gk: '#b8c6de', gl: '#ffffff' } : t === 'j' ? { g: '#a89e9a', gk: '#7a706e', gl: '#c6bcb6' } : { g: '#7cc95c', gk: '#3f8a3d', gl: '#a6e07a' };
  cliff(c, X, Y, x, y, nbOf(M, x, y, '^%0'), Object.assign({}, ROCKP, top));
  if (top.g === '#e6edf7' || y < 10) for (let k = 0; k < 3; k++) { const sx = X + Math.floor(hash(x, y, 290 + k) * 15), sy = Y + 5 + Math.floor(hash(x, y, 295 + k) * 9); R(c, sx, sy, 1, 2, '#e6edf7'); }
}
// the ground a tree or boulder stands on: whatever most of its neighbours are
function baseUnder(M, x, y) {
  const n = { w: 0, j: 0, '.': 0, ':': 0, r: 0 };
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0], [-1, -1], [1, 1]]) { const t = tileOf(M, x + dx, y + dy); if (t === 'h') n.w++; else if (t === '"' || t === '=' || t === ',') n['.']++; else if (t in n) n[t]++; }
  return Object.keys(n).reduce((a, b) => n[b] > n[a] ? b : a, M.ground === ':' ? ':' : '.');
}
function groundAs(c, M, g, x, y, X, Y) { if (g === 'w') snowT(c, X, Y, x, y); else if (g === 'j') screeT(c, X, Y, x, y); else if (g === ':') sand(c, X, Y, x, y); else if (g === 'r') rippleT(c, X, Y, x, y); else grass(c, X, Y, x, y, false); }

/* ---------- desert tiles ---------- */
function rippleT(c, X, Y, tx, ty) {
  R(c, X, Y, 16, 16, '#efdca2');
  for (let k = 0; k < 3; k++) {
    const y0 = Y + 2 + k * 5 + Math.floor(hash(tx, ty, 300 + k) * 2);
    for (let x = 0; x < 16; x++) { const dy = Math.round(Math.sin((tx * 16 + x) * 0.38 + ty * 1.7 + k * 2) * 1.2); R(c, X + x, y0 + dy, 1, 1, '#d6bb7c'); R(c, X + x, y0 + dy - 1, 1, 1, '#fbecc0'); }
  }
}
// dunes are rounded mounds: sun-lit on their top and left slopes, in shade on the bottom and right
const DUNE = new Map();
function duneT(c, X, Y, tx, ty, nb, M) {
  const cn = { ul: M && tileOf(M, tx - 1, ty - 1) === 'd', ur: M && tileOf(M, tx + 1, ty - 1) === 'd', dl: M && tileOf(M, tx - 1, ty + 1) === 'd', dr: M && tileOf(M, tx + 1, ty + 1) === 'd' };
  const key = '' + +nb.u + +nb.d + +nb.l + +nb.r + +cn.ul + +cn.ur + +cn.dl + +cn.dr + (tx * 7 + ty * 3) % 4;
  let t = DUNE.get(key);
  if (!t) {
    t = mk(16, 16); const x2 = c2d(t), r = 7;
    for (let py = 0; py < 16; py++) for (let px = 0; px < 16; px++) {
      const dt = nb.u ? 99 : py + 0.5, db = nb.d ? 99 : 15.5 - py, dl = nb.l ? 99 : px + 0.5, dr = nb.r ? 99 : 15.5 - px;
      // inside corners (two dune sides meet but the diagonal isn't dune) get a small notch too
      const cd = (a, b) => (a < r && b < r) ? r - Math.hypot(r - a, r - b) : 99;
      let e = Math.min(dt, db, dl, dr, (!nb.u && !nb.l) ? cd(px + 0.5, py + 0.5) : 99, (!nb.u && !nb.r) ? cd(15.5 - px, py + 0.5) : 99, (!nb.d && !nb.l) ? cd(px + 0.5, 15.5 - py) : 99, (!nb.d && !nb.r) ? cd(15.5 - px, 15.5 - py) : 99);
      let col;
      if (e < 0) col = (px + py) % 7 ? '#efdca2' : '#d8bf80';
      else if (e < 1) col = '#c99a58';
      else {
        const shade = Math.min(db, dr) < Math.min(dt, dl);
        const h = Math.min(1, e / 6);
        col = shade ? (h < 0.35 ? '#c08a4c' : h < 0.7 ? '#d2a060' : '#dfb472') : (h < 0.35 ? '#f7e2aa' : h < 0.7 ? '#f0d495' : '#e8c684');
        if (h >= 1) { const w = Math.round(Math.sin((px + ((tx * 16) % 64)) * 0.35 + py * 0.9) * 1.1); col = (py + w) % 6 === 0 ? '#d4aa66' : (py + w) % 6 === 5 ? '#f2d698' : '#e6c27e'; }
      }
      x2.fillStyle = col; x2.fillRect(px, py, 1, 1);
    }
    DUNE.set(key, t);
  }
  c.drawImage(t, X, Y);
}
function bonesT(c, X, Y, tx) {
  const k = '#5a4a3a', b = '#f4eee0', s = '#cfc4ae';
  R(c, X + 2, Y + 12, 12, 2, 'rgba(120,90,40,.25)');
  if (tx % 2) { // a big old skull, half sunk in the sand
    R(c, X + 3, Y + 4, 10, 9, k); R(c, X + 4, Y + 5, 8, 7, b); R(c, X + 4, Y + 10, 8, 2, s);
    R(c, X + 5, Y + 7, 2, 2, k); R(c, X + 9, Y + 7, 2, 2, k); R(c, X + 7, Y + 10, 2, 1, k);
    R(c, X + 1, Y + 3, 3, 2, k); R(c, X + 12, Y + 3, 3, 2, k); R(c, X + 2, Y + 3, 1, 1, b); R(c, X + 13, Y + 3, 1, 1, b);
  } else { // ribs sticking out of a dune
    for (let i = 0; i < 4; i++) { const x = X + 2 + i * 3; R(c, x, Y + 3 + Math.abs(i - 1.5), 2, 10 - Math.abs(i - 1.5), k); R(c, x, Y + 4 + Math.abs(i - 1.5), 1, 8 - Math.abs(i - 1.5), b); }
    R(c, X + 1, Y + 11, 14, 2, k); R(c, X + 2, Y + 11, 12, 1, s);
  }
}
function deadTree(c, X, Y, tx) {
  const k = '#2e2016', w = '#8a7a6a', l = '#b0a090', f = tx % 2 ? 1 : -1;
  R(c, X + 3, Y + 13, 10, 2, 'rgba(120,90,40,.25)');
  R(c, X + 6, Y - 2, 4, 16, k); R(c, X + 7, Y - 1, 2, 15, w); R(c, X + 7, Y - 1, 1, 15, l);
  const br = [[0, -2, 5 * f, -8], [0, 3, -6 * f, -2], [0, -6, -4 * f, -12], [0, 6, 5 * f, 1]];
  for (const [, y0, dx, y1] of br) { const n = Math.abs(dx); for (let i = 0; i <= n; i++) { const x = X + 8 + Math.round(dx * i / n), y = Y + y0 + Math.round((y1 - y0) * i / n); R(c, x - 1, y - 1, 3, 3, k); } }
  for (const [, y0, dx, y1] of br) { const n = Math.abs(dx); for (let i = 0; i <= n; i++) R(c, X + 8 + Math.round(dx * i / n), Y + y0 + Math.round((y1 - y0) * i / n), 1, 1, w); }
}
function pillarStub(c, X, Y, tx) {
  const k = '#3a2618', h = 10 + (tx % 3) * 3;
  R(c, X + 2, Y + 12, 12, 3, 'rgba(120,90,40,.3)');
  R(c, X + 3, Y + 13 - h, 10, h + 1, k); R(c, X + 4, Y + 14 - h, 8, h - 1, '#d8b478'); R(c, X + 4, Y + 14 - h, 2, h - 1, '#ecd09a'); R(c, X + 10, Y + 14 - h, 2, h - 1, '#b8945a');
  R(c, X + 6, Y + 16 - h, 4, 3, '#5ab8d8'); R(c, X + 6, Y + 16 - h, 2, 1, '#bff0ff');
  for (let x = 0; x < 10; x += 3) R(c, X + 3 + x, Y + 13 - h - (x % 2), 2, 1, k);
  R(c, X + 1, Y + 11, 14, 3, '#efdca2'); R(c, X + 1, Y + 11, 14, 1, '#fbecc0');
}

{
  const dt = drawTile;
  drawTile = function (c, M, ch, x, y, X, Y, f = 0) {
    if (!M.indoor) switch (ch) {
      case 'w': return snowT(c, X, Y, x, y);
      case 'j': return screeT(c, X, Y, x, y);
      case 'n': return stepsT(c, X, Y, nbOf(M, x, y, 'n'));
      case 'h': return tallGrass(c, X, Y, false, FROST);
      case 'i': { const g = baseUnder(M, x, y); groundAs(c, M, g, x, y, X, Y); return pineT(c, X, Y, x, g === 'w' || y < 13); }
      case 'k': groundAs(c, M, baseUnder(M, x, y), x, y, X, Y); return snowRock(c, X, Y);
      case 'c': return chasmT(c, X, Y, x, y, nbOf(M, x, y, 'cx'));
      case 'x': return ropeBridge(c, X, Y, x, y, nbOf(M, x, y, 'x'));
      case 'r': return rippleT(c, X, Y, x, y);
      case 'd': return duneT(c, X, Y, x, y, nbOf(M, x, y, 'd'), M);
      case 'e': sand(c, X, Y, x, y); return bonesT(c, X, Y, x);
      case 'p': sand(c, X, Y, x, y); return deadTree(c, X, Y, x);
      case 'q': sand(c, X, Y, x, y); return pillarStub(c, X, Y, x);
      case '^': if (M.alpine) return alpineCliff(c, M, x, y, X, Y); break;
      case 'o': if (M.alpine) { groundAs(c, M, baseUnder(M, x, y), x, y, X, Y); return rock(c, X, Y); } break;
      case 'S': if (M.alpine) { const g = baseUnder(M, x, y); if (g !== '.') { groundAs(c, M, g, x, y, X, Y); return sign(c, X, Y); } } break;
      case 'K': if (M.alpine) { groundAs(c, M, baseUnder(M, x, y), x, y, X, Y); return crystal(c, X, Y, x, f); } break;
    }
    return dt(c, M, ch, x, y, X, Y, f);
  };
}

/* ---------- weather ---------- */
const clamp01 = v => Math.max(0, Math.min(1, v));
// snow blowing across the screen, thicker the higher you climb, and a note of your height as you reach each shelf
function mountainAir(M) {
  const p = World.p; let a = clamp01((M.h - 4 - p.y) / (M.h - 6));
  if (p.y <= 6) a *= 0.3 + 0.7 * clamp01((28 - p.x) / 7); // the pass opens out toward Starwatch, out of the wind
  snowfall(a);
  tierNote(M);
}
function snowfall(a) {
  const n = Math.round(4 + a * 46), t = G.time;
  for (let i = 0; i < n; i++) {
    const sp = 0.6 + hash(i, 2, 300) * 0.8, x = ((hash(i, 1, 300) * W * 2 - t * (14 + a * 46) * sp) % W + W) % W, y = ((hash(i, 3, 300) * H + t * (16 + 10 * sp) + Math.sin(t * 2 + i) * 4) % H + H) % H;
    ctx.fillStyle = i % 4 ? 'rgba(255,255,255,.85)' : 'rgba(220,230,255,.7)'; ctx.fillRect(Math.round(x), Math.round(y), i % 5 ? 1 : 2, i % 5 ? 1 : 2);
  }
  if (a > 0.45) for (let i = 0; i < 3; i++) { const u = ((t * 0.7 + i * 0.37) % 1), y = 20 + ((i * 53) % 130); ctx.fillStyle = `rgba(255,255,255,${(0.25 * Math.sin(u * Math.PI)).toFixed(2)})`; ctx.fillRect(Math.round(W - u * (W + 60)), y, 26 + i * 8, 1); }
}
function tierNote(M) {
  const p = World.p;
  // a fresh visit starts from wherever you are; after that each new shelf gets its height shown (once the area name has gone)
  const tier = (M.tiers || []).findIndex(([y0]) => p.y >= y0);
  if (M.seenT == null || G.time - M.seenT > 0.5) M.lastTier = tier;
  M.seenT = G.time;
  if (tier >= 0 && M.lastTier !== tier && !World.popup) { World.popup = { t: M.tiers[tier][1], t0: G.time }; M.lastTier = tier; }
}
// hot air wobbles; sand blows past; now and then a tumbleweed rolls through
let HAZE = null;
function desertAir(M, storm = 0, k = 1) {
  const t = G.time;
  if (k <= 0.02) return;
  if (!World.popup && k > 0.5) { const c = HAZE || (HAZE = mk(W, H)), x = c2d(c); x.clearRect(0, 0, W, H); x.drawImage(buf, 0, 0); for (let y = 0; y < H - 0; y += 3) { const o = Math.round(Math.sin(t * 7 + y * 0.35) * 0.7); if (o) ctx.drawImage(c, 0, y, W, 3, o, y, W, 3); } }
  const n = Math.round((6 + storm * 70) * k);
  for (let i = 0; i < n; i++) {
    const sp = 0.6 + hash(i, 5, 320) * 0.9, x = ((hash(i, 6, 320) * W * 3 + t * (40 + storm * 120) * sp) % W + W) % W, y = ((hash(i, 7, 320) * H + Math.sin(t * 3 + i) * 6 + t * 6 * sp) % H + H) % H;
    ctx.fillStyle = i % 3 ? 'rgba(232,196,128,.8)' : 'rgba(255,236,190,.7)'; ctx.fillRect(Math.round(x), Math.round(y), storm > 0.3 && i % 2 ? 3 : 1, 1);
  }
  if (storm > 0) { ctx.fillStyle = `rgba(214,170,100,${(storm * 0.38).toFixed(2)})`; ctx.fillRect(0, 0, W, H); }
  // a tumbleweed every few seconds
  const per = 6.5, i = Math.floor(t / per), u = (t - i * per) / 3.2;
  if (u < 1 && k > 0.5) {
    const y0 = 40 + hash(i, 1, 330) * 100, x = -12 + u * (W + 24), y = y0 - Math.abs(Math.sin(u * 14)) * 7, r = t * 9;
    ctx.save(); ctx.translate(Math.round(x), Math.round(y)); ctx.rotate(r);
    ctx.strokeStyle = '#5a3e22'; ctx.lineWidth = 1; ctx.beginPath(); for (let k = 0; k < 9; k++) { const a = k * 2.3; ctx.moveTo(Math.cos(a) * 5, Math.sin(a) * 5); ctx.lineTo(Math.cos(a + 2.6) * 4, Math.sin(a + 2.6) * 4); } ctx.stroke();
    ctx.strokeStyle = '#b08a52'; ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, 7); ctx.stroke(); ctx.restore();
    ctx.fillStyle = 'rgba(120,90,40,.25)'; ctx.fillRect(Math.round(x) - 4, Math.round(y0) + 6, 9, 2);
  }
  // the sun beats down from the top of the screen
  const g = ctx.createLinearGradient(0, 0, 0, 50); g.addColorStop(0, `rgba(255,236,180,${(0.28 * k).toFixed(3)})`); g.addColorStop(1, 'rgba(255,236,180,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 50);
}
// shimmering water and palms that fade away as you walk up to them
function mirage(c, cx, cy, mx, my) {
  const p = World.p, d = Math.hypot(p.x - mx, p.y - my), a = clamp01((d - 3.5) / 5) * 0.8;
  if (a <= 0.02) return;
  const X = Math.round(mx * 16 - cx), Y = Math.round(my * 16 - cy), t = G.time;
  c.save(); c.globalAlpha = a * (0.85 + Math.sin(t * 3) * 0.15);
  for (let r = 0; r < 9; r++) { const w = Math.round(30 * Math.sqrt(1 - ((r - 4) / 4.6) ** 2)), o = Math.round(Math.sin(t * 6 + r) * 1.5); c.fillStyle = r < 3 ? '#9ad8f0' : r < 6 ? '#6ab8e8' : '#4a98d8'; c.fillRect(X - w + o, Y + r, w * 2, 1); }
  c.fillStyle = '#e8f8ff'; c.fillRect(X - 14 + Math.round(Math.sin(t * 4) * 3), Y + 2, 8, 1); c.fillRect(X + 4, Y + 5, 6, 1);
  for (const [px, s] of [[-22, 1], [18, -1]]) { c.fillStyle = '#4a7a4a'; c.fillRect(X + px, Y - 16, 2, 16); for (let k = 0; k < 5; k++) c.fillRect(X + px - 7 * s + k * 3 * s, Y - 18 + Math.abs(k - 2), 3, 1); c.fillRect(X + px - 5, Y - 17, 12, 1); }
  c.restore();
}

// the whole desert shares the same hot air, fading out toward the green lands and the shrine
{ const SW = MAPS.starwatch, h0 = SW.hud; SW.hud = () => { if (h0) h0(); snowfall(0.25); }; }
for (const [id, fade] of [['dustway', p => clamp01(p.x / 6)], ['sandmere', p => clamp01((p.y - 1) / 5)], ['hourwell', () => 1]]) {
  const D = MAPS[id], h0 = D.hud; D.hud = () => { if (h0) h0(); desertAir(D, 0, fade(World.p)); };
}
