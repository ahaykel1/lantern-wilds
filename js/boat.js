/* ================= the LAMPLIGHT: Ned's old skiff, and Gullwing Bay past Rillmouth harbor ================= */
// Once the Great Lantern is lit again (and the Gloam chased off Beacon Peak), Ned lends you his skiff.
// Walk onto it from the pier to climb aboard; drive into any dock or beach to step ashore. It waits
// wherever you leave it. West of the lighthouse the sea opens into Gullwing Bay.

Object.assign(SONGS, {
  sea: { bpm: 132, ch: [
    { v: 0.05, s: 'D5 . F#5 . A5 . F#5 . | G5 . B5 . A5 . F#5 . | E5 . G5 . F#5 . D5 . | E5 . . . A4 . . . | D5 . F#5 . A5 . D6 . | C#6 . B5 . A5 . G5 . | F#5 . E5 . D5 . C#5 . | D5 . . . . . - .' },
    { w: 'triangle', v: 0.16, s: 'D3 . A3 . D3 . A3 . | G2 . D3 . G2 . D3 . | A2 . E3 . D3 . A2 . | A2 . E3 . A2 . C#3 . | D3 . A3 . F#3 . A3 . | A2 . E3 . G2 . D3 . | D3 . A3 . A2 . E3 . | D3 . A2 . D3 . . .' }] }
});

const SKIFF_HOME = ['rillmouth', 19, 6, 'left'];
// where the skiff is moored (null while you're aboard)
const skiffAt = () => S.boat ? null : (S.boatAt || SKIFF_HOME);
const skiffHere = (x, y) => { const b = skiffAt(); return b && b[0] === World.mid && b[1] === x && b[2] === y; };

/* ---------- the skiff itself ---------- */
// side view (bow to the left), or end-on (bow up or down). 'back' is the inside and far rail, 'front' the near hull.
const SK = { k: '#2a1f2a', hull: '#d8603a', dk: '#a8402a', trim: '#f6f1e6', deck: '#8a5a32', deck2: '#6a4024', seat: '#b97f4a', motor: '#4a4a5a', motor2: '#7a7a8a', pole: '#5a3a22' };
function skiffLamp(c, x, y) {
  const g = 0.5 + 0.25 * Math.sin(G.time * 5);
  c.fillStyle = `rgba(255,220,120,${(g * 0.35).toFixed(2)})`; c.fillRect(x - 3, y - 3, 8, 8);
  R(c, x - 1, y - 1, 4, 5, SK.k); R(c, x, y, 2, 3, '#ffd65a'); R(c, x, y, 1, 1, '#fffbe0'); R(c, x - 1, y - 2, 4, 1, SK.k);
}
function skiffSide(c, X, Y, flip, part) {
  // drawn facing left; flip mirrors it about the tile centre
  const r = (x, y, w, h, col) => R(c, flip ? X + 16 - x - w : X + x, Y + y, w, h, col);
  if (part !== 'front') {
    r(-3, -1, 1, 10, SK.pole); skiffLamp(c, flip ? X + 16 + 3 - 2 : X - 4, Y - 4);
    r(19, 5, 5, 7, SK.k); r(20, 6, 3, 5, SK.motor); r(20, 6, 3, 1, SK.motor2); r(23, 10, 2, 3, SK.k);
    r(-2, 7, 22, 2, SK.k); r(-1, 8, 20, 1, SK.trim);
    r(-1, 9, 20, 1, SK.deck2);
    if (part === 'all') { r(6, 6, 5, 3, SK.k); r(7, 7, 3, 1, SK.seat); }
  }
  if (part !== 'back') {
    r(-5, 9, 26, 1, SK.k); r(-4, 10, 25, 1, SK.k); r(-3, 11, 23, 1, SK.k); r(-1, 12, 20, 1, SK.k); r(1, 13, 16, 1, SK.k);
    r(-4, 10, 24, 1, SK.trim); r(-3, 11, 22, 1, SK.hull); r(-1, 12, 19, 1, SK.dk);
    r(-5, 9, 1, 1, SK.k); r(3, 11, 2, 1, '#f2c443'); r(7, 11, 1, 1, '#f2c443');
  }
}
// end-on: bow pointing away (up) or toward you (down), 20 px wide so the rails show either side of you
const SK_UP = [
  '.........kk.........', '........kwwk........', '.......kwbbwk.......', '......kwbbbbwk......', '.....krwbbbbwrk.....', '....krwbbbbbbwrk....',
  '...krwbbbbbbbbwrk...', '..krrwbbbbbbbbwrrk..', '..krwbbbbbbbbbbwrk..', '.krrwbbbbbbbbbbwrrk.', '.krwbBbbbbbbbbBbwrk.', '.krwbBbbbbbbbbBbwrk.',
  '.krwbBbbbbbbbbBbwrk.', '.krwbBbbbbbbbbBbwrk.', '.krwbBbbbbbbbbBbwrk.', '.krwbBbbbbbbbbBbwrk.', '.krwbBbbbbbbbbBbwrk.', '.krwbbbbbbbbbbbbwrk.',
  '.krwkkkkkkkkkkkkwrk.', '.krwsssssssssssswrk.', '.kdwwwwwwwwwwwwwwdk.', '.kddddddddddddddddk.', '..kkkkkkkkkkkkkkkk..', '.......kmmmmk.......',
  '.......kMmmmk.......', '........kkkk........'];
