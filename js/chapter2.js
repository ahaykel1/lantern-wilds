'use strict';
/* ================= CHAPTER 2: THE DIMMING =================
   Quarry Pass → Rillmouth (Keeper Nerys, TIDE) → Ridgeway → Coppervale & the Lantern Works (Keeper Tessa, SPARK)
   → Skyreach Trail → Galeholm (Keeper Soren, GUST) → Beacon Peak. */

/* ---------- music ---------- */
Object.assign(SONGS, {
  harbor: { bpm: 112, ch: [
    { v: 0.05, s: 'G4 . C5 . E5 . D5 C5 | D5 . G4 . B4 . D5 . | E5 . G5 . F5 E5 D5 C5 | D5 . . . G4 . . . | A4 . C5 . F5 . E5 D5 | C5 . E5 . G5 . E5 . | F5 E5 D5 C5 B4 . D5 . | C5 . . . . . - .' },
    { w: 'triangle', v: 0.16, s: 'C3 . G3 . C3 . G3 . | G2 . D3 . G2 . D3 . | C3 . G3 . A2 . E3 . | G2 . D3 . G2 . B2 . | F2 . C3 . F2 . C3 . | C3 . G3 . A2 . E3 . | D3 . A3 . G2 . D3 . | C3 . G2 . C3 . . .' }] },
  gloam: { bpm: 160, ch: [
    { v: 0.05, s: 'D5 . F5 . G#5 . A5 . | D5 F5 G#5 A5 C6 . A5 . | C#5 . E5 . G5 . A#5 . | A5 . G5 . F5 . E5 . | D5 . D6 . C6 . A#5 . | A5 . G#5 . A5 . D6 . | C#6 . A5 . E5 . C#5 . | D5 . . . A4 . . .' },
    { w: 'triangle', v: 0.17, s: 'D2 D3 D2 D3 D2 D3 D2 D3 | A#1 A#2 A#1 A#2 A#1 A#2 A#1 A#2 | A1 A2 A1 A2 A1 A2 A1 A2 | A1 A2 C#2 C#3 E2 E3 A1 A2 | D2 D3 D2 D3 D2 D3 D2 D3 | A#1 A#2 A#1 A#2 G1 G2 G1 G2 | A1 A2 A1 A2 A1 A2 A1 A2 | D2 D3 A1 A2 D2 D3 A1 A2' }] },
  peak: { bpm: 96, ch: [
    { v: 0.05, s: 'E5 . . B4 E5 . F#5 . | G5 . . F#5 E5 . B4 . | C5 . . G5 . . E5 . | D5 . . . . . - . | E5 . . B4 E5 . G5 . | A5 . . G5 F#5 . E5 . | D#5 . F#5 . B5 . A5 . | G5 . F#5 . E5 . - .' },
    { w: 'triangle', v: 0.16, s: 'E2 . B2 . E3 . B2 . | E2 . B2 . E3 . B2 . | C2 . G2 . C3 . G2 . | D2 . A2 . D3 . A2 . | E2 . B2 . E3 . B2 . | A1 . E2 . A2 . E2 . | B1 . F#2 . B2 . F#2 . | E2 . B2 . E2 . . .' }] }
});

/* ---------- moves & items ---------- */
Object.assign(MV, {
  clamp: { n: 'Clamp', t: 'tide', p: 55, a: 95, pp: 25 },
  aircut: { n: 'Air Slice', t: 'gust', p: 55, a: 95, pp: 25 },
  sparkfang: { n: 'Spark Fang', t: 'spark', p: 55, a: 95, pp: 25 },
  coralspike: { n: 'Coral Spike', t: 'stone', p: 75, a: 90, pp: 15 },
  windwall: { n: 'Wind Wall', t: 'gust', p: 0, pp: 20, me: ['def', 1] }
});
Object.assign(IT, {
  grandtonic: { n: 'Grand Tonic', price: 320, d: 'A golden honey tonic. Restores 150 HP.', use: 'heal', amt: 150 },
  starlantern: { n: 'Star Lantern', price: 320, d: 'Holds a sliver of starlight. Wildlings find it very hard to resist.', use: 'catch', bonus: 2.4 }
});
ITEM_ORDER.splice(2, 0, 'starlantern'); ITEM_ORDER.splice(5, 0, 'grandtonic');

/* ---------- people ---------- */
Object.assign(LOOKS, {
  nerys: { h: '#3aa8b8', H: '#24788a', c: '#f2f4f8', C: '#b8c4d8', p: '#2f5a8a', sk: 'b' },
  tessa: { h: '#f08a2a', H: '#b85e18', c: '#e8c23a', C: '#b8922a', p: '#4a4a5a' },
  soren: { h: '#e8ecf2', H: '#a8b0c4', c: '#6a9ae0', C: '#4a70b8', p: '#3a4a6a', sk: 'c' },
  grunt: { h: '#3e2c58', H: '#251a3a', c: '#5a3f7a', C: '#3f2a5a', p: '#2a2238', sk: 'g' },
  mott: { h: '#7a2f5a', H: '#521c3c', c: '#7a3f6a', C: '#552a4a', p: '#2a2238', sk: 'b' },
  vesper: { h: '#dcd6ee', H: '#9a92b8', c: '#3a2458', C: '#24163a', p: '#24163a', sk: 'g' },
  fisher: { h: '#e8cf7a', H: '#b89a4a', c: '#4a8a6a', C: '#2f6a4a', p: '#3a4a6a', sk: 'b' },
  miner: { h: '#f2c443', H: '#c0901f', c: '#c87a3a', C: '#9a5424', p: '#4a4a5a' },
  sailor: { h: '#2a3a6a', H: '#1a2448', c: '#f4f4f8', C: '#c0c8d8', p: '#2a3a6a', sk: 'c' },
  worker: { h: '#8a4a2a', H: '#5e2e18', c: '#5a7a9a', C: '#3f5a78', p: '#3a3a4a', sk: 'b' }
});

