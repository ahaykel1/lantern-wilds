'use strict';
/* ================= homes =================
   Every door in the valley opens now. The locked houses of Hollowbrook and Coppervale, the station, the clock
   tower, the Fallowmere windmill, Palmcrest's market tents and the Lumen Ford mill house all have rooms behind
   them, with the people (and wildlings) who live and work there. */

/* ---------- furniture ---------- */
// A crate, a barrel, Q glass rack, E nets on the wall, Γ a turning gear on the wall, B bench, T ticket window,
// I mailboxes, P a wall clock (two side by side make one big face), K a departures board, e workbench, c berry basket, S sacks, o millstone, i fabric bolts, z stairs up,
// s a crystal ball on its little table
['A', 'a', 'Q', 'E', 'Γ', 'B', 'T', 'I', 'P', 'K', 'e', 'c', 'S', 'o', 'i', 'z', 's'].forEach(ch => SOLID_IN.add(ch));
ANIM['Γ'] = 1; // the departures board (K) flickers too: it is already animated for the crystals outdoors
{
  const k = '#231a2b';
  let CUR = null; // the room being drawn, so the floor knows what it's made of
  const ff = floorT;
  floorT = function (c, X, Y, tx, ty) {
    const fl = CUR && CUR.floorStyle;
    if (fl === 'sand') { R(c, X, Y, 16, 16, '#e8cc94'); for (let i = 0; i < 3; i++) R(c, X + Math.floor(hash(tx, ty, 30 + i) * 14) + 1, Y + Math.floor(hash(tx, ty, 40 + i) * 14) + 1, 2, 1, i ? '#d4b47a' : '#f4e0b4'); return; }
    if (fl === 'boards') { R(c, X, Y, 16, 16, '#9a6a42'); for (let r = 0; r < 4; r++) { R(c, X, Y + r * 4 + 3, 16, 1, '#6f4a2a'); R(c, X + Math.floor(hash(tx, ty * 4 + r, 6) * 12) + 2, Y + r * 4, 1, 3, '#7a5232'); R(c, X, Y + r * 4, 16, 1, '#b07e52'); } return; }
    if (fl === 'tile') { const a = (tx + ty) % 2; R(c, X, Y, 16, 16, a ? '#d8d2c4' : '#b8b0a2'); R(c, X, Y, 16, 1, '#ece6da'); R(c, X, Y + 15, 16, 1, '#8a8274'); return; }
    return ff(c, X, Y, tx, ty);
  };
  const wf = wallFace;
  wallFace = function (c, X, Y, style) {
    if (style === 'brick') {
      R(c, X, Y, 16, 16, '#a8584a');
      for (let r = 0; r < 4; r++) { R(c, X, Y + r * 4 + 3, 16, 1, '#7a3a32'); for (let i = (r % 2) * 4; i < 16; i += 8) R(c, X + i, Y + r * 4, 1, 3, '#7a3a32'); R(c, X, Y + r * 4, 16, 1, '#c06a5a'); }
      R(c, X, Y, 16, 2, 'rgba(0,0,0,.18)'); R(c, X, Y + 13, 16, 3, '#5a2a24'); R(c, X, Y + 13, 16, 1, '#8a4a3a'); return;
    }
    if (style && style.startsWith('tent:')) {
      const col = style.slice(5); R(c, X, Y, 16, 16, col);
      for (let i = 2; i < 16; i += 5) R(c, X + i, Y, 2, 16, shadeHex(col, -0.2));
      R(c, X, Y + 11, 16, 2, '#f2c443'); for (let i = 1; i < 16; i += 4) R(c, X + i, Y + 13, 2, 2, '#f2c443');
      R(c, X, Y, 16, 2, 'rgba(0,0,0,.25)'); return;
    }
    return wf(c, X, Y, style);
  };
  const gear = (c, cx, cy, r, f, col, dk) => {
    for (let t = 0; t < 8; t++) { const a = f * Math.PI / 12 + t * Math.PI / 4; R(c, Math.round(cx + Math.cos(a) * (r + 1)) - 1, Math.round(cy + Math.sin(a) * (r + 1)) - 1, 3, 3, dk); }
    disc(c, cx, cy, r, dk); disc(c, cx, cy, r - 1, col); disc(c, cx, cy, 2, dk);
  };
  const PROPS = {
    A: (c, X, Y, x, y) => { R(c, X + 1, Y + 1, 14, 15, k); R(c, X + 2, Y + 2, 12, 13, '#b8864a'); R(c, X + 2, Y + 2, 12, 1, '#dcae72'); R(c, X + 2, Y + 7, 12, 1, '#8a5a32'); R(c, X + 2, Y + 11, 12, 1, '#8a5a32');
      for (let i = 0; i < 10; i++) R(c, X + 3 + i, Y + 3 + Math.floor(i * 0.8), 1, 1, '#9a6a3a'); R(c, X + 3, Y + 3, 1, 1, '#4a3a30'); R(c, X + 12, Y + 3, 1, 1, '#4a3a30'); R(c, X + 3, Y + 13, 1, 1, '#4a3a30'); R(c, X + 12, Y + 13, 1, 1, '#4a3a30'); },
    a: (c, X, Y) => { R(c, X + 3, Y + 1, 10, 15, k); R(c, X + 2, Y + 3, 12, 11, k); R(c, X + 4, Y + 2, 8, 13, '#9a6038'); R(c, X + 3, Y + 4, 10, 9, '#9a6038'); R(c, X + 3, Y + 5, 10, 1, '#5a5a66'); R(c, X + 3, Y + 11, 10, 1, '#5a5a66'); R(c, X + 5, Y + 2, 2, 13, '#b8784a'); R(c, X + 5, Y + 2, 6, 1, '#6a4028'); },
    Q: (c, X, Y) => { R(c, X + 1, Y, 14, 16, k); R(c, X + 2, Y + 1, 12, 14, '#7a5034'); for (let i = 0; i < 3; i++) { R(c, X + 3 + i * 4, Y + 2, 3, 12, '#9fd8f2'); R(c, X + 3 + i * 4, Y + 2, 1, 12, '#e0f6ff'); } R(c, X + 2, Y + 14, 12, 1, '#5a3a28'); },
    E: (c, X, Y, x, y, M) => { wallFace(c, X, Y, M.wall); for (let i = -16; i < 16; i += 4) for (let j = 0; j < 12; j++) { const xx = i + j; if (xx >= 0 && xx < 16) R(c, X + xx, Y + 1 + j, 1, 1, '#c8b48a'); const x2 = i + 12 - j; if (x2 >= 0 && x2 < 16) R(c, X + x2, Y + 1 + j, 1, 1, '#b09a6a'); }
      disc(c, X + 4, Y + 11, 2, k); disc(c, X + 4, Y + 11, 1, '#e8693a'); disc(c, X + 11, Y + 9, 2, k); disc(c, X + 11, Y + 9, 1, '#f2c443'); },
    'Γ': (c, X, Y, x, y, M, f) => { wallFace(c, X, Y, M.wall); R(c, X + 1, Y + 1, 14, 12, 'rgba(0,0,0,.15)'); gear(c, X + 8, Y + 7, 5, f, '#c8963a', '#5a3e1c'); },
    B: (c, X, Y) => { R(c, X, Y + 5, 16, 6, k); R(c, X, Y + 6, 16, 3, '#9a6a42'); R(c, X, Y + 6, 16, 1, '#c08a5a'); R(c, X + 1, Y + 10, 2, 5, k); R(c, X + 13, Y + 10, 2, 5, k); R(c, X, Y + 1, 16, 3, k); R(c, X, Y + 2, 16, 1, '#8a5a32'); },
    T: (c, X, Y, x, y, M) => { wallFace(c, X, Y, M.wall); R(c, X + 1, Y + 1, 14, 12, k); R(c, X + 2, Y + 2, 12, 9, '#f2e8c8'); for (let i = 4; i < 14; i += 3) R(c, X + i, Y + 2, 1, 9, '#5a3e36'); R(c, X, Y + 11, 16, 3, '#8a5a32'); R(c, X, Y + 11, 16, 1, '#b07e52'); },
    I: (c, X, Y, x, y, M) => { wallFace(c, X, Y, M.wall); R(c, X + 1, Y + 1, 14, 12, k); for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { R(c, X + 2 + i * 4, Y + 2 + j * 5, 4, 4, '#c8963a'); R(c, X + 3 + i * 4, Y + 3 + j * 5, 2, 1, k); } },
    P: (c, X, Y, x, y, M) => { wallFace(c, X, Y, M.wall); const nb = nbOf(M, x, y, 'P'), wide = nb.l || nb.r, cx = X + (nb.r ? 16 : nb.l ? 0 : 8), cy = Y + 7, r = wide ? 7 : 6;
      c.save(); c.beginPath(); c.rect(X, Y, 16, 16); c.clip(); disc(c, cx, cy, r, k); disc(c, cx, cy, r - 1, wide ? '#fff4c8' : '#f6f1e6');
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; R(c, Math.round(cx + Math.sin(a) * (r - 2)), Math.round(cy - Math.cos(a) * (r - 2)), 1, 1, '#8a6a3a'); }
      const t = new Date(), h = (t.getHours() % 12 + t.getMinutes() / 60) / 12 * Math.PI * 2, m = t.getMinutes() / 60 * Math.PI * 2;
      for (let q = 0; q < r - 3; q++) R(c, Math.round(cx + Math.sin(h) * q), Math.round(cy - Math.cos(h) * q), 1, 1, k); for (let q = 0; q < r - 1; q++) R(c, Math.round(cx + Math.sin(m) * q), Math.round(cy - Math.cos(m) * q), 1, 1, '#c8504a'); c.restore(); },
    K: (c, X, Y, x, y, M, f) => { wallFace(c, X, Y, M.wall); R(c, X, Y + 1, 16, 12, k); R(c, X + 1, Y + 2, 14, 10, '#2a2f3a');
      for (let j = 0; j < 3; j++) { R(c, X + 2, Y + 3 + j * 3, 6, 1, '#f2c443'); R(c, X + 9, Y + 3 + j * 3, 5, 1, (j + (f || 0)) % 3 ? '#e8504a' : '#ff8a6a'); } },
    e: (c, X, Y, x, y) => { R(c, X, Y + 2, 16, 13, k); R(c, X, Y + 3, 16, 5, '#b8864a'); R(c, X, Y + 3, 16, 1, '#dcae72'); R(c, X + 1, Y + 8, 2, 6, '#6a4028'); R(c, X + 13, Y + 8, 2, 6, '#6a4028'); R(c, X + 3, Y + 8, 10, 6, '#5a3a28');
      if (x % 2) { gear(c, X + 5, Y + 3, 2, 0, '#c8963a', '#5a3e1c'); R(c, X + 9, Y + 1, 5, 2, '#9aa0aa'); R(c, X + 11, Y + 3, 1, 2, '#6a4028'); } else { R(c, X + 3, Y, 3, 4, '#ffc24a'); R(c, X + 3, Y, 3, 1, k); R(c, X + 9, Y + 1, 4, 3, '#86cdf3'); R(c, X + 9, Y + 1, 4, 1, k); } },
    c: (c, X, Y, x) => { R(c, X + 2, Y + 6, 12, 9, k); R(c, X + 3, Y + 7, 10, 7, '#c8964a'); for (let i = 0; i < 10; i += 2) R(c, X + 3 + i, Y + 8, 1, 6, '#a8763a'); const bc = [['#e8506a', '#ff8fa3'], ['#7a4ab0', '#b08ae0'], ['#e8b84a', '#ffe08a']][x % 3];
      for (const [a, b] of [[4, 4], [7, 3], [10, 4], [5, 6], [9, 6]]) { R(c, X + a, Y + b, 2, 2, bc[0]); R(c, X + a, Y + b, 1, 1, bc[1]); } },
    S: (c, X, Y) => { for (const ox of [1, 8]) { R(c, X + ox, Y + 4, 7, 11, k); R(c, X + ox + 1, Y + 5, 5, 9, '#d8c89a'); R(c, X + ox + 1, Y + 5, 1, 9, '#e8dcb4'); R(c, X + ox + 2, Y + 3, 3, 2, k); R(c, X + ox + 2, Y + 7, 3, 1, '#a8986a'); } },
    o: (c, X, Y, x, y, M) => { const nb = nbOf(M, x, y, 'o'), cx = X + (nb.r ? 16 : 0), cy = Y + (nb.d ? 16 : 0); c.save(); c.beginPath(); c.rect(X, Y, 16, 16); c.clip();
      disc(c, cx, cy, 14, k); disc(c, cx, cy, 13, '#a8a098'); disc(c, cx, cy, 9, '#bcb4aa'); disc(c, cx, cy, 3, k); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; R(c, Math.round(cx + Math.cos(a) * 7), Math.round(cy + Math.sin(a) * 7), 2, 1, '#8a8278'); } c.restore(); },
    i: (c, X, Y, x) => { const cols = [['#c8503a', '#e8806a'], ['#3a7ac8', '#6aa8e8'], ['#d8a830', '#f2d06a'], ['#4a9a5a', '#7ac88a'], ['#9a4ab0', '#c88ae0']]; for (let i = 0; i < 3; i++) { const [a, b] = cols[(x * 3 + i) % 5]; R(c, X + 1 + i * 5, Y + 1, 5, 15, k); R(c, X + 2 + i * 5, Y + 2, 3, 13, a); R(c, X + 2 + i * 5, Y + 2, 1, 13, b); } },
    z: (c, X, Y, x, y, M) => { wallFace(c, X, Y, M.wall); R(c, X + 1, Y, 14, 16, k); for (let s = 0; s < 4; s++) { R(c, X + 2, Y + 1 + s * 4, 12, 3, s % 2 ? '#8a5a32' : '#a8743f'); R(c, X + 2, Y + 1 + s * 4, 12, 1, '#c8915a'); } },
    s: (c, X, Y, x, y, M, f) => { R(c, X + 1, Y + 7, 14, 8, k); R(c, X + 2, Y + 8, 12, 4, '#5a2a6a'); R(c, X + 2, Y + 8, 12, 1, '#8a4a9a'); R(c, X + 3, Y + 12, 2, 3, '#3a1a4a'); R(c, X + 11, Y + 12, 2, 3, '#3a1a4a');
      disc(c, X + 8, Y + 5, 4, k); disc(c, X + 8, Y + 5, 3, ['#9a6ae0', '#b08af0', '#c8a8ff'][f || 0]); R(c, X + 6, Y + 3, 2, 1, '#ffffff'); }
  };
  const dt0 = drawTile;
  drawTile = function (c, M, ch, x, y, X, Y, f = 0) {
    if (!M.indoor || !M.homes) return dt0(c, M, ch, x, y, X, Y, f);
    CUR = M;
    try {
      const P = PROPS[ch];
      if (P) { if (!'EΓTIPz'.includes(ch)) (M.floor === 'x' ? stoneT : floorT)(c, X, Y, x, y); P(c, X, Y, x, y, M, f); return; }
      return dt0(c, M, ch, x, y, X, Y, f);
    } finally { CUR = null; }
  };
  // a doorway that is part of a painted building (a tower, a tent, a station) and not a house of its own
  const bd0 = building;
  building = function (c, b) { if (b.kind === 'none') return; return bd0(c, b); };
}