const SK_DOWN = [
  '........kkkk........', '.......kMmmmk.......', '..kkkkkkmmmmkkkkkk..', '.krwwwwwwwwwwwwwwrk.', '.krwsssssssssssswrk.', '.krwkkkkkkkkkkkkwrk.',
  '.krwbBbbbbbbbbBbwrk.', '.krwbBbbbbbbbbBbwrk.', '.krwbBbbbbbbbbBbwrk.', '.krwbBbbbbbbbbBbwrk.', '.krwbBbbbbbbbbBbwrk.', '.krwbBbbbbbbbbBbwrk.',
  '.krwbbbbbbbbbbbbwrk.', '.krwbbbbbbbbbbbbwrk.', '.krwbbbbbbbbbbbbwrk.', '.krwwwwwwwwwwwwwwrk.', '.krrrrrrrrrrrrrrrrk.', '.kdrrrrrrrrrrrrrrdk.',
  '..kdrrrryrryrrrrdk..', '..kddrrrrrrrrrrddk..', '...kddrrrrrrrrddk...', '....kddrrrrrrddk....', '.....kddrrrrddk.....', '......kddrrddk......',
  '.......kddddk.......', '........kkkk........'];
const SK_PAL = { k: SK.k, r: SK.hull, d: SK.dk, w: SK.trim, b: SK.deck, B: SK.deck2, s: SK.seat, m: SK.motor, M: SK.motor2, y: '#f2c443' };
function skRows(c, X, Y, rows, y0, y1) {
  for (let y = y0; y < y1 && y < rows.length; y++) { const r = rows[y]; for (let x = 0; x < r.length; x++) { const ch = r[x]; if (ch !== '.' && SK_PAL[ch]) R(c, X + x, Y + y, 1, 1, SK_PAL[ch]); } }
}
function skiffEnd(c, X, Y, up, part) {
  const rows = up ? SK_UP : SK_DOWN, ox = X - 2, oy = Y - 6, cut = up ? 18 : 15;
  if (part !== 'front') {
    skRows(c, ox, oy, rows, 0, rows.length);
    if (up) { R(c, X + 7, oy - 4, 2, 5, SK.pole); skiffLamp(c, X + 7, oy - 7); }
  }
  if (part !== 'back') {
    skRows(c, ox, oy, rows, cut, rows.length);
    if (!up) skiffLamp(c, X + 7, oy + rows.length - 1);
  }
}
function skiff(c, X, Y, dir, part = 'all') {
  if (dir === 'up' || dir === 'down') skiffEnd(c, X, Y, dir === 'up', part); else skiffSide(c, X, Y, dir === 'right', part);
}
// a little ring of ripples where the hull meets the water
function skiffRipple(c, X, Y, side) {
  const a = 0.35 + 0.2 * Math.sin(G.time * 3);
  c.fillStyle = `rgba(255,255,255,${a.toFixed(2)})`;
  if (side) { c.fillRect(X - 6, Y + 14, 28, 1); c.fillRect(X - 3, Y + 15, 22, 1); }
  else { c.fillRect(X - 4, Y + 12, 1, 6); c.fillRect(X + 19, Y + 12, 1, 6); c.fillRect(X - 1, Y + 20, 18, 1); }
}
// foam streaming off the stern while you drive
function skiffWake(c, X, Y, dir) {
  c.fillStyle = 'rgba(255,255,255,.7)';
  for (let i = 0; i < 6; i++) {
    const t = (G.time * 6 + i * 0.37) % 1, s = Math.round(t * 10), w = 3 - Math.floor(t * 3);
    if (dir === 'left') { c.fillRect(X + 24 + s, Y + 12 - (i % 2) * 3, w, 1); }
    else if (dir === 'right') { c.fillRect(X - 9 - s - w, Y + 12 - (i % 2) * 3, w, 1); }
    else if (dir === 'up') { c.fillRect(X + 3 + (i % 2) * 8, Y + 22 + s, 1, w); }
    else { c.fillRect(X + 3 + (i % 2) * 8, Y - 8 - s - w, 1, w); }
  }
}
// you, driving: the hull hides your legs
function drawRider(c, X, Y, e) {
  if (e.mv && e.mv.jump) { // hopping in: the skiff bobs where it's tied, you jump into it
    const sx = Math.round(e.x * 16 - World.cx), sy = Math.round(e.y * 16 - World.cy), side = e.dir === 'left' || e.dir === 'right';
    skiffRipple(c, sx, sy, side); skiff(c, sx, sy, e.dir, 'all');
    c.drawImage(charImg(e.look, e.dir, 0), X, Y + 14 - CH_H + Math.round(rpos(e)[2]) - 2);
    return;
  }
  const bob = Math.round(Math.sin(G.time * 3) * 1), side = e.dir === 'left' || e.dir === 'right', Yb = Y + bob, im = charImg(e.look, e.dir, 0);
  skiffRipple(c, X, Y, side);
  if (e.mv) skiffWake(c, X, Yb, e.dir);
  skiff(c, X, Yb, e.dir, 'back');
  const cut = 16; c.drawImage(im, 0, 0, CH_W, cut, X, Yb + (side ? 9 : e.dir === 'up' ? 13 : 11) - cut, CH_W, cut);
  skiff(c, X, Yb, e.dir, 'front');
}
// the skiff tied up and waiting (drawn by whichever area it's in, so you see it from next door too)
function drawMoored(id) {
  return (c, cx, cy) => {
    const b = skiffAt(); if (!b || b[0] !== id) return;
    const X = b[1] * 16 - cx, Y = b[2] * 16 - cy + Math.round(Math.sin(G.time * 1.7) * 1); if (X < -32 || Y < -32 || X > W + 32 || Y > H + 32) return;
    const d = b[3] || 'left', side = d === 'left' || d === 'right';
    skiffRipple(c, X, Y, side); skiff(c, X, Y, d, 'all');
  };
}