/* ---------- new wildlings ---------- */
Object.assign(SPECIES, {
  fizzlet: { n: 'Fizzlet', t: 'spark', b: [40, 52, 38, 70], cr: 190, xp: 52, evo: [20, 'stormstoat'],
    learn: [[1, 'swipe'], [1, 'tailwag'], [4, 'static'], [8, 'dash'], [12, 'dazzle'], [15, 'sparkfang'], [19, 'zapbolt']],
    d: 'Its fur crackles when it is excited. Rub it the wrong way and your hair will stand on end for an hour.',
    draw(p) {
      const Y = '#f4cc48', C = '#fff4cf', N = '#3a3f6a', Z = '#ffe47a';
      p.f(Pg([[34, 34], [38, 24], [35, 24], [41, 13], [37, 13], [44, 3], [46, 15], [42, 15], [45, 25], [41, 25], [38, 36]]), Z, { k: 2.5 });
      p.f(K(32, 38, 33, 44, 2.2, 2), Y); p.f(K(20, 38, 19, 44, 2.2, 2), Y);
      p.f(E(26, 35, 12, 7.5, -0.12), Y);
      p.f(E(24, 39, 8, 3.2, -0.1), C, { line: false });
      p.f(K(14, 38, 13, 44, 2.2, 2), Y); p.f(K(26, 40, 27, 45, 2.2, 2), Y);
      p.f(Pg([[8, 20], [10, 11], [13, 18], [16, 9], [18, 18], [22, 12], [21, 22]]), Z, { k: 2 });
      p.f(E(14, 26, 8.5, 7.5), Y);
      p.f(E(9, 30, 5, 3.2), C, { line: false });
      p.f(E(19, 19, 2.6, 3.4, 0.3), Y); p.f(E(19, 19.5, 1.2, 2, 0.3), '#f39a7a', { flat: true, line: false });
      p.eye(11, 25, { w: 3.8, h: 4.8, iris: '#3a3f6a' });
      p.dot(5.5, 28.5, '#2a1a10'); p.mouth(8.5, 31, 'smile');
      p.dot(15, 30, '#9fd8f2'); p.dot(16.5, 31.5, '#ffffff');
    } },
  stormstoat: { n: 'Stormstoat', t: 'spark', b: [68, 90, 60, 104], cr: 75, xp: 155,
    learn: [[1, 'swipe'], [1, 'static'], [8, 'dash'], [12, 'dazzle'], [15, 'sparkfang'], [19, 'zapbolt'], [24, 'howl'], [28, 'thunder']],
    d: 'It races ahead of thunderstorms, and its cloudy mane rumbles as it runs. Lightning never strikes it twice.',
    draw(p) {
      const Y = '#ecb828', C = '#fff1c4', N = '#33386a', Cl = '#dcd8ee', Z = '#ffe47a';
      p.f(Pg([[33, 28], [40, 18], [37, 17], [44, 6], [41, 6], [47, 0], [47, 9], [44, 9], [46, 18], [42, 19], [37, 31]]), Z, { k: 2.5 });
      p.f(Pg([[35, 33], [43, 28], [41, 26], [47, 22], [46, 29], [43, 30], [44, 34], [38, 36]]), Z, { k: 2 });
      p.f(K(33, 36, 36, 45, 2.6, 2.2), Y); p.f(K(21, 37, 20, 45, 2.6, 2.2), Y);
      p.f(E(28, 32, 12, 8, -0.22), Y);
      p.f(Pg([[25, 25], [29, 27.5], [31, 25], [35, 28], [37, 26.5], [37, 29], [34, 30.5], [31, 28.5], [28, 30.5], [25, 28]]), N, { flat: true, line: false });
      p.f(E(24, 37, 7, 3.6, -0.2), C, { line: false });
      p.f(K(16, 35, 13, 45, 2.6, 2.2), Y); p.f(K(28, 37, 29, 45, 2.6, 2.2), Y);
      p.f(U(E(18, 28, 5.5, 4.5), E(22, 24, 5.5, 5), E(22.5, 18, 5, 4.5), E(19, 13, 4.5, 4), E(14, 10.5, 4, 3.5)), Cl, { k: 2.4 });
      p.f(E(13, 20, 8, 7, -0.1), Y);
      p.f(E(7, 24, 5, 3.2), C, { line: false });
      p.f(Pg([[14, 13], [17, 4], [20, 14]]), Y); p.f(Pg([[16, 12], [17, 7], [18.5, 12]]), '#f39a7a', { flat: true, line: false });
      p.eye(9.5, 18.5, { w: 4, h: 4.5, iris: '#33386a', look: 'angry' });
      p.dot(3.5, 22, '#2a1a10'); p.mouth(6.5, 25, 'fang');
      p.dot(14, 24, '#9fd8f2'); p.dot(15.5, 25.5, '#ffffff');
    } },
  shellsnap: { n: 'Shellsnap', t: 'tide', b: [46, 60, 72, 32], cr: 190, xp: 56, evo: [20, 'reefclaw'],
    learn: [[1, 'bump'], [1, 'shellup'], [5, 'bubble'], [9, 'dustkick'], [13, 'clamp'], [17, 'ripple'], [22, 'rockslam']],
    d: 'It trades up to a bigger shell whenever it grows. Beachcombers sometimes find it sleeping in their teacups.',
    draw(p) {
      const Sh = '#f2a37e', Sd = '#d4775a', Bl = '#4f9ce2', Bp = '#bfe2ff', Cl = '#3f84d0';
      p.f(E(31, 29, 13.5, 13, 0.2), Sh, { k: 3 });
      p.f(Pg([[28, 16], [41, 9], [38, 18]]), Sh);
      p.f((x, y) => { const dx = x - 32, dy = y - 29, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx); const s = (r - a * 2.2 + 40) % 7; return r < 12 && s < 1.4; }, Sd, { flat: true, line: false });
      p.f(K(13, 40, 11, 45, 1.6), Bl); p.f(K(18, 41, 18, 45.5, 1.6), Bl); p.f(K(23, 41, 24, 45.5, 1.6), Bl);
      p.f(E(18, 33, 8, 7.5), Bl);
      p.f(E(15, 37, 5, 3), Bp, { line: false });
      p.f(K(15, 26, 13, 17, 1.2), Bl); p.f(K(20, 26, 21, 17, 1.2), Bl);
      p.f(E(13, 16, 3.2, 3.2), '#ffffff', { line: false }); p.f(E(21, 16, 3.2, 3.2), '#ffffff', { line: false });
      p.f(Df(E(7, 37, 6.5, 5.5, -0.3), Pg([[0, 33], [6, 36], [0, 38]])), Cl);
      p.eye(12.5, 16, { w: 3, h: 3.6, iris: '#24386a' }); p.eye(20.5, 16, { w: 3, h: 3.6, iris: '#24386a' });
      p.mouth(15, 32, 'smile'); p.blush(11, 30); p.blush(21, 30);
    } },
  reefclaw: { n: 'Reefclaw', t: 'tide', b: [72, 96, 98, 46], cr: 60, xp: 160,
    learn: [[1, 'bump'], [1, 'shellup'], [5, 'bubble'], [9, 'dustkick'], [13, 'clamp'], [17, 'ripple'], [22, 'rockslam'], [26, 'coralspike'], [32, 'torrent']],
    d: 'A living reef grows on its back. Tiny fish shelter in the coral, and it guards them fiercely.',
    draw(p) {
      const Bl = '#3a74c4', Bp = '#a8d2f4', Co = '#ff7e9a', Cy = '#ffd2a0', Cl = '#2f62b0';
      p.f(K(30, 22, 31, 8, 1.8), Co); p.f(K(31, 14, 37, 9, 1.4), Co); p.f(K(36, 22, 41, 12, 1.8), Co); p.f(K(39, 16, 45, 15, 1.3), Co);
      p.f(K(24, 22, 22, 12, 1.6), Cy); p.f(K(22, 15, 18, 11, 1.2), Cy);
      for (const [a, b, c, d] of [[34, 36, 40, 45], [30, 38, 34, 46], [37, 34, 45, 42]]) p.f(K(a, b, c, d, 1.6, 1.2), Bl);
      p.f(E(27, 30, 16, 10, 0.05), Bl, { k: 3 });
      p.f(E(25, 35, 12, 4), Bp, { line: false });
      p.f(K(14, 23, 12, 15, 1.3), Bl); p.f(K(19, 22, 19, 14, 1.3), Bl);
      p.f(E(11.5, 13.5, 3, 3), '#ffffff', { line: false }); p.f(E(19, 12.5, 3, 3), '#ffffff', { line: false });
      for (const [a, b, c, d] of [[16, 37, 12, 45], [21, 38, 19, 46]]) p.f(K(a, b, c, d, 1.6, 1.2), Bl);
      p.f(K(16, 32, 9, 30, 2.6), Bl);
      p.f(E(6, 24, 6.5, 4.2, -0.35), Cl, { k: 2.5 }); p.f(E(7, 32, 5.5, 3.2, 0.25), Cl, { k: 2 });
      p.eye(11, 13.5, { w: 3, h: 3.6, iris: '#24386a', look: 'angry' }); p.eye(18.5, 12.5, { w: 3, h: 3.6, iris: '#24386a', look: 'angry' });
      p.mouth(15, 25, 'fang');
    } },
  kitefin: { n: 'Kitefin', t: 'gust', t2: 'tide', b: [42, 50, 40, 74], cr: 190, xp: 54, evo: [22, 'skyray'],
    learn: [[1, 'peck'], [1, 'tailwag'], [4, 'bubble'], [8, 'dash'], [12, 'gale'], [16, 'aircut'], [18, 'ripple'], [20, 'windwall']],
    d: 'It leaps from the waves and glides on sea breezes, sometimes for hours. Kids fly them like living kites.',
    draw(p) {
      const B = '#6cc0ee', Wh = '#f4fbff', F = '#f2865a', Fd = '#ffb48a';
      p.f(Pg([[30, 25], [44, 15], [40, 26], [45, 37], [30, 29]]), F, { k: 2.5 });
      p.f(Pg([[18, 21], [27, 5], [36, 4], [30, 22]]), F, { k: 2.5 });
      p.f(Pg([[19, 30], [28, 44], [33, 40], [29, 29]]), F, { k: 2.5 });
      p.f(E(22, 26, 12, 8, -0.05), B, { k: 3 });
      p.f(E(20, 30, 9, 3.6), Wh, { line: false });
      p.f(Pg([[22, 20], [29, 11], [32, 12], [28, 21]]), Fd, { flat: true, line: false });
      p.eye(14, 24, { w: 4.6, h: 5.4, iris: '#24386a' });
      p.mouth(8.5, 28.5, 'open'); p.blush(16, 29.5);
      p.f(E(24, 26, 1.2, 2.2), '#4a9ad0', { flat: true, line: false }); p.f(E(27, 26, 1.2, 2.2), '#4a9ad0', { flat: true, line: false });
    } },
  skyray: { n: 'Skyray', t: 'gust', t2: 'tide', b: [76, 84, 72, 106], cr: 60, xp: 165,
    learn: [[1, 'peck'], [1, 'tailwag'], [8, 'dash'], [12, 'gale'], [16, 'aircut'], [20, 'windwall'], [26, 'skydive'], [30, 'torrent']],
    d: 'It soars so high that it is mistaken for a cloud. When it swoops low, the wind it trails can carry a ship home.',
    draw(p) {
      const B = '#4a7ad0', Bd = '#3a5fae', Wh = '#eef6ff', Cl = '#ffffff', G = '#ffd27a';
      p.f(Pg([[30, 30], [40, 34], [47, 41], [44, 42], [36, 37], [29, 33]]), Bd);
      p.f(Pg([[8, 26], [22, 16], [33, 3], [38, 6], [36, 18], [34, 27], [44, 30], [34, 34], [22, 35], [12, 33]]), B, { k: 3 });
      p.f(Pg([[18, 34], [26, 34], [24, 43], [20, 44]]), B);
      p.f(E(20, 30, 9, 4), Wh, { line: false });
      p.f(Pg([[26, 15], [33, 7], [35, 9], [30, 17]]), Cl, { flat: true, line: false }); p.f(Pg([[28, 22], [36, 19], [37, 22], [30, 25]]), Cl, { flat: true, line: false });
      p.f(K(10, 24, 4, 18, 1.8, 1.2), Bd); p.f(K(10, 30, 4, 35, 1.8, 1.2), Bd);
      p.f(E(13, 27, 7, 5.5), B);
      p.eye(11.5, 25.5, { w: 4, h: 4.8, iris: '#24386a' });
      p.mouth(8, 30, 'smile'); p.dot(30, 28, G, 1); p.dot(36, 29, G);
    } }
});
DEX.push('fizzlet', 'stormstoat', 'shellsnap', 'reefclaw', 'kitefin', 'skyray');

/* ---------- map helpers ---------- */
function paint(w, h, base, ops, bld = []) {
  const g = Array.from({ length: h }, () => Array(w).fill(base));
  const put = (ch, x, y, ww = 1, hh = 1) => { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { const X = x + i, Y = y + j; if (Y >= 0 && Y < h && X >= 0 && X < w) g[Y][X] = ch; } };
  for (const o of ops) put(...o);
  for (const b of bld) put('B', b.x, b.y, b.w, b.h);
  return g.map(r => r.join(''));
}
function spawn(def) { const e = ent(Object.assign({}, def, { def, ox: def.x, oy: def.y })); World.npcs.push(e); return e; }
const rowTriggers = (xs, y, fn) => xs.map(x => ({ x, y, run: fn }));
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
async function vanish(...ids) { await fade(1, 220); ids.forEach(hide); await wait(120); await fade(0, 220); }
const innOf = (town, to, dx, dy, extra = [], book = 'Guest book: "Slept like a log. The Shellsnaps on the beach woke me up at dawn, though!"') => ({
  name: town + ' Inn', indoor: true, wall: 'inn', music: 'town',
  rows: ['WWWWWWWWWWWW', 'VwVVhVVkkVLV', '............', '..CCCC....p.', '............', '.tt.....tt..', '.tt..rr.tt..', '.....mm.....'],
  exit: { to, x: dx, y: dy + 1, dir: 'down' },
  signs: { '4,1': 'A great stone hearth. Its warmth seeps right into your bones.', '7,1': book, '8,1': book },
  use: { '10,1': () => storage() },
  npcs: [{ id: 'keeper', look: 'inn', x: 4, y: 2, dir: 'down', talk: () => innHeal() }].concat(extra)
});
const shopOf = (town, to, dx, dy, extra = []) => ({
  name: town + ' Shop', indoor: true, wall: 'paper', music: 'town',
  rows: ['WWWWWWWWWW', 'VgggVwVggV', '..........', '.CCC......', '..........', '.....gg.p.', '..........', '....m.....'],
  exit: { to, x: dx, y: dy + 1, dir: 'down' },
  signs: { '1,1': 'Shelves of neatly stacked Lanterns.', '2,1': 'Jars of Berry Tonic glow pink.', '3,1': 'Bundles of dried Spirit Leaves.', '7,1': 'Lantern wicks, oil and spare glass.', '8,1': 'Lantern wicks, oil and spare glass.' },
  npcs: [{ id: 'clerk', look: 'clerk', x: 2, y: 2, dir: 'down', talk: () => shop() }].concat(extra)
});
const houseOf = (name, to, dx, dy, npcs, signs = {}) => ({
  name, indoor: true, wall: 'paper', music: 'town',
  rows: ['WWWWWWWWWW', 'VkkVwVVhVV', '..........', '.b...tt...', '.d...tt..p', '...rrrr...', '...rrrr...', '....m.....'],
  exit: { to, x: dx, y: dy + 1, dir: 'down' }, signs, npcs
});
const hallOf = (to, dx, dy, banner, bg, rows, npcs) => ({
  name: 'Trial Hall', indoor: true, wall: 'stone', music: 'town', bg, floor: 'x', banner,
  rows: ['WWWWWWWWWWWW', 'VnVVVVVVVVnV'].concat(rows, ['xxxxxmmxxxxx']),
  exit: { to, x: dx, y: dy + 1, dir: 'down' }, npcs
});