/* ---------- the rooms ---------- */
// rows are drawn top to bottom; the doormat 'm' in the bottom row is the way out (and in)
function homeOf(id, name, to, door, rows, o = {}) {
  const exit = { to, x: door[0], y: door[1] + 1, dir: 'down' };
  MAPS[id] = Object.assign({ name, indoor: true, homes: 1, wall: 'paper', music: 'town', rows, exit, signs: {}, npcs: [] }, o);
  if (o.floor && o.floor !== 'x') { MAPS[id].floorStyle = o.floor; delete MAPS[id].floor; }
  const my = rows.length - 1, mats = []; for (let x = 0; x < rows[my].length; x++) if (rows[my][x] === 'm') mats.push(x);
  // a double doorway: each half of the mat leads back out of its own half of the door
  const M = MAPS[id], outs = {};
  if (mats.length > 1) Object.defineProperty(M, 'exit', { configurable: true, enumerable: true, get: () => { const d = World.p && World.mid === id && outs[World.p.x]; return d ? { to, x: d[0], y: d[1] + 1, dir: 'down' } : exit; } });
  return k => { const mx = mats[Math.min(k || 0, mats.length - 1)]; return Object.assign([id, mx, my], { out: o => { outs[mx] = o; } }); };
}
// open a house that used to say "locked", or cut a doorway into a painted building
function openDoor(mapId, door, to, k = 0) {
  const M = MAPS[mapId]; if (!M) return;
  const b = (M.buildings || []).find(b => b.door && b.door[0] === door[0] && b.door[1] === door[1]);
  const t = to(k); t.out(door);
  if (b) { delete b.locked; b.to = t; return; }
  (M.buildings = M.buildings || []).push({ kind: 'none', x: door[0], y: door[1], w: 1, h: 1, door, to: t });
}
const once = (flag, fn) => async () => { if (fl(flag)) return; setf(flag); await fn(); };

