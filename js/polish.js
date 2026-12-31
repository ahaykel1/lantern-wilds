'use strict';
/* ================= polish =================
   The Gloam's siphons on the Great Lantern, Duskhollow's deep dark and neon signs, overworld wildlings drawn at
   their own size, and a gentler desert (dust that drifts in instead of popping, a softer mirage, no screen wobble). */

/* ---------- Beacon Peak: the siphons drinking the Great Lantern's light ---------- */
{
  const B = MAPS.beacon, d0 = B.draw, k = '#231a2b';
  // the lantern's light leaves through two clamps on its glass and runs down the hoses into the Gloam's tanks
  const HOSES = [{ n: [96, 40], c: [72, 20], t: [56, 56], tank: [3, 4] }, { n: [128, 40], c: [152, 20], t: [168, 56], tank: [10, 4] }];
  const bez = (h, u) => { const a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, q = u * u; return [a * h.n[0] + b * h.c[0] + q * h.t[0], a * h.n[1] + b * h.c[1] + q * h.t[1]]; };
  function tank(c, X, Y, t, i) {
    R(c, X + 1, Y - 8, 14, 23, k); R(c, X + 2, Y - 7, 12, 21, '#4a4458'); R(c, X + 2, Y - 7, 2, 21, '#625a74'); R(c, X + 12, Y - 7, 2, 21, '#34303f');
    R(c, X + 2, Y - 3, 12, 1, '#2a2634'); R(c, X + 2, Y + 10, 12, 1, '#2a2634');
    R(c, X + 4, Y - 1, 8, 10, k); R(c, X + 5, Y, 6, 8, '#1a1424');
    const lv = Math.round(5 + Math.sin(t * 0.8 + i * 2) * 1.5); R(c, X + 5, Y + 8 - lv, 6, lv, '#ffc24a'); R(c, X + 5, Y + 8 - lv, 6, 1, '#fff1a8');
    if (Math.sin(t * 5 + i) > 0.6) R(c, X + 6 + i * 2, Y + 7 - Math.floor((t * 6) % lv), 1, 1, '#fffbe6'); // bubbles rising in the stolen light
    R(c, X + 6, Y - 10, 4, 3, k); R(c, X + 7, Y - 9, 2, 2, '#7a6a90');
    R(c, X + 7, Y - 6, 2, 2, '#9a5ae0'); // the Gloam's mark
    R(c, X + 3, Y + 14, 10, 2, 'rgba(20,10,40,.35)');
  }
  B.draw = (c, cx, cy) => {
    d0(c, cx, cy);
    if (fl('beacon')) return;
    const t = G.time;
    for (let i = 0; i < 2; i++) {
      const h = HOSES[i];
      // a glass hose with a dark band every few pixels
      for (let s = 0; s <= 40; s++) { const [x, y] = bez(h, s / 40); R(c, Math.round(x - cx) - 2, Math.round(y - cy) - 2, 5, 5, k); }
      for (let s = 0; s <= 40; s++) { const [x, y] = bez(h, s / 40); R(c, Math.round(x - cx) - 1, Math.round(y - cy) - 1, 3, 3, s % 8 < 1 ? '#3a2a50' : '#5a4a72'); }
      const NX = h.n[0] - cx, NY = h.n[1] - cy; R(c, NX - 3, NY - 4, 7, 8, k); R(c, NX - 2, NY - 3, 5, 6, '#8a7aa0');
      tank(c, h.tank[0] * 16 - cx, h.tank[1] * 16 - cy, t, i);
    }
  };
  // the light itself shines through the gloom: what's left of the flame, pulled toward the clamps and down the hoses
  const fx0 = B.fx;
  B.fx = (c, cx, cy) => {
    if (fx0) fx0(c, cx, cy);
    if (fl('beacon')) return;
    const t = G.time, gut = 0.55 + Math.sin(t * 9) * 0.12 + Math.sin(t * 23) * 0.07; // the flame gutters as it's drained
    const GX = 112 - cx, GY = 36 - cy;
    // a weak glow still fills the glass, brightest at the heart and thinning out toward the clamps
    for (const [r, al] of [[16, 0.10], [10, 0.18], [5, 0.34]]) { c.fillStyle = `rgba(255,196,90,${(al * gut).toFixed(3)})`; c.fillRect(Math.round(GX - r), Math.round(GY - r * 0.7), r * 2, Math.round(r * 1.4)); }
    c.fillStyle = `rgba(255,170,70,${gut.toFixed(2)})`; c.fillRect(Math.round(GX - 2), Math.round(GY - 2), 5, 5);
    c.fillStyle = `rgba(255,240,170,${(gut * 0.9).toFixed(2)})`; c.fillRect(Math.round(GX - 1), Math.round(GY - 1), 3, 3);
    for (let i = 0; i < 2; i++) {
      const h = HOSES[i], NX = h.n[0] - cx, NY = h.n[1] - cy;
      // threads of light drawn out of the flame toward each clamp
      for (let j = 0; j < 6; j++) {
        const u = (t * 0.8 + j / 6 + i * 0.37) % 1, x = GX + (NX - GX) * u, y = GY + (NY - GY) * u + Math.sin(u * 8 + j * 2) * 2.5, al = 0.9 * (1 - u * 0.4);
        c.fillStyle = `rgba(255,214,110,${(al * 0.4).toFixed(2)})`; c.fillRect(Math.round(x) - 1, Math.round(y) - 1, 4, 4);
        c.fillStyle = `rgba(255,246,200,${al.toFixed(2)})`; c.fillRect(Math.round(x), Math.round(y), 2, 2);
      }
      c.fillStyle = `rgba(255,210,90,${(0.7 + Math.sin(t * 6 + i) * 0.2).toFixed(2)})`; c.fillRect(NX - 1, NY - 1, 3, 2); // the clamp's mouth glows
      // the light running down the hose, a steady stream of glowing drops
      for (let j = 0; j < 7; j++) {
        const u = (t * 0.42 + j / 7 + i * 0.1) % 1, [x, y] = bez(h, u), X = Math.round(x - cx), Y = Math.round(y - cy);
        c.fillStyle = 'rgba(255,214,90,.35)'; c.fillRect(X - 2, Y - 2, 5, 5); R(c, X - 1, Y - 1, 3, 3, '#ffd25a'); R(c, X - 1, Y - 1, 1, 1, '#fffbe6');
      }
      // and the stolen light glowing in each tank's window
      const TX = h.tank[0] * 16 - cx, TY = h.tank[1] * 16 - cy;
      c.fillStyle = `rgba(255,200,80,${(0.22 + Math.sin(t * 2 + i) * 0.06).toFixed(3)})`; c.fillRect(TX + 2, TY - 3, 12, 14);
    }
  };
  B.glows = () => fl('beacon') ? [] : [[112, 36, 22]];
  // the tanks stand in the way until they're smashed
  const b0 = B.blockAt; B.blockAt = (x, y) => (b0 && b0(x, y)) || (!fl('beacon') && y === 4 && (x === 3 || x === 10));
}

