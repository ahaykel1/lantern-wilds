/* ================= the sky tears, and time stops ================= */
// The cutscene of Vesper tearing the sky over Starwatch, the town under the open tear, and the Stillhour in the
// Hourglass Ruins, when time freezes for everyone but the Gloam.

/* ---------- the tear: one look shared by the cutscene and the town ---------- */
let NEB = null, NIGHT = null;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
// coloured gas and stars seen through the tear, posterized with a dither so it reads as pixel art
function nebula() {
  if (NEB) return NEB;
  const w = 260, h = 100, c = mk(w, h), x = c2d(c);
  x.fillStyle = '#0a0626'; x.fillRect(0, 0, w, h);
  const cols = [[194, 90, 200], [58, 200, 216], [74, 86, 214], [240, 120, 180], [120, 70, 220]];
  for (let i = 0; i < 18; i++) {
    const px = hash(i, 1, 51) * w, py = 20 + hash(i, 2, 51) * (h - 40), r = 18 + hash(i, 3, 51) * 30, [cr, cg, cb] = cols[i % cols.length];
    const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(${cr},${cg},${cb},.55)`); g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
    x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2);
  }
  const im = x.getImageData(0, 0, w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let X = 0; X < w; X++) {
    const o = (y * w + X) * 4, b = (BAYER[(y & 3) * 4 + (X & 3)] / 16 - 0.5) * 26;
    for (let k = 0; k < 3; k++) d[o + k] = Math.max(0, Math.min(255, Math.round((d[o + k] + b) / 28) * 28));
  }
  x.putImageData(im, 0, 0);
  for (let i = 0; i < 170; i++) { const sx = Math.floor(hash(i, 4, 51) * w), sy = Math.floor(hash(i, 5, 51) * h), v = hash(i, 6, 51); x.fillStyle = v > 0.8 ? '#ffffff' : v > 0.5 ? '#c8d0ff' : '#8a7ac8'; x.fillRect(sx, sy, 1, 1); }
  for (let i = 0; i < 9; i++) star4(x, 10 + hash(i, 7, 51) * (w - 20), 10 + hash(i, 8, 51) * (h - 20), 1 + (i % 3 === 0 ? 1 : 0), i % 2 ? '#ffffff' : '#fff0c0');
  return (NEB = c);
}
function tearPath(c, cx, cy, w, h, open, t, seed) {
  const n = 18, top = [], bot = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, prof = Math.pow(Math.sin(Math.PI * u), 0.75), x = cx - w / 2 + u * w;
    const j = (hash(i, seed, 31) - 0.5) * 7 + Math.sin(t * 1.7 + i * 1.3) * 0.7;
    const th = h * open * prof * (0.5 + hash(i, seed, 32) * 0.5);
    top.push([x, cy + j - th]); bot.push([x, cy + j + th * 0.7 + (i % 2 ? 1.5 : 0) * open]);
  }
  c.beginPath(); c.moveTo(top[0][0], top[0][1]);
  for (const [x, y] of top) c.lineTo(x, y);
  for (let i = bot.length - 1; i >= 0; i--) c.lineTo(bot[i][0], bot[i][1]);
  c.closePath();
}
function drawTear(c, cx, cy, w, h, open, t, seed = 3) {
  if (open <= 0.01) return;
  c.save();
  tearPath(c, cx, cy, w, h, open, t, seed);
  c.shadowColor = '#b08af0'; c.shadowBlur = 10; c.fillStyle = '#0a0626'; c.fill(); c.shadowBlur = 0;
  c.save(); c.clip();
  const N = nebula(), ox = ((t * 6) % (N.width - w)) | 0;
  c.drawImage(N, ox, 0, Math.min(N.width - ox, w + 20), N.height, cx - w / 2 - 10, cy - N.height / 2, Math.min(N.width - ox, w + 20), N.height);
  for (let i = 0; i < 14; i++) { const tw = (Math.sin(t * 3 + i * 2.1) + 1) / 2; if (tw > 0.6) star4(c, cx - w / 2 + hash(i, 9, seed) * w, cy - h * 0.6 + hash(i, 10, seed) * h * 1.2, tw > 0.9 ? 2 : 1, '#ffffff'); }
  c.restore();
  c.globalAlpha = 0.75; c.strokeStyle = '#8a5ae8'; c.lineWidth = 3; c.stroke();
  c.globalAlpha = 1; c.strokeStyle = '#f4ecff'; c.lineWidth = 1; c.stroke();
  c.restore();
}
// glowing cracks running out across the sky from where the beam hits
const CRACKS = [];
for (let b = 0; b < 9; b++) {
  const pts = [[88 + (b - 4) * 6, 44]]; let a = (b < 4 ? Math.PI : 0) + (hash(b, 1, 61) - 0.5) * 1.6, x = pts[0][0], y = 44;
  for (let s = 0; s < 9; s++) { a += (hash(b, s + 2, 61) - 0.5) * 1.1; const L = 6 + hash(b, s + 20, 61) * 7; x += Math.cos(a) * L; y += Math.sin(a) * L * 0.6; pts.push([x, y]); }
  CRACKS.push(pts);
}
function drawSkyCracks(c, k, t) {
  if (k <= 0) return;
  c.save(); c.lineCap = 'round';
  for (const [pass, col, lw] of [[0, 'rgba(160,110,255,.55)', 3], [1, '#ffffff', 1]]) {
    c.strokeStyle = col; c.lineWidth = lw;
    CRACKS.forEach((pts, b) => {
      const n = Math.min(pts.length - 1, k * (pts.length - 1) * (0.7 + hash(b, 0, 62) * 0.5));
      c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i <= Math.ceil(n); i++) { const f = Math.min(1, n - i + 1), [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; c.lineTo(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f + (pass ? 0 : Math.sin(t * 20 + i) * 0.3)); }
      c.stroke();
    });
    void pass;
  }
  c.restore();
}

/* ---------- the cutscene: Starwatch from below as the beam splits the sky ---------- */
function nightSky() {
  if (NIGHT) return NIGHT;
  const c = mk(W, H), x = c2d(c);
  for (let y = 0; y < H; y++) { const k = y / H; x.fillStyle = `rgb(${Math.round(4 + k * 34)},${Math.round(4 + k * 22)},${Math.round(26 + k * 60)})`; x.fillRect(0, y, W, 1); }
  for (let i = 0; i < 90; i++) { const u = hash(i, 1, 71), px = u * W, py = 150 - u * 120 + (hash(i, 2, 71) - 0.5) * 30; x.fillStyle = `rgba(200,190,255,${(0.15 + hash(i, 3, 71) * 0.2).toFixed(2)})`; x.fillRect(Math.round(px), Math.round(py), 2, 1); }
  for (let i = 0; i < 120; i++) { const v = hash(i, 4, 71); x.fillStyle = v > 0.85 ? '#ffffff' : v > 0.5 ? '#c8c8f0' : '#7a78b8'; x.fillRect(Math.floor(hash(i, 5, 71) * W), Math.floor(hash(i, 6, 71) * 140), 1, 1); }
  return (NIGHT = c);
}
const LANTERN_STARS = [[20, 56], [42, 49], [64, 45], [88, 43], [112, 45], [134, 49], [156, 56]];
function townSilhouette(c, glow) {
  // rooftops on either side
  for (const [x, w, h, roof] of [[-4, 30, 22, '#1c1a44'], [22, 22, 16, '#221e4e'], [124, 24, 18, '#221e4e'], [146, 34, 24, '#1c1a44']]) {
    const y = 152 - h; R(c, x, y, w, h + 30, '#121030');
    for (let i = 0; i < 8; i++) R(c, x + i, y - i, w - i * 2, 1, roof);
    if (hash(x, 1, 81) > 0.3) R(c, x + 6, y + 6, 3, 4, '#ffd27a');
    if (hash(x, 2, 81) > 0.4) R(c, x + w - 10, y + 8, 3, 4, '#ffb85a');
  }
  // the observatory: drum, dome and slit
  R(c, 58, 128, 60, 30, '#2a2858'); R(c, 58, 128, 60, 2, '#4a4888'); R(c, 84, 140, 8, 18, '#16142e'); R(c, 85, 141, 6, 1, '#ffd27a');
  for (let dy = 0; dy <= 26; dy++) { const w = Math.floor(Math.sqrt(26 * 26 - dy * dy)); R(c, 88 - w, 128 - dy, w * 2, 1, dy > 22 ? '#a8a8c8' : '#c8c8de'); R(c, 88 + Math.floor(w * 0.35), 128 - dy, Math.ceil(w * 0.65), 1, '#9898ba'); }
  R(c, 85, 102, 6, 26, glow > 0 ? '#e8e0ff' : '#1a1838'); if (glow > 0) R(c, 86, 102, 4, 26, '#ffffff');
  R(c, 0, 152, W, 24, '#0c0b22'); R(c, 0, 152, W, 1, '#2a2858');
}
class SkyTear {
  constructor() { this.t0 = G.time; this.align = 0; this.beam = 0; this.crack = 0; this.open = 0; this.shake = 0; this.flash = 0; this.motes = []; }
  get opaque() { return true; }
  draw() {
    const t = G.time - this.t0, dt = G.dt || 0.016;
    const sh = this.shake > 0 ? (hash(Math.floor(G.time * 30), 1, 5) - 0.5) * 5 * this.shake : 0;
    ctx.save(); ctx.translate(Math.round(sh), Math.round(sh * 0.4));
    ctx.drawImage(nightSky(), 0, 0);
    // the Lantern constellation, lining up one star at a time
    const lit = this.align * LANTERN_STARS.length;
    ctx.strokeStyle = `rgba(255,220,140,${(0.35 * Math.min(1, this.align * 1.5)).toFixed(2)})`; ctx.lineWidth = 1; ctx.beginPath();
    LANTERN_STARS.forEach(([x, y], i) => { if (i < lit) i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
    LANTERN_STARS.forEach(([x, y], i) => star4(ctx, x, y, i < lit ? 2 + (Math.sin(t * 5 + i) > 0.6 ? 1 : 0) : 1, i < lit ? '#fff3c0' : '#8a88c8'));
    drawSkyCracks(ctx, this.crack, t);
    drawTear(ctx, 88, 44, 160, 24, this.open, t, 3);
    // stars and dust pulled up into the tear
    if (this.open > 0.2) {
      if (this.motes.length < 40) this.motes.push({ x: Math.random() * W, y: 70 + Math.random() * 80, v: 0 });
      for (const m of this.motes) { const dx = 88 - m.x, dy = 44 - m.y, d = Math.hypot(dx, dy) || 1; m.v += dt * 70; m.x += dx / d * m.v * dt; m.y += dy / d * m.v * dt; if (d < 10) { m.x = Math.random() * W; m.y = 90 + Math.random() * 60; m.v = 0; } ctx.fillStyle = d < 40 ? '#ffffff' : '#c8b8ff'; ctx.fillRect(Math.round(m.x), Math.round(m.y), 1, d > 60 ? 1 : 2); }
    }
    // the beam, from the dome's slit up to the sky
    if (this.beam > 0) {
      const top = 128 - this.beam * 84;
      ctx.fillStyle = 'rgba(170,140,255,.35)'; ctx.fillRect(80, top, 16, 102 - top + 26);
      ctx.fillStyle = 'rgba(220,210,255,.7)'; ctx.fillRect(84, top, 8, 102 - top + 26);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(86 + (Math.floor(t * 20) % 2), top, 3, 102 - top + 26);
      if (this.beam >= 1) for (let i = 0; i < 6; i++) { const a = t * 4 + i; star4(ctx, 88 + Math.cos(a) * 8, top + Math.sin(a) * 3, 1, '#ffffff'); }
    }
    townSilhouette(ctx, this.beam);
    ctx.restore();
    if (this.flash > 0) { ctx.globalAlpha = Math.min(1, this.flash); ctx.fillStyle = '#f4eeff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  }
}
async function skyTearScene() {
  await fade(1, 200, '#e8e0ff');
  const s = push(new SkyTear());
  await fade(0, 500); G.fade.c = '#000';
  // the alignment snaps into place
  for (let i = 0; i < LANTERN_STARS.length; i++) { tones([[523 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14][i] / 12), 0, 0.5]], 'sine', 0.07); await tween(150, t => s.align = (i + t) / LANTERN_STARS.length); }
  await wait(300);
  // the beam
  Snd.sfx('warp'); s.shake = 0.5;
  await tween(550, t => s.beam = t * t);
  // the sky cracks like glass
  for (let i = 0; i < 4; i++) { Snd.sfx('crack'); s.shake = 0.6 + i * 0.15; await tween(260, t => s.crack = (i + t) / 4); await wait(120); }
  // ...and rips open
  Snd.sfx('shatter'); tones([[70, 0, 1.6, 0.6], [104, 0.05, 1.4, 0.7]], 'sawtooth', 0.07); s.flash = 1; s.shake = 1.2;
  await tween(1300, t => { s.open = 1 - Math.pow(1 - t, 3); s.flash = Math.max(0, 1 - t * 2.5); s.shake = 1.2 * (1 - t) + 0.2; });
  s.shake = 0.15;
  return s;
}
async function skyTearDone(s) { await fade(1, 400); pop(s); }

/* ---------- Starwatch under the open tear ---------- */
const skyTorn = () => fl('rift_open') && !fl('ch4');
function tornSky(c, cx) {
  const t = G.time, off = -((cx * 0.12) % 30);
  c.fillStyle = 'rgba(40,14,84,.3)'; c.fillRect(0, 0, W, H);
  // violet light pouring down from the tear
  const g = c.createLinearGradient(0, 0, 0, 100), pulse = 0.36 + Math.sin(t * 1.6) * 0.06;
  g.addColorStop(0, `rgba(176,120,255,${pulse.toFixed(2)})`); g.addColorStop(1, 'rgba(176,120,255,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, 100);
  // the tear's light flickers across the rooftops
  const f = hash(Math.floor(t * 4), 3, 9); if (f > 0.9) { c.fillStyle = `rgba(190,160,255,${((f - 0.9) * 2.2).toFixed(2)})`; c.fillRect(0, 0, W, H); }
  // starlight motes drifting up toward it
  for (let i = 0; i < 28; i++) {
    const p = (t * (0.05 + hash(i, 1, 41) * 0.07) + hash(i, 2, 41)) % 1, x = ((hash(i, 3, 41) * (W + 60) - cx * 0.25) % (W + 60) + W + 60) % (W + 60) - 30 + Math.sin(t * 2 + i) * 3, y = H + 4 - p * (H + 10);
    c.fillStyle = 'rgba(176,120,255,.35)'; c.fillRect(Math.round(x) - 1, Math.round(y) - 1, 3, 3);
    c.fillStyle = i % 3 ? '#e8dcff' : '#fff3c0'; c.fillRect(Math.round(x), Math.round(y), 1, i % 4 ? 1 : 2);
  }
  // shards of starlight falling out of it now and then
  const k = t / 2.1, n = Math.floor(k), a = k - n;
  if (a < 0.35) { const x0 = 20 + hash(n, 1, 43) * (W - 40), q = a / 0.35; for (let j = 0; j < 9; j++) { c.fillStyle = j ? `rgba(220,190,255,${((1 - j / 9) * (1 - q)).toFixed(2)})` : '#ffffff'; c.fillRect(Math.round(x0 - q * 20 + j * 2), Math.round(20 + q * 90 - j * 4), 2, 2); } }
  // the tear itself, hanging over the town
  c.save(); c.translate(off, -20); drawSkyCracks(c, 1, t); c.restore();
  drawTear(c, 88 + off, 22, 236, 16, 1, t, 7);
}
{
  const SW = MAPS.starwatch, mus = SW.music;
  Object.defineProperty(SW, 'music', { get: () => skyTorn() ? 'rift' : mus, configurable: true });
  SW.fx = (c, cx) => { if (skyTorn()) tornSky(c, cx); };
  const h0 = SW.hud; SW.hud = () => { if (!skyTorn()) (h0 || shootingStars)(); };
  // the townsfolk notice
  const torn = {
    sw1: "It's... it's not supposed to look like that. The Alignment was supposed to be a row of pretty stars!|The snacks don't seem important anymore.",
    sw2: "My grandmother said the sky looked like a folded map. She never said anything about it ripping!",
    sw3: "The sky has a hole in it! Is Keeper Vega going to fix it? She can fix anything, right? ...Right?"
  };
  for (const n of SW.npcs) if (torn[n.id]) { const t0 = n.talk; n.talk = async (...a) => skyTorn() ? say(torn[n.id]) : t0(...a); }
}

/* ---------- the Stillhour: time stops for everyone but the Gloam ---------- */
const FRZ = { x: 0, y: 0, r: 0, clock: 0, hand: 0, spin: 0, dust: [], still: false, keep: [] };
function freezeFx(c, cx, cy) {
  const F = FRZ, sx = F.x - cx, sy = F.y - cy, dt = G.dt || 0.016;
  // dust in the air: drifting, then hanging perfectly still
  for (const d of F.dust) {
    if (!F.still) { d.x += d.vx * dt; d.y += d.vy * dt; if (d.y < -4) d.y = H + 2; if (d.y > H + 4) d.y = -2; }
    c.fillStyle = F.still ? '#ffffff' : '#e8d8b8'; c.fillRect(Math.round(d.x), Math.round(d.y), 1, 1);
  }
  // inside the ring, colour drains out of the world
  if (F.r > 0) {
    const img = c.getImageData(0, 0, W, H), d = img.data, r2 = F.r * F.r, all = F.r > 260;
    for (let y = 0; y < H; y++) {
      const dy = (y - sy) * (y - sy);
      if (!all && dy > r2) continue;
      let x0 = 0, x1 = W;
      if (!all) { const w = Math.sqrt(r2 - dy); x0 = Math.max(0, Math.floor(sx - w)); x1 = Math.min(W, Math.ceil(sx + w)); }
      for (let x = x0; x < x1; x++) { const o = (y * W + x) * 4, g = d[o] * 0.3 + d[o + 1] * 0.59 + d[o + 2] * 0.11; d[o] = g * 0.82; d[o + 1] = g * 0.88; d[o + 2] = Math.min(255, g * 1.08 + 8); }
    }
    c.putImageData(img, 0, 0);
    // the edge of the Stillhour: a ring of clock ticks
    if (!all) {
      c.globalAlpha = 0.8; c.strokeStyle = '#ffffff'; c.lineWidth = 1; c.beginPath(); c.arc(sx, sy, F.r, 0, Math.PI * 2); c.stroke();
      for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12 + F.spin; R(c, Math.round(sx + Math.cos(a) * (F.r - 3)) - 1, Math.round(sy + Math.sin(a) * (F.r - 3)) - 1, i % 2 ? 2 : 3, i % 2 ? 2 : 3, '#fff0b0'); }
      c.globalAlpha = 1;
    }
  }
  // whoever the chain protects keeps their colour
  for (const id of F.keep) {
    const e = npc(id); if (!e || F.r <= 0) continue;
    const r = rpos(e), X = Math.round(r[0] - cx), Y = Math.round(r[1] - cy), fr = frameOf(e);
    c.drawImage(charImg(e.look, e.dir, fr), X, Y + 14 - CH_H + Math.round(r[2]) + (fr ? 1 : 0));
  }
  // a great clock face, its hands spinning down to a dead stop
  if (F.clock > 0) {
    const ccx = W / 2, ccy = 74, R0 = 58;
    c.globalAlpha = F.clock * 0.55;
    c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.beginPath(); c.arc(ccx, ccy, R0, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 1; c.beginPath(); c.arc(ccx, ccy, R0 - 6, 0, Math.PI * 2); c.stroke();
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; R(c, Math.round(ccx + Math.cos(a) * (R0 - 11)) - 1, Math.round(ccy + Math.sin(a) * (R0 - 11)) - 1, 3, i % 3 ? 2 : 4, '#ffffff'); }
    c.lineWidth = 3; c.beginPath(); c.moveTo(ccx, ccy); c.lineTo(ccx + Math.cos(F.hand / 12 - Math.PI / 2) * 26, ccy + Math.sin(F.hand / 12 - Math.PI / 2) * 26); c.stroke();
    c.lineWidth = 2; c.beginPath(); c.moveTo(ccx, ccy); c.lineTo(ccx + Math.cos(F.hand - Math.PI / 2) * 42, ccy + Math.sin(F.hand - Math.PI / 2) * 42); c.stroke();
    disc(c, ccx, ccy, 3, '#ffffff');
    c.globalAlpha = 1;
  }
}
// time stops: called with the wildling at the centre of it and the ones the chain keeps outside it
async function stillhourStart(src, keep) {
  const F = FRZ, r = rpos(src);
  F.x = r[0] + 8; F.y = r[1] - 6; F.r = 0; F.clock = 0; F.hand = 0; F.spin = 0; F.still = false; F.keep = keep;
  F.dust = Array.from({ length: 46 }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 8, vy: -4 - Math.random() * 10 }));
  World.fx = freezeFx;
  Snd.sfx('ghost'); src.alpha = 1;
  // Aeonyx cries out as the chain bites
  for (let i = 0; i < 5; i++) { World.cam = [World.cx + (i % 2 ? 2 : -2), World.cy]; await wait(50); } World.cam = null;
  // the clock face appears, hands racing, and the Stillhour spreads out from Aeonyx
  let spd = 22;
  const tick = setInterval(() => tones([[1500, 0, 0.03]], 'square', 0.04), 90);
  await tween(1500, t => { F.clock = Math.min(1, t * 2); F.r = t * t * 300; spd = 22 * (1 - t) + 0.3; F.hand += spd * (G.dt || 0.016); F.spin += 0.05; });
  clearInterval(tick);
  // the hands grind down... and stop
  for (const g of [380, 520, 700]) { tones([[900, 0, 0.05]], 'square', 0.05); await tween(g, t => F.hand += (1 - t) * 0.05); }
  F.hand = Math.round(F.hand / (Math.PI * 2)) * Math.PI * 2; F.still = true;
  Snd.sfx('tock'); tones([[110, 0, 1.4, 0.8]], 'sine', 0.12);
  await fade(0.7, 80, '#ffffff'); await fade(0, 300); G.fade.c = '#000';
  await tween(700, t => F.clock = 1 - t * 0.6);
}
// time starts again: the colour rushes back in and the hands lurch forward
async function stillhourEnd() {
  const F = FRZ;
  Snd.sfx('tock'); await wait(500); Snd.sfx('tock'); await wait(400);
  tones([[440, 0, 0.12], [660, 0.1, 0.12], [880, 0.2, 0.3]], 'triangle', 0.08);
  F.still = false; F.clock = Math.max(F.clock, 0.6);
  await tween(900, t => { F.hand += t * 0.4; F.r = 300 * (1 - t) * (1 - t); F.clock = 0.6 * (1 - t); });
  F.r = 0; F.clock = 0; World.fx = null; F.dust = []; F.keep = [];
}

/* ---------- the telescope: a night sky to pan around ---------- */
const SKW = 480, SKH = 320, SKY_CX = 88, SKY_CY = 80, SKY_R = 78;
const CONST = [
  { id: 'lantern', n: 'THE LANTERN', pts: [[180, 160], [200, 152], [220, 147], [240, 145], [260, 147], [280, 152], [300, 160]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]],
    lore: "Seven stars in a gentle row. Once every hundred and one years, they line up perfectly: the Great Alignment." },
  { id: 'hourglass', n: 'THE HOURGLASS', pts: [[70, 60], [110, 60], [90, 90], [70, 120], [110, 120], [90, 104]], lines: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 2], [2, 3]],
    lore: "Desert folk say the Keeper of Time sleeps beneath these stars, counting every falling grain." },
  { id: 'whale', n: 'THE GREAT WHALE', pts: [[330, 232], [352, 214], [380, 206], [406, 210], [426, 222], [440, 236], [454, 222], [454, 250], [356, 224]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [0, 8]],
    lore: "It swims slowly across the sky all year. Sailors say it carries every faraway place on its back." },
  { id: 'fox', n: "THE FOX'S TAIL", pts: [[70, 272], [86, 252], [106, 240], [128, 238], [146, 246], [156, 260]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]],
    lore: "Children in Hollowbrook make a wish on its brightest star. The tip glows just a little bit orange." },
  { id: 'crown', n: "THE KEEPERS' CROWN", pts: [[268, 64], [280, 42], [292, 58], [300, 34], [308, 58], [320, 42], [332, 64]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]],
    lore: "One star for every Keeper who ever lit a Trial Hall. They say there's always room for one more." },
  { id: 'lumen', n: 'LUMEN', pts: [[404, 84]], lines: [], lore: "A pale gold planet, rings and all. Through the telescope you can even make out its tiny moon." },
  { id: 'comet', n: 'A COMET', pts: [[214, 262]], lines: [], lore: "Its tail glows blue and gold. The star-charts say it won't pass this way again for three hundred years." },
  { id: 'seam', n: 'THE MENDED SEAM', pts: Array.from({ length: 16 }, (_, i) => [178 + i * 9, 106 + Math.round(Math.sin(i * 0.9) * 4)]), lines: [], when: () => fl('ch4'),
    lore: "A thread of brand-new stars, right where the sky tore open. Keeper Vega has already started naming them." }
];
let SKYC = null, SKYB = [];
function noise2(x, y, s) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sm = v => v * v * (3 - 2 * v);
  const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s), u = sm(fx), v = sm(fy);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function bigSky() {
  if (SKYC) return SKYC;
  const c = mk(SKW, SKH), x = c2d(c), im = x.createImageData(SKW, SKH), d = im.data;
  for (let y = 0; y < SKH; y++) for (let X = 0; X < SKW; X++) {
    const o = (y * SKW + X) * 4, band = Math.abs(y - (300 - X * 0.583)) / 62, inB = Math.max(0, 1 - band);
    const n = noise2(X / 26, y / 26, 3) * 0.65 + noise2(X / 9, y / 9, 4) * 0.35, glow = inB * inB * (0.4 + n * 0.9);
    const pink = noise2(X / 40, y / 40, 5), b = (BAYER[(y & 3) * 4 + (X & 3)] / 16 - 0.5) * 18;
    let r = 7 + y * 0.03 + glow * (60 + pink * 90), g = 7 + y * 0.02 + glow * (40 + (1 - pink) * 70), bl = 30 + y * 0.06 + glow * 120;
    d[o] = Math.min(255, Math.round((r + b) / 14) * 14); d[o + 1] = Math.min(255, Math.round((g + b) / 14) * 14); d[o + 2] = Math.min(255, Math.round((bl + b) / 14) * 14); d[o + 3] = 255;
  }
  x.putImageData(im, 0, 0);
  // stars: thick in the band of the galaxy, sparse elsewhere
  for (let i = 0; i < 2600; i++) {
    const X = hash(i, 1, 91) * SKW, y = hash(i, 2, 91) * SKH, inB = Math.max(0, 1 - Math.abs(y - (300 - X * 0.583)) / 62);
    if (hash(i, 3, 91) > 0.22 + inB * 0.78) continue;
    const v = hash(i, 4, 91), col = v > 0.94 ? '#ffd8a8' : v > 0.88 ? '#b8d0ff' : v > 0.5 ? '#ffffff' : '#9a98d0';
    x.fillStyle = col; x.fillRect(Math.floor(X), Math.floor(y), 1, 1);
  }
  SKYB = Array.from({ length: 40 }, (_, i) => [hash(i, 5, 91) * SKW, hash(i, 6, 91) * SKH, hash(i, 7, 91) > 0.7 ? '#fff0c8' : '#e8f0ff']);
  for (const [X, y, col] of SKYB) star4(x, X, y, 1, col);
  // Lumen, with its ring and moon
  const [px, py] = CONST[5].pts[0];
  x.save(); x.translate(px, py); x.rotate(-0.35);
  x.strokeStyle = '#c8a870'; x.lineWidth = 2; x.beginPath(); x.ellipse(0, 0, 19, 5, 0, Math.PI, Math.PI * 2); x.stroke();
  x.restore();
  disc(x, px, py, 9, '#d8b878'); disc(x, px - 2, py - 2, 6, '#ecd49a'); R(x, px - 8, py + 1, 17, 2, '#b89858'); R(x, px - 6, py - 4, 12, 1, '#f4e2b4');
  x.save(); x.translate(px, py); x.rotate(-0.35); x.strokeStyle = '#e8cc90'; x.lineWidth = 2; x.beginPath(); x.ellipse(0, 0, 19, 5, 0, 0, Math.PI); x.stroke(); x.restore();
  disc(x, px + 26, py - 12, 2, '#c8c8d8');
  return (SKYC = c);
}
class StarView {
  constructor(done) { this.done = done; const L = CONST[0].pts[3]; this.vx = L[0] - SKY_CX; this.vy = L[1] - SKY_CY; this.t0 = G.time; this.busy = false; this.sh = null; }
  get opaque() { return true; }
  near() {
    const cx = this.vx + SKY_CX, cy = this.vy + SKY_CY; let best = null, bd = 34;
    for (const c of CONST) {
      if (c.when && !c.when()) continue;
      const mx = c.pts.reduce((a, p) => a + p[0], 0) / c.pts.length, my = c.pts.reduce((a, p) => a + p[1], 0) / c.pts.length, d = Math.hypot(mx - cx, my - cy);
      if (d < bd) { bd = d; best = c; }
    }
    return best;
  }
  update(dt) {
    if (this.busy) return;
    const sp = 64 * dt, tp = tapped(this);
    if (I.held.left) this.vx -= sp; if (I.held.right) this.vx += sp;
    if (I.held.up) this.vy -= sp; if (I.held.down) this.vy += sp;
    this.vx = clamp(this.vx, -40, SKW - SKY_CX - 48); this.vy = clamp(this.vy, -40, SKH - SKY_CY - 48);
    if (P('b') || tp === 'back') { Snd.sfx('back'); this.busy = true; return this.done(); }
    if (P('a') || tp === 'look') {
      const c = this.near();
      if (!c) { Snd.sfx('bump'); return; }
      Snd.sfx('ok'); this.busy = true; this.lit = c;
      say(`${c.n}|${c.lore}`).then(() => { this.busy = false; this.lit = null; });
    }
  }
  draw() {
    const t = G.time - this.t0, vx = Math.round(this.vx), vy = Math.round(this.vy), on = this.near();
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.beginPath(); ctx.arc(SKY_CX, SKY_CY, SKY_R, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#05051a'; ctx.fillRect(0, 0, W, H);
    ctx.drawImage(bigSky(), vx, vy, W, H, 0, 0, W, H);
    // twinkling
    SKYB.forEach(([x, y, col], i) => { const k = Math.sin(t * (1.5 + (i % 5) * 0.4) + i * 1.7); if (k > 0.5) star4(ctx, x - vx, y - vy, k > 0.9 ? 3 : 2, col); });
    // the comet's shimmering tail
    { const [x, y] = CONST[6].pts[0]; for (let i = 0; i < 26; i++) { const f = i / 26, w = Math.sin(t * 3 + i * 0.6) * 1.2; ctx.fillStyle = f < 0.3 ? '#fff6d0' : f < 0.6 ? 'rgba(140,200,255,.7)' : 'rgba(110,150,255,.35)'; ctx.fillRect(Math.round(x - vx - i * 2.4), Math.round(y - vy - i * 1.5 + w * f), f < 0.2 ? 3 : 2, f < 0.5 ? 2 : 1); } disc(ctx, x - vx, y - vy, 2, '#ffffff'); }
    // constellations: their lines fade in as you aim at them
    for (const c of CONST) {
      if (c.when && !c.when()) continue;
      const mx = c.pts.reduce((a, p) => a + p[0], 0) / c.pts.length, my = c.pts.reduce((a, p) => a + p[1], 0) / c.pts.length;
      const a = this.lit === c ? 0.95 : clamp(1 - Math.hypot(mx - vx - SKY_CX, my - vy - SKY_CY) / 90, 0, 1) * 0.6;
      if (a > 0.02 && c.lines.length) { ctx.globalAlpha = a; ctx.strokeStyle = '#ffd88a'; ctx.lineWidth = 1; ctx.beginPath(); for (const [i, j] of c.lines) { ctx.moveTo(c.pts[i][0] - vx + 0.5, c.pts[i][1] - vy + 0.5); ctx.lineTo(c.pts[j][0] - vx + 0.5, c.pts[j][1] - vy + 0.5); } ctx.stroke(); ctx.globalAlpha = 1; }
      if (c.id === 'seam') {
        ctx.globalAlpha = 0.3 + Math.sin(t * 2) * 0.1; ctx.strokeStyle = '#b8a0ff'; ctx.lineWidth = 3; ctx.beginPath(); c.pts.forEach(([x, y], i) => i ? ctx.lineTo(x - vx, y - vy) : ctx.moveTo(x - vx, y - vy)); ctx.stroke();
        ctx.globalAlpha = 0.6; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1; ctx.stroke(); ctx.globalAlpha = 1;
        c.pts.forEach(([x, y], i) => { const k = (Math.sin(t * 4 + i * 1.7) + 1) / 2; star4(ctx, x - vx, y - vy, k > 0.8 ? 2 : 1, k > 0.5 ? '#ffffff' : '#d8c8ff'); });
      }
      else if (c.lines.length) c.pts.forEach(([x, y], i) => star4(ctx, x - vx, y - vy, i % 3 ? 1 : 2, '#fff3c0'));
    }
    // a shooting star every few seconds
    const k = t / 2.6, n = Math.floor(k), f = k - n;
    if (f < 0.25) { const x0 = 20 + hash(n, 1, 93) * 120, y0 = 20 + hash(n, 2, 93) * 60, q = f / 0.25; for (let j = 0; j < 14; j++) { ctx.fillStyle = j ? `rgba(255,246,210,${((1 - j / 14) * (1 - q)).toFixed(2)})` : '#ffffff'; ctx.fillRect(Math.round(x0 + q * 70 - j * 2.5), Math.round(y0 + q * 26 - j), 1, 1); } }
    ctx.restore();
    // the lens: a dark rim, a soft glint and a faint reticle
    ctx.strokeStyle = '#2a2a3e'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(SKY_CX, SKY_CY, SKY_R + 1, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#4a4a66'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(SKY_CX, SKY_CY, SKY_R + 3, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(SKY_CX, SKY_CY, SKY_R - 6, Math.PI * 1.1, Math.PI * 1.4); ctx.stroke();
    ctx.fillStyle = on ? 'rgba(255,216,138,.7)' : 'rgba(255,255,255,.25)';
    for (const [dx, dy, w, h] of [[-9, 0, 5, 1], [5, 0, 5, 1], [0, -9, 1, 5], [0, 5, 1, 5]]) ctx.fillRect(SKY_CX + dx, SKY_CY + dy, w, h);
    // what you're pointing at, and the buttons
    if (on && !this.lit) textC('★ ' + on.n, W / 2, 162, '#ffd88a');
    else if (!this.lit) textC('A: NAME   B: BACK', W / 2, 162, '#8a88c8');
    hit(SKY_CX - 30, SKY_CY - 30, 60, 60, 'look'); hit(0, 152, W, 24, 'back');
  }
}
// look through the great telescope
async function starView() {
  Snd.sfx('warp'); await fade(1, 300);
  let done; const sv = push(new StarView(() => done())), fin = new Promise(r => done = r);
  tones([[523, 0.1, 0.8], [784, 0.3, 0.8], [1046, 0.5, 1.2]], 'sine', 0.05);
  await fade(0, 500); await fin;
  await fade(1, 300); pop(sv); await fade(0, 400);
}