/* Hollowbrook: the forager's cottage */
{
  const go = homeOf('hollow_h2', "Bryn's Cottage", 'hollow', [14, 7], [
    'WWWWWWWWWW', 'VkVwVVhVLV', '..........', '.cc...tt..', '.b....tt.p', '...rrrr...', '.c.rrrr...', '....m.....'], {
    signs: { '1,3': 'A basket heaped with sunberries.', '2,3': 'A basket of hushberries. They smell like rain.', '1,6': "A basket of berries Bryn hasn't named yet. They hum, very quietly.", '8,1': 'A shelf of little jam jars, each one labelled in neat handwriting.' },
    npcs: [
      { id: 'bryn', look: 'wmn4', x: 5, y: 3, dir: 'down', keepLook: 1, talk: async () => {
        if (!fl('bryn_gift')) { setf('bryn_gift'); await say("BRYN: Oh! Hello! You caught me sorting the day's haul. I was out foraging since dawn.|Here, take some of this. Berry Tonic, made from my own berries. Best in Hollowbrook!"); return give('tonic', 3); }
        return say("BRYN: Sunberries for energy, hushberries for sleep, and those humming ones...|...I'm still working on those. Don't eat them yet.");
      } },
      critter('brnib', 'nibbit', 7, 5, 'The Nibbit has berry juice all over its whiskers. It looks very pleased with itself.')]
  });
  openDoor('hollow', [14, 7], go);
}