/* ---------- getting in, driving, getting out ---------- */
{
  const cw0 = canWalk;
  // aboard, only open water is passable
  canWalk = function (x, y, e) {
    if (e !== World.p || !S.boat || World.map.indoor) return cw0(x, y, e);
    const M = World.map; if (x < 0 || y < 0 || x >= M.w || y >= M.h) return false;
    if (M.rows[y][x] !== '~' || (M.blockAt && M.blockAt(x, y))) return false;
    return !World.npcs.some(n => n.x === x && n.y === y);
  };
  const st0 = World.step;
  World.step = function (d, runF) {
    const p = this.p, M = this.map, [dx, dy] = DIRS[d], nx = p.x + dx, ny = p.y + dy;
    if (M.indoor) return st0.call(this, d, runF);
    if (!S.boat) {
      // stepping onto the moored skiff climbs aboard (once Ned has said you can)
      if (skiffHere(nx, ny) && fl('skiff')) { p.dir = d; boardSkiff(nx, ny); return true; }
      return st0.call(this, d, runF);
    }
    p.dir = d;
    const inside = nx >= 0 && ny >= 0 && nx < M.w && ny < M.h;
    if (inside && M.rows[ny][nx] !== '~') {
      S.boat = 0; const ok = canWalk(nx, ny, p); S.boat = 1;
      if (ok) { leaveSkiff(nx, ny, d); return true; }
    }
    const r = st0.call(this, d, runF);
    if (p.mv) p.mv.d = runF ? 0.075 : 0.12;
    return r;
  };
  const in0 = World.interact;
  World.interact = function () {
    const p = this.p, [dx, dy] = DIRS[p.dir], x = p.x + dx, y = p.y + dy;
    if (!S.boat && !this.map.indoor && skiffHere(x, y) && !this.npcAt(x, y)) return run(skiffTalk);
    return in0.call(this);
  };
  // any trip that doesn't end on open water (a fade, blacking out...) sends the skiff home to its pier
  const ld0 = World.load;
  World.load = function (id, x, y, dir, seamless) {
    ld0.call(this, id, x, y, dir, seamless);
    if (S.boat && (this.map.indoor || tileOf(this.map, x, y) !== '~')) { S.boat = 0; S.boatAt = null; }
  };
}
function boardSkiff(x, y) {
  const p = World.p;
  S.boat = 1; S.boatAt = null; Snd.sfx('ledge');
  p.mv = { fx: p.x, fy: p.y, t: 0, d: 0.32, jump: true }; p.x = x; p.y = y; p.par ^= 1;
  if (World.mid === 'rillmouth' && !fl('skiff_1st')) { setf('skiff_1st'); p.mv.cb = () => { S.x = p.x; S.y = p.y; run(() => say("The LAMPLIGHT's little motor coughs, then purrs.|Steer with the arrows. Hold B for full throttle. Drive up to any dock or beach to step ashore.|West past the lighthouse lies Gullwing Bay!")); }; }
}
function leaveSkiff(x, y, d) {
  const p = World.p;
  S.boat = 0; S.boatAt = [World.mid, p.x, p.y, d === 'up' || d === 'down' ? 'left' : d]; Snd.sfx('ledge');
  p.mv = { fx: p.x, fy: p.y, t: 0, d: 0.32, jump: true }; p.x = x; p.y = y; p.par ^= 1;
}
async function skiffTalk() {
  if (fl('skiff')) return say('The LAMPLIGHT bobs gently, waiting for you. Walk onto it to climb aboard.');
  return say(fl('beacon') ? 'A little red skiff with a lantern on its bow. The name LAMPLIGHT is painted on the side.|A tag on the rope reads: PROPERTY OF NED. ASK FIRST!' : 'A little red skiff with a lantern on its bow. Its lamp is dark.|A tag on the rope reads: PROPERTY OF NED. NOT SAILING UNTIL THE COAST LAMPS ARE LIT.');
}