/* ---------- the maps ---------- */
const QUARRY_B = [];
Object.assign(MAPS, {
  quarry: {
    name: 'Quarry Pass', music: 'route', border: '^', ground: ';', bg: 'quarry', rate: 0.12,
    enc: [['pebblin', 30, 10, 13], ['nibbit', 18, 10, 12], ['breezle', 18, 10, 12], ['fizzlet', 18, 11, 13], ['mossnail', 16, 11, 13]],
    rows: paint(20, 28, ';', [
      ['^', 0, 0, 2, 28], ['^', 18, 0, 2, 28], ['^', 0, 0, 20, 2], ['^', 0, 26, 20, 2],
      ['^', 2, 7, 2, 2], ['^', 16, 7, 2, 2], ['^', 2, 18, 1, 2], ['^', 15, 15, 3, 1],
      ['"', 2, 3, 4, 2], ['"', 13, 2, 4, 2], ['"', 2, 9, 4, 2], ['"', 13, 9, 4, 2], ['"', 2, 15, 4, 2], ['"', 13, 17, 3, 2], ['"', 3, 21, 4, 2],
      ['_', 2, 13, 7, 1], ['_', 11, 13, 7, 1],
      ['o', 6, 3], ['o', 17, 3], ['o', 7, 10], ['o', 4, 12], ['o', 6, 16], ['o', 5, 19], ['o', 15, 20],
      ['=', 9, 0, 2, 28],
      ['l', 11, 4], ['l', 8, 10], ['l', 11, 15], ['l', 11, 20], ['S', 8, 24]]),
    lit: () => fl('g_quarry'),
    warps: [{ x: 9, y: 27, to: 'fernwick', tx: 11, ty: 1, dir: 'down' }, { x: 10, y: 27, to: 'fernwick', tx: 12, ty: 1, dir: 'down' },
      { x: 9, y: 0, to: 'rillmouth', tx: 10, ty: 18, dir: 'up' }, { x: 10, y: 0, to: 'rillmouth', tx: 11, ty: 18, dir: 'up' }],
    signs: { '8,24': 'QUARRY PASS|North: Rillmouth|South: Fernwick' },
    items: [{ x: 3, y: 2, item: 'sunlantern', n: 2, flag: 'i_q1' }, { x: 16, y: 5, item: 'bigtonic', n: 1, flag: 'i_q2' }, { x: 2, y: 24, item: 'spring', n: 1, flag: 'i_q3' }],
    triggers: rowTriggers(range(2, 17), 22, () => quarryGrunts()),
    npcs: [
      { id: 'qg1', look: 'grunt', x: 12, y: 20, dir: 'left', cond: () => !fl('g_quarry') },
      { id: 'qg2', look: 'grunt', x: 13, y: 21, dir: 'left', cond: () => !fl('g_quarry') },
      { id: 'foreman', look: 'miner', x: 14, y: 24, dir: 'left', wander: true, talk: async () => say(fl('g_quarry') ? "FOREMAN: You chased off those hooded creeps? Ha! The lamps are shining again.|Rillmouth is straight north. Smell that sea air?" : "FOREMAN: We just finished clearing the rockslide, and now hooded folks are messing with the lamps up ahead.|Careful, kid.") },
      { id: 'hollis', look: 'miner', x: 8, y: 7, dir: 'right', tamer: { name: 'Miner Hollis', team: [['pebblin', 12], ['rivetoad', 13]], sight: 3, flag: 't_hollis', intro: "HOLLIS: Dig deep, kid! Let's see what you're made of!", lose: "HOLLIS: Ha! You struck gold!", after: "HOLLIS: Rillmouth's Keeper uses TIDE wildlings. My Pebblins hate the stuff." } },
      { id: 'bea', look: 'hiker', x: 13, y: 12, dir: 'left', tamer: { name: 'Hiker Bea', team: [['breezle', 12], ['pebblin', 13]], sight: 3, flag: 't_bea', intro: "BEA: Halfway up the pass! Perfect spot for a battle break!", lose: "BEA: Phew! I need a water break.", after: "BEA: You can hop down ledges to get back south quicker." } },
      { id: 'dov', look: 'miner', x: 8, y: 17, dir: 'right', tamer: { name: 'Miner Dov', team: [['coalbug', 12], ['fizzlet', 13]], sight: 3, flag: 't_dov', intro: "DOV: The lamps went dark, so I'm battling in the gloom. Come on!", lose: "DOV: Outshone!", after: "DOV: Fizzlets love the static up here. Their fur crackles like a campfire." } }]
  },
  rillmouth: {
    name: 'Rillmouth', music: 'harbor', border: 'T', bg: 'shore',
    // open sea to the north, west and east; woods only on the land road south
    borderAt: (x, y) => x < 0 ? (y >= 19 ? '^' : y >= 17 ? 'T' : '~') : y >= 20 ? (x >= 21 ? '~' : '^') : '~',
    draw: (c, cx, cy) => drawHarbor(c, cx, cy), seenFromNext: true,
    rows: paint(24, 20, '.', [
      ['~', 0, 0, 24, 1], [':', 0, 1, 17, 1], ['~', 0, 0, 1, 17], [':', 1, 1, 1, 16], [':', 0, 17, 2, 2],
      ['^', 0, 19, 10, 1], ['^', 12, 19, 9, 1],
      [':', 17, 1, 1, 12], ['~', 18, 0, 6, 13], [':', 17, 13, 4, 6], ['~', 21, 13, 3, 2], ['~', 21, 16, 3, 4],
      ['=', 10, 2, 2, 18], ['=', 3, 7, 14, 1], ['=', 3, 15, 18, 1], ['=', 14, 14, 1, 1], ['+', 18, 5, 5, 1], ['+', 21, 15, 3, 1],
      ['S', 13, 8], ['S', 2, 15], ['S', 20, 14],
      ['H', 17, 1], ['J', 3, 1], ['J', 15, 1], ['J', 1, 8], ['J', 1, 13], ['J', 18, 17], ['J', 20, 18], ['o', 19, 13], ['o', 0, 18], ['o', 7, 1],
      ['*', 14, 2], ['*', 2, 17], ['*', 6, 18], ['*', 15, 17], [',', 5, 9], [',', 15, 8], [',', 12, 17], ['o', 16, 18]], [
      { x: 2, y: 3, w: 6, h: 4 }, { x: 12, y: 3, w: 5, h: 4 }, { x: 2, y: 10, w: 8, h: 5 }, { x: 12, y: 10, w: 5, h: 4 }]),
    buildings: [
      { x: 2, y: 3, w: 6, h: 4, kind: 'inn', roof: '#3a8ab0', door: [4, 6], to: ['rill_inn', 5, 7] },
      { x: 12, y: 3, w: 5, h: 4, kind: 'shop', roof: '#4a86d0', door: [14, 6], to: ['rill_shop', 4, 7] },
      { x: 2, y: 10, w: 8, h: 5, kind: 'hall', roof: '#2f7aa8', banner: '#2f7fc2', door: [5, 14], to: ['rill_hall', 5, 12] },
      { x: 12, y: 10, w: 5, h: 4, kind: 'boutique', roof: '#e0a040', aw: '#3f8fe0', tees: ['#2f4f8f', '#3f8fe0', '#f2c443'], door: [14, 13], to: ['tidewear', 4, 7] }],
    warps: [{ x: 10, y: 19, to: 'quarry', tx: 9, ty: 1, dir: 'down' }, { x: 11, y: 19, to: 'quarry', tx: 10, ty: 1, dir: 'down' }, { x: 23, y: 15, to: 'ridgeway', tx: 1, ty: 15, dir: 'right' }],
    signs: { '20,14': 'EAST: RIDGEWAY BRIDGE|SOUTH: QUARRY ROAD', '17,1': 'RILLMOUTH LIGHTHOUSE|Its lamp guides the fishing boats home.', '13,8': 'RILLMOUTH|Where the river meets the sea.', '2,15': 'RILLMOUTH TRIAL HALL|Keeper: Nerys|"The tide always returns."' },
    enter: () => rivalThree(),
    npcs: [
      { id: 'ned', look: 'sailor', x: 23, y: 15, dir: 'left', cond: () => !fl('nerys'), talk: async () => say("NED: Sorry, kid. The Ridgeway bridge is only open to tamers who hold the Ripple Crest.|Harbor rules! Keeper Nerys's hall is on the west side of town.") },
      { id: 'dock', look: 'fisher', x: 17, y: 6, dir: 'right', talk: async () => say("DOCKHAND: The lamps along the coast keep going dark, one by one.|Folks say hooded figures were seen near them. They call themselves the Gloam.") },
      { id: 'tam', look: 'kid', x: 6, y: 9, dir: 'down', wander: true, talk: async () => say("Kitefins leap out of the waves and glide for ages! I tried to catch one, but it flew right over my head.") },
      { id: 'nana', look: 'elder', x: 13, y: 17, dir: 'left', talk: async () => say("Keeper Nerys's wildlings are TIDE type, dear. SPARK and LEAF moves will soak them right up!") },
      { id: 'juno', look: 'juno', x: 7, y: 16, dir: 'up', cond: () => fl('nerys') && !fl('rival3'), talk: () => rivalThree(true) }]
  },
  rill_inn: innOf('Rillmouth', 'rillmouth', 4, 6, [{ id: 'sailor', look: 'sailor', x: 8, y: 4, dir: 'down', wander: true, talk: async () => say("No ships will sail until the coast lamps are lit again. A sailor without light is a sailor lost at sea.") }]),
  rill_shop: shopOf('Rillmouth', 'rillmouth', 14, 6, [{ id: 'cust', look: 'lass', x: 7, y: 3, dir: 'left', wander: true, talk: async () => say("Once you have the Ripple Crest, shops will sell you Grand Tonics. They heal a whole lot!") }]),
  rill_house: houseOf('Seaside House', 'rillmouth', 14, 13, [{ id: 'old', look: 'man', x: 7, y: 3, dir: 'left', talk: async () => say("Long ago, a Great Lantern on Beacon Peak lit the whole valley. They say every lantern's flame was first lit from it.|Some say the Great Lantern still burns up there, high above Galeholm.") }]),
  rill_hall: hallOf('rillmouth', 5, 14, '#2f7fc2', 'shore', ['xxxxxxxxxxxx', 'x~~~xxxx~~~x', 'x~~~xxxx~~~x', 'xxxxxxxxxxxx', 'xx~~~xx~~~xx', 'xx~~~xx~~~xx', 'xxxxxxxxxxxx', 'x~~~xxxx~~~x', 'xxxxxxxxxxxx', 'xxxxxxxxxxxx'], [
    { id: 'lia', look: 'lass', x: 4, y: 10, dir: 'right', tamer: { name: 'Swimmer Lia', team: [['gloop', 14], ['shellsnap', 14]], sight: 2, flag: 't_lia', intro: "LIA: Dive right in! The water's great!", lose: "LIA: I'm all washed up...", after: "LIA: Keeper Nerys's Reefclaw is as tough as coral. Hit it hard with LEAF or SPARK!" } },
    { id: 'bo', look: 'sailor', x: 7, y: 5, dir: 'left', tamer: { name: 'Sailor Bo', team: [['kitefin', 14], ['shellsnap', 15]], sight: 2, flag: 't_bo', intro: "BO: Ahoy! Ye'll have to sail past me first!", lose: "BO: Sunk, I am!", after: "BO: The Keeper's just ahead. Steady as she goes!" } },
    { id: 'nerys', look: 'nerys', x: 5, y: 2, dir: 'down', talk: () => talkNerys() }]),
  // RESERVED FOR CHAPTER 4: the hidden vale between Ridgeway, Whisperwood and Quarry Pass. Nothing leads in yet,
  // but it already sits in the world, so every neighbour sees the same land: the Ridgeway river running down
  // into Whisperwood's pond, and Rillmouth's sea inlet along Quarry Pass's east cliffs, ending at a hidden cove.
  secretvale: {
    name: '???', music: 'forest', border: 'T', bg: 'forest', place: ['ridgeway', -2, 20],
    rows: [
      '~~~~::::....~~~..........T', '~~~~~TTTTTTT~~~TTTTTTTTTTT', '~~~~~TTTTTTT~~~TTTTTTTTTTT', '~~~~~TTTTTTT~~~TTTTTTTTTTT',
      '~~~~:TTTTTTT~~~TTTTTTTTTTT', '~~~~:TTTTTTT~~~TTTTTTTTTTT', '~~~~::TTTTTT~~~TTTTTTTTTTT', '~~~~::TTTTTT~~~TTTTTTTTTTT',
      '~~~~::TTTTTT~~~TTTTTTTTTTT', '~~~~::TTTTTT~~~T........TT', '~~~~:::.,..T~~~T.,..*...TT', '~~~~::....T.~~~.\"\"\"\"..o.TT',
      '~~~~::..,...~~~~\"\"\"\"....TT', '::::::.....T.~~~..\"\".*..TT', 'TTT:::.o...T.~~~........TT', 'TTTT....,..TT~~~.,..\"\"..TT',
      'TTTTT.....TTT~~~T......TTT', 'TTTTTT..TTTTT~~~TT....TTTT', 'TTTTTTTTTTTTT~~~TTT..TTTTT'].concat(Array(7).fill('TTTTTTTTTTTTT~~~TTTTTTTTTT'))
  },
  ridgeway: {
    name: 'Ridgeway', music: 'route', border: 'T', bg: 'field', rate: 0.12,
    // the west side is Rillmouth's coast: the harbor bridge comes in over the sea onto a palm beach
    borderAt: (x, y) => x < 3 || (x >= 10 && x <= 12 && (y < 0 || y >= 22)) ? '~' : 'T',
    enc: [['fizzlet', 22, 14, 17], ['shellsnap', 18, 14, 17], ['kitefin', 18, 15, 17], ['glimmoth', 14, 15, 17], ['breezle', 14, 15, 17], ['gloop', 14, 15, 17]],
    rows: paint(24, 22, '.', [
      ['T', 23, 0, 1, 22], ['T', 3, 0, 21, 1], ['T', 3, 21, 21, 1],
      ['~', 0, 0, 3, 22], [':', 2, 1, 2, 20], [':', 4, 1, 1, 3], [':', 4, 8, 1, 3], [':', 4, 17, 1, 4], [':', 5, 20, 1, 1],
      ['~', 10, 0, 3, 22], ['+', 0, 15, 2, 1], ['=', 2, 15, 8, 1], ['=', 3, 16, 7, 1], ['+', 10, 15, 3, 2], ['=', 13, 15, 6, 2], ['=', 17, 0, 2, 15],
      ['"', 5, 2, 3, 4], ['"', 5, 8, 3, 4], ['"', 14, 8, 3, 5], ['"', 19, 17, 3, 3], ['"', 6, 18, 3, 2], ['"', 14, 18, 3, 2],
      ['T', 7, 7, 2, 1], ['T', 20, 7, 2, 2], ['T', 14, 3, 2, 2], ['T', 19, 10, 3, 1], ['T', 7, 12, 2, 1],
      ['J', 3, 3], ['J', 2, 9], ['J', 3, 12], ['J', 2, 19], ['J', 4, 18],
      ['o', 8, 2], ['o', 15, 13], ['o', 3, 6], ['*', 5, 13], ['*', 21, 13], ['*', 13, 6], [',', 6, 17], [',', 16, 6], [',', 21, 3], ['S', 9, 14]]),
    warps: [{ x: 0, y: 15, to: 'rillmouth', tx: 22, ty: 15, dir: 'left' }, { x: 17, y: 0, to: 'coppervale', tx: 11, ty: 18, dir: 'up' }, { x: 18, y: 0, to: 'coppervale', tx: 12, ty: 18, dir: 'up' }],
    signs: { '9,14': 'RIDGEWAY|West: Rillmouth|North: Coppervale' },
    items: [{ x: 6, y: 3, item: 'bigtonic', n: 1, flag: 'i_rw1' }, { x: 21, y: 19, item: 'sunlantern', n: 3, flag: 'i_rw2' }, { x: 13, y: 2, item: 'leaf', n: 1, flag: 'i_rw3' }],
    npcs: [
      { id: 'cole', look: 'fisher', x: 7, y: 14, dir: 'down', tamer: { name: 'Fisher Cole', team: [['shellsnap', 16], ['kitefin', 17]], sight: 2, flag: 't_cole', intro: "COLE: You scared off a big one! Now you owe me a battle!", lose: "COLE: The one that got away... again.", after: "COLE: Shellsnaps hide under the bridge. Kitefins jump right over it!" } },
      { id: 'rocco', look: 'kid2', x: 20, y: 12, dir: 'left', tamer: { name: 'Camper Rocco', team: [['fizzlet', 17], ['nibbit', 17]], sight: 3, flag: 't_rocco', intro: "ROCCO: My Fizzlet's been storing static all day. Zap time!", lose: "ROCCO: We fizzled out...", after: "ROCCO: Coppervale's lamps went dark too. Spooky." } },
      { id: 'tilly', look: 'girl', x: 15, y: 5, dir: 'right', tamer: { name: 'Lass Tilly', team: [['breezle', 17], ['fizzlet', 18]], sight: 3, flag: 't_tilly', intro: "TILLY: Wait! Battle me before you go up to town!", lose: "TILLY: Aww, you're good!", after: "TILLY: Coppervale makes all the lanterns in the region. They have a huge factory!" } },
      { id: 'rg', look: 'grunt', x: 20, y: 2, dir: 'left', cond: () => !fl('t_rg'), tamer: { name: 'Gloam Snuffer', team: [['coalbug', 17], ['gloop', 18]], sight: 3, flag: 't_rg', music: 'gloam', reward: 600, intro: "GRUNT: Halt! Coppervale is Gloam business today. Turn around!", lose: "GRUNT: Ugh! The Captain's gonna snuff me out...", then: async () => { await say("GRUNT: Fine, go on up! Captain Mott's got the whole Lantern Works locked down. You'll see!"); await vanish('rg'); } } }]
  },
  coppervale: {
    name: 'Coppervale', music: 'town', border: 'T', bg: 'field',
    rows: paint(36, 20, '.', [
      ['T', 0, 0, 2, 20], ['T', 34, 0, 2, 20], ['T', 0, 0, 36, 1], ['T', 0, 19, 36, 1],
      ['=', 11, 0, 2, 20], ['=', 3, 7, 30, 1], ['=', 3, 14, 30, 1], ['=', 27, 8, 2, 6],
      ['l', 10, 8], ['l', 13, 8], ['l', 10, 15], ['l', 13, 15], ['l', 2, 7], ['l', 21, 13], ['l', 26, 8], ['l', 29, 8], ['l', 26, 15], ['l', 29, 15],
      ['#', 3, 17, 6, 1], ['#', 15, 17, 6, 1], ['#', 22, 17, 5, 1], ['#', 29, 17, 5, 1], ['o', 9, 17], ['o', 20, 9], ['o', 3, 9], ['*', 2, 16], ['*', 21, 16], [',', 7, 9], [',', 16, 9], [',', 19, 1], ['S', 14, 16],
      ['~', 23, 10, 2, 2], ['*', 22, 10], ['*', 25, 11], ['*', 22, 12], ['*', 33, 16], ['*', 23, 16], [',', 24, 13], [',', 32, 8], ['S', 22, 6],
      ['^', 2, 0, 9, 1], ['^', 13, 0, 9, 1], ['~', 3, 16, 6, 3], ['~', 4, 19, 3, 1], ['S', 9, 16]], [
      { x: 3, y: 2, w: 8, h: 5 }, { x: 14, y: 2, w: 6, h: 5 }, { x: 3, y: 10, w: 6, h: 4 }, { x: 14, y: 10, w: 5, h: 4 }, { x: 23, y: 1, w: 11, h: 6 }, { x: 29, y: 9, w: 5, h: 4 }]),
    buildings: [
      { x: 3, y: 2, w: 8, h: 5, kind: 'hall', label: 'WORKS', lc: '#a8643a', roof: '#8a5a3a', banner: '#c8783a', door: [6, 6], to: ['works', 6, 11] },
      { x: 14, y: 2, w: 6, h: 5, kind: 'hall', roof: '#c89a2a', banner: '#e2a21f', door: [16, 6], to: ['copper_hall', 5, 12] },
      { x: 3, y: 10, w: 6, h: 4, kind: 'inn', roof: '#c8683a', door: [5, 13], to: ['copper_inn', 5, 7] },
      { x: 14, y: 10, w: 5, h: 4, kind: 'shop', roof: '#4a86d0', door: [16, 13], to: ['copper_shop', 4, 7] },
      { x: 23, y: 1, w: 11, h: 6, kind: 'store', roof: '#5a4a6a', aw: '#c8783a', tees: ['#c8783a', '#3f7f4a', '#34303e', '#4f9ae0', '#f08ab4'], door: [28, 6], to: ['outfitters', 7, 11] },
      { x: 29, y: 9, w: 5, h: 4, kind: 'house', roof: '#7a8aa8', door: [31, 12], locked: "COPPERVALE APARTMENTS. A note on the door: 'Gone to the Works. Back at the night bell!'" }],
    lit: () => fl('works'), dim: () => !fl('works'),
    warps: [{ x: 11, y: 19, to: 'ridgeway', tx: 17, ty: 1, dir: 'down' }, { x: 12, y: 19, to: 'ridgeway', tx: 18, ty: 1, dir: 'down' }, { x: 11, y: 0, to: 'skyreach', tx: 9, ty: 26, dir: 'up' }, { x: 12, y: 0, to: 'skyreach', tx: 10, ty: 26, dir: 'up' }],
    signs: { '9,16': 'COPPER SPRING|The spring that feeds the Ridgeway river, all the way down to the sea.|Anglers welcome!', '14,16': 'COPPERVALE CITY|Every lantern starts here.|Home of the Lantern Works and Coppervale Outfitters.', '22,6': 'COPPERVALE OUTFITTERS|The biggest clothes store in the valley! Four floors of style. (Well, one floor. But it is VERY big.)' },
    enter: () => coppervaleIntro(),
    npcs: [
      { id: 'juno', look: 'juno', x: 7, y: 7, dir: 'left', cond: () => fl('cv_intro') && !fl('works'), talk: async () => say("JUNO: The Works is right here. Captain Mott and his goons are inside with Keeper Tessa.|You go in first. I'll watch your back!") },
      { id: 'w1', look: 'worker', x: 11, y: 1, dir: 'down', cond: () => !fl('tessa'), talk: async () => say("WORKER: Skyreach Trail is closed! Too many wild wildlings up there for tamers without the Flicker Crest.") },
      { id: 'w2', look: 'miner', x: 12, y: 1, dir: 'down', cond: () => !fl('tessa'), talk: async () => say("WORKER: Keeper Tessa's orders. Earn her crest and we'll let you through.") },
      { id: 'smith', look: 'worker', x: 18, y: 8, dir: 'left', wander: true, talk: async () => say(fl('works') ? "Look at those lamps shine! Coppervale feels like home again." : "The Gloam marched into the Works and switched off every lantern core. Without the Works, no new lanterns!") },
      { id: 'fan', look: 'shop2', x: 25, y: 9, dir: 'down', wander: true, talk: async () => say("The Outfitters sells every color you can think of. But the little boutiques in other towns have clothes you can't get here!") },
      { id: 'kidc', look: 'kid', x: 33, y: 13, dir: 'left', talk: async () => say("I made a wish at the fountain. I wished for Works Goggles!") },
      { id: 'girl', look: 'girl', x: 7, y: 15, dir: 'down', talk: async () => say(fl('works') ? "Keeper Tessa's back at her hall! Her SPARK wildlings are faster than lightning." : "It's so dark... My Fizzlet's static is the only light we have left.") }]
  },
  works: {
    name: 'Lantern Works', indoor: true, wall: 'stone', floor: 'x', music: 'gloam', bg: 'works',
    rows: ['WWWWWWWWWWWWWW', 'VkVVVVVVVVVVkV', 'xxxxxxZZxxxxxx', 'xMMxxxxxxxxMMx', 'xxxxxxxxxxxxxx', 'xxxMMxxxxMMxxx', 'xxxxxxxxxxxxxx', 'xMMxxxxxxxxMMx', 'xxxxxxxxxxxxxx', 'xxxMMxxxxMMxxx', 'xxxxxxxxxxxxxx', 'xxxxxxmmxxxxxx'],
    exit: { to: 'coppervale', x: 6, y: 7, dir: 'down' },
    lit: () => fl('works'),
    signs: { '1,1': 'Blueprints for a lantern the size of a house. It is labeled "THE GREAT LANTERN, BEACON PEAK".', '12,1': 'A work log: "Day 3. Cores still dark. Hooded crew refuses to leave." The writing gets shakier toward the end.' },
    enter: async () => { if (fl('works') || fl('works_in')) return; setf('works_in'); await say("JUNO: Whoa... they've hooked the lantern cores up to some kind of siphon!|{P}, you take the middle. I'll make sure none of them sneak out!"); },
    triggers: rowTriggers(range(5, 8), 4, () => worksMott()),
    npcs: [
      { id: 'wg1', look: 'grunt', x: 4, y: 8, dir: 'right', cond: () => !fl('works'), tamer: { name: 'Gloam Snuffer', team: [['glimmoth', 18], ['coalbug', 19]], sight: 3, flag: 't_wg1', music: 'gloam', reward: 600, intro: "GRUNT: Intruder! Nobody gets near the cores!", lose: "GRUNT: My light... dimmed...", after: "GRUNT: The Captain will deal with you." } },
      { id: 'wg2', look: 'grunt', x: 9, y: 6, dir: 'left', cond: () => !fl('works'), tamer: { name: 'Gloam Snuffer', team: [['gloop', 19], ['fizzlet', 19]], sight: 3, flag: 't_wg2', music: 'gloam', reward: 600, intro: "GRUNT: You're the brat from the pass! This time I'll snuff you out!", lose: "GRUNT: Not again!", after: "GRUNT: Hmph. Go on then. The Captain's waiting." } },
      { id: 'mott', look: 'mott', x: 7, y: 3, dir: 'down', cond: () => !fl('works'), talk: () => worksMott() },
      { id: 'tessa', look: 'tessa', x: 9, y: 2, dir: 'left', cond: () => !fl('works'), talk: async () => say("TESSA: Mmph! (She's tied to the railing!)") },
      { id: 'juno', look: 'juno', x: 8, y: 10, dir: 'up', cond: () => !fl('works'), talk: async () => say("JUNO: Go get 'em, {P}! Nobody's slipping past me.") }]
  },
  copper_inn: innOf('Coppervale', 'coppervale', 5, 13, [{ id: 'miner', look: 'miner', x: 8, y: 4, dir: 'down', wander: true, talk: async () => say("A lantern's glow comes from the wildling bond, they say. That's why the Gloam can't make their own. They have to steal it.") }], 'Guest book: "Visited the Lantern Works. Got a free wick!"'),
  copper_shop: shopOf('Coppervale', 'coppervale', 16, 13, [{ id: 'cust', look: 'worker', x: 7, y: 3, dir: 'left', wander: true, talk: async () => say("With the Flicker Crest, the clerk sells Star Lanterns. They hold a sliver of real starlight!") }]),
  copper_hall: hallOf('coppervale', 16, 6, '#e2a21f', 'works', ['xxxxxxxxxxxx', 'xMxxxxxxxxMx', 'xxxxxxxxxxxx', 'xxxMxxxxMxxx', 'xxxxxxxxxxxx', 'xMxxxxxxxxMx', 'xxxxxxxxxxxx', 'xxxMxxxxMxxx', 'xxxxxxxxxxxx', 'xMxxxxxxxxMx'], [
    { id: 'pell', look: 'worker', x: 4, y: 8, dir: 'right', tamer: { name: 'Engineer Pell', team: [['fizzlet', 18], ['glimmoth', 19]], sight: 2, flag: 't_pell', intro: "PELL: Watch your step. These coils carry quite a charge!", lose: "PELL: Short-circuited!", after: "PELL: STONE wildlings shrug off SPARK moves. Just saying." } },
    { id: 'ada', look: 'lass', x: 7, y: 4, dir: 'left', tamer: { name: 'Engineer Ada', team: [['coalbug', 19], ['fizzlet', 19]], sight: 2, flag: 't_ada', intro: "ADA: The Keeper's busy rewiring. You'll have to battle me!", lose: "ADA: Okay, okay! You're wired right.", after: "ADA: Keeper Tessa's Stormstoat is the fastest wildling in Coppervale." } },
    { id: 'tessa', look: 'tessa', x: 5, y: 2, dir: 'down', cond: () => fl('works'), talk: () => talkTessa() },
    { id: 'aide', look: 'worker', x: 5, y: 3, dir: 'down', cond: () => !fl('works'), talk: async () => say("AIDE: Keeper Tessa went to the Lantern Works to stop the Gloam. She never came back!|Please, help her!") }]),
  skyreach: {
    name: 'Skyreach Trail', music: 'peak', border: '^', bg: 'peak', rate: 0.12,
    enc: [['kitefin', 22, 19, 22], ['pebblin', 16, 19, 21], ['fizzlet', 16, 19, 22], ['glimmoth', 12, 20, 22], ['breezle', 14, 20, 22], ['granitusk', 10, 21, 23], ['skyray', 6, 22, 23]],
    rows: paint(20, 28, '.', [
      ['^', 0, 0, 2, 28], ['^', 18, 0, 2, 28], ['^', 0, 0, 20, 1], ['^', 0, 27, 20, 1],
      ['^', 2, 6, 11, 1], ['^', 7, 14, 11, 1], ['^', 2, 22, 6, 1], ['^', 12, 22, 6, 1],
      ['"', 2, 1, 5, 3], ['"', 13, 1, 4, 2], ['"', 2, 7, 6, 4], ['"', 9, 8, 4, 3], ['"', 16, 8, 2, 4], ['"', 7, 15, 6, 4], ['"', 13, 16, 4, 4], ['"', 2, 23, 5, 3], ['"', 13, 23, 4, 3],
      ['=', 9, 0, 2, 6], ['=', 9, 4, 7, 2], ['=', 14, 4, 2, 10], ['=', 4, 12, 12, 2], ['=', 4, 12, 2, 10], ['=', 4, 20, 7, 2], ['=', 9, 20, 2, 8],
      ['o', 7, 2], ['o', 12, 9], ['o', 2, 15], ['o', 15, 21], ['o', 7, 25], ['*', 16, 2], ['*', 6, 17], [',', 3, 19], ['S', 11, 25]]),
    warps: [{ x: 9, y: 27, to: 'coppervale', tx: 11, ty: 1, dir: 'down' }, { x: 10, y: 27, to: 'coppervale', tx: 12, ty: 1, dir: 'down' }, { x: 9, y: 0, to: 'galeholm', tx: 11, ty: 18, dir: 'up' }, { x: 10, y: 0, to: 'galeholm', tx: 12, ty: 18, dir: 'up' }],
    signs: { '11,25': 'SKYREACH TRAIL|North: Galeholm|Mind the wind!' },
    items: [{ x: 3, y: 2, item: 'leaf', n: 1, flag: 'i_sk1' }, { x: 17, y: 9, item: 'bigtonic', n: 2, flag: 'i_sk2' }, { x: 2, y: 25, item: 'sunlantern', n: 3, flag: 'i_sk3' }, { x: 16, y: 25, item: 'spring', n: 1, flag: 'i_sk4' }],
    triggers: rowTriggers([9, 10], 3, () => rivalFour()),
    npcs: [
      { id: 'ruth', look: 'hiker', x: 8, y: 5, dir: 'right', tamer: { name: 'Hiker Ruth', team: [['pebblin', 21], ['granitusk', 22]], sight: 3, flag: 't_ruth', intro: "RUTH: Almost to the top! One more battle for the road!", lose: "RUTH: Whew, I'm winded.", after: "RUTH: Galeholm's right up ahead. Windiest town you'll ever see." } },
      { id: 'wes', look: 'bug', x: 13, y: 10, dir: 'right', tamer: { name: 'Birdwatcher Wes', team: [['kitefin', 21], ['galecrest', 22]], sight: 2, flag: 't_wes', intro: "WES: Shh! I'm watching for Skyrays... Oh, a battle? Sure!", lose: "WES: You flew right past me!", after: "WES: Skyrays glide so high they look like clouds. They're very rare around here." } },
      { id: 'mina', look: 'lass', x: 6, y: 16, dir: 'left', tamer: { name: 'Lass Mina', team: [['fizzlet', 21], ['bloomshell', 21]], sight: 2, flag: 't_mina', intro: "MINA: The view up here is amazing, but battling is better!", lose: "MINA: Oh! What a view... of my defeat.", after: "MINA: I saw hooded people marching up the trail last night. Creepy!" } },
      { id: 'sg', look: 'grunt', x: 11, y: 21, dir: 'left', cond: () => !fl('t_sg'), tamer: { name: 'Gloam Snuffer', team: [['coalbug', 21], ['deluglop', 22]], sight: 3, flag: 't_sg', music: 'gloam', reward: 700, intro: "GRUNT: You again?! The Boss said no one follows us to the peak!", lose: "GRUNT: The Boss is gonna be so mad...", then: async () => { await say("GRUNT: Doesn't matter. Once the Boss reaches the Great Lantern, all your little lights go out!"); await vanish('sg'); } } },
      { id: 'juno', look: 'juno', x: 12, y: 2, dir: 'left', cond: () => fl('tessa') && !fl('rival4'), talk: () => rivalFour(true) }]
  },
  galeholm: {
    name: 'Galeholm', music: 'harbor', border: 'T', bg: 'peak',
    rows: paint(24, 20, '.', [
      ['T', 0, 0, 2, 20], ['T', 22, 0, 2, 20], ['T', 0, 0, 24, 1], ['T', 0, 19, 24, 1],
      ['=', 11, 0, 2, 20], ['=', 3, 7, 18, 1], ['=', 3, 14, 18, 1], ['=', 17, 6, 1, 1],
      ['#', 2, 16, 8, 1], ['#', 14, 16, 8, 1], ['*', 3, 17], ['*', 5, 18], ['*', 8, 17], ['*', 15, 18], ['*', 18, 17], ['*', 20, 18], ['*', 13, 2], ['*', 20, 9],
      [',', 2, 9], [',', 9, 9], [',', 20, 1], ['o', 9, 1], ['S', 10, 16], ['l', 10, 1], ['l', 13, 1],
      ['^', 2, 19, 9, 1], ['^', 13, 19, 9, 1], ['^', 5, 0, 6, 1], ['^', 13, 0, 6, 1]], [
      { x: 5, y: 2, w: 6, h: 5 }, { x: 15, y: 2, w: 5, h: 4 }, { x: 3, y: 10, w: 6, h: 4 }, { x: 15, y: 10, w: 5, h: 4 }]),
    buildings: [
      { x: 5, y: 2, w: 6, h: 5, kind: 'hall', roof: '#5a7ad0', banner: '#7f9fe0', door: [7, 6], to: ['gale_hall', 5, 12] },
      { x: 15, y: 2, w: 5, h: 4, kind: 'boutique', roof: '#8ab8e0', aw: '#e2603a', tees: ['#e2603a', '#9a96a8', '#d8a02a'], door: [17, 5], to: ['summit_gear', 4, 7] },
      { x: 3, y: 10, w: 6, h: 4, kind: 'inn', roof: '#e07a8a', door: [5, 13], to: ['gale_inn', 5, 7] },
      { x: 15, y: 10, w: 5, h: 4, kind: 'shop', roof: '#4a86d0', door: [17, 13], to: ['gale_shop', 4, 7] }],
    lit: () => fl('beacon'),
    warps: [{ x: 11, y: 19, to: 'skyreach', tx: 9, ty: 1, dir: 'down' }, { x: 12, y: 19, to: 'skyreach', tx: 10, ty: 1, dir: 'down' }, { x: 11, y: 0, to: 'beacon', tx: 6, ty: 10, dir: 'up' }, { x: 12, y: 0, to: 'beacon', tx: 7, ty: 10, dir: 'up' }],
    signs: { '10,16': 'GALEHOLM|The town above the clouds.|North: Beacon Peak' },
    npcs: [
      { id: 'g1', look: 'guard', x: 11, y: 1, dir: 'down', cond: () => !fl('soren'), talk: async () => say("GUARD: The path to Beacon Peak is closed by Keeper Soren's orders.|Only a tamer with the Feather Crest may climb it.") },
      { id: 'g2', look: 'guard', x: 12, y: 1, dir: 'down', cond: () => !fl('soren'), talk: async () => say("GUARD: Hooded strangers slipped past us last night... We can't let anyone else up there.") },
      { id: 'kite', look: 'kid', x: 14, y: 8, dir: 'down', wander: true, talk: async () => say("The wind up here never stops! My hat has blown away eleven times this week.") },
      { id: 'gran', look: 'elder', x: 9, y: 15, dir: 'down', talk: async () => say(fl('beacon') ? "The Great Lantern shines again! I can see its glow from my window. Thank you, dear." : "The Great Lantern on Beacon Peak has burned for a thousand years. Last night, for the first time, it flickered.") },
      { id: 'juno', look: 'juno', x: 13, y: 9, dir: 'left', cond: () => fl('rival4') && !fl('soren'), talk: async () => say("JUNO: Keeper Soren's GUST wildlings blew my team right off the field!|Try STONE or SPARK moves. I'll train a bit more and try again!") }]
  },
  gale_inn: innOf('Galeholm', 'galeholm', 5, 13, [{ id: 'trav', look: 'hiker', x: 8, y: 4, dir: 'down', wander: true, talk: async () => say("I climbed all the way up here to see the Great Lantern. Now the guards won't let anyone near it!") }], 'Guest book: "The wind rattled the shutters all night. Worth it for the view!"'),
  gale_shop: shopOf('Galeholm', 'galeholm', 17, 13),
  gale_house: houseOf('Windy House', 'galeholm', 17, 5, [{ id: 'gus2', look: 'man', x: 7, y: 3, dir: 'left', talk: async () => S.bag.lantern ? say("Lanterns feel warm because of the bond inside them. Without bonds, there's no light at all.") : say("Out of Lanterns? The shop downstairs has plenty.") }]),
  gale_hall: hallOf('galeholm', 7, 6, '#7f9fe0', 'peak', ['xxxxxxxxxxxx', 'xXxxxxxxxxXx', 'xxxxxxxxxxxx', 'xxxXxxxxXxxx', 'xxxxxxxxxxxx', 'xXxxxxxxxxXx', 'xxxxxxxxxxxx', 'xxxXxxxxXxxx', 'xxxxxxxxxxxx', 'xXxxxxxxxxXx'], [
    { id: 'kip', look: 'kid', x: 4, y: 6, dir: 'right', tamer: { name: 'Aeronaut Kip', team: [['breezle', 23], ['kitefin', 23]], sight: 2, flag: 't_kip', intro: "KIP: Feel that breeze? That's the sound of you losing!", lose: "KIP: Blown away!", after: "KIP: Keeper Soren rides the wind like it's nothing." } },
    { id: 'faye', look: 'lass', x: 7, y: 9, dir: 'left', tamer: { name: 'Aeronaut Faye', team: [['galecrest', 24]], sight: 2, flag: 't_faye', intro: "FAYE: My Galecrest and I have trained in storms. Ready?", lose: "FAYE: The wind has turned...", after: "FAYE: GUST wildlings fear STONE and SPARK. Don't tell the Keeper I told you!" } },
    { id: 'soren', look: 'soren', x: 5, y: 2, dir: 'down', talk: () => talkSoren() }]),
  beacon: {
    name: 'Beacon Peak', music: 'peak', border: '%', ground: ';', bg: 'peak',
    rows: paint(14, 12, '%', [[';', 1, 1, 12, 9], ['^', 1, 1, 1, 9], ['^', 12, 1, 1, 9], ['^', 1, 10, 12, 1], ['=', 6, 8, 2, 4], ['Q', 5, 1, 4, 4], ['o', 2, 2], ['o', 11, 3], ['o', 2, 8], ['l', 4, 6], ['l', 9, 6], ['^', 0, 11, 6, 1], ['^', 8, 11, 6, 1]]),
    lit: () => fl('beacon'), dim: () => !fl('beacon'),
    draw: (c, cx, cy) => drawBeacon(c, 80 - cx, -cy, fl('beacon')),
    warps: [{ x: 6, y: 11, to: 'galeholm', tx: 11, ty: 1, dir: 'down' }, { x: 7, y: 11, to: 'galeholm', tx: 12, ty: 1, dir: 'down' }],
    use: { '5,4': () => lookBeacon(), '6,4': () => lookBeacon(), '7,4': () => lookBeacon(), '8,4': () => lookBeacon() },
    enter: () => beaconEvent(),
    npcs: [
      { id: 'vesper', look: 'vesper', x: 6, y: 5, dir: 'up', cond: () => !fl('beacon') },
      { id: 'mott', look: 'mott', x: 7, y: 6, dir: 'up', cond: () => !fl('beacon') },
      { id: 'bg1', look: 'grunt', x: 4, y: 5, dir: 'right', cond: () => !fl('beacon') },
      { id: 'bg2', look: 'grunt', x: 9, y: 5, dir: 'left', cond: () => !fl('beacon') },
      { id: 'juno', look: 'juno', x: 9, y: 8, dir: 'left', cond: () => fl('beacon'), talk: async () => say("JUNO: Vesper said the Gloam has \"collected enough\"... Enough for what?|Whatever it is, we'll be ready. Right, {P}?") },
      { id: 'soren', look: 'soren', x: 3, y: 7, dir: 'right', cond: () => fl('beacon'), talk: async () => say("SOREN: The Great Lantern burns brighter than I've ever seen it. Its light reaches all the way to Whisperwood now.|Ivy sent word: the old vines in the deep woods have withered away. The Gloam fled that way, into the dark.|Follow them, {P}. The innkeepers can arrange a Lantern Coach to take you back down the valley.") }]
  }
});