/* Coppervale: the apartments by the Works */
{
  const go = homeOf('cv_apts', 'Coppervale Apartments', 'coppervale', [31, 12], [
    'WWWWWWWWWW', 'VIIVwVVzzV', '..........', '.BB.....p.', '..........', '..rrrr....', '..rrrr..p.', '....m.....'], {
    wall: 'brick', floor: 'boards', music: 'city',
    signs: { '1,1': 'Rows of brass mailboxes. One is stuffed full of Lantern Cup flyers.', '2,1': 'A mailbox labelled FLAT 3C: "NO FLYERS PLEASE." It is full of flyers.', '7,1': 'Stairs up to the flats. A sign says: RESIDENTS ONLY. Wipe your boots!', '8,1': 'Stairs up to the flats. A sign says: RESIDENTS ONLY. Wipe your boots!' },
    npcs: [
      { id: 'apshift', look: 'man2', x: 2, y: 4, dir: 'up', keepLook: 1, talk: async () => say(fl('works')
        ? "Back from the night shift! With the cores burning clean, the Works hums like a lullaby now.|...I still can't sleep through it. I miss the clanking."
        : "That note on the door? Mine. 'Gone to the Works, back at the night bell.'|The Works has been weird lately. Lights flicker all night, and the cores smell like burnt sugar.") },
      { id: 'apgirl', look: 'girl3', x: 6, y: 3, dir: 'down', wander: true, keepLook: 1, talk: async () => say("I live on the very top floor! From my window you can see the whole canal, all the way out to the sea.|On Lantern Night the river turns into a ribbon of light. It's the best view in Coppervale!") }]
  });
  openDoor('coppervale', [31, 12], go);
}

