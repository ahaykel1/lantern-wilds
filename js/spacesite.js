'use strict';
/* ================= the temple that was never finished =================
   Hourwell reaches further south now, down a path from the square to an old foundation. Long ago (through the
   Hourglass Ruins) its builders are hard at work on a temple for the Keeper of Space, with a starglass orb waiting in
   its cradle for the roof-raising day. Back in the present the same stones lie half-buried in sand: the columns stop
   where the work stopped, the cradle is splinters, and the orb's socket is empty. Nobody remembers why. */
{
  const k = '#2a1f2a';
  const COLS = [[7, 21], [16, 21], [7, 23], [16, 23], [7, 25], [16, 25]];
  const H_THEN = [44, 22, 6, 44, 24, 24], H_NOW = [44, 17, 5, 44, 19, 3]; // how tall each column got, in pixels of shaft
  const SOLID = new Set([...COLS, [8, 25], [9, 25], [10, 25], [11, 25], [12, 25], [13, 25], [14, 25], [15, 25],
    [19, 22], [20, 22], [19, 23], [19, 25], [20, 25], [3, 23], [4, 23], [14, 22]].map(p => p.join(',')));
  for (let x = 6; x <= 17; x++) SOLID.add(x + ',26');                     // the front face of the raised floor
  const ON_SLAB = []; for (let y = 21; y <= 24; y++) for (let x = 6; x <= 17; x++) if (!SOLID.has(x + ',' + y)) ON_SLAB.push([x, y]);

  /* ---------- art ---------- */
  function drift(c, x, y, w, h) { // a soft heap of blown sand
    for (let j = 0; j < h; j++) { const t = 1 - Math.abs((j - h * 0.6) / (h * 0.7)), ww = Math.round(w * Math.max(0.25, t)); R(c, x + Math.round((w - ww) / 2), y + j, ww, 1, j < 2 ? '#f8e8c0' : '#f0d8a0'); }
  }
  function block(c, x, y, now, w = 14, h = 9) {
    R(c, x, y, w, h, k); R(c, x + 1, y + 1, w - 2, h - 2, now ? '#d8b47a' : '#ecca92'); R(c, x + 1, y + 1, w - 2, 1, now ? '#eed29c' : '#fff0c8'); R(c, x + w - 2, y + 2, 1, h - 3, now ? '#b8925e' : '#c8a06a');
    if (now) R(c, x + 3, y + 3, 3, 1, '#b8925e');
  }
  function slab(c, now) {
    const X = 96, Y = 336, w = 192, h = 80;                                // tiles 6..17 across, 21..25 down
    R(c, X - 1, Y - 1, w + 2, h + 13, k);
    for (let r = 0; r < 5; r++) for (let i = -1; i < 7; i++) {
      const fx = X + i * 32 + (r % 2) * 16, fy = Y + r * 16, x0 = Math.max(X, fx), x1 = Math.min(X + w, fx + 32); if (x1 <= x0) continue;
      const v = hash(i + 9, r + 3, 61), base = now ? (v > 0.8 ? '#d4ae74' : v > 0.4 ? '#e0bc84' : '#dab67e') : (v > 0.5 ? '#ecca92' : '#e8c48a');
      R(c, x0, fy, x1 - x0, 16, base); R(c, x0, fy, x1 - x0, 1, now ? '#eccf98' : '#fbe4b4'); R(c, x0, fy + 15, x1 - x0, 1, '#b8925e'); if (fx >= X) R(c, fx, fy, 1, 16, '#b8925e');
      if (now && v > 0.62) { const cx = x0 + 4 + Math.floor(hash(i, r, 62) * 18); for (let q = 0; q < 6; q++) R(c, cx + q + (q % 2), fy + 3 + q * 2, 1, 2, '#9a7046'); } // cracks
    }
    // the front face of the raised floor, and a little shadow under it
    R(c, X, Y + h, w, 11, now ? '#b88a52' : '#c8985e'); R(c, X, Y + h, w, 1, '#8a6438'); for (let i = 12; i < w; i += 24) R(c, X + i, Y + h + 1, 1, 10, '#8a6438');
    R(c, X - 1, Y + h + 12, w + 2, 3, 'rgba(60,30,20,.22)');
    // two shallow steps up from the town side
    R(c, 158, Y - 9, 50, 10, k); R(c, 159, Y - 8, 48, 4, now ? '#d2aa70' : '#e2be86'); R(c, 159, Y - 4, 48, 4, now ? '#dcb67e' : '#ecca92'); R(c, 159, Y - 8, 48, 1, '#f6dca8'); R(c, 159, Y - 4, 48, 1, '#f6dca8');
    // the orrery that was to be inlaid in gold: the west half done, the east half only chalked out
    const cx = 192, cy = 360;
    for (const [rx, ry, n] of [[64, 20, 170], [40, 12, 110]]) for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, x = Math.round(cx + Math.cos(a) * rx), y = Math.round(cy + Math.sin(a) * ry);
      if (Math.cos(a) < 0.08) R(c, x, y, 2, 1, now ? '#b8903a' : '#e8b84a');
      else if (!now) { if (i % 3 === 0) R(c, x, y, 1, 1, '#fff6e0'); }
      else if (i % 5 === 0) R(c, x, y, 1, 1, '#b8925e');
    }
    if (!now) for (const a of [-0.9, -0.3, 0.3, 0.9]) { const x = Math.round(cx + Math.cos(a) * 64), y = Math.round(cy + Math.sin(a) * 20); R(c, x - 1, y - 3, 2, 4, '#8a6438'); } // pegs and a string
    // the socket for the starglass orb
    disc(c, cx, cy, 12, '#8a6438'); disc(c, cx, cy, 10, '#3a2a20'); disc(c, cx, cy - 1, 8, '#2a1c16');
    if (now) { disc(c, cx + 1, cy + 3, 7, '#e8cc90'); R(c, cx - 4, cy + 1, 9, 1, '#f6e2b0'); }
    else R(c, cx - 9, cy - 1, 18, 1, '#b8925e');
    // loose gold tiles, now scattered and dull
    if (now) for (const [x, y] of [[238, 352], [246, 368], [228, 374], [252, 358]]) { R(c, x, y, 3, 2, '#9a7a3a'); R(c, x, y, 3, 1, '#c8a04a'); }
    if (now) { drift(c, 98, 337, 40, 9); drift(c, 246, 338, 38, 7); drift(c, 98, 380, 22, 12); drift(c, 132, 389, 112, 11); drift(c, 186, 357, 14, 6); }
  }
  // one column: a plinth, and a shaft as tall as the builders got it (broken off, now)
  function column(c, i, now) {
    const [tx, ty] = COLS[i], X = tx * 16 + 2, base = ty * 16 + 14, ht = (now ? H_NOW : H_THEN)[i];
    R(c, X - 2, base - 4, 16, 6, k); R(c, X - 1, base - 3, 14, 4, now ? '#c8a06a' : '#d8b47a'); R(c, X - 1, base - 3, 14, 1, '#f0d4a0');
    if (ht <= 0) return;
    const cols = ['#f6dca8', '#eed09a', '#e8c48a', '#d8b47a', '#e8c48a', '#b8925e'];
    for (let s = 0; s < 6; s++) {
      const hs = ht - (now && ht < 40 ? Math.floor(hash(i, s, 77) * 5) : 0), top = base - 4 - hs;
      R(c, X + s * 2, top - 1, 2, hs + 1, k); R(c, X + s * 2 + (s === 0 ? 1 : 0), top, s === 0 ? 1 : 2, hs, cols[s]);
    }
    R(c, X - 1, base - 4 - ht, 1, ht, k); R(c, X + 12, base - 4 - ht, 1, ht, k);
    if (ht >= 40) { const top = base - 4 - ht; R(c, X - 3, top - 5, 18, 6, k); R(c, X - 2, top - 4, 16, 4, now ? '#e2be86' : '#f0d09a'); R(c, X - 2, top - 4, 16, 1, '#fff0c8'); }
    else if (!now) R(c, X, base - 4 - ht, 12, 1, '#c8a06a');                // a fresh course of mortar
  }
  function backWall(c, now) {
    for (let r = 0; r < (now ? 2 : 3); r++) for (let i = 0; i < 6; i++) {
      if (now && ((r === 1 && (i === 1 || i === 4)) || (i === 3))) continue;  // gaps where blocks fell
      if (!now && r === 2 && i > 2) continue;                                   // the top course, half laid
      block(c, 128 + i * 16 + (r % 2 ? 4 : 0), 406 - r * 9, now, 14, 10);
    }
    if (now) { block(c, 176, 409, true, 10, 7); block(c, 186, 411, true, 8, 5); drift(c, 126, 398, 100, 10); }
    // past the wall: the column that toppled (now), or blocks waiting their turn (then)
    if (now) {
      R(c, 225, 402, 30, 13, k); R(c, 226, 403, 28, 11, '#e2be86'); R(c, 226, 403, 28, 3, '#f6dca8'); R(c, 226, 411, 28, 2, '#b8925e');
      for (const x of [232, 240, 248]) R(c, x, 404, 1, 9, '#c8a06a');
      disc(c, 225, 408, 6, k); disc(c, 225, 408, 5, '#d8b47a'); disc(c, 225, 408, 2, '#b8925e'); drift(c, 236, 409, 22, 6);
    } else { block(c, 226, 406, false); block(c, 240, 406, false); block(c, 232, 397, false); }
  }
  function scaffold(c, now) {
    if (now) { // one grey pole still leans on the tall column, and planks lie where they fell
      for (let q = 0; q < 40; q++) R(c, 272 - Math.round(q * 0.35), 380 - q, 2, 1, q % 9 ? '#8a7e72' : k);
      R(c, 224, 391, 26, 3, k); R(c, 225, 392, 24, 1, '#9a8a78'); R(c, 230, 386, 18, 3, k); R(c, 231, 387, 16, 1, '#8a7e72');
      return;
    }
    for (const x of [251, 274]) { R(c, x, 322, 3, 62, k); R(c, x + 1, 323, 1, 60, '#a8743f'); }
    for (const y of [338, 358]) { R(c, 249, y, 30, 4, k); R(c, 250, y + 1, 28, 2, '#c9915a'); }
    R(c, 248, 320, 32, 3, k); R(c, 249, 321, 30, 1, '#c9915a');
    R(c, 276, 323, 1, 22, '#e8dcc8'); block(c, 270, 345, false, 12, 8);    // a block on the pulley rope
    // a ladder against the first finished column
    for (const x of [124, 131]) for (let q = 0; q < 36; q++) R(c, x + Math.round(q * 0.1), 348 - q, 1, 1, '#8a5a2c');
    for (let q = 2; q < 34; q += 6) R(c, 124 + Math.round(q * 0.1), 348 - q, 8, 1, '#a8743f');
  }
  function cradle(c, now) {
    const X = 14 * 16, Y = 22 * 16;
    if (now) { // splinters, bleached by the sun
      R(c, X + 1, Y + 9, 14, 5, k); R(c, X + 2, Y + 10, 12, 3, '#9a8a78'); R(c, X + 3, Y + 6, 3, 5, k); R(c, X + 4, Y + 7, 1, 3, '#b8aa98'); R(c, X + 11, Y + 7, 3, 4, k); R(c, X + 12, Y + 8, 1, 2, '#b8aa98');
      drift(c, X - 2, Y + 11, 20, 5); return;
    }
    R(c, X + 1, Y + 6, 14, 9, k); R(c, X + 2, Y + 7, 12, 7, '#a8743f'); R(c, X + 2, Y + 7, 12, 1, '#c9915a'); R(c, X + 3, Y + 13, 2, 2, k); R(c, X + 11, Y + 13, 2, 2, k);
    disc(c, X + 8, Y + 2, 7, k); disc(c, X + 8, Y + 2, 6, '#5a4ab8'); disc(c, X + 8, Y + 2, 4, '#8a7ae8'); R(c, X + 5, Y - 1, 2, 2, '#e8e0ff'); R(c, X + 9, Y + 3, 1, 1, '#ffe8a0'); R(c, X + 7, Y, 1, 1, '#ffe8a0');
  }
  function outside(c, now) {
    // a pile of cut blocks to the east
    block(c, 305, 357, now); block(c, 319, 357, now); block(c, 311, 348, now); block(c, 306, 371, now);
    if (now) { drift(c, 300, 362, 40, 9); }
    else { R(c, 304, 352, 1, 14, '#e8dcc8'); }
    // a cart: loaded then, broken now
    const X = 19 * 16, Y = 25 * 16;
    if (now) { R(c, X + 2, Y + 8, 26, 6, k); R(c, X + 3, Y + 9, 24, 4, '#8a7e72'); disc(c, X + 26, Y + 12, 5, k); disc(c, X + 26, Y + 12, 3, '#9a8a78'); R(c, X - 2, Y + 4, 10, 2, '#8a7e72'); drift(c, X, Y + 10, 30, 6); }
    else { R(c, X + 2, Y + 4, 28, 9, k); R(c, X + 3, Y + 5, 26, 7, '#a8743f'); R(c, X + 3, Y + 5, 26, 1, '#c9915a'); for (const wx of [X + 7, X + 25]) { disc(c, wx, Y + 13, 4, k); disc(c, wx, Y + 13, 2, '#8a5a2c'); } block(c, X + 5, Y - 4, false, 10, 8); block(c, X + 16, Y - 4, false, 10, 8); R(c, X - 6, Y + 7, 9, 2, '#8a5a2c'); }
    // to the west: blocks half swallowed by a dune (now), a stack of timber (then)
    if (now) { block(c, 50, 372, true); block(c, 62, 366, true, 10, 8); drift(c, 44, 372, 40, 12); }
    else for (let q = 0; q < 4; q++) { R(c, 50, 380 - q * 4, 28, 4, k); R(c, 51, 381 - q * 4, 26, 2, q % 2 ? '#c9915a' : '#a8743f'); }
  }
  function paintSite(c, now) { slab(c, now); for (let i = 0; i < COLS.length; i++) column(c, i, now); backWall(c, now); scaffold(c, now); cradle(c, now); outside(c, now); }
  // whatever stands taller than its own tile is drawn again over the people walking behind it
  function overOf(now) {
    const ox = 32, oy = 272, cv = mk(320, 160), c = cv.getContext('2d'); c.translate(-ox, -oy);
    const clip = (x, w, y, fn, y0 = 0) => { c.save(); c.beginPath(); c.rect(x, y0, w, y - y0); c.clip(); fn(); c.restore(); };
    COLS.forEach(([tx, ty], i) => clip(tx * 16 - 4, 24, ty * 16, () => column(c, i, now)));
    clip(120, 140, 400, () => backWall(c, now));
    clip(236, 50, 368, () => scaffold(c, now));
    clip(120, 20, 336, () => scaffold(c, now));
    clip(220, 24, 352, () => cradle(c, now));
    clip(296, 40, 352, () => outside(c, now)); clip(290, 50, 400, () => outside(c, now), 384); // the block pile; the cart's load
    return (c2, cx, cy) => { const X = ox - cx, Y = oy - cy; if (X < W && Y < H && X + 320 > 0 && Y + 160 > 0) c2.drawImage(cv, X, Y); };
  }

  /* ---------- both Hourwells reach further south ---------- */
  function extend(M, grass) {
    const edge = grass ? 'T' : 'Y', g = grass ? '.' : ':', rows = M.rows.slice(0, grass ? 18 : 19);
    while (rows.length < 28) rows.push(edge + edge + g.repeat(20) + edge + edge);
    rows.push(edge.repeat(24));
    const set = (x, y, ch) => { rows[y] = rows[y].slice(0, x) + ch + rows[y].slice(x + 1); };
    const px = grass ? 10 : 11;                                             // the path down from the square
    for (let y = 13; y <= 20; y++) { set(px, y, '='); set(px + 1, y, '='); }
    set(13, 20, 'S');
    if (grass) { set(3, 20, 'J'); set(20, 19, 'J'); set(4, 26, '*'); set(5, 26, '*'); set(20, 26, '*'); set(21, 26, '*'); set(5, 19, '*'); }
    else { set(3, 20, 'K'); set(4, 26, 'K'); set(21, 26, 'o'); set(20, 19, 'K'); }
    M.rows = rows;
    const b0 = M.blockAt; M.blockAt = (x, y) => SOLID.has(x + ',' + y) || (b0 ? b0(x, y) : false);
    const p0 = M.paint; M.paint = c => { if (p0) p0(c); paintSite(c, !grass); };
    const o0 = M.over, ov = { f: null }; M.over = (c, cx, cy) => { if (o0) o0(c, cx, cy); (ov.f || (ov.f = overOf(!grass)))(c, cx, cy); };
  }

  /* ---------- the present: an old foundation nobody remembers ---------- */
  const N = MAPS.hourwell; extend(N, false);
  Object.assign(N.signs, { '13,20': "AN OLD FOUNDATION|Nobody in Hourwell remembers who laid these stones, or what they were meant to become.|Please don't climb the columns." });
  async function socketNow() {
    await say(fl('hw_unfinished') ? "The socket where the starglass orb was meant to sit. It's half full of sand.|Wherever the orb ended up, it never came here."
      : "A round socket, as wide as a cartwheel, is cut into the middle of the floor. It's half full of sand.|Something was meant to sit here.");
  }
  const columnNow = h => () => say(h >= 40 ? 'A tall sandstone column with a finished capital on top... holding up nothing at all.' : h > 8 ? 'A sandstone column, snapped off at shoulder height. Its broken top is worn smooth by the wind.' : 'All that is left of this column is its base, poking out of the sand.');
  N.use = Object.assign(N.use || {}, {
    '11,22': socketNow, '12,22': socketNow,
    '14,22': () => say(fl('hw_unfinished') ? "The splintered remains of the starglass orb's cradle, bleached grey by the sun.|The orb itself is long gone." : 'The splintered remains of a wooden cradle, bleached grey by the sun.'),
    '14,25': () => say('A column drum lies on its side, half buried in sand. It must have toppled a long, long time ago.'),
    '15,25': () => say('A column drum lies on its side, half buried in sand. It must have toppled a long, long time ago.')
  });
  COLS.forEach(([x, y], i) => { if (!N.use[x + ',' + y]) N.use[x + ',' + y] = columnNow(H_NOW[i]); });
  async function unfinished() {
    if (!fl('ht_space') || fl('hw_unfinished')) return;
    setf('hw_unfinished'); World.p.moving = false;
    await say("{P} stops at the edge of the old foundation.|These are the very stones the builders were laying, long ago. The temple for the Keeper of Space.");
    await say("Sand has swallowed half the floor. The columns stop at different heights, as if the work ended in the middle of a day.|And the socket for the starglass orb is still empty.");
    await say('...They never finished it.');
    if (fl('ot_in')) await say('It looks a little like the Orrery Temple, far away behind the Starwatch observatory.|Maybe someone remembered this place, and finished the job up there instead.');
  }
  N.triggers = (N.triggers || []).concat([[11, 20], [12, 20], [10, 20], [13, 20], ...ON_SLAB].map(([x, y]) => ({ x, y, run: () => unfinished() })));
  N.npcs.push({ id: 'hruin', look: 'kid', x: 9, y: 22, dir: 'down', wander: true, talk: async () => say("I play hide-and-seek up here! Nobody ever finds me behind the big column.|Grandpa says these stones are as old as the sundial. That's REALLY old.") });

  /* ---------- long ago: the builders at work ---------- */
  const T = MAPS.hour_then; extend(T, true);
  Object.assign(T.signs, { '13,20': "FUTURE TEMPLE OF THE KEEPER OF SPACE|Roof-raising day: when it's ready!|Mind the falling blocks." });
  const heard = f => async () => { setf('ht_space'); await f(); };
  T.use = Object.assign(T.use || {}, {
    '11,22': () => say('A freshly cut socket, as wide as a cartwheel. Its edges are still sharp.'), '12,22': () => say('A freshly cut socket, as wide as a cartwheel. Its edges are still sharp.'),
    '14,22': heard(() => say("A purple orb of starglass rests in a padded wooden cradle. Tiny lights drift slowly inside it, like stars.|A tag on the cradle reads: DO NOT TOUCH. FOR THE ROOF-RAISING DAY."))
  });
  T.npcs.push(
    { id: 'tarch', look: 'clerk', x: 9, y: 20, dir: 'down', talk: heard(async () => {
      await say("ARCHITECT: Welcome to the building site of the Temple of the Keeper of Space!|The Keeper of Time has its temple up north. This one is for its partner, so the two Keepers can watch over Hourwell side by side.");
      await say("ARCHITECT: Twelve columns, a dome painted like the night sky, and right in the middle, an orb of starglass.|It'll take years, of course. But that's the nice thing about building next to the Keeper of Time. We have all the time in the world!");
    }) },
    { id: 'tmason', look: 'worker', x: 15, y: 23, dir: 'right', talk: heard(() => say("MASON: Two columns up, four on the way, and six more after that.|The architect wants a dome like the night sky. I'd settle for a roof that keeps the sand out of my lunch.")) },
    { id: 'tcarry', look: 'man2', x: 18, y: 22, dir: 'right', talk: heard(() => say("WORKER: Careful, these blocks are heavy! Every one of them is going into the space temple.|When it's finished, folks will come from all over the valley just to stand under that dome.")) },
    { id: 'tkid', look: 'kid4', x: 5, y: 22, dir: 'right', wander: true, talk: heard(() => say("When the space temple's done, there's going to be a festival with a thousand lanterns!|Mom says I'll be all grown up by then. That's FOREVER.")) });
  // the caravan elder stood inside the market tent's wall: out in front of it instead
  const cv = T.npcs.find(n => n.id === 'tcarav'); if (cv) Object.assign(cv, { x: 7, y: 17, dir: 'right' });
}