/* ---------- the Great Lantern ---------- */
const BEACON = {};
function beaconSpr(lit) {
  const k = lit ? 1 : 0; if (BEACON[k]) return BEACON[k];
  const c = mk(64, 80), x = c2d(c), K = '#231a2b', cu = '#b8743a', cd = '#7a4a28', cl = '#e0a060';
  R(x, 0, 54, 64, 26, K); R(x, 1, 55, 62, 24, '#a8a0b4'); R(x, 1, 55, 62, 2, '#cec6d8');
  for (let r = 0; r < 4; r++) { R(x, 1, 60 + r * 5, 62, 1, '#7e7690'); for (let i = 4 + (r % 2) * 7; i < 62; i += 14) R(x, i, 61 + r * 5, 1, 4, '#7e7690'); }
  R(x, 6, 50, 52, 6, K); R(x, 7, 51, 50, 4, cu); R(x, 7, 51, 50, 1, cl);
  R(x, 11, 20, 42, 32, K); R(x, 12, 21, 40, 30, cu);
  R(x, 15, 24, 34, 24, lit ? '#ffe27a' : '#3a3450');
  R(x, 22, 28, 20, 16, lit ? '#fff6c8' : '#4a4466'); R(x, 27, 31, 10, 10, lit ? '#ffffff' : '#56507a');
  if (lit) { R(x, 16, 25, 4, 6, '#fffbe6'); } else { R(x, 16, 25, 3, 3, '#5e5888'); }
  R(x, 31, 24, 2, 24, K); R(x, 15, 35, 34, 2, K); R(x, 12, 21, 2, 30, cl); R(x, 50, 21, 2, 30, cd);
  x.fillStyle = K; x.beginPath(); x.moveTo(4, 23); x.lineTo(60, 23); x.lineTo(32, 3); x.fill();
  x.fillStyle = cu; x.beginPath(); x.moveTo(8, 21); x.lineTo(56, 21); x.lineTo(32, 6); x.fill();
  x.fillStyle = cl; x.beginPath(); x.moveTo(12, 19); x.lineTo(32, 7); x.lineTo(32, 10); x.lineTo(16, 19); x.fill();
  R(x, 29, 0, 6, 7, K); R(x, 30, 1, 4, 5, lit ? '#ffd25a' : '#6a6290');
  return (BEACON[k] = c);
}
function drawBeacon(c, X, Y, lit) {
  if (lit) {
    const a = 0.18 + Math.sin(G.time * 3) * 0.05;
    for (const [r, al] of [[46, a * 0.5], [32, a], [20, a * 1.4]]) { c.fillStyle = `rgba(255,226,122,${al})`; c.beginPath(); c.arc(X + 32, Y + 36, r, 0, 7); c.fill(); }
  }
  c.drawImage(beaconSpr(lit), X, Y);
}
async function lookBeacon() {
  if (fl('beacon')) return say('The Great Lantern blazes with golden light. You can feel its warmth all the way down to your toes.');
  return say('The Great Lantern is cold and dark. Only a faint ember glows deep inside.');
}