/* Coppervale Heights: the Brasswell family */
{
  const go = homeOf('cv_brass', 'Brasswell House', 'cvwest', [3, 4], [
    'WWWWWWWWWW', 'VkkVwVLVhV', '..........', '.ee...tt..', '.b....tt.p', '...rrrr...', '.b.rrrr...', '....m.....'], {
    music: 'city',
    signs: { '1,3': 'A workbench covered in polished lantern parts, string and tiny brass bells.', '2,3': 'Half-finished wind chimes, waiting for their last bell.', '6,1': 'A shelf of old lanterns waiting to become chimes.' },
    npcs: [
      { id: 'brmum', look: 'wmn3', x: 4, y: 3, dir: 'left', keepLook: 1, talk: async () => say("Welcome to the Brasswell house! Mind the clutter. We make wind chimes out of old lantern parts.|Every lantern in Coppervale that cracks or dims ends up here. A little polish, a little string, and it sings again.") },
      { id: 'brkid', look: 'kid3', x: 7, y: 5, dir: 'left', wander: true, keepLook: 1, talk: async () => say("Ding! Ding-ding! I'm the chime tester.|That one's out of tune. That one's PERFECT. That one... is a spoon. Who put a spoon in here?") }]
  });
  openDoor('cvwest', [3, 4], go);
}

/* Coppervale Heights: the Thumphare walker */
{
  const go = homeOf('cv_thump', "Pell's House", 'cvwest', [21, 4], [
    'WWWWWWWWWW', 'VwVVhVVkkV', '..........', '.b...tt...', '.d...tt..p', '...rrrr...', '...rrrr...', '....m.....'], {
    music: 'city',
    npcs: [
      { id: 'pell', look: 'hikerf', x: 3, y: 2, dir: 'down', keepLook: 1, talk: async () => say("PELL: Oh, hi! We just got back from our walk. Twice round the canal and up to the clock tower.|These two pull like a cart team on the lead! I've got the strongest arms in Coppervale.") },
      critter('pth1', 'thumphare', 7, 3, 'The Thumphare thumps its big foot twice, then flops down for a nap.'),
      critter('pth2', 'thumphare', 2, 5, "This Thumphare has a little scarf on. It thumps proudly when you notice.")]
  });
  openDoor('cvwest', [21, 4], go);
}

/* Coppervale Heights: the freight company (and the mystery of crate 42) */
{
  const go = homeOf('cv_freight', 'Coppervale Freight Co.', 'cvwest', [12, 17], [
    'WWWWWWWWWWWW', 'VwVVIVVVVwVV', '............', '.AA.AA..aa..', '.AA.AA......', '........AA..', '.SS.....AA..', '............', '.....m......'], {
    wall: 'brick', floor: 'boards', music: 'city',
    signs: { '4,1': 'Pigeonholes stuffed with shipping slips. Every slip says "URGENT".', '1,6': 'Sacks of Fallowmere flour, waiting for the next cart.', '2,6': 'Sacks of Fallowmere flour, waiting for the next cart.' },
    use: { '9,6': async () => { if (fl('crate42')) return say('Crate 42. Found at last.'); setf('crate42'); await say('This crate is stamped 42!|It was hiding at the back, behind all the others.'); } },
    npcs: [
      { id: 'frclerk', look: 'clerkf', x: 7, y: 3, dir: 'left', keepLook: 1, talk: async () => {
        if (fl('crate42') && !fl('crate42_done')) { setf('crate42_done'); await say("Wait... you found crate 42?! It was at the BACK? Behind the other crates?|...I'm going to pretend I looked there. Thank you! Take these. We have lots."); return give('sunlantern', 3); }
        if (fl('crate42_done')) return say("Inventory's done! For the first time in three years! We're opening tomorrow. Probably.");
        return say("COPPERVALE FREIGHT CO. We're doing inventory. Again.|...Crate 42 is missing. It's always crate 42. If you see it, let me know?");
      } },
      { id: 'frwork', look: 'man4', x: 3, y: 7, dir: 'up', keepLook: 1, talk: async () => say("Boss says we can't open till every crate is counted. I've counted that one nine times.|It's still one crate.") }]
  });
  openDoor('cvwest', [12, 17], go);
}