/* ---------- Ned, harbormaster ---------- */
async function nedTalk() {
  if (!fl('beacon')) return say("NED: With the coast lamps going dark, no boat leaves this harbor.|That red skiff is my old LAMPLIGHT. She'll sail again once the lights are back.");
  if (!fl('skiff')) {
    await say("NED: {P}! Did you hear? The Great Lantern on Beacon Peak is blazing again, and every coast lamp with it!|Folks say a young tamer ran the Gloam right off the mountain. ...Hold on. That was YOU?");
    await say("NED: Then the LAMPLIGHT is yours to borrow, for as long as you like.|She's small, but she's quick, and her bow lantern never goes out.");
    setf('skiff'); Snd.jingle('item'); await say("{P} can now sail Ned's skiff, the LAMPLIGHT!");
    return say("NED: Step onto her from the pier to climb aboard. Drive into any dock or beach to hop out. She'll wait right where you leave her.|Head west past the lighthouse and you'll find GULLWING BAY. Islands, an old shipwreck... and some odd wildlings riding the waves.");
  }
  const b = skiffAt();
  if (b && (b[0] !== SKIFF_HOME[0] || b[1] !== SKIFF_HOME[1] || b[2] !== SKIFF_HOME[2])) {
    const r = await ask("NED: Left the LAMPLIGHT out in the bay? Want me to fetch her back to the pier?", ['YES', 'NO']);
    if (r === 0) { S.boatAt = null; Snd.sfx('ok'); return say("NED: Done! She's tied up right where she belongs."); }
    return say('NED: Fair winds, {P}!');
  }
  return say("NED: Fair winds, {P}! If you ever leave her somewhere out in the bay, I'll fetch her back for you.");
}
MAPS.rillmouth.npcs.push({ id: 'ned2', look: 'sailor', x: 17, y: 4, dir: 'right', cond: () => fl('nerys'), talk: () => nedTalk() });
{
  // the inn sailor heard the news too
  const sl = MAPS.rill_inn.npcs.find(n => n.id === 'sailor'), t0 = sl.talk;
  sl.talk = () => fl('beacon') ? say(fl('skiff') ? "Out on the bay in Ned's old skiff, are you? Watch out for the shipwreck. Strange lights down there at night." : "The coast lamps are lit again! Ned's been looking all over the pier for you.") : t0();
  const d0 = MAPS.rillmouth.draw, dm = drawMoored('rillmouth');
  MAPS.rillmouth.draw = (c, cx, cy) => { d0(c, cx, cy); dm(c, cx, cy); };
  // the west edge of the harbor runs out into the bay: by boat on the water, on foot along the beach
  for (let y = 0; y <= 17; y++) MAPS.rillmouth.warps.push({ x: 0, y, to: 'bay', tx: 38, ty: y + 16, dir: 'left' });
}