/* ---------- Duskhollow: a dark you can't see through, and neon shop signs ---------- */
{
  const D = MAPS.duskhollow;
  D.dark = 1; // nothing shows unless your lantern, a lamp or a sign is near it
  // each building's sign turns into a neon tube in the same spot: [door, building, colour, flickers]
  const NEON = { hall: [190, 120, 255], inn: [255, 92, 178], shop: [80, 228, 255] };
  const SIGNS = D.buildings.filter(b => NEON[b.kind]).map(b => {
    const label = b.kind === 'inn' ? 'INN' : b.kind === 'shop' ? 'SHOP' : 'TRIAL', lw = label.length * 8 + 6;
    return { label, lw, x: b.door[0] * 16 + 8 - lw / 2, y: (b.y + b.h) * 16 - 33, col: NEON[b.kind], flick: b.kind === 'shop' };
  });
  D.glows = () => SIGNS.map(s => [s.x + s.lw / 2, s.y + 6, s.lw / 2 + 12]);
  const fx0 = D.fx;
  D.fx = (c, cx, cy) => {
    if (fx0) fx0(c, cx, cy);
    const t = G.time;
    for (const s of SIGNS) {
      const X = Math.round(s.x - cx), Y = Math.round(s.y - cy), [r, g, b] = s.col;
      if (X < -60 || Y < -30 || X > W + 10 || Y > H + 10) continue;
      let on = 0.92 + Math.sin(t * 2.1 + s.x) * 0.06;
      if (s.flick) { const ph = t % 7.3; if (ph > 6.5 && Math.sin(ph * 55) > -0.3) on = 0.3; } // the shop's tube is on its way out
      c.fillStyle = `rgba(${r},${g},${b},${(0.14 * on).toFixed(3)})`; c.fillRect(X - 5, Y - 4, s.lw + 10, 20);
      R(c, X, Y, s.lw, 12, '#0a0612'); R(c, X + 1, Y + 1, s.lw - 2, 10, '#160f22');
      c.fillStyle = `rgba(${r},${g},${b},${(0.9 * on).toFixed(3)})`; c.fillRect(X + 1, Y + 1, s.lw - 2, 1); c.fillRect(X + 1, Y + 10, s.lw - 2, 1); // the tube around the edge
      const glow = `rgba(${r},${g},${b},${(0.5 * on).toFixed(3)})`;
      for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) text(s.label, X + 3 + ox, Y + 2 + oy, glow, c);
      text(s.label, X + 3, Y + 2, `rgb(${Math.round(r + (255 - r) * 0.6 * on)},${Math.round(g + (255 - g) * 0.6 * on)},${Math.round(b + (255 - b) * 0.6 * on)})`, c);
    }
  };
}