/* Coppervale Heights: the glassworks storeroom */
{
  const go = homeOf('cv_glass', 'Glassworks Storeroom', 'cvwest', [17, 17], [
    'WWWWWWWWWW', 'VkkVwVVkkV', '..........', '.QQ.QQ.QQ.', '..........', '.QQ....CC.', '.......p..', '....m.....'], {
    wall: 'stone', music: 'city',
    signs: { '1,3': 'Racks of fresh lantern glass, still a little warm.', '2,3': 'Racks of fresh lantern glass, still a little warm.', '4,3': 'Blue glass for Tide Lanterns.', '5,3': 'Blue glass for Tide Lanterns.', '7,3': 'Thick, frosted glass. Each pane has a tiny star etched in the corner.', '8,3': 'Thick, frosted glass. Each pane has a tiny star etched in the corner.', '1,5': 'This rack is labelled: DO NOT TOUCH. STILL COOLING.', '2,5': 'This rack is labelled: DO NOT TOUCH. STILL COOLING.' },
    npcs: [
      { id: 'glapp', look: 'wmn2', x: 7, y: 4, dir: 'left', keepLook: 1, talk: async () => say("Careful! Every pane on these racks becomes the glass of a Lantern.|We blow it in the furnace at the Works, then let it cool here for a whole week. Rush it and it cracks.") },
      critter('glmoth', 'glimmoth', 4, 5, 'The Glimmoth flutters from pane to pane, admiring its own glow.')]
  });
  openDoor('cvwest', [17, 17], go);
}

/* Coppervale Heights: Old Marra's net shed */
{
  const go = homeOf('cv_net', "Marra's Net Shed", 'cvwest', [3, 27], [
    'WWWWWWWWWW', 'VEEVwVVEEV', '..........', '.aa....AA.', '..........', '.rrrr.....', '.rrrr...a.', '....m.....'], {
    wall: 'log', floor: 'boards', music: 'city',
    signs: { '1,1': 'Fishing nets, mended and folded. You can see a hundred tiny knots.', '2,1': 'Fishing nets, mended and folded. You can see a hundred tiny knots.', '7,1': 'Strings of bright floats, hung up to dry.', '8,1': 'Strings of bright floats, hung up to dry.' },
    npcs: [
      { id: 'marra', look: 'gran', x: 6, y: 3, dir: 'left', keepLook: 1, talk: async () => say("MARRA: Mind the nets, dear. Forty years I've mended them, and forty years that Shellsnap has slept on the warm one.|Snores like a foghorn. I wouldn't trade him for all the pearls in Gullwing Bay.") },
      Object.assign(critter('mshell', 'shellsnap', 2, 5, 'The Shellsnap is fast asleep on a pile of warm nets. Zzz... Zzz...'), { wander: false })]
  });
  openDoor('cvwest', [3, 27], go);
}

/* Coppervale Heights: the station */
{
  const go = homeOf('cv_station', 'Coppervale Station', 'cvwest', [13, 27], [
    'WWWWWWWWWWWWWW', 'VPVVTTVVwVVKKV', '..............', '.BBB....BBB...', '..............', '.BBB....BBB.p.', '..............', '......mm......'], {
    wall: 'stone', floor: 'tile', music: 'city',
    signs: { '1,1': 'The station clock. It is the only thing in here that is running on time.', '11,1': 'A departures board. Every single line reads: DELAYED.', '12,1': 'A departures board. Every single line reads: DELAYED.' },
    npcs: [
      { id: 'sttix', look: 'clerk', x: 4, y: 2, dir: 'down', keepLook: 1, talk: async () => say("The Coast Line is suspended while the tracks are repaired, I'm afraid.|Between you and me, the rails got bent the night the Gloam's machines overloaded. It'll be a while yet.") },
      { id: 'stwait', look: 'wmn6', x: 9, y: 4, dir: 'up', keepLook: 1, talk: async () => say("I've been waiting for the 4:15 since Tuesday.|...No, I don't mind. It's warm in here, and the benches are very comfy.") },
      { id: 'stkid', look: 'kid4', x: 2, y: 6, dir: 'right', wander: true, keepLook: 1, talk: async () => say("When the train comes back I'm going to ride it ALL the way to the sea!|Then I'm going to ride it back. Then to the sea again.") }]
  });
  openDoor('cvwest', [13, 27], go, 0); openDoor('cvwest', [14, 27], go, 1);
  const U = MAPS.cvwest.use; delete U['13,27']; delete U['14,27'];
}

/* Coppervale Heights: inside the clock tower */
{
  const go = homeOf('cv_clock', 'Clock Tower', 'cvwest', [13, 4], [
    'WWWWWWWWWW', 'VΓVVPPVVΓV', '..........', '.M......M.', '.M......M.', '..........', '..........', '....mm....'], {
    wall: 'stone', floor: 'x', music: 'city', lit: () => true,
    signs: { '4,1': 'The back of the great clock face. Light streams through the numbers.', '5,1': 'The back of the great clock face. Light streams through the numbers.' },
    npcs: [
      { id: 'clkeep', look: 'gramps2', x: 4, y: 3, dir: 'down', keepLook: 1, talk: async () => {
        const h = new Date().getHours(), m = new Date().getMinutes();
        return say(`Tick... tock... Oh! A visitor! I keep the Coppervale clock.|Every gear in this tower is older than me, and I'm older than dirt. One drop of oil a day keeps the whole city on time.|It's ${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')}, by the way. Exactly.`);
      } }]
  });
  openDoor('cvwest', [13, 4], go, 0); openDoor('cvwest', [14, 4], go, 1);
  const U = MAPS.cvwest.use; delete U['13,4']; delete U['14,4'];
}