/* ---------- Gullwing Bay ---------- */
const BAY_B = bldOf([['house', 6, 4, 5, 4, [8, 7], ['bay_cottage', 4, 7], { roof: '#4a6a8a' }]]);
const WRECK = { x: 4, y: 20, w: 6, h: 4 };
MAPS.bay = {
  name: 'Gullwing Bay', music: 'sea', border: '~', bg: 'shore', rate: 0.08, encOn: '"~',
  borderAt: (x, y) => y >= 35 || (x < 7 && y >= 30) ? '^' : '~',
  enc: [['kitefin', 26, 27, 31], ['gloop', 20, 27, 30], ['shellsnap', 18, 27, 31], ['breezle', 14, 28, 31], ['pearlet', 6, 28, 31], ['deluglop', 7, 30, 32], ['reefclaw', 6, 30, 32], ['skyray', 3, 31, 33]],
  rows: paint(40, 36, '~', [
    // the beach carries on west from Rillmouth, under the cliffs
    ['^', 0, 35, 40, 1], ['^', 0, 30, 7, 5], ['^', 7, 32, 2, 3],
    [':', 9, 33, 31, 2], [':', 14, 32, 15, 1], [':', 32, 32, 6, 1], ['~', 39, 32],
    ['o', 39, 34], ['o', 10, 33], ['o', 21, 34], ['J', 15, 33], ['J', 26, 34], ['J', 34, 33], ['S', 36, 33], ['*', 19, 33], ['*', 30, 34],
    // Lamp Isle, where the old lamp keeper lives
    [':', 3, 3, 13, 10], ['~', 3, 3], ['~', 15, 3], ['~', 3, 12], ['~', 15, 12],
    ['.', 4, 4, 11, 8], ['T', 4, 4], ['T', 4, 5], ['T', 14, 4], ['T', 4, 11], ['T', 5, 11], ['T', 14, 11],
    ['"', 11, 9, 3, 2], ['+', 16, 8, 2, 1], ['l', 5, 8], ['l', 13, 6], ['*', 12, 5], ['*', 7, 10], ['S', 15, 9],
    // Gull Rock
    [':', 27, 9, 4, 3], ['o', 27, 9], ['o', 30, 9], ['o', 30, 11],
    // the sandbar
    [':', 17, 22, 11, 1], [':', 19, 21, 6, 1], [':', 20, 23, 4, 1],
    // the hidden lagoon: a ring of rock and sand with one gap to the south
    [':', 31, 1, 7, 1], [':', 31, 7, 7, 1], [':', 31, 2, 1, 5], [':', 37, 2, 1, 5], ['~', 34, 7],
    ['o', 31, 1], ['o', 33, 1], ['o', 37, 1], ['o', 31, 4], ['o', 37, 3], ['o', 37, 6], ['o', 31, 7], ['o', 36, 7]], rectsOf(BAY_B)),
  buildings: BAY_B,
  warps: [...range(16, 33).map(y => ({ x: 39, y, to: 'rillmouth', tx: 1, ty: y - 16, dir: 'right' }))],
  blockAt: (x, y) => x >= WRECK.x && x < WRECK.x + WRECK.w && y >= WRECK.y && y < WRECK.y + WRECK.h,
  signs: { '36,33': "GULLWING BAY|Rillmouth's sheltered bay. Lamp Isle to the northwest, the old wreck of the MARIGOLD to the west.|Mind the sandbar!", '15,9': 'LAMP ISLE|The lamp keeper\'s cottage. Visitors welcome. Boats tie up at the jetty.' },
  items: [{ x: 11, y: 34, item: 'bigtonic', n: 2, flag: 'i_bay1' }, { x: 28, y: 10, item: 'grandtonic', n: 2, flag: 'i_bay2' }, { x: 17, y: 22, item: 'sunlantern', n: 3, flag: 'i_bay3' }, { x: 5, y: 6, item: 'spring', n: 1, flag: 'i_bay4' }, { x: 32, y: 2, item: 'starlantern', n: 2, flag: 'i_bay5' }],
  draw: (c, cx, cy) => drawBay(c, cx, cy),
  npcs: [
    { id: 'wynn', look: 'elder', x: 9, y: 9, dir: 'down', talk: () => wynnTalk() },
    { id: 'bayf', look: 'fisher', x: 31, y: 34, dir: 'left', tamer: { name: 'Fisher Moe', team: [['glimfin', 30], ['pearlet', 30], ['lumangler', 31]], sight: 4, flag: 't_bay1', intro: "MOE: You walked all the way round the cliffs to my secret beach? Respect. Now battle!", lose: "MOE: Reeled in!", after: "MOE: Cast your line by the old wreck. The dark water there hides LUMANGLERS." } },
    { id: 'bays', look: 'sailor', x: 26, y: 22, dir: 'left', tamer: { name: 'Sailor Hal', team: [['shellsnap', 30], ['kitefin', 31], ['reefclaw', 32]], sight: 4, flag: 't_bay2', intro: "HAL: Ahoy! Nobody beaches on my sandbar without a battle!", lose: "HAL: Run aground!", after: "HAL: That ring of rocks to the northeast? Something big flaps around inside it. Never could catch it." } },
    { id: 'bayr', look: 'ranger', x: 13, y: 10, dir: 'left', tamer: { name: 'Ranger Cass', team: [['breezle', 30], ['galecrest', 31], ['skyray', 31]], sight: 3, flag: 't_bay3', intro: "CASS: I come out here to count the sea birds. Want to be counted?", lose: "CASS: Ha! One more for the notebook.", after: "CASS: Wynn's lived on this island longer than the Rillmouth lighthouse has stood." } },
    { id: 'gull', spr: 'breezle', x: 29, y: 10, dir: 'down', talk: async () => { Snd.cry && Snd.cry('breezle'); return say('The Breezle puffs up its feathers and squawks at the waves.'); } },
    { id: 'ray', spr: 'skyray', x: 34, y: 4, dir: 'down', cond: () => !fl('bay_ray'), talk: () => rayTalk() }]
};
Object.assign(MAPS, {
  bay_cottage: houseOf("Keeper's Cottage", 'bay', 8, 7, [{ id: 'wynnc', look: 'man', x: 7, y: 3, dir: 'down', talk: async () => { await say("WYNN'S NEPHEW: Uncle Wynn won't leave this island. Says the lamps need somebody to remember them.|You look worn out. Rest a while!"); await healAll(); await say('Your team had a good rest by the fire.'); } }])
});
FISH_SPOTS.bay = ['sea', 27, 33, x => x < 12 ? 'dark' : null];

