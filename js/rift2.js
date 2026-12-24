/* ================= the Folded Sky, rebuilt ================= */
// Nine isles of star-glass hang in the void. Every rift burns with the colour of the isle it opens onto,
// and a dark rift opens onto nothing at all. Step on the fold-stone and the whole sky turns over:
// every rift then opens somewhere else. The way to the core only exists while the sky is folded.
const RF_ISLES = { // x, y, w, h, colour, name
  S: [11, 21, 8, 5, '#9fd8ff', 'the Landing'], A: [2, 18, 6, 5, '#6ae88a', 'the Green Isle'], B: [22, 18, 6, 5, '#ff9a3a', 'the Amber Isle'],
  C: [2, 10, 6, 5, '#ff7ac8', 'the Rose Isle'], D: [22, 10, 6, 5, '#4ad8d0', 'the Teal Isle'], E: [2, 2, 6, 5, '#ff5a5a', 'the Red Isle'],
  F: [22, 2, 6, 5, '#b08af0', 'the Violet Isle'], M: [11, 10, 8, 4, '#f4f4ff', 'the Silver Isle'], K: [10, 1, 10, 5, '#ffd84a', 'the Core']
};
const RF_LAND = { S: [14, 23, 'up'], A: [4, 20, 'down'], B: [25, 20, 'down'], C: [4, 12, 'down'], D: [25, 12, 'down'], E: [4, 4, 'down'], F: [25, 4, 'left'], M: [13, 11, 'right'], K: [14, 5, 'up'] };
const RF_RIFTS = { // rift tile: [where it opens UNFOLDED, where it opens FOLDED]
  '11,23': ['A', 'C'], '18,23': ['B', 'D'],
  '4,18': ['C', 'B'], '7,20': ['S', 'F'],
  '25,18': ['D', 'E'], '22,20': ['S', 'A'],
  '4,10': ['E', 'S'], '5,14': ['A', 'D'],
  '25,10': ['F', 'A'], '24,14': ['B', 'C'],
  '7,4': [null, 'M'], '4,6': ['C', 'F'],
  '22,4': [null, 'C'], '25,6': ['D', 'B'],
  '14,10': [null, 'K'], '15,13': ['S', 'S'],
  '11,3': ['M', 'M']
};
const RF_STONE = [26, 3], RF_FOLDPT = [18, 2], RF_HOME = [15, 25];
const rfFold = () => S.flags.rf_fold ? 1 : 0;
const RF_CRYSTALS = [[11, 21], [18, 21], [7, 18], [2, 22], [27, 18], [22, 22], [2, 10], [7, 14], [27, 14], [22, 10], [2, 2], [7, 6], [22, 2], [27, 6], [11, 10], [18, 13], [10, 1], [19, 1]];
{
  const old = MAPS.rift, g = id => old.npcs.find(n => n.id === id);
  MAPS.rift = {
    name: 'The Folded Sky', music: 'rift', border: 'N', ground: 'E', bg: 'stars',
    get tint() { return rfFold() ? 'rgba(150,30,110,.13)' : 'rgba(60,30,140,.10)'; },
    rows: paint(30, 28, 'N', [
      ...Object.values(RF_ISLES).map(([x, y, w, h]) => ['E', x, y, w, h]),
      ...Object.keys(RF_RIFTS).map(k => ['O', ...k.split(',').map(Number)]), ['O', ...RF_HOME],
      ...RF_CRYSTALS.map(([x, y]) => ['K', x, y]), ['S', 12, 24], ['7', ...RF_STONE]]),
    warps: [{ x: RF_HOME[0], y: RF_HOME[1], to: 'obs', tx: 6, ty: 5, dir: 'down' }],
    signs: { '12,24': 'A plaque of star-glass:|"THE SKY IS FOLDED. EVERY RIFT BURNS WITH THE COLOUR OF THE ISLE IT OPENS ON. A DARK RIFT OPENS ON NOTHING... IN THIS FOLD."|"TREAD ON THE FOLD-STONE, AND THE SKY TURNS OVER."' },
    triggers: Object.keys(RF_RIFTS).map(k => { const [x, y] = k.split(',').map(Number); return { x, y, run: () => riftHop2(k) }; })
      .concat([{ x: RF_STONE[0], y: RF_STONE[1], run: () => riftFold() }, { x: RF_FOLDPT[0], y: RF_FOLDPT[1], run: () => keepFold() }]),
    paint: c => paintRift2(c),
    draw: (c, cx, cy) => drawRift2(c, cx, cy), over: (c, cx, cy) => chainOver(c, cx, cy),
    enter: async () => { S.flags.rf_fold = 0; await riftEnter(); },
    items: [{ x: 2, y: 3, item: 'grandtonic', n: 1, flag: 'i_rf1' }, { x: 7, y: 22, item: 'cometlantern', n: 2, flag: 'i_rf2' }],
    npcs: [
      Object.assign({}, g('rfg1'), { x: 27, y: 21, dir: 'left' }), Object.assign({}, g('rfg2'), { x: 2, y: 13, dir: 'right' }),
      Object.assign({}, g('quill'), { x: 16, y: 11, dir: 'left' }),
      Object.assign({}, g('vesper'), { x: 14, y: 4, dir: 'up' }),
      Object.assign({}, g('orrerix'), { x: 14, y: 2, px: 8, big: 56 })]
  };
  MAPS.keep.exit = { to: 'rift', x: RF_FOLDPT[0] - 1, y: RF_FOLDPT[1], dir: 'left' };
}
const RF_TOLD = {};
async function riftHop2(k) {
  const isle = RF_RIFTS[k][rfFold()], p = World.p; p.moving = false;
  if (!isle) {
    if (!RF_TOLD.seal) { RF_TOLD.seal = 1; await say('The rift is dark and cold. In this fold of the sky, it opens onto nothing at all.'); } else Snd.sfx('bump');
    return;
  }
  const [x, y, dir] = RF_LAND[isle];
  Snd.sfx('warp');
  await tween(240, t => World.wave = t * 4); await fade(1, 130, RF_ISLES[isle][4]);
  Object.assign(p, { x, y, dir, mv: null }); World.cam = null; S.x = x; S.y = y; S.dir = dir;
  World.wave = null; await wait(60); await fade(0, 240); G.fade.c = '#000';
  World.popup = { t: RF_ISLES[isle][5].replace(/^the /, 'The '), t0: G.time };
  if (isle === 'M' && fl('rift_open') && !fl('q_rift')) await quillRift();
  if (isle === 'K' && fl('rift_open') && !fl('orrerix_taken')) await riftCore();
}
async function riftFold() {
  const p = World.p; p.moving = false;
  S.flags.rf_fold = rfFold() ? 0 : 1;
  tones([[262, 0, 0.3], [392, 0.08, 0.3], [523, 0.16, 0.5], [784, 0.26, 0.6, 0.6]], 'sine', 0.06);
  await tween(500, t => World.wave = Math.sin(t * Math.PI) * 5); World.wave = null;
  await fade(1, 120, rfFold() ? '#ff9ad8' : '#9fd8ff'); await wait(60); await fade(0, 300); G.fade.c = '#000';
  if (!fl('rf_fold_tip')) { setf('rf_fold_tip'); await say("The fold-stone turns under your feet... and the whole sky turns over with it!|Every rift in sight flickers, and burns with a new colour."); }
}