/* Fallowmere: up inside the windmill */
{
  const go = homeOf('fallow_wind', 'Fallowmere Windmill', 'fallow', [12, 5], [
    'WWWWWWWWWW', 'VVVVΓΓVVVV', '..........', '.SS.oo..c.', '....oo....', '.SS.......', '.......SS.', '....mm....'], {
    wall: 'stone', floor: 'boards',
    signs: { '4,3': 'The great millstone grinds round and round. Flour dusts everything.', '5,3': 'The great millstone grinds round and round. Flour dusts everything.', '4,1': 'The windmill shaft turns the gears overhead. Squeak... squeak...', '5,1': 'The windmill shaft turns the gears overhead. Squeak... squeak...', '8,3': "A basket of Fallowmere's sweetest berries." },
    npcs: [
      { id: 'miller', look: 'gramps', x: 7, y: 4, dir: 'left', keepLook: 1, talk: async () => say("The sails turn the shaft, the shaft turns the stone, and the stone turns the grain into flour.|Squeak, squeak, squeak? That's the bearing. I keep meaning to oil it...|...but the little ones in town like the sound. So I don't.") },
      critter('mlnib', 'nibbit', 2, 4, 'The Nibbit is nibbling flour off its own nose.')]
  });
  openDoor('fallow', [12, 5], go, 0); openDoor('fallow', [13, 5], go, 1);
}

/* Palmcrest Oasis: the three market tents */
{
  const t1 = homeOf('oasis_t1', 'Spice Tent', 'oasis', [7, 2], ['WWWWWWWW', 'VVVVVVVV', '.ii..SS.', '........', '.rrrr...', '...m....'], {
    wall: 'tent:#c8503a', floor: 'sand', music: 'canyon',
    signs: { '1,2': 'Bolts of bright silk, rolled up tight.', '2,2': 'Bolts of bright silk, rolled up tight.', '5,2': 'Sacks of spice. Your nose tingles just standing near them.', '6,2': 'Sacks of spice. Your nose tingles just standing near them.' },
    npcs: [{ id: 'tspice', look: 'wmn6', x: 4, y: 2, dir: 'down', keepLook: 1, talk: async () => say("Spice from the south! Silk from the east!|...Well, the silk is from Coppervale, really. But it came the long way round, so it counts.") }]
  });
  const t2 = homeOf('oasis_t2', "Fortune Teller's Tent", 'oasis', [11, 2], ['WWWWWWWWWW', 'VVVVVVVVVV', '....s.....', '...rrrr...', '...rrrr...', '....mm....'], {
    wall: 'tent:#3a5aa8', floor: 'sand', music: 'canyon',
    signs: { '4,2': 'A crystal ball. Something swirls inside it... or is that your reflection?' },
    npcs: [{ id: 'tfort', look: 'medium', x: 5, y: 2, dir: 'down', keepLook: 1, talk: async () => {
      const F = ['I see... a Lantern burning in a dark place. Keep it close, and it will keep you.', 'I see... a wildling you have not met yet. It is watching you right now. It is shy.', 'I see... a long road, and good friends at the end of it. Also, a snack.', 'I see... someone you battled long ago. They have grown stronger. So have you.', 'I see... nothing. The ball is foggy today. Come back tomorrow!'];
      return say('Sit, traveller. Let the ball speak...|' + F[(new Date().getDate() + (S.party[0] ? S.party[0].lv : 0)) % F.length]);
    } }]
  });
  const t3 = homeOf('oasis_t3', 'Relic Tent', 'oasis', [16, 2], ['WWWWWWWW', 'VVVVVVVV', '.AA..aA.', '........', '...rrrr.', '...m....'], {
    wall: 'tent:#c8a030', floor: 'sand', music: 'canyon',
    signs: { '1,2': 'A crate of "ancient relics". The top one is clearly a doorknob.', '2,2': 'A crate of "ancient relics". The top one is clearly a doorknob.' },
    npcs: [{ id: 'trelic', look: 'gramps', x: 4, y: 2, dir: 'down', keepLook: 1, talk: async () => say("Relics! Genuine ancient relics, dug from the sands of Hourwell!|This one, for instance, is a... a very ancient spoon. Priceless. Possibly.") }]
  });
  openDoor('oasis', [7, 2], t1); openDoor('oasis', [11, 2], t2, 0); openDoor('oasis', [12, 2], t2, 1); openDoor('oasis', [16, 2], t3);
}

/* Lumen Ford: the mill house by the waterwheel */
{
  const go = homeOf('ford_millh', 'Mill House', 'ford', [9, 5], [
    'WWWWWWWWWW', 'VwVVΓVVwVV', '..........', '.oo...tt..', '.oo...tt..', '.SS.......', '........SS', '....mm....'], {
    wall: 'log', floor: 'boards',
    signs: { '1,3': 'A millstone, turned by the waterwheel outside. It rumbles like distant thunder.', '4,1': 'The waterwheel shaft comes right through the wall here.' },
    npcs: [{ id: 'mlkeep', look: 'wmn5', x: 6, y: 5, dir: 'up', keepLook: 1, talk: async () => say("The wheel turns day and night. It grinds the flour, and on Lantern Night it powers the big lamp on the bridge.|When the river's high, the whole house hums. I sleep like a baby.") }]
  });
  openDoor('ford', [9, 5], go, 0); openDoor('ford', [10, 5], go, 1);
}