async function wynnTalk() {
  if (fl('wynn_gift')) return say("WYNN: Before the Great Lantern, before Rillmouth's lighthouse, there was a lamp on this island. I kept it for forty years.|Now I keep the stories instead. Come back any time, {P}.");
  await say("WYNN: A visitor! And in Ned's old LAMPLIGHT, too. Ha!|So you're the one who brought the light back to the coast. The sea has been brighter these past nights. I noticed.");
  setf('wynn_gift'); await give('grandtonic', 3);
  return say("WYNN: For the road. Or the sea, I suppose.|Keep the lamp lit, young keeper.");
}
async function rayTalk() {
  const n = npc('ray');
  await say('A huge, glittering SKYRAY glides in slow circles over the still lagoon. It has never seen a boat before.');
  const r = await ask('Approach the SKYRAY?', ['YES', 'NO']);
  if (r !== 0) return say('The Skyray keeps circling.');
  const res = await fight({ wild: mkMon('skyray', 34), bg: 'shore', intro: 'The wild SKYRAY swooped down!' });
  if (res === 'caught') { setf('bay_ray'); hide('ray'); return; }
  if (res === 'win') { setf('bay_ray'); Snd.sfx('throw'); if (n) await tween(700, t => { n.alpha = 1 - t; }); hide('ray'); return say('The Skyray soared up and away over the sea.'); }
  return say('The Skyray drifts back to its lazy circles.');
}