/* ---------- art ---------- */
function paintRift2(c) {
  // each isle has its sigil set into the glass, in its own colour
  for (const [id, [x, y, w, h, col]] of Object.entries(RF_ISLES)) {
    const cx = (x + w / 2) * 16, cy = (y + h / 2) * 16 + (id === 'K' ? 8 : 0);
    if (id === 'K') continue;
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * Math.PI * 4 / 5, b = -Math.PI / 2 + (i + 1) * Math.PI * 4 / 5;
      const n = 14; for (let j = 0; j <= n; j++) { const t = j / n; R(c, Math.round(cx + lerp(Math.cos(a), Math.cos(b), t) * 12), Math.round(cy + lerp(Math.sin(a), Math.sin(b), t) * 12), 1, 1, col); }
    }
    disc(c, cx, cy, 2, col);
  }
  // the core's great orrery, inlaid in gold
  const ox = 15 * 16, oy = 3 * 16 + 8;
  for (const [rx, ry] of [[60, 24], [44, 17]]) for (let i = 0; i < 120; i++) { const a = i / 120 * Math.PI * 2; R(c, Math.round(ox + Math.cos(a) * rx), Math.round(oy + Math.sin(a) * ry), 1, 1, '#c8a04a'); }
}
// a ring of light in the colour of the isle a rift opens onto
function rfHalo(c, X, Y, col, t) {
  const k = '#2a1f2a';
  c.globalAlpha = 0.28 + 0.12 * Math.sin(t * 3); c.fillStyle = col; c.fillRect(X - 1, Y + 2, 18, 12); c.fillRect(X + 2, Y, 12, 16); c.globalAlpha = 1;
  for (let i = 0; i < 12; i++) { const a = t * 1.6 + i * Math.PI / 6, px = Math.round(X + 7 + Math.cos(a) * 8), py = Math.round(Y + 7 + Math.sin(a) * 6); c.fillStyle = k; c.fillRect(px - 1, py - 1, 4, 4); c.fillStyle = col; c.fillRect(px, py, 2, 2); }
  c.fillStyle = k; c.fillRect(X + 4, Y + 5, 8, 6); c.fillStyle = col; c.fillRect(X + 5, Y + 6, 6, 4); c.fillStyle = '#ffffff'; c.fillRect(X + 6, Y + 6, 2, 1);
}
const RF_NEB = [[60, 140, 70, '#6a2a9a'], [400, 120, 60, '#2a4aa8'], [230, 260, 80, '#7a2a6a'], [120, 380, 60, '#2a6a9a'], [420, 360, 70, '#5a2aa8'], [250, 40, 50, '#3a3ab8']];
function drawRift2(c, cx, cy) {
  const T = G.time, f = rfFold();
  // drifting clouds of colour in the void, slowly turning when the sky is folded
  for (const [x, y, r, col] of RF_NEB) {
    const X = x - cx + Math.sin(T * 0.1 + x) * 6, Y = y - cy + Math.cos(T * 0.08 + y) * 4; if (X < -r || Y < -r || X > W + r || Y > H + r) continue;
    c.globalAlpha = 0.07; c.fillStyle = f ? '#c83a8a' : col;
    for (let k = 3; k > 0; k--) { const rr = r * k / 3; c.beginPath(); c.ellipse(X, Y, rr, rr * 0.6, 0.4, 0, Math.PI * 2); c.fill(); }
    c.globalAlpha = 1;
  }
  // shards of star-glass drifting past
  for (let i = 0; i < 14; i++) {
    const X = Math.round(((hash(i, 1, 91) * 480 + T * (6 + i % 4 * 3)) % 520) - 20 - cx), Y = Math.round(hash(i, 2, 91) * 440 - cy + Math.sin(T * 0.7 + i) * 3);
    if (X < -8 || Y < -8 || X > W || Y > H) continue;
    R(c, X, Y, 5, 3, '#2a2470'); R(c, X + 1, Y, 3, 1, '#9a8ae8'); R(c, X, Y + 3, 5, 1, '#1a1650');
  }
  // isle rims glow in their own colours
  for (const [id, [x, y, w, h, col]] of Object.entries(RF_ISLES)) {
    const X = x * 16 - cx, Y = y * 16 - cy; if (X > W || Y > H || X + w * 16 < 0 || Y + h * 16 < 0) continue;
    c.globalAlpha = 0.35 + 0.15 * Math.sin(T * 2 + x); c.fillStyle = col;
    c.fillRect(X - 1, Y - 1, w * 16 + 2, 1); c.fillRect(X - 1, Y + h * 16 + 4, w * 16 + 2, 1); c.fillRect(X - 1, Y, 1, h * 16 + 4); c.fillRect(X + w * 16, Y, 1, h * 16 + 4);
    c.globalAlpha = 1;
  }
  // the orrery's rings turn around the core, with little worlds riding them
  const ox = 15 * 16 - cx, oy = 3 * 16 + 4 - cy;
  if (ox > -80 && oy > -40 && ox < W + 80 && oy < H + 40) {
    const still = fl('orrerix_taken') && !fl('ch4');
    [[66, 20, 0.35, '#ffd84a'], [50, 14, -0.5, '#9fd8ff'], [80, 26, 0.22, '#ff9ad8']].forEach(([rx, ry, sp, col], j) => {
      const a = still ? j : T * sp + j * 2;
      for (let i = 0; i < 3; i++) { const b = a + i * 2.1; const X = Math.round(ox + Math.cos(b) * rx), Y = Math.round(oy + Math.sin(b) * ry); disc(c, X, Y, 2 + (i === 0 ? 1 : 0), '#2a1f2a'); disc(c, X, Y, 1 + (i === 0 ? 1 : 0), col); }
    });
  }
  // rifts: a halo in the colour of the isle each one opens onto, or dark when it opens onto nothing
  for (const [k, d] of Object.entries(RF_RIFTS)) {
    const [x, y] = k.split(',').map(Number), X = x * 16 - cx, Y = y * 16 - cy; if (X < -16 || Y < -16 || X > W || Y > H) continue;
    const isle = d[f];
    if (!isle) { c.fillStyle = 'rgba(10,6,20,.82)'; c.fillRect(X + 1, Y + 3, 14, 10); R(c, X + 3, Y + 7, 10, 1, '#3a3050'); R(c, X + 7, Y + 4, 1, 8, '#3a3050'); continue; }
    rfHalo(c, X, Y, RF_ISLES[isle][4], T + x + y);
  }
  { const X = RF_HOME[0] * 16 - cx, Y = RF_HOME[1] * 16 - cy; if (X > -16 && Y > -16 && X < W && Y < H) rfHalo(c, X, Y, '#ffffff', T); }
  // the fold-stone: half dawn-blue, half dusk-pink; the half that's lit is the fold you're in
  {
    const X = RF_STONE[0] * 16 - cx, Y = RF_STONE[1] * 16 - cy, k = '#2a1f2a';
    if (X > -16 && Y > -16 && X < W && Y < H) {
      disc(c, X + 8, Y + 8, 7, k); disc(c, X + 8, Y + 8, 6, '#3a3290');
      for (let dy = -5; dy <= 5; dy++) { const w = Math.floor(Math.sqrt(25 - dy * dy)); R(c, X + 8 - w, Y + 8 + dy, w, 1, f ? '#5a4a8a' : '#9fd8ff'); R(c, X + 8, Y + 8 + dy, w + 1, 1, f ? '#ff9ad8' : '#5a4a8a'); }
      R(c, X + 7, Y + 2, 2, 12, k); disc(c, X + 8, Y + 8, 1, '#ffffff');
    }
  }
  // the fold Vesper left behind
  if (fl('orrerix_taken') && !fl('ch4')) {
    const X = RF_FOLDPT[0] * 16 + 8 - cx, Y = RF_FOLDPT[1] * 16 + 8 - cy;
    for (let r = 9; r > 0; r -= 2) { c.fillStyle = r > 6 ? '#1a1040' : r > 4 ? '#5a3a7a' : r > 2 ? '#c8a0ff' : '#ffffff'; const w = Math.round(r * (1 + Math.sin(T * 4 + r) * 0.1)); c.fillRect(X - w, Y - r, w * 2, r * 2); }
  }
}
