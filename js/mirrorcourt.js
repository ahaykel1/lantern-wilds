/* Veilmere Shrine as the Mirror Court: a walled sandstone temple in the dunes north of Sandmere,
   built around a still pool that mirrors the stars. Tiles, set pieces and the battle backdrop. */
{
  const k = '#1d1626';
  const SS = { hi: '#f0dcaa', lt: '#e2c48a', cap: '#d9bb80', md: '#c8a46a', fc: '#c09a62', dk: '#a07c48', sh: '#8a6a40', dp: '#6a4e30' };
  const VE = { d: '#3a2470', m: '#5a3aa8', l: '#7a5ac8', g: '#b89af0' };
  // what a statue or brazier stands on: the floor beside it
  const under = (c, M, tx, ty, X, Y) => {
    for (const t of [tileOf(M, tx, ty - 1), tileOf(M, tx, ty + 1), tileOf(M, tx - 1, ty), tileOf(M, tx + 1, ty)]) {
      if (t === 'z' || t === 'Π') return sandstone(c, X, Y, tx, ty); if (t === 'F') return flagstone(c, X, Y, tx, ty); }
    sand(c, X, Y, tx, ty);
  };

  // temple wall: flat capstones on top, a brick face where it drops to the ground
  function courtWall(c, X, Y, tx, ty, M) {
    const nb = nbOf(M, tx, ty, 'Ω');
    if (nb.d) {
      R(c, X, Y, 16, 16, SS.cap); const o = (ty % 2) * 8;
      R(c, X + ((o + 7) % 16), Y, 1, 8, SS.dk); R(c, X + ((o + 15) % 16), Y + 8, 1, 8, SS.dk); R(c, X, Y + 7, 16, 1, SS.dk); R(c, X, Y + 15, 16, 1, SS.dk);
      if (hash(tx, ty, 7) < 0.4) R(c, X + 2 + Math.floor(hash(tx, ty, 8) * 10), Y + 2 + Math.floor(hash(tx, ty, 9) * 10), 2, 1, SS.hi);
      if (!nb.u) { R(c, X, Y, 16, 1, k); R(c, X, Y + 1, 16, 1, SS.hi); }
    } else {
      R(c, X, Y, 16, 16, SS.fc);
      for (let j = 0; j < 3; j++) { const yy = Y + 4 + j * 4; R(c, X, yy + 3, 16, 1, SS.sh); const o = ((j + tx) % 2) * 5; for (let i = o; i < 16; i += 10) R(c, X + i, yy, 1, 3, SS.sh); }
      R(c, X, Y, 16, 4, '#e8cf98'); R(c, X, Y + 3, 16, 1, SS.dk); if (!nb.u) R(c, X, Y, 16, 1, k);
      R(c, X, Y + 14, 16, 1, SS.dp); R(c, X, Y + 15, 16, 1, k);
      if (hash(tx, ty, 61) < 0.28) { R(c, X + 4, Y + 6, 8, 5, k); R(c, X + 5, Y + 7, 6, 3, '#e8dcff'); R(c, X + 7, Y + 7, 2, 3, VE.l); R(c, X + 7, Y + 8, 1, 1, '#fff6c8'); }
    }
    if (!nb.l) R(c, X, Y, 1, 16, k); if (!nb.r) R(c, X + 15, Y, 1, 16, k);
  }
  // the sunken pool: still water full of reflected stars
  function starPool(c, X, Y, tx, ty, M, f) {
    const nb = nbOf(M, tx, ty, 'Ψ');
    R(c, X, Y, 16, 16, '#151a44');
    for (let i = 0; i < 2; i++) { const yy = Y + 3 + ((i * 6 + ty * 5) % 11), xx = X + ((i * 7 + tx * 5 + f) % 12); R(c, xx, yy, 4, 1, '#222a66'); }
    for (let i = 0; i < 3; i++) { const sx = X + 1 + Math.floor(hash(tx, ty, 30 + i) * 14), sy = Y + 2 + Math.floor(hash(tx, ty, 40 + i) * 12), on = (f + i * 2 + tx + ty) % 4;
      R(c, sx, sy, 1, 1, on ? '#e8e0ff' : '#5a5aa8'); if (on === 1 && i === 0) { R(c, sx - 1, sy, 3, 1, '#a8a0f0'); R(c, sx, sy - 1, 1, 3, '#a8a0f0'); R(c, sx, sy, 1, 1, '#ffffff'); } }
    if (!nb.u) { R(c, X, Y, 16, 4, SS.dk); R(c, X, Y, 16, 1, k); R(c, X, Y + 1, 16, 1, SS.md); R(c, X, Y + 4, 16, 1, '#0a0c28'); }
    if (!nb.d) { R(c, X, Y + 14, 16, 2, SS.lt); R(c, X, Y + 13, 16, 1, k); }
    if (!nb.l) { R(c, X, Y, 2, 16, SS.md); R(c, X + 2, Y, 1, 16, k); }
    if (!nb.r) { R(c, X + 14, Y, 2, 16, SS.md); R(c, X + 13, Y, 1, 16, k); }
  }
  // a stone bowl of violet fire
  function brazier(c, X, Y, tx, ty, M, f) {
    under(c, M, tx, ty, X, Y);
    R(c, X + 3, Y + 13, 10, 3, k); R(c, X + 4, Y + 13, 8, 2, SS.dk);
    R(c, X + 6, Y + 8, 4, 6, k); R(c, X + 7, Y + 8, 2, 5, SS.sh);
    R(c, X + 1, Y + 3, 14, 7, k); R(c, X + 2, Y + 4, 12, 5, SS.md); R(c, X + 2, Y + 4, 12, 1, SS.hi); R(c, X + 2, Y + 8, 12, 1, SS.sh); R(c, X + 7, Y + 6, 2, 2, VE.m);
    const g = f % 3;
    R(c, X + 3, Y, 10, 4, VE.d); R(c, X + 4, Y - 3 + (g === 1 ? 1 : 0), 8, 6, VE.l); R(c, X + 5, Y - 6 + g, 6, 6, VE.g); R(c, X + 6, Y - 8 + g, 3, 4, '#e8dcff'); R(c, X + 7 + (g === 2 ? 1 : 0), Y - 10 + g, 2, 3, '#fff6c8');
  }
  // a veiled guardian holding up a mirror
  function guardian(c, X, Y, tx, ty, M) {
    under(c, M, tx, ty, X, Y);
    R(c, X + 1, Y + 9, 14, 7, k); R(c, X + 2, Y + 10, 12, 5, SS.dk); R(c, X + 2, Y + 10, 12, 1, SS.lt); R(c, X + 2, Y + 14, 12, 1, SS.dp);
    R(c, X + 3, Y - 5, 10, 15, k); R(c, X + 4, Y - 4, 8, 14, '#d8ccb0'); R(c, X + 4, Y - 4, 2, 14, '#ece2c8'); R(c, X + 10, Y - 4, 2, 14, '#ada084');
    R(c, X + 5, Y + 3, 1, 6, '#ada084'); R(c, X + 10, Y + 3, 1, 6, '#ada084');
    R(c, X + 4, Y - 12, 8, 8, k); R(c, X + 5, Y - 11, 6, 7, '#d8ccb0'); R(c, X + 6, Y - 7, 4, 1, '#8a7a5a');
    R(c, X + 3, Y - 13, 10, 4, k); R(c, X + 4, Y - 12, 8, 3, VE.m); R(c, X + 5, Y - 12, 6, 1, VE.l);
    R(c, X + 2, Y - 10, 3, 11, k); R(c, X + 3, Y - 10, 2, 10, VE.m); R(c, X + 11, Y - 10, 3, 11, k); R(c, X + 11, Y - 10, 2, 10, VE.d);
    R(c, X + 6, Y - 2, 4, 4, k); R(c, X + 7, Y - 1, 2, 2, '#c8e0ff'); R(c, X + 7, Y - 1, 1, 1, '#ffffff');
  }
  // a gilded obelisk with a carved eye
  function obelisk(c, X, Y, tx, ty, M) {
    under(c, M, tx, ty, X, Y);
    R(c, X + 2, Y + 11, 12, 5, k); R(c, X + 3, Y + 12, 10, 3, SS.dk); R(c, X + 3, Y + 12, 10, 1, SS.lt);
    R(c, X + 4, Y - 14, 8, 26, k); R(c, X + 5, Y - 13, 6, 25, SS.cap); R(c, X + 5, Y - 13, 2, 25, SS.hi); R(c, X + 10, Y - 13, 1, 25, SS.dk);
    R(c, X + 5, Y - 18, 6, 5, k); R(c, X + 6, Y - 17, 4, 4, '#f2c443'); R(c, X + 7, Y - 20, 2, 3, k); R(c, X + 7, Y - 19, 2, 2, '#ffd65a');
    R(c, X + 6, Y - 7, 4, 3, VE.d); R(c, X + 7, Y - 6, 2, 1, VE.g);
  }
  // a slim column on the walk beside the pool
  function column(c, X, Y, tx, ty) {
    sandstone(c, X, Y, tx, ty);
    R(c, X + 2, Y + 11, 12, 5, k); R(c, X + 3, Y + 12, 10, 3, SS.dk); R(c, X + 3, Y + 12, 10, 1, SS.lt);
    R(c, X + 3, Y - 8, 10, 21, k); R(c, X + 4, Y - 7, 8, 19, '#d8ccb0'); R(c, X + 4, Y - 7, 2, 19, '#ece2c8'); R(c, X + 10, Y - 7, 2, 19, '#ada084');
    for (let y = -4; y < 10; y += 4) R(c, X + 7, Y + y, 1, 3, '#c0b496');
    R(c, X + 1, Y - 12, 14, 5, k); R(c, X + 2, Y - 11, 12, 3, SS.lt); R(c, X + 2, Y - 9, 12, 1, SS.dk);
  }
  function steps(c, X, Y, tx, ty, M) {
    const nb = nbOf(M, tx, ty, 'Π');
    R(c, X, Y, 16, 16, SS.cap);
    for (let j = 0; j < 4; j++) { R(c, X, Y + j * 4, 16, 1, SS.hi); R(c, X, Y + j * 4 + 3, 16, 1, SS.dk); }
    if (!nb.l) R(c, X, Y, 1, 16, SS.sh); if (!nb.r) R(c, X + 15, Y, 1, 16, SS.sh);
  }

  const dt0 = drawTile;
  drawTile = function (c, M, ch, x, y, X, Y, f = 0) {
    if (!M.indoor) switch (ch) {
      case 'Ω': return courtWall(c, X, Y, x, y, M);
      case 'Ψ': return starPool(c, X, Y, x, y, M, f);
      case 'Ξ': return brazier(c, X, Y, x, y, M, f);
      case 'Σ': return guardian(c, X, Y, x, y, M);
      case 'Θ': return obelisk(c, X, Y, x, y, M);
      case 'Γ': return column(c, X, Y, x, y);
      case 'Π': return steps(c, X, Y, x, y, M);
    }
    return dt0(c, M, ch, x, y, X, Y, f);
  };
  for (const ch of 'ΩΨΞΣΘΓ') SOLID_OUT.add(ch);
  Object.assign(ANIM, { 'Ψ': 1, 'Ξ': 1 }); Object.assign(LIGHTS, { 'Ξ': 32, 'Θ': 14 });

  // ---- set pieces painted over the tiles ----
  const brick = (c, x, y, w, h, col) => { for (let yy = y + 4; yy < y + h; yy += 5) { R(c, x, yy, w, 1, col); const o = ((yy / 5) | 0) % 2 ? 0 : 6; for (let xx = x + o; xx < x + w; xx += 12) R(c, xx, yy - 4, 1, 4, col); } };
  function banner(c, x, y, h) { // a violet veil banner with a gold eye
    R(c, x - 1, y, 10, h + 3, k); R(c, x, y, 8, h, VE.m); R(c, x, y, 2, h, VE.l); R(c, x + 6, y, 2, h, VE.d);
    R(c, x, y + h, 2, 2, VE.m); R(c, x + 3, y + h, 2, 3, VE.m); R(c, x + 6, y + h, 2, 2, VE.d);
    R(c, x - 2, y - 2, 12, 3, k); R(c, x - 1, y - 1, 10, 1, '#f2c443');
    const e = y + Math.round(h * 0.4); R(c, x + 1, e, 6, 3, '#f2c443'); R(c, x + 3, e + 1, 2, 1, k);
  }
  // a great carved eye, half-closed under a veil
  function eyeRelief(c, cx, cy, w, ink = k) {
    const h = Math.round(w * 0.42);
    for (let dy = -h; dy <= h; dy++) { const ww = Math.round(w * Math.sqrt(1 - (dy / h) ** 2)); R(c, cx - ww - 1, cy + dy, ww * 2 + 2, 1, ink); }
    for (let dy = -h + 1; dy < h; dy++) { const ww = Math.round((w - 1) * Math.sqrt(1 - (dy / h) ** 2)); R(c, cx - ww, cy + dy, ww * 2, 1, dy < -h * 0.2 ? VE.m : '#e8dcff'); }
    R(c, cx - 4, cy - 3, 8, 8, ink); R(c, cx - 3, cy - 2, 6, 6, VE.l); R(c, cx - 1, cy - 1, 2, 2, '#fff6c8');
    R(c, cx - w - 2, cy - Math.round(h * 0.2), w * 2 + 4, 1, ink);
  }
  function tower(c, x, y, w, h, lean) { // a sloped gate tower with a banner
    for (let yy = 0; yy < h; yy++) { const i = Math.round(lean * (1 - yy / h)); R(c, x + i - 1, y + yy, w - i * 2 + 2, 1, k); R(c, x + i, y + yy, w - i * 2, 1, SS.fc); }
    brick(c, x + lean + 1, y + 6, w - lean * 2 - 2, h - 8, SS.sh);
    R(c, x + lean - 2, y - 5, w - lean * 2 + 4, 7, k); R(c, x + lean - 1, y - 4, w - lean * 2 + 2, 5, '#e8cf98'); R(c, x + lean - 1, y, w - lean * 2 + 2, 1, SS.dk);
    R(c, x, y + h - 2, w, 2, SS.dp); R(c, x - 1, y + h, w + 2, 1, k);
    banner(c, x + w / 2 - 4, y + 5, h - 14);
  }
  window.drawMirrorCourt = c => {
    // the sanctuary arch on the back wall, behind the altar
    const x0 = 92, w = 72, top = -26;
    R(c, x0 - 1, top - 1, w + 2, 16 - top + 1, k); R(c, x0, top, w, 16 - top - 1, SS.fc); brick(c, x0 + 2, top + 8, w - 4, 16 - top - 10, SS.sh);
    R(c, x0 - 4, top - 6, w + 8, 7, k); R(c, x0 - 3, top - 5, w + 6, 5, '#e8cf98');
    eyeRelief(c, 128, top + 20, 18);
    // the gate in the south wall
    tower(c, 80, 226, 32, 30, 3); tower(c, 144, 226, 32, 30, 3);
  };

  // looking into the pool
  const M = MAPS.veilmere;
  M.rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === 'Ψ') M.use[x + ',' + y] = () => say(fl('veil_free')
    ? 'The pool is perfectly still. For a moment the reflection in it is of Hollowbrook... then it is only stars again.'
    : 'The pool is perfectly still. Every star overhead shines up out of the water... and a few that are not in the sky at all.'); }));

  // the battle backdrop: the court at night, its back wall and arch, the star pool between the two sides
  const bg0 = battleBg;
  battleBg = function (kind) {
    if (kind !== 'shrine') return bg0(kind);
    if (BGC[kind]) return BGC[kind];
    const c = mk(W, H), x = c2d(c), F = (col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
    for (let y = 0; y < 44; y++) F(lerpHex('#140c34', '#3a2a6a', Math.floor(y / 44 * 6) / 6), 0, y, W, 1);
    for (let i = 0; i < 34; i++) F(i % 5 ? '#e8e0ff' : '#ffe8a0', Math.floor(hash(i, 3, 2) * W), Math.floor(hash(i, 4, 2) * 38), 1, 1);
    x.globalAlpha = 0.3; for (let i = 0; i < W; i++) F(i % 4 < 2 ? '#8af0e0' : '#b89af0', i, Math.round(10 + Math.sin(i * 0.05) * 6), 1, Math.round(8 + Math.sin(i * 0.11) * 3)); x.globalAlpha = 1;
    // the back wall under moonlight
    const wl = '#8a7868', mo = '#6a5a52', cp = '#b8a688';
    F(k, 0, 43, W, 1); F(wl, 0, 44, W, 32); for (let r = 0; r < 6; r++) { const y = 48 + r * 5; F(mo, 0, y + 4, W, 1); for (let i = (r % 2) * 6; i < W; i += 12) F(mo, i, y, 1, 4); }
    F(cp, 0, 44, W, 3); F(k, 0, 47, W, 1);
    // the arch in the middle, with the eye
    const ax = 58, aw = 60; F(k, ax - 1, 25, aw + 2, 52); F(wl, ax, 26, aw, 50); for (let r = 0; r < 9; r++) { const y = 30 + r * 5; F(mo, ax, y + 4, aw, 1); for (let i = ax + (r % 2) * 6; i < ax + aw; i += 12) F(mo, i, y, 1, 4); }
    F(k, ax - 4, 20, aw + 8, 6); F('#c8b490', ax - 3, 21, aw + 6, 4); eyeRelief(x, 88, 42, 15);
    // banners and braziers
    for (const bx of [24, 144]) { F(k, bx - 1, 48, 10, 24); F(VE.m, bx, 48, 8, 21); F(VE.l, bx, 48, 2, 21); F(VE.d, bx + 6, 48, 2, 21); F('#f2c443', bx + 1, 56, 6, 3); F(k, bx + 3, 57, 2, 1); }
    for (const bx of [4, 160]) { x.fillStyle = 'rgba(184,154,240,.22)'; x.beginPath(); x.arc(bx + 6, 60, 16, 0, 7); x.fill();
      F(k, bx, 64, 12, 6); F('#a08a6a', bx + 1, 65, 10, 4); F(k, bx + 4, 70, 4, 6); F('#7a6650', bx + 5, 70, 2, 6);
      F(VE.l, bx + 2, 59, 8, 5); F(VE.g, bx + 3, 56, 6, 5); F('#e8dcff', bx + 5, 54, 2, 4); }
    // the paved court
    F('#7e7068', 0, 76, W, H - 76);
    for (let r = 0; r * 12 < H - 76; r++) { const y = 76 + r * 12; F('#625458', 0, y + 11, W, 1); for (let i = (r % 2) * 8; i < W; i += 16) F('#625458', i, y, 1, 11); for (let i = 0; i < 10; i++) if (hash(i, r, 77) < 0.5) F('#8e7e74', i * 18 + (r % 2) * 8 + 2, y + 2, 10, 1); }
    // the star pool
    F(k, 0, 92, W, 1); F(mo, 0, 93, W, 3); F('#151a44', 0, 96, W, 16);
    for (let i = 0; i < 26; i++) { const sx = Math.floor(hash(i, 8, 5) * W), sy = 98 + Math.floor(hash(i, 9, 5) * 12); F(i % 4 ? '#c8c0ff' : '#ffffff', sx, sy, 1, 1); if (i % 7 === 0) { F('#8a84d8', sx - 1, sy, 3, 1); F('#8a84d8', sx, sy - 1, 1, 3); F('#ffffff', sx, sy, 1, 1); } }
    for (let i = 0; i < 10; i++) F('#222a66', Math.floor(hash(i, 2, 6) * (W - 12)), 99 + Math.floor(hash(i, 3, 6) * 11), 12, 1);
    F(cp, 0, 112, W, 2); F(k, 0, 114, W, 1);
    const pc = ['#a08a6a', '#d8c49c', '#5a4a3a'];
    platC(x, 136, 66, 34, 8, pc); platC(x, 48, 132, 46, 10, pc);
    return (BGC[kind] = c);
  };
}