/* ---------- story scripts ---------- */
async function quarryGrunts() {
  if (fl('g_quarry')) return;
  const a = npc('qg1'), b = npc('qg2'); if (!a || !b) return;
  World.p.moving = false;
  Snd.play('gloam');
  await say("HOODED FIGURE: Hurry up! The Captain wants every lamp on this pass drained by sundown.|HOODED FIGURE: Relax. Nobody's come up this way since the rockslide...");
  await emote(a, '!'); faceTo(b, World.p);
  await say("GRUNT: Hey! A kid with a lantern?|Scram! This pass belongs to the Gloam now.");
  await approach(a);
  const r = await fight({ trainer: { name: 'Gloam Snuffer', look: 'grunt', team: [['coalbug', 12], ['gloop', 13]], lose: 'GRUNT: Snuffed out by a kid?!' }, bg: 'quarry', music: 'gloam', reward: 400 });
  if (r !== 'win') return;
  faceTo(b, World.p);
  await say("GRUNT: Ugh! Forget it. We've siphoned plenty of glow already.|GRUNT: Captain Mott is gonna hear about you, kid!");
  setf('g_quarry'); await vanish('qg1', 'qg2');
  Snd.jingle('heal'); await say('The lamps along the pass flicker back to life!');
  Snd.play(World.map.music); saveGame();
}
async function talkNerys() {
  if (fl('nerys')) return say("NERYS: The tide always comes back stronger. Remember that when things get rough out there.");
  await say("NERYS: Welcome to the Rillmouth Trial Hall. I'm Nerys.|Bram sent word that you were coming. He says you're steady. Let's see if you can go with the flow, too!");
  const r = await fight({ trainer: { name: 'Keeper Nerys', look: 'nerys', team: [['gloop', 15], ['shellsnap', 16], ['reefclaw', 18]], lose: 'NERYS: Swept away by a newcomer. What a wave you are!' }, bg: 'shore', music: 'boss', reward: 1400 });
  if (r !== 'win') return;
  setf('nerys'); Snd.jingle('crest'); await say('{P} received the RIPPLE CREST!');
  await say("NERYS: With that crest, Ned will let you cross the Ridgeway east of town. Coppervale lies beyond.|Be careful out there. Lamps have been going dark all along the coast.|If anyone knows why, it's the folks at Coppervale's Lantern Works.");
  saveGame();
}
async function rivalThree(talked) {
  if (!fl('nerys') || fl('rival3')) return;
  if (fl('j3lost') && !talked) return; // after that ambush, Juno waits for you to come over
  const j = npc('juno'); if (!j) return;
  World.p.moving = false;
  if (fl('j3lost')) { faceTo(j, World.p); await say("JUNO: All rested up? Good.|No jumping out at you this time. A proper match, both teams fresh!"); }
  else { await emote(j, '!'); await walkUpTo(j); await say("JUNO: {P}! You beat Nerys too? Aw, I wanted to be first!|I got my Ripple Crest this morning. Let's see whose team grew more!"); }
  const rv = RIVAL_OF[S.starter];
  const r = await fight({ trainer: { name: 'Juno', look: 'juno', team: [['pebblin', 16], ['galecrest', 17], [SPECIES[rv].evo[1], 18]], lose: 'JUNO: No way! Again?!' }, bg: 'shore', reward: 900 });
  if (r === 'lose' && !fl('j3lost')) { setf('j3lost'); await junoSorry(); }
  if (r !== 'win') return;
  setf('rival3');
  await say("JUNO: Okay, okay, you win this round.|Hey, did you hear? The Lantern Works in Coppervale went quiet. No new lanterns for days.|I'm heading there now. Catch up if you can!");
  await walk(j, 'down', 1, 0.16); await walk(j, 'right', 4, 0.16); hide('juno'); saveGame();
}
// Juno comes to find you where you recovered, and owns up
async function junoSorry() {
  const M = World.map, p = World.p; let mx = -1, my = -1;
  if (M.indoor) for (let y = M.h - 1; y >= 0 && mx < 0; y--) { const x = M.rows[y].indexOf('m'); if (x >= 0) { mx = x; my = y; } }
  let j = null;
  if (mx >= 0 && !(p.x === mx && p.y === my)) { Snd.sfx('door'); j = spawn({ id: 'junoinn', look: 'juno', x: mx, y: my, dir: 'up' }); await wait(250); await walkUpTo(j); }
  await say("JUNO: {P}! There you are. Hey... sorry about that.|That wasn't fair of me, jumping you the second you walked out of a Trial. Your team must have been exhausted!");
  await say("JUNO: Let's do it properly this time. Rest up, and come find me in Rillmouth when you're ready.|I'll be waiting right where I was!");
  if (j) hide('junoinn');
}
async function coppervaleIntro() {
  if (fl('cv_intro')) return;
  setf('cv_intro');
  const p = World.p, j = spawn({ id: 'juno', look: 'juno', x: p.x, y: p.y - 5, dir: 'down' });
  await say('The whole town is dark. Not a single lamp is lit.');
  await walk(j, 'down', 3, 0.14); await emote(j, '!'); faceTo(p, j);
  await say("JUNO: {P}! You made it!|It's bad. The Gloam took over the Lantern Works, and Keeper Tessa went in to stop them... She hasn't come out.");
  await say("JUNO: Their leader is some guy called Captain Mott. Let's go in together!|The Works is the big building in the northwest. Meet me by the door!");
  await walkTo(j, j.x, 7); await walkTo(j, 7, 7); j.dir = 'left'; j.def = MAPS.coppervale.npcs.find(n => n.id === 'juno');
  saveGame();
}
async function worksMott() {
  if (fl('works')) return;
  const m = npc('mott'), t = npc('tessa'); if (!m) return;
  World.p.moving = false;
  await emote(m, '!'); faceTo(m, World.p);
  await say("MOTT: Well, well. A little tamer, wandering into Gloam business.|I'm Captain Mott. And this town's light belongs to the Gloam now!");
  if (t) await say("TESSA: Mmph! Don't listen to him, kid! He's draining the lantern cores dry!");
  await approach(m);
  const r = await fight({ trainer: { name: 'Captain Mott', look: 'mott', team: [['gloop', 19], ['coalbug', 19], ['stormoth', 21]], lose: 'MOTT: Bah! A lucky shot!' }, bg: 'works', music: 'gloam', reward: 1600 });
  if (r !== 'win') return;
  await say("MOTT: Fine! Keep your precious Works. We've already bottled more light than this town makes in a year.|The Boss will be pleased... and you'll be sorry, kid!");
  setf('works'); await vanish('mott', 'wg1', 'wg2');
  Snd.jingle('heal'); await say('The lantern cores flare back to life!');
  Snd.play('town');
  if (t) {
    await emote(t, '!'); Snd.sfx('pop'); await say('With the siphon dead, Tessa wriggled out of her ropes!');
    await walkUpTo(t);
    await say("TESSA: Phew! Thanks, kid. Those creeps tied me up when I tried to pull the plug on their siphon.|I'm Tessa, the Keeper of the Coppervale Trial Hall.");
    await say("TESSA: They were bottling the light from my cores. Glass jars, crate after crate of them, all glowing like little lanterns.|They wheeled a cartload out the back right before you showed up. Who steals a jar of light?");
    await say("TESSA: Let me reset these cores. Come see me at the hall afterward. I owe you a proper battle!");
  }
  const j = npc('juno');
  if (j) { await walkUpTo(j); await say("JUNO: We did it! Well... you did most of it.|I'm going to train on Skyreach Trail, north of town. See you up there!"); }
  await vanish('tessa', 'juno');
  saveGame();
}
async function talkTessa() {
  if (fl('tessa')) return say("TESSA: Skyreach Trail is open to you now. Galeholm sits at the top, and Keeper Soren with it.|Hey... the Gloam carted a lot of light out of my Works, jar after jar of it. Wherever they're taking it, it can't be for anything good.");
  await say("TESSA: There's my hero! The cores are humming again, and the whole town's lit up.|Now, as promised, a proper trial. My SPARK wildlings are faster than lightning. Keep up!");
  const r = await fight({ trainer: { name: 'Keeper Tessa', look: 'tessa', team: [['fizzlet', 20], ['stormoth', 21], ['stormstoat', 23]], lose: 'TESSA: Ha! You totally out-sparked me!' }, bg: 'works', music: 'boss', reward: 1800 });
  if (r !== 'win') return;
  setf('tessa'); Snd.jingle('crest'); await say('{P} received the FLICKER CREST!');
  await say("TESSA: Shops will sell you Star Lanterns now. And the workers will let you onto Skyreach Trail.|Galeholm's Keeper Soren is the last trial on this side of the mountains. Good luck!");
  saveGame();
}
async function rivalFour(talked) {
  if (!fl('tessa') || fl('rival4')) return;
  const j = npc('juno'); if (!j) return;
  World.p.moving = false;
  if (!talked) { await emote(j, '!'); await approach(j); } else faceTo(j, World.p);
  await say("JUNO: There you are! This trail is the perfect training ground.|My team's tougher than ever. One more battle before Galeholm!");
  const rv = RIVAL_OF[S.starter];
  const r = await fight({ trainer: { name: 'Juno', look: 'juno', team: [['granitusk', 22], ['galecrest', 23], [SPECIES[rv].evo[1], 24]], lose: "JUNO: Seriously?! How are you THIS strong?" }, bg: 'peak', reward: 1200 });
  if (r !== 'win') return;
  setf('rival4');
  await say("JUNO: Okay, you win. Again.|I'll race you to Galeholm! Last one there is a soggy Gloop!");
  await walkTo(j, 10, j.y); await walk(j, 'up', 3, 0.14); hide('juno'); saveGame();
}
async function talkSoren() {
  if (fl('soren')) return say("SOREN: The Gloam climbed to Beacon Peak. The guards will let you pass now.|Go, {P}. The wind is at your back.");
  await say("SOREN: The wind told me you were coming. I'm Soren, Keeper of Galeholm.|Hooded strangers slipped past my guards last night, heading for Beacon Peak. I sense you've met them.|Before I let you climb, show me your team can weather a storm!");
  const r = await fight({ trainer: { name: 'Keeper Soren', look: 'soren', team: [['kitefin', 24], ['galecrest', 25], ['skyray', 27]], lose: 'SOREN: The wind has changed direction... in your favor.' }, bg: 'peak', music: 'boss', reward: 2100 });
  if (r !== 'win') return;
  setf('soren'); Snd.jingle('crest'); await say('{P} received the FEATHER CREST!');
  await say("SOREN: The Great Lantern on Beacon Peak lights the whole valley. Every lantern's flame was first lit from it.|If the Gloam drains it, every light below will go dark.|The guards will let you pass. Hurry, {P}! Rest at the inn first if you need it.");
  saveGame();
}
async function beaconEvent() {
  if (fl('beacon')) return;
  const p = World.p, v = npc('vesper'), m = npc('mott'); if (!v || !m) return;
  Snd.play('gloam');
  await wait(300); await pan(24, 0, 900);
  await say("HOODED FIGURE: Keep the siphons steady. Take every last drop.|The Great Lantern has burned for a thousand years. Tonight, it goes out.");
  if (!fl('bc_mott')) {
    await emote(m, '!'); m.dir = 'down';
    await say("MOTT: YOU! The brat from the Works!|Boss, let me handle this one. I owe this kid a lesson.");
    await pan(); await approach(m);
    const r = await fight({ trainer: { name: 'Captain Mott', look: 'mott', team: [['deluglop', 25], ['kilnhorn', 25], ['stormoth', 26]], lose: 'MOTT: Not again...!' }, bg: 'peak', music: 'gloam', reward: 2000 });
    if (r !== 'win') return;
    setf('bc_mott'); Snd.play('gloam');
    await say("MOTT: Boss... I'm sorry. This kid is too strong.");
  }
  await pan(24, 16, 600); v.dir = 'down'; await wait(400);
  await say("VESPER: Enough, Mott.|So. You are the one who has been relighting everything we put out.");
  await pan(); await approach(v);
  await say("VESPER: I am Vesper. The Gloam answers to me.|Do you know what a lantern really is, little tamer? A cage made of light. It binds wildlings to people.|We are setting them free. In the dark, there are no bonds.");
  await say("VESPER: You disagree? Then show me what your bond is worth.");
  const r = await fight({ trainer: { name: 'Vesper', look: 'vesper', team: [['granitusk', 27], ['stormoth', 27], ['kilnhorn', 29]], lose: 'VESPER: ...Interesting. Your light does not flicker.' }, bg: 'peak', music: 'boss', reward: 3000 });
  if (r !== 'win') return;
  Snd.play('peak');
  await say("VESPER: Your light burns brighter than I expected.|No matter. Those tanks will fill a great many jars. We have gathered enough.");
  const jx = p.x === 6 ? 7 : 6, j = spawn({ id: 'juno', look: 'juno', x: jx, y: 11, dir: 'up' });
  await walk(j, 'up', 1, 0.14);
  await say("JUNO: {P}! I came as fast as I could!");
  faceTo(v, j);
  await say("VESPER: Keep your little lanterns, children. Cherish them while they last.|Until the long night...");
  Snd.sfx('throw'); await vanish('vesper', 'mott', 'bg1', 'bg2');
  await say("JUNO: They... vanished?! Where did they go?");
  await pan(24, 0, 800); await wait(300);
  setf('beacon');
  await fade(1, 160, '#fff8e0'); await wait(150); await fade(0, 700); G.fade.c = '#000';
  Snd.jingle('crest'); await say('With the siphons gone, the Great Lantern roars back to life!');
  await pan(); faceTo(j, p);
  await say("JUNO: Whoa... it's so bright! You can probably see it from Hollowbrook!|...Did you see what was stacked behind those tanks? Crates of glass jars. They're bottling up the light!");
  await say("JUNO: Whatever the Gloam is planning with all those jars, we'll stop them. Together, okay?");
  await say("JUNO: I'm going to tell Warden Ivy everything. Keep training, {P}. Something tells me this is just the beginning.");
  await walk(j, 'down', 2, 0.16); hide('juno');
  setf('ch2'); saveGame();
}