// the wreck of the MARIGOLD, gulls, and glints on the water
function drawBay(c, cx, cy) {
  const X = WRECK.x * 16 - cx, Y = WRECK.y * 16 - cy, k = '#2a1f2a', wd = '#7a4e2c', wd2 = '#5a3620', wd3 = '#9a6a3c';
  if (X > -120 && X < W + 40 && Y > -80 && Y < H + 40) {
    // a broken hull tipped on its side, half sunk
    R(c, X + 2, Y + 30, 92, 30, k); R(c, X + 4, Y + 32, 88, 24, wd2);
    for (let i = 0; i < 8; i++) R(c, X + 6 + i * 11, Y + 32, 2, 24, wd);
    R(c, X + 4, Y + 32, 88, 3, wd3); R(c, X + 4, Y + 44, 88, 2, wd);
    R(c, X + 30, Y + 38, 10, 8, '#1a1220'); R(c, X + 60, Y + 40, 8, 7, '#1a1220');
    R(c, X - 6, Y + 36, 12, 12, k); R(c, X - 4, Y + 38, 10, 8, wd2); // the bow
    // the snapped mast and a torn sail
    R(c, X + 44, Y - 6, 4, 38, k); R(c, X + 45, Y - 5, 2, 36, wd); R(c, X + 47, Y + 2, 18, 16, k); R(c, X + 48, Y + 3, 16, 12, '#d8cfb8'); R(c, X + 56, Y + 12, 8, 4, k);
    R(c, X + 50, Y + 5, 6, 2, '#ece4d0');
    // name board
    R(c, X + 12, Y + 48, 26, 6, k); R(c, X + 13, Y + 49, 24, 4, '#c8a060'); for (let i = 0; i < 6; i++) R(c, X + 15 + i * 4, Y + 50, 2, 2, '#6a4024');
    // water lapping against it
    const a = 0.5 + 0.2 * Math.sin(G.time * 2); c.fillStyle = `rgba(255,255,255,${a.toFixed(2)})`;
    c.fillRect(X - 8, Y + 58, 106, 1); c.fillRect(X - 4, Y + 61, 98, 1);
    if (Math.floor(G.time * 1.3) % 3 === 0) { c.fillStyle = 'rgba(160,255,230,.55)'; c.fillRect(X + 34, Y + 41, 2, 2); }
  }
  // the skyray's lagoon ripples
  if (!fl('bay_ray')) { const lx = 34 * 16 + 8 - cx, ly = 4 * 16 + 14 - cy, t = (G.time * 0.8) % 1; c.fillStyle = `rgba(255,255,255,${(0.5 * (1 - t)).toFixed(2)})`; const r = 6 + t * 16; c.fillRect(lx - r, ly, r * 2, 1); c.fillRect(lx - r * 0.7, ly + 3, r * 1.4, 1); }
  // gulls wheeling over the bay
  for (let i = 0; i < 5; i++) {
    const gx = ((i * 137 + G.time * (14 + i * 3)) % 800) - cx + (i % 2) * 120 - 100, gy = 40 + i * 110 + Math.sin(G.time * 1.3 + i) * 12 - cy, f = Math.floor(G.time * 5 + i) % 2;
    if (gx < -8 || gx > W + 8 || gy < -8 || gy > H + 8) continue;
    c.fillStyle = '#f6f3ec'; c.fillRect(Math.round(gx), Math.round(gy), 2, 1); c.fillRect(Math.round(gx) + 3, Math.round(gy), 2, 1);
    c.fillStyle = '#5a5168'; c.fillRect(Math.round(gx) - 1, Math.round(gy) - f, 1, 1); c.fillRect(Math.round(gx) + 2, Math.round(gy) + 1, 1, 1); c.fillRect(Math.round(gx) + 5, Math.round(gy) - f, 1, 1);
  }
  drawMoored('bay')(c, cx, cy);
}