/* Starfall Ridge: the climbers' camp. Its fire was a tile that chapter 5 later turned into a cold stone brazier,
   so it gets a campfire of its own (stones, logs and a flickering flame that lights the dark), and the tent opens */
{
  const SF = MAPS.starfall;
  function campfire(c, X, Y, f) {
    const k = '#231a2b', g = f % 3, h = [9, 11, 10][g], sway = [0, 1, -1][g];
    const stone = (x, y) => { R(c, X + x - 1, Y + y - 1, 5, 4, k); R(c, X + x, Y + y, 3, 2, '#8e8896'); R(c, X + x, Y + y, 3, 1, '#c6c0cc'); };
    R(c, X, Y + 10, 16, 6, 'rgba(255,170,60,.22)'); // warm light on the ground
    stone(2, 8); stone(11, 8); // the back of the ring
    R(c, X + 4, Y + 8, 8, 4, k); R(c, X + 5, Y + 9, 6, 2, '#5a3a22'); // the back log
    // the flame, a little taller or shorter every frame
    R(c, X + 5, Y + 11 - h, 6, h, '#e8501a'); R(c, X + 4, Y + 14 - h, 8, h - 3, '#e8501a'); R(c, X + 7 + sway, Y + 9 - h, 2, 2, '#e8501a');
    R(c, X + 6, Y + 14 - h, 4, h - 3, '#ff9a2a'); R(c, X + 7 + sway, Y + 12 - h, 2, 2, '#ff9a2a');
    R(c, X + 7, Y + 17 - h, 2, h - 6, '#ffe27a');
    R(c, X + 4 + g * 3, Y + 5 - h + g, 1, 1, '#ffd24a'); R(c, X + 11 - g * 2, Y + 7 - h - g, 1, 1, '#ff9a2a'); // sparks
    R(c, X + 2, Y + 11, 12, 3, k); R(c, X + 3, Y + 12, 10, 1, '#8a5a32'); R(c, X + 3, Y + 11, 1, 1, '#c8935a'); R(c, X + 12, Y + 11, 1, 1, '#c8935a'); // the front log
    stone(1, 12); stone(5, 14); stone(10, 14); stone(13, 12); // the front of the ring
  }
  ANIM['Φ'] = 1; LIGHTS['Φ'] = 34; SOLID_OUT.add('Φ');
  const dt = drawTile;
  drawTile = function (c, M, ch, x, y, X, Y, f = 0) {
    if (ch === 'Φ' && !M.indoor) { groundT(c, M, x, y, X, Y); return campfire(c, X, Y, f); }
    return dt.apply(this, arguments);
  };
  if (SF) {
    SF.rows = SF.rows.map((r, y) => y === 18 && r[20] === 'b' ? r.slice(0, 20) + 'Φ' + r.slice(21) : r);
    SF.signs['20,18'] = "The campfire crackles and pops. Sparks drift up toward the stars.|It's toasty warm. Your wildlings crowd in close to it.";
    const go = homeOf('sf_tent', "Climbers' Tent", 'starfall', [22, 17], [
      'WWWWWWWW', 'VVTVVVVV', '.b.SS.b.', '........', '.A...rr.', '...m....'], {
      wall: 'tent:#c8503a', floor: 'boards', music: 'stars',
      signs: {
        '2,1': "A hand-drawn map of the ridge, covered in notes.|'CLOUDGAP BRIDGE: DON'T LOOK DOWN.' 'STARWATCH: HOT COCOA?'",
        '1,2': "A bedroll. It's still warm.", '6,2': 'A bedroll, with a very worn pillow and a star chart tucked under it.',
        '3,2': 'Sacks of trail food: dried sunberries, oatcakes and one very squashed sandwich.', '4,2': 'Sacks of trail food: dried sunberries, oatcakes and one very squashed sandwich.',
        '1,4': 'A crate of climbing gear: ropes, pitons and a spare pair of boots.' },
      npcs: [{ id: 'pia', look: 'hikerf', x: 6, y: 3, dir: 'left', keepLook: 1, talk: async () => {
        if (!fl('sf_pia')) { setf('sf_pia'); await say("PIA: Oh! Come in, come in. Mind the gear.|I'm resting up before the last push to Starwatch. The air's so thin up there, even the Lumotes get out of breath.|Here, take this for the climb. The cold at the top bites harder than any wildling."); return give('grandtonic', 1); }
        return say(fl('ch4') ? "PIA: I saw the sky tear open from right outside this tent. Holt dropped the whole pot of soup.|We still haven't found the ladle." : "PIA: Holt keeps that fire going day and night. He says a mountain camp without a fire is just some rocks.|Go warm up by it. I'll be here, not moving, for at least an hour.");
      } }]
    });
    openDoor('starfall', [22, 17], go);
  }
}