/* ---------- wildlings out in the world, each at its own size ---------- */
// a little first-stage wildling is drawn small, a grown one full size; legends keep their size
{
  const PRE = {};
  for (const s in SPECIES) { const e = SPECIES[s].evo; if (Array.isArray(e) && typeof e[1] === 'string') PRE[e[1]] = s; }
  const SZ = {};
  window.owSize = sp => {
    if (SZ[sp]) return SZ[sp];
    const S2 = SPECIES[sp]; if (!S2) return 32;
    let stage = 1, s = sp; while (PRE[s] && stage < 4) { s = PRE[s]; stage++; }
    const next = Array.isArray(S2.evo) && typeof S2.evo[1] === 'string';
    const z = S2.cr <= 12 ? 32 : next ? (stage === 1 ? 22 : 26) : stage === 1 ? 26 : 30;
    return (SZ[sp] = z);
  };
}

/* ---------- the desert: dust drifts in, the mirage shimmers softly, and the screen holds still ---------- */
desertAir = function (M, storm = 0, k = 1) {
  const t = G.time;
  if (k <= 0.01) return;
  // blowing sand: every grain fades in on its own as you walk deeper into the desert, so none of them pop
  const nMax = Math.round(6 + storm * 70);
  for (let i = 0; i < nMax; i++) {
    const want = clamp01(k * nMax - i); if (want <= 0) break;
    const sp = 0.6 + hash(i, 5, 320) * 0.9, x = ((hash(i, 6, 320) * W * 3 + t * (40 + storm * 120) * sp) % W + W) % W, y = ((hash(i, 7, 320) * H + Math.sin(t * 3 + i) * 6 + t * 6 * sp) % H + H) % H;
    const life = (t * 0.25 + hash(i, 8, 320)) % 1, a = want * Math.min(1, life * 6, (1 - life) * 6); // each grain fades in and out over its drift
    if (a <= 0.02) continue;
    ctx.fillStyle = i % 3 ? `rgba(232,196,128,${(0.8 * a).toFixed(2)})` : `rgba(255,236,190,${(0.7 * a).toFixed(2)})`; ctx.fillRect(Math.round(x), Math.round(y), storm > 0.3 && i % 2 ? 3 : 1, 1);
  }
  if (storm > 0) { ctx.fillStyle = `rgba(214,170,100,${(storm * 0.38).toFixed(2)})`; ctx.fillRect(0, 0, W, H); }
  // a tumbleweed now and then: it fades in at the edge of the view and out again, instead of appearing
  const per = 9, i = Math.floor(t / per), u = (t - i * per) / 4.2;
  if (u < 1) {
    const a = clamp01((k - 0.3) / 0.4) * Math.min(1, u * 8, (1 - u) * 8);
    if (a > 0.02) {
      const y0 = 40 + hash(i, 1, 330) * 100, x = -12 + u * (W + 24), y = y0 - Math.abs(Math.sin(u * 10)) * 5, r = t * 6;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(Math.round(x), Math.round(y)); ctx.rotate(r);
      ctx.strokeStyle = '#5a3e22'; ctx.lineWidth = 1; ctx.beginPath(); for (let q = 0; q < 9; q++) { const b = q * 2.3; ctx.moveTo(Math.cos(b) * 5, Math.sin(b) * 5); ctx.lineTo(Math.cos(b + 2.6) * 4, Math.sin(b + 2.6) * 4); } ctx.stroke();
      ctx.strokeStyle = '#b08a52'; ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, 7); ctx.stroke(); ctx.restore();
      ctx.fillStyle = `rgba(120,90,40,${(0.25 * a).toFixed(2)})`; ctx.fillRect(Math.round(x) - 4, Math.round(y0) + 6, 9, 2);
    }
  }
  // the sun beats down from the top of the screen
  const g = ctx.createLinearGradient(0, 0, 0, 50); g.addColorStop(0, `rgba(255,236,180,${(0.24 * k).toFixed(3)})`); g.addColorStop(1, 'rgba(255,236,180,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 50);
};
// shimmering water and palms that fade away as you walk up to them: fainter and calmer than before
mirage = function (c, cx, cy, mx, my) {
  const p = World.p, d = Math.hypot(p.x - mx, p.y - my), a = clamp01((d - 3.5) / 6) * 0.42;
  if (a <= 0.02) return;
  const X = Math.round(mx * 16 - cx), Y = Math.round(my * 16 - cy), t = G.time;
  c.save(); c.globalAlpha = a * (0.94 + Math.sin(t * 1.2) * 0.06);
  for (let r = 0; r < 9; r++) { const w = Math.round(30 * Math.sqrt(1 - ((r - 4) / 4.6) ** 2)), o = Math.round(Math.sin(t * 1.6 + r * 0.7) * 0.6); c.fillStyle = r < 3 ? '#9ad8f0' : r < 6 ? '#6ab8e8' : '#4a98d8'; c.fillRect(X - w + o, Y + r, w * 2, 1); }
  c.fillStyle = '#e8f8ff'; c.fillRect(X - 14 + Math.round(Math.sin(t * 1.3) * 2), Y + 2, 8, 1); c.fillRect(X + 4, Y + 5, 6, 1);
  for (const [px, s] of [[-22, 1], [18, -1]]) { c.fillStyle = '#4a7a4a'; c.fillRect(X + px, Y - 16, 2, 16); for (let q = 0; q < 5; q++) c.fillRect(X + px - 7 * s + q * 3 * s, Y - 18 + Math.abs(q - 2), 3, 1); c.fillRect(X + px - 5, Y - 17, 12, 1); }
  c.restore();
};

/* ---------- inns: nobody stands in front of the Lantern Coach desk ---------- */
// whoever waited in front of the coach desk now stands at its right-hand end, and wanderers keep off the two spots
// you talk to the clerk from (and the gap behind the counter)
{
  const CLEAR = new Set(['8,4', '9,4', '10,3']);
  for (const id in MAPS) {
    const M = MAPS[id]; if (!M.coachDesk) continue;
    M.keepClear = CLEAR;
    const taken = (x, y) => M.npcs.some(n => n.x === x && n.y === y);
    for (const n of M.npcs) {
      if (n.id === 'coach' || !(n.y === 4 && (n.x === 8 || n.x === 9))) continue;
      const [x, y] = [[10, 4], [11, 4], [10, 5], [11, 5]].find(([x, y]) => !taken(x, y)) || [10, 5];
      n.x = x; n.y = y; n.dir = 'left';
    }
  }
  const cw0 = canWalk;
  canWalk = function (x, y, e) {
    const M = World.map;
    if (e && e.wander && M && M.keepClear && M.keepClear.has(x + ',' + y)) return false;
    return cw0(x, y, e);
  };
}
