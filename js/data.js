'use strict';
/* ================= types ================= */
const TYPES = { plain: ['PLAIN', '#a99a86'], ember: ['EMBER', '#ec7032'], tide: ['TIDE', '#3f8fe0'], leaf: ['LEAF', '#4fae46'], spark: ['SPARK', '#e2b21f'], stone: ['STONE', '#a07a4e'], gust: ['GUST', '#7f9fe0'], ghost: ['GHOST', '#7a5fb0'], ground: ['GROUND', '#c69a52'], dragon: ['DRAGON', '#4a56d6'] };
const EFF = {
  ember: { leaf: 2, ghost: 2, tide: 0.5, stone: 0.5, ember: 0.5, dragon: 0.5 },
  tide: { ember: 2, stone: 2, ground: 2, leaf: 0.5, tide: 0.5, dragon: 0.5 },
  leaf: { tide: 2, stone: 2, ground: 2, ember: 0.5, gust: 0.5, leaf: 0.5, dragon: 0.5 },
  spark: { tide: 2, gust: 2, stone: 0.5, leaf: 0.5, spark: 0.5, ground: 0.5, dragon: 0.5 },
  stone: { ember: 2, spark: 2, gust: 2, stone: 0.5, ghost: 0.5 },
  gust: { leaf: 2, spark: 0.5, stone: 0.5 },
  plain: { stone: 0.5, ghost: 0.5 },
  ghost: { ghost: 2, leaf: 2, plain: 0.5, ember: 0.5 },
  ground: { ember: 2, spark: 2, stone: 2, gust: 0, leaf: 0.5 },
  dragon: { dragon: 2 }
};
// a missing entry means normal damage; 0 means the move has no effect at all
const eff = (a, d) => { const v = EFF[a] && EFF[a][d]; return v === undefined ? 1 : v; };
// dual typing: a wildling has a type t and an optional second type t2
const typesOf = sp => { const s = SPECIES[sp]; return s.t2 ? [s.t, s.t2] : [s.t]; };
const effOn = (a, sp) => typesOf(sp).reduce((m, d) => m * eff(a, d), 1);
const hasType = (sp, t) => typesOf(sp).includes(t);
const typeLabel = sp => typesOf(sp).map(t => TYPES[t][0]).join('/');

/* ================= moves ================= */
const MV = {
  bump: { n: 'Bump', t: 'plain', p: 40, a: 100, pp: 35 },
  swipe: { n: 'Swipe', t: 'plain', p: 40, a: 100, pp: 35 },
  dash: { n: 'Quick Dash', t: 'plain', p: 40, a: 100, pp: 30, pri: 1 },
  ram: { n: 'Ram', t: 'plain', p: 70, a: 90, pp: 20 },
  glare: { n: 'Glare', t: 'plain', p: 0, a: 100, pp: 30, foe: ['atk', -1] },
  tailwag: { n: 'Tail Wag', t: 'plain', p: 0, a: 100, pp: 30, foe: ['def', -1] },
  howl: { n: 'Howl', t: 'plain', p: 0, pp: 30, me: ['atk', 1] },
  brace: { n: 'Brace', t: 'plain', p: 0, pp: 30, me: ['def', 1] },
  shellup: { n: 'Shell Up', t: 'plain', p: 0, pp: 20, me: ['def', 2] },
  cinder: { n: 'Cinder', t: 'ember', p: 40, a: 100, pp: 25 },
  flamelash: { n: 'Flame Lash', t: 'ember', p: 65, a: 95, pp: 15 },
  inferno: { n: 'Inferno', t: 'ember', p: 90, a: 85, pp: 10 },
  bubble: { n: 'Bubble', t: 'tide', p: 40, a: 100, pp: 25 },
  ripple: { n: 'Ripple', t: 'tide', p: 65, a: 100, pp: 15 },
  torrent: { n: 'Torrent', t: 'tide', p: 90, a: 85, pp: 10 },
  leafflick: { n: 'Leaf Flick', t: 'leaf', p: 40, a: 100, pp: 25 },
  sapsip: { n: 'Sap Sip', t: 'leaf', p: 45, a: 100, pp: 15, drain: 0.5 },
  vinelash: { n: 'Vine Lash', t: 'leaf', p: 65, a: 100, pp: 15 },
  bloombeam: { n: 'Bloom Beam', t: 'leaf', p: 90, a: 85, pp: 10 },
  static: { n: 'Static', t: 'spark', p: 40, a: 100, pp: 25 },
  zapbolt: { n: 'Zap Bolt', t: 'spark', p: 65, a: 100, pp: 15 },
  thunder: { n: 'Thunder', t: 'spark', p: 90, a: 80, pp: 10 },
  dazzle: { n: 'Dazzle', t: 'spark', p: 0, a: 100, pp: 20, foe: ['spd', -1] },
  rocktoss: { n: 'Rock Toss', t: 'stone', p: 40, a: 95, pp: 25 },
  dustkick: { n: 'Dust Kick', t: 'stone', p: 30, a: 100, pp: 20, foe: ['spd', -1] },
  rockslam: { n: 'Rock Slam', t: 'stone', p: 70, a: 90, pp: 15 },
  quake: { n: 'Quake', t: 'ground', p: 90, a: 90, pp: 10 },
  stoneskin: { n: 'Stone Skin', t: 'stone', p: 0, pp: 20, me: ['def', 1] },
  peck: { n: 'Peck', t: 'gust', p: 35, a: 100, pp: 35 },
  gale: { n: 'Gale', t: 'gust', p: 60, a: 100, pp: 20 },
  skydive: { n: 'Sky Dive', t: 'gust', p: 85, a: 90, pp: 10 },
  sunflare: { n: 'Sunflare', t: 'ember', p: 110, a: 85, pp: 5 },
  tsunami: { n: 'Tsunami', t: 'tide', p: 110, a: 85, pp: 5 },
  wildgrowth: { n: 'Wildgrowth', t: 'leaf', p: 110, a: 85, pp: 5 }
};

/* ================= items ================= */
const IT = {
  lantern: { n: 'Lantern', price: 60, d: 'A glowing lantern. Toss it at a weakened wild wildling to invite it along.', use: 'catch', bonus: 1 },
  sunlantern: { n: 'Sun Lantern', price: 150, d: 'Burns extra bright. Much better odds than a plain Lantern.', use: 'catch', bonus: 1.7 },
  tonic: { n: 'Berry Tonic', price: 50, d: 'A sweet berry tonic. Restores 25 HP.', use: 'heal', amt: 25 },
  bigtonic: { n: 'Big Tonic', price: 140, d: 'A rich, syrupy tonic. Restores 70 HP.', use: 'heal', amt: 70 },
  leaf: { n: 'Spirit Leaf', price: 300, d: 'A leaf full of life. Revives a fainted wildling with half its HP.', use: 'revive' },
  spring: { n: 'Spring Dew', price: 120, d: 'Fresh dew that restores 10 PP to every move of one wildling.', use: 'pp' },
  sharecharm: { n: 'Share Charm', d: 'A warm charm from Warden Ivy. While it is ON, team members that sit out a battle still earn half the XP. Use it to switch it ON or OFF.', use: 'toggle', key: true }
};
const ITEM_ORDER = ['lantern', 'sunlantern', 'tonic', 'bigtonic', 'leaf', 'spring', 'sharecharm'];

/* ================= wildlings ================= */
const SPECIES = {
  emberkit: { n: 'Emberkit', t: 'ember', b: [45, 56, 42, 62], cr: 45, xp: 62, evo: [16, 'cindervix'],
    learn: [[1, 'swipe'], [1, 'glare'], [5, 'cinder'], [8, 'dash'], [12, 'flamelash'], [17, 'howl'], [22, 'inferno']],
    d: 'A fox-kit whose tail tip flickers like a candle. When happy, the flame burns bright gold.',
    draw(p) {
      const F = '#f28a3a', C = '#fde3bd', Fl = '#ffb22e', Y = '#fff3a1', In = '#e85f4c';
      p.f(K(31, 38, 38, 24, 4.5, 3.5), F);
      p.f(U(E(40, 16, 6, 8, 0.3), Pg([[35, 14], [39, 2], [42, 10], [47, 5], [46, 20], [37, 22]])), Fl, { line: false });
      p.f(E(40, 17, 3, 4.5, 0.3), Y, { flat: true, line: false });
      p.f(E(24, 36, 11, 9), F);
      p.f(E(23, 39, 6, 5), C, { line: false });
      p.f(E(16, 43.5, 4, 3), F); p.f(E(29, 43.5, 4, 3), F);
      p.f(U(E(22, 21, 12.5, 10.5), Pg([[10, 17], [11, 2], [20, 12]]), Pg([[24, 11], [33, 1], [35, 17]]), Pg([[10, 21], [4, 27], [12, 28]]), Pg([[34, 21], [40, 27], [32, 28]])), F);
      p.f(Pg([[12.5, 14], [13, 6], [18, 12]]), In, { flat: true, line: false });
      p.f(Pg([[26, 11], [31.5, 5], [32.5, 14]]), In, { flat: true, line: false });
      p.f(E(22, 26, 6.5, 4.2), C, { line: false });
      p.f(Pg([[22, 10], [20, 15], [22, 17.5], [24, 15]]), Fl, { flat: true, line: false });
      p.eye(17, 21, { w: 4.5, h: 6, iris: '#8a3a1a' }); p.eye(27, 21, { w: 4.5, h: 6, iris: '#8a3a1a' });
      p.dot(22, 24.5, '#3a1a1a'); p.mouth(22, 26.5, 'w'); p.blush(13, 25); p.blush(31, 25);
    } },
  cindervix: { n: 'Cindervix', t: 'ember', t2: 'gust', b: [70, 84, 60, 90], cr: 45, xp: 142, evo: [32, 'vulpyre'],
    learn: [[1, 'swipe'], [1, 'glare'], [5, 'cinder'], [8, 'dash'], [12, 'flamelash'], [16, 'ram'], [18, 'gale'], [20, 'howl'], [25, 'inferno']],
    d: 'Its tail spins into a whirl of flame and wind. Little dust devils of fire follow wherever it runs.' },
  puddlop: { n: 'Puddlop', t: 'tide', b: [55, 48, 56, 40], cr: 45, xp: 62, evo: [16, 'brooklotl'],
    learn: [[1, 'bump'], [1, 'tailwag'], [5, 'bubble'], [8, 'brace'], [12, 'ripple'], [17, 'ram'], [22, 'torrent']],
    d: 'A cheerful pond dweller. Its frilly gills taste the water to find the cleanest springs.',
    draw(p) {
      const B = '#6cc4ec', L = '#e0f5ff', G = '#ff8fb0', T = '#58ade0';
      p.f(Pg([[30, 34], [45, 27], [47, 41], [33, 43]]), T);
      p.f(U(E(8, 15, 5.5, 2.6, -0.5), E(6, 22, 6, 2.6, 0), E(8, 29, 5.5, 2.6, 0.5)), G);
      p.f(U(E(38, 15, 5.5, 2.6, 0.5), E(40, 22, 6, 2.6, 0), E(38, 29, 5.5, 2.6, -0.5)), G);
      p.f(U(E(23, 27, 15, 14), E(23, 37, 13.5, 8)), B);
      p.f(E(23, 35, 9.5, 7.5), L, { line: false });
      p.f(E(15, 43.5, 4.5, 2.6), B); p.f(E(31, 43.5, 4.5, 2.6), B);
      p.f(E(12, 34, 2.6, 3.6, 0.5), B); p.f(E(34, 34, 2.6, 3.6, -0.5), B);
      p.dot(17, 16, '#a9e2fb', 1); p.dot(30, 17, '#a9e2fb', 1); p.dot(24, 14, '#a9e2fb', 0);
      p.eye(16, 24, { w: 4.5, h: 5.5, iris: '#24488a' }); p.eye(30, 24, { w: 4.5, h: 5.5, iris: '#24488a' });
      p.mouth(23, 29, 'open'); p.blush(11, 28); p.blush(35, 28);
    } },
  brooklotl: { n: 'Brooklotl', t: 'tide', t2: 'stone', b: [82, 72, 80, 58], cr: 45, xp: 142, evo: [32, 'tidalotl'],
    learn: [[1, 'bump'], [1, 'tailwag'], [5, 'bubble'], [8, 'brace'], [12, 'ripple'], [16, 'ram'], [20, 'rocktoss'], [25, 'torrent'], [28, 'rockslam']],
    d: 'Crystals grow from its head like the inside of a split stone. It polishes them in fast streams.' },
  sprigling: { n: 'Sprigling', t: 'leaf', b: [50, 52, 54, 50], cr: 45, xp: 62, evo: [16, 'fernhart'],
    learn: [[1, 'bump'], [1, 'glare'], [5, 'leafflick'], [8, 'sapsip'], [12, 'vinelash'], [17, 'dash'], [22, 'bloombeam']],
    d: 'A shy fawn with a sprout on its head. The sprout turns toward sunlight, even while it naps.',
    draw(p) {
      const Fr = '#d99a5e', C = '#fbe6c4', Lf = '#6cc04a', Dk = '#6a3e22';
      p.f(K(17, 34, 16, 44.5, 2.2, 1.9), Fr); p.f(K(23, 35, 23, 44.5, 2.2, 1.9), Fr); p.f(K(30, 34, 31, 44.5, 2.2, 1.9), Fr);
      p.f(E(16, 45, 2.3, 1.3), Dk); p.f(E(23, 45, 2.3, 1.3), Dk); p.f(E(31, 45, 2.3, 1.3), Dk);
      p.f(E(35.5, 27, 3.2, 2.8), C);
      p.f(E(25, 30, 11, 7.5), Fr);
      p.dot(27, 27, C, 1); p.dot(32, 30, C, 1); p.dot(23, 26, C, 0); p.dot(29, 32, C, 0);
      p.f(E(7, 14, 6.5, 3, -0.35), Fr); p.f(E(28, 13, 6.5, 3, 0.35), Fr);
      p.f(E(7, 14, 3.8, 1.5, -0.35), '#f3a9a0', { flat: true, line: false }); p.f(E(28, 13, 3.8, 1.5, 0.35), '#f3a9a0', { flat: true, line: false });
      p.f(E(17.5, 18.5, 9.5, 9), Fr);
      p.f(E(16.5, 23, 5.2, 3.6), C, { line: false });
      p.f(K(17.5, 10, 17.5, 4.5, 1.1, 1), '#4f9a3a');
      p.f(E(13, 4, 4.3, 2.3, -0.5), Lf); p.f(E(22, 4, 4.3, 2.3, 0.5), Lf);
      p.eye(13.5, 18, { w: 4, h: 5.5, iris: '#2f5a2a' }); p.eye(21.5, 18, { w: 4, h: 5.5, iris: '#2f5a2a' });
      p.dot(16.5, 21.8, '#3a2618'); p.mouth(16.5, 24, 'smile'); p.blush(10, 22); p.blush(24, 22);
    } },
  fernhart: { n: 'Fernhart', t: 'leaf', t2: 'ground', b: [76, 80, 78, 70], cr: 45, xp: 142, evo: [32, 'grovestag'],
    learn: [[1, 'bump'], [1, 'glare'], [5, 'leafflick'], [8, 'sapsip'], [12, 'vinelash'], [16, 'dash'], [18, 'mudshot'], [20, 'stoneskin'], [25, 'bloombeam']],
    d: 'Mossy boulders settle on its back as it grows. Its antlers are stone, capped with soft moss.' },
  nibbit: { n: 'Nibbit', t: 'plain', b: [40, 44, 36, 56], cr: 255, xp: 40, evo: [16, 'thumphare'],
    learn: [[1, 'bump'], [1, 'tailwag'], [5, 'dash'], [9, 'howl'], [13, 'ram']],
    d: 'It nibbles anything crunchy. Its huge ears can hear a berry drop from three fields away.',
    draw(p) {
      const B = '#cdb9a4', L = '#f6eee4', Pk = '#f3a0aa';
      p.f(E(15, 13, 4.6, 11.5, -0.22), B); p.f(E(31, 13, 4.6, 11.5, 0.22), B);
      p.f(E(15, 14, 2.2, 7.5, -0.22), Pk, { flat: true, line: false }); p.f(E(31, 14, 2.2, 7.5, 0.22), Pk, { flat: true, line: false });
      p.f(E(38.5, 36, 4.2, 4.2), L);
      p.f(E(23, 32, 14.5, 12.5), B);
      p.f(E(23, 37, 8.5, 6.5), L, { line: false });
      p.f(E(15, 43.5, 5, 2.6), L); p.f(E(31, 43.5, 5, 2.6), L);
      p.f(Rc(21.5, 33, 3, 3), '#ffffff', { flat: true, line: false });
      p.eye(17, 28, { w: 4.5, h: 5.5, iris: '#5a3a2a' }); p.eye(29, 28, { w: 4.5, h: 5.5, iris: '#5a3a2a' });
      p.dot(23, 30.5, '#e06a7a'); p.mouth(23, 32, 'w'); p.blush(12, 32); p.blush(34, 32);
    } },
  breezle: { n: 'Breezle', t: 'gust', b: [40, 46, 40, 62], cr: 200, xp: 46, evo: [16, 'galecrest'],
    learn: [[1, 'peck'], [3, 'glare'], [7, 'dash'], [11, 'gale'], [17, 'skydive']],
    d: 'A puffball bird that rides warm breezes. Flocks gather on fences at dawn to sing together.',
    draw(p) {
      const B = '#8ec5f2', L = '#f6fcff', O = '#f5a03a', Wg = '#6aa6e0';
      p.f(Pg([[33, 33], [46, 28], [44.5, 37], [36, 40]]), Wg);
      p.f(Rc(17, 41, 3, 5), O); p.f(Rc(27, 41, 3, 5), O);
      p.f(E(23, 30, 14, 13), B);
      p.f(E(22, 35, 9.5, 7.5), L, { line: false });
      p.f(Pg([[19, 19], [21, 6], [25, 17]]), B); p.f(Pg([[24, 18], [31, 8], [28.5, 20]]), B);
      p.f(E(9.5, 31, 4, 7, 0.5), Wg); p.f(E(36.5, 31, 4, 7, -0.5), Wg);
      p.eye(17, 26, { w: 4, h: 5, iris: '#24386a' }); p.eye(29, 26, { w: 4, h: 5, iris: '#24386a' });
      p.f(Pg([[19.5, 30], [26.5, 30], [23, 35]]), O);
      p.blush(12.5, 30); p.blush(33.5, 30);
    } },
  pebblin: { n: 'Pebblin', t: 'stone', b: [46, 56, 72, 26], cr: 170, xp: 52, evo: [18, 'granitusk'],
    learn: [[1, 'bump'], [1, 'stoneskin'], [5, 'rocktoss'], [9, 'dustkick'], [13, 'rockslam'], [19, 'quake']],
    d: 'A piglet with a coat of pebbles. It rolls downhill for fun and shrugs off the bumps.',
    draw(p) {
      const S = '#aaa6b6', Sd = '#8b879b', Pk = '#f3a4ac', M = '#6cc04a';
      [[14, 42], [21, 43], [28, 43], [35, 42]].forEach(([x, y]) => p.f(E(x, y, 3.6, 3.2), S));
      p.f(E(26, 32, 15, 11), S);
      p.f(Pg([[19, 23], [27, 20], [31, 26], [23, 28]]), Sd); p.f(Pg([[30, 25], [38, 24], [40, 31], [32, 32]]), Sd); p.f(Pg([[24, 31], [31, 33], [27, 38], [21, 37]]), Sd);
      p.f(U(E(30, 22, 5.5, 3), E(35, 21, 3.5, 2.6)), M);
      p.f(Pg([[8, 25], [7, 17], [14, 22]]), S); p.f(Pg([[17, 22], [21, 16], [22, 24]]), S);
      p.f(E(15, 30, 9, 8), S);
      p.f(E(11, 33.5, 5.2, 3.6), Pk);
      p.dot(9, 33.5, '#a04a5a'); p.dot(13, 33.5, '#a04a5a');
      p.f(Pg([[5.5, 36], [6.5, 31.5], [8.5, 36]]), '#ffffff', { flat: true }); p.f(Pg([[13.5, 36], [15, 31.5], [16.5, 36]]), '#ffffff', { flat: true });
      p.eye(11, 27.5, { w: 3.6, h: 4.5, iris: '#3a2a3a' }); p.eye(18.5, 27.5, { w: 3.6, h: 4.5, iris: '#3a2a3a' });
      p.blush(21, 31);
    } },
  granitusk: { n: 'Granitusk', t: 'stone', b: [78, 92, 96, 40], cr: 45, xp: 150,
    learn: [[1, 'bump'], [1, 'stoneskin'], [5, 'rocktoss'], [9, 'dustkick'], [13, 'rockslam'], [18, 'ram'], [21, 'quake']],
    d: 'A boulder-backed boar. When it stamps, the ground shakes and loose stones leap into the air.',
    draw(p) {
      const S = '#7c7890', Sd = '#5d596f', Sl = '#9a96ac', M = '#5fae46', T = '#f3ead2';
      p.f(K(34, 36, 35, 45.5, 4.2, 3.6), Sd); p.f(K(40, 35, 41, 45.5, 4, 3.4), Sd);
      p.f(E(29, 29, 17, 13), S);
      p.f(Pg([[20, 19], [30, 15], [34, 22], [24, 25]]), Sl); p.f(Pg([[33, 20], [43, 20], [45, 29], [36, 29]]), Sd); p.f(Pg([[26, 28], [36, 30], [32, 37], [23, 35]]), Sd);
      p.f(U(E(24, 16, 6, 3.4), E(31, 15, 5.5, 3.2), E(38, 18, 4.5, 3.2), E(43, 23, 3.4, 3)), M);
      p.f(K(14, 36, 13, 45.5, 4.4, 3.8), S); p.f(K(23, 37, 23, 45.5, 4.4, 3.8), S);
      p.f(Pg([[7, 22], [5, 13], [13, 19]]), S); p.f(Pg([[16, 19], [20, 12], [22, 21]]), S);
      p.f(E(14, 28, 10.5, 10), S);
      p.f(E(8, 33, 6, 4.5), '#a898ac');
      p.dot(6, 33, '#3a2a3a'); p.dot(10.5, 33, '#3a2a3a');
      p.f(Pg([[2, 37], [0.5, 25], [6, 33], [5.5, 37.5]]), T); p.f(Pg([[13, 38], [12.5, 27], [16.5, 33], [16, 38.5]]), T);
      p.eye(9.5, 25, { w: 3.6, h: 3.6, c: '#2a1410', glow: '#ffd27a', look: 'angry' }); p.eye(17, 25, { w: 3.6, h: 3.6, c: '#2a1410', glow: '#ffd27a', look: 'angry', flip: true });
      p.mouth(9, 38, 'grr');
    } },
  mossnail: { n: 'Mossnail', t: 'swarm', t2: 'leaf', b: [52, 38, 82, 22], cr: 150, xp: 50, evo: [20, 'bloomshell'],
    learn: [[1, 'bump'], [1, 'shellup'], [6, 'leafflick'], [8, 'nip'], [10, 'sapsip'], [15, 'vinelash']],
    d: 'A garden friend that naps for days. Tiny flowers bloom in the moss on its shell.',
    draw(p) {
      const Bd = '#e3cfa2', Sh = '#a06e48', M = '#62b84a';
      p.f(K(8, 25, 6, 14, 1.4, 1.1), Bd); p.f(K(12, 25, 14, 14, 1.4, 1.1), Bd);
      p.f(E(6, 13, 2.8, 2.8), Bd); p.f(E(14, 13, 2.8, 2.8), Bd);
      p.f(U(E(23, 40, 19, 5.5), E(10, 32, 6.5, 9.5)), Bd);
      p.f(E(29, 28, 12.5, 12.5), Sh);
      p.f(Df(E(29, 28.5, 8.5, 8.5), E(29, 28.5, 6.6, 6.6)), '#764a2e', { flat: true, line: false });
      p.f(Df(E(30, 27.5, 4.4, 4.4), E(30, 27.5, 2.6, 2.6)), '#764a2e', { flat: true, line: false });
      p.f(U(E(24, 17, 6.5, 3.6), E(31, 16, 5.5, 3.2), E(37, 19, 4.5, 3.2)), M);
      p.dot(30, 14, '#ffd84a', 1); p.dot(23, 15, '#ff8fa3', 0);
      p.eye(6, 13, { w: 3, h: 3.6, iris: '#3a2a1a' }); p.eye(14, 13, { w: 3, h: 3.6, iris: '#3a2a1a' });
      p.mouth(10, 32, 'smile'); p.blush(6, 30); p.blush(14, 30);
    } },
  glimmoth: { n: 'Glimmoth', t: 'spark', t2: 'swarm', b: [46, 54, 40, 74], cr: 150, xp: 60, evo: [22, 'stormoth'],
    learn: [[1, 'static'], [1, 'dazzle'], [5, 'nip'], [8, 'dash'], [12, 'zapbolt'], [16, 'swarmrush'], [20, 'thunder']],
    d: 'Its antennae glow on summer nights. Static builds up in its wing dust as it flutters.',
    draw(p) {
      const Bd = '#f5d14a', Wg = '#a593ee', Wd = '#7c69c9', Gl = '#fff59a';
      p.f(E(9, 19, 9, 11, 0.55), Wg); p.f(E(37, 19, 9, 11, -0.55), Wg);
      p.f(E(12, 34, 6, 7, -0.35), Wd); p.f(E(34, 34, 6, 7, 0.35), Wd);
      p.dot(7, 17, Gl, 2); p.dot(39, 17, Gl, 2); p.dot(12, 35, '#d9d0ff', 1); p.dot(34, 35, '#d9d0ff', 1);
      p.f(E(23, 31, 7, 10), Bd);
      p.f(Rc(17, 32, 12, 1.6), '#d6a42a', { flat: true, line: false }); p.f(Rc(18, 36, 10, 1.6), '#d6a42a', { flat: true, line: false });
      p.f(E(23, 23, 9.5, 4), '#fff3c4');
      p.f(K(19, 12, 13, 4, 1, 0.8), '#5a4a3a'); p.f(K(27, 12, 33, 4, 1, 0.8), '#5a4a3a');
      p.f(E(13, 3.5, 3, 3), Gl, { flat: true }); p.f(E(33, 3.5, 3, 3), Gl, { flat: true });
      p.f(E(23, 17, 8, 7), Bd);
      p.eye(19.5, 17, { w: 4.5, h: 5.5, iris: '#3a2a6a' }); p.eye(27, 17, { w: 4.5, h: 5.5, iris: '#3a2a6a' });
      p.mouth(23, 21.5, 'w');
    } },
  gloop: { n: 'Gloop', t: 'tide', b: [64, 42, 52, 34], cr: 180, xp: 56, evo: [20, 'deluglop'],
    learn: [[1, 'bump'], [1, 'bubble'], [7, 'brace'], [11, 'ripple'], [19, 'torrent']],
    d: 'A wobbly droplet that lives in puddles. It splits into tiny Gloops when it laughs too hard.',
    draw(p) {
      const B = '#5fbdf0', L = '#c4ecff';
      p.f(E(10, 42, 3.2, 3), B); p.f(E(38.5, 41, 2.6, 2.6), B);
      p.f(U(E(24, 33, 15.5, 11.5), E(24, 24, 9.5, 9.5), Pg([[19.5, 17], [24, 7], [28.5, 17]])), B);
      p.f(E(17, 21, 2.8, 4, -0.3), L, { flat: true, line: false }); p.dot(32, 37, L, 1); p.dot(29, 40, L, 0);
      p.eye(19, 30, { w: 4, h: 5, iris: '#1c4a7a' }); p.eye(29, 30, { w: 4, h: 5, iris: '#1c4a7a' });
      p.mouth(24, 35, 'open'); p.blush(14, 34); p.blush(34, 34);
    } },
  coalbug: { n: 'Coalbug', t: 'ember', t2: 'stone', b: [48, 58, 62, 44], cr: 160, xp: 58, evo: [22, 'kilnhorn'],
    learn: [[1, 'bump'], [4, 'cinder'], [8, 'stoneskin'], [10, 'rocktoss'], [12, 'flamelash'], [20, 'inferno']],
    d: 'Embers glow in the cracks of its shell. On cold nights it curls up beside campfires.',
    draw(p) {
      const Sh = '#4a3c4c', Hd = '#5c4a5c', Em = '#ff8a30', Y = '#ffd04a', Lg = '#3a2e3a';
      for (const [a, b, c, d] of [[14, 36, 7, 42], [17, 39, 11, 45], [22, 41, 19, 46], [33, 37, 40, 43], [30, 40, 35, 46], [26, 41, 28, 46]]) p.f(K(a, b, c, d, 1.4, 1.1), Lg);
      p.f(E(27, 30, 15, 12), Sh);
      p.f(Rc(27, 19, 1.4, 22), '#2e2430', { flat: true, line: false });
      p.f(E(21, 25, 3.2, 2), Em, { flat: true }); p.f(E(33, 24, 2.6, 2), Em, { flat: true }); p.f(E(34, 33, 3, 2), Em, { flat: true }); p.f(E(21, 34, 2.2, 1.6), Y, { flat: true });
      p.dot(21, 25, Y, 0); p.dot(34, 33, Y, 0);
      p.f(Pg([[6, 27], [1, 17], [10, 24]]), Hd);
      p.f(E(12, 31, 7.5, 6.5), Hd);
      p.eye(9.5, 29.5, { w: 3.2, h: 3.6, glow: '#ffd04a' }); p.eye(15, 29.5, { w: 3.2, h: 3.6, glow: '#ffd04a' });
      p.mouth(11.5, 34, 'fang');
    } }
};
/* ================= evolved forms ================= */
Object.assign(SPECIES, {
  vulpyre: { n: 'Vulpyre', t: 'ember', t2: 'gust', b: [88, 112, 78, 118], cr: 25, xp: 225,
    learn: [[1, 'swipe'], [1, 'glare'], [5, 'cinder'], [8, 'dash'], [12, 'flamelash'], [16, 'ram'], [18, 'gale'], [20, 'howl'], [25, 'inferno'], [32, 'sunflare'], [36, 'aircut']],
    d: 'It sits calmly at the heart of a roaring fire tornado. The scarf of wind at its throat never comes undone.' },
  tidalotl: { n: 'Tidalotl', t: 'tide', t2: 'stone', b: [110, 96, 106, 78], cr: 25, xp: 225,
    learn: [[1, 'bump'], [1, 'tailwag'], [5, 'bubble'], [8, 'brace'], [12, 'ripple'], [16, 'ram'], [20, 'rocktoss'], [25, 'torrent'], [28, 'rockslam'], [32, 'tsunami'], [38, 'coralspike']],
    d: 'Its crest is a wave of crystal. Rivers carve the stone around it, but its crystals only grow brighter.' },
  grovestag: { n: 'Grovestag', t: 'leaf', t2: 'ground', b: [100, 106, 102, 88], cr: 25, xp: 225,
    learn: [[1, 'bump'], [1, 'glare'], [5, 'leafflick'], [8, 'sapsip'], [12, 'vinelash'], [16, 'dash'], [18, 'mudshot'], [20, 'stoneskin'], [25, 'bloombeam'], [32, 'wildgrowth'], [36, 'groundswell']],
    d: 'A ridge of mossy boulders runs along its spine, with flowers blooming between the stones.' },
  thumphare: { n: 'Thumphare', t: 'plain', b: [72, 84, 64, 96], cr: 90, xp: 140,
    learn: [[1, 'bump'], [1, 'tailwag'], [5, 'dash'], [9, 'howl'], [13, 'ram'], [16, 'dustkick'], [24, 'quake']],
    d: 'It drums the ground with its huge feet to warn its friends. One thump can be felt a mile away.',
    draw(p) {
      const B = '#b8987c', L = '#f4ead8', Pk = '#f3a0aa', Rd = '#e8503a';
      p.f(E(15, 9, 4.6, 10.5, -0.35), B); p.f(E(33, 10, 4.6, 10.5, 0.5), B);
      p.f(E(15, 10, 2.2, 7, -0.35), Pk, { flat: true, line: false }); p.f(E(33, 11, 2.2, 7, 0.5), Pk, { flat: true, line: false });
      p.f(E(39, 38, 4, 4), L);
      p.f(E(13, 44, 7.5, 3.2), L); p.f(E(34, 44, 7.5, 3.2), L);
      p.f(E(24, 34, 12, 10), B);
      p.f(E(24, 36.5, 7, 6.5), L, { line: false });
      p.f(K(13, 30, 8, 35, 2.8, 2.6), B); p.f(K(35, 30, 40, 34, 2.8, 2.6), B);
      p.f(E(7.5, 35.5, 3.6, 3.4), L); p.f(E(40.5, 33.5, 3.6, 3.4), L);
      p.f(U(E(24, 21, 10, 8.5), Pg([[14, 24], [11, 28], [17, 27]]), Pg([[34, 24], [37, 28], [31, 27]])), B);
      p.f((x, y) => E(24, 21, 10.4, 8.9)(x, y) && y > 14 && y < 17, Rd, { line: false });
      p.f(Pg([[33, 15], [39, 11], [38, 16], [40, 19], [33, 17]]), Rd);
      p.f(E(24, 25, 5, 3.2), L, { line: false });
      p.eye(19.5, 20.5, { w: 3.8, h: 4.5, iris: '#5a3a2a', look: 'angry' }); p.eye(28.5, 20.5, { w: 3.8, h: 4.5, iris: '#5a3a2a', look: 'angry', flip: true });
      p.dot(24, 23.5, '#e06a7a'); p.mouth(24, 25, 'w'); p.f(Rc(23, 26, 2, 1.6), '#ffffff', { flat: true, line: false });
      p.blush(15, 24); p.blush(33, 24);
    } },
  galecrest: { n: 'Galecrest', t: 'gust', b: [68, 84, 66, 104], cr: 90, xp: 145,
    learn: [[1, 'peck'], [3, 'glare'], [7, 'dash'], [11, 'gale'], [16, 'howl'], [20, 'skydive']],
    d: 'It rides storm winds high above the clouds. Its crest feathers point the way the wind will turn.',
    draw(p) {
      const B = '#5f9fe6', L = '#f0f8ff', O = '#f5a03a', Wd = '#3f7ccc', Wm = '#4a8ad8', Cr = '#d4ecff';
      p.f(Pg([[25, 24], [33, 6], [41, 0], [47, 1], [44, 9], [47, 13], [41, 20], [34, 29]]), Wd);
      p.f(Pg([[33, 31], [47, 33], [46, 37], [47, 41], [33, 38]]), Wd);
      p.f(K(23, 37, 22, 45, 1.3, 1.1), O); p.f(K(28, 37, 28, 45, 1.3, 1.1), O);
      p.f(U(Rc(19, 45, 5, 1.5), Rc(26, 45, 5, 1.5)), O);
      p.f(E(26, 30, 11.5, 8.5, -0.35), B);
      p.f(E(20, 32, 6.5, 6.5, -0.3), L, { line: false });
      p.f(Pg([[22, 27], [33, 20], [44, 21], [40, 26], [43, 28], [36, 32], [27, 34]]), Wm);
      p.f(Pg([[16, 12], [21, 0], [22, 8], [28, 2], [25, 11], [31, 9], [23, 15]]), Cr);
      p.f(E(15, 18, 7.5, 7), B);
      p.f(E(13, 21, 4, 2.6), L, { line: false });
      p.f(Pg([[9, 16], [1, 18.5], [3, 21], [9, 21]]), O);
      p.eye(12.5, 16.5, { w: 3.8, h: 4.2, iris: '#24386a', look: 'angry' });
    } },
  bloomshell: { n: 'Bloomshell', t: 'swarm', t2: 'leaf', b: [86, 62, 118, 34], cr: 75, xp: 150,
    learn: [[1, 'bump'], [1, 'shellup'], [6, 'leafflick'], [8, 'nip'], [10, 'sapsip'], [15, 'vinelash'], [20, 'stoneskin'], [22, 'rockslam'], [24, 'swarmrush'], [26, 'bloombeam'], [36, 'hivestorm']],
    d: 'A whole garden grows on its shell. Bees and birds follow it, and it is happy to share its flowers.',
    draw(p) {
      const Bd = '#e0c896', Sh = '#8a5a3a', M = '#5fb24a', Pk = '#ff8fb0', Y = '#ffd84a';
      p.f(K(8, 25, 5, 12, 1.5, 1.2), Bd); p.f(K(12, 25, 15, 12, 1.5, 1.2), Bd);
      p.f(E(5, 11, 3, 3), Bd); p.f(E(15, 11, 3, 3), Bd);
      p.f(U(E(24, 41.5, 21.5, 5.5), E(10, 32, 7, 10)), Bd);
      p.f(E(31, 28, 15, 13.5), Sh);
      p.f(Df(E(31, 29, 10, 9.5), E(31, 29, 8, 7.5)), '#6a4228', { flat: true, line: false });
      p.f(Df(E(32, 28.5, 5, 4.6), E(32, 28.5, 3, 2.8)), '#6a4228', { flat: true, line: false });
      p.f(U(E(25, 16.5, 8, 4), E(33, 14.5, 7.5, 4.2), E(40.5, 18, 5.5, 3.8), E(20, 20, 4, 3)), M);
      p.f(U(E(32, 4.5, 2.6, 3.2), E(36, 8.5, 3.2, 2.6), E(28, 8.5, 3.2, 2.6), E(34.5, 12, 2.8, 2.4, 0.6), E(29.5, 12, 2.8, 2.4, -0.6)), Pk);
      p.f(E(32, 9, 2, 2), Y, { line: false });
      p.f(K(32, 13, 32, 15, 0.8), '#3f8a3d', { flat: true, line: false });
      p.dot(22, 14.5, Y, 1); p.dot(40, 16, '#ffffff', 1); p.dot(26, 18, Pk, 0); p.dot(38, 20, Y, 0);
      p.eye(5, 11, { w: 3.2, h: 3.6, look: 'happy' }); p.eye(15, 11, { w: 3.2, h: 3.6, look: 'happy' });
      p.mouth(10, 33, 'smile'); p.blush(6, 31); p.blush(14, 31);
    } },
  stormoth: { n: 'Stormoth', t: 'spark', t2: 'swarm', b: [72, 92, 64, 110], cr: 75, xp: 155,
    learn: [[1, 'static'], [1, 'dazzle'], [8, 'dash'], [12, 'zapbolt'], [20, 'thunder'], [22, 'gale'], [26, 'swarmrush'], [36, 'hivestorm']],
    d: 'Thunderclouds gather when it beats its wings. Lightning crackles along the patterns on its back.',
    draw(p) {
      const Bd = '#f5c430', Wg = '#6a5ad8', Wl = '#9a8af0', Wd = '#4a3ca8', Bt = '#fff59a', Fl = '#fff3c4';
      p.f(Pg([[21, 25], [11, 6], [1, 2], [3, 12], [0, 18], [5, 22], [2, 28], [12, 29]]), Wg);
      p.f(Pg([[27, 25], [37, 6], [47, 2], [45, 12], [48, 18], [43, 22], [46, 28], [36, 29]]), Wg);
      p.f(E(11, 36, 7, 8, -0.4), Wd); p.f(E(37, 36, 7, 8, 0.4), Wd);
      p.f(U(K(5, 7, 11, 13, 0.9), K(11, 13, 7, 16, 0.9), K(7, 16, 14, 23, 0.9)), Bt, { flat: true, line: false });
      p.f(U(K(43, 7, 37, 13, 0.9), K(37, 13, 41, 16, 0.9), K(41, 16, 34, 23, 0.9)), Bt, { flat: true, line: false });
      p.dot(4, 24, Wl, 1); p.dot(44, 24, Wl, 1); p.dot(11, 37, Bt, 1); p.dot(37, 37, Bt, 1);
      p.f(E(24, 32, 7, 11), Bd);
      p.f(Rc(18, 32, 12, 1.6), '#c8941a', { flat: true, line: false }); p.f(Rc(18, 36, 12, 1.6), '#c8941a', { flat: true, line: false }); p.f(Rc(19, 40, 10, 1.6), '#c8941a', { flat: true, line: false });
      p.f(U(E(24, 23, 10.5, 4.5), E(16, 25, 3.2, 3), E(32, 25, 3.2, 3)), Fl);
      p.f(U(K(20, 11, 12, 2, 1.1, 0.8), K(15, 6, 12, 7, 0.8, 0.6), K(28, 11, 36, 2, 1.1, 0.8), K(33, 6, 36, 7, 0.8, 0.6)), '#5a4a3a');
      p.f(E(11.5, 1.8, 3, 3), Bt, { flat: true }); p.f(E(36.5, 1.8, 3, 3), Bt, { flat: true });
      p.f(E(24, 16.5, 8.5, 7), Bd);
      p.eye(20, 16.5, { w: 4.6, h: 5.6, iris: '#3a2a6a', look: 'angry' }); p.eye(28, 16.5, { w: 4.6, h: 5.6, iris: '#3a2a6a', look: 'angry', flip: true });
      p.mouth(24, 21, 'fang');
    } },
  deluglop: { n: 'Deluglop', t: 'tide', b: [104, 72, 84, 50], cr: 90, xp: 150,
    learn: [[1, 'bump'], [1, 'bubble'], [7, 'brace'], [11, 'ripple'], [19, 'torrent'], [20, 'ram']],
    d: 'A great wobbling wave that lives in lakes. Small Gloops bob around it like ducklings.',
    draw(p) {
      const B = '#3fa4e8', L = '#c4ecff', Fm = '#f4fbff', Dp = '#2a7cc4';
      p.f(Pg([[30, 42], [44, 36], [47.5, 24], [45, 11], [37, 3], [27, 0.5], [18, 2], [12, 7], [17, 8.5], [23, 5.5], [31, 7], [37, 14], [38, 26], [34, 36]]), Dp);
      p.f(U(E(14.5, 6.5, 3.6, 2.4, -0.4), E(20.5, 3.4, 3.4, 2), E(27.5, 1.8, 3.2, 1.6)), Fm, { line: false });
      p.dot(41, 8, '#9ad8f8', 0); p.dot(45, 18, '#9ad8f8', 0);
      p.f(E(4, 33, 3, 3.5), B); p.f(E(7, 19, 2.2, 2.6), B);
      p.f(U(E(24, 35, 19, 10.5), E(24, 25, 13.5, 12)), B);
      p.f(E(7, 38, 4.5, 3.2, 0.5), B); p.f(E(41, 38, 4.5, 3.2, -0.5), B);
      p.f(E(15, 22, 2.8, 5, -0.3), L, { flat: true, line: false }); p.dot(36, 40, L, 1); p.dot(33, 43, L, 0);
      p.eye(18, 27, { w: 4.6, h: 5.6, iris: '#1c4a7a' }); p.eye(30, 27, { w: 4.6, h: 5.6, iris: '#1c4a7a' });
      p.mouth(24, 33, 'roar'); p.blush(12.5, 32); p.blush(35.5, 32);
    } },
  kilnhorn: { n: 'Kilnhorn', t: 'ember', t2: 'stone', b: [76, 96, 98, 58], cr: 75, xp: 155,
    learn: [[1, 'bump'], [4, 'cinder'], [8, 'stoneskin'], [12, 'flamelash'], [20, 'inferno'], [22, 'rockslam']],
    d: 'Its horn glows like iron in a forge. Blacksmiths once kept them to light the kiln on cold mornings.',
    draw(p) {
      const Sh = '#3e3242', Hd = '#54445a', Em = '#ff7a2a', Y = '#ffd04a', Lg = '#2e2430', Hn = '#6a5466';
      for (const [a, b, c, d] of [[15, 37, 8, 43], [18, 40, 12, 46], [23, 42, 20, 47], [35, 38, 42, 44], [32, 41, 37, 47], [27, 42, 29, 47]]) p.f(K(a, b, c, d, 1.6, 1.2), Lg);
      p.f(E(30, 29, 16, 12.5), Sh);
      p.f(Rc(30, 17, 1.4, 25), '#241c28', { flat: true, line: false });
      p.f(U(K(21, 21, 25, 27, 0.9), K(25, 27, 22, 33, 0.9), K(37, 20, 34, 26, 0.9), K(34, 26, 39, 32, 0.9), K(26, 35, 33, 37, 0.8)), Em, { flat: true, line: false });
      p.dot(25, 27, Y, 0); p.dot(34, 26, Y, 0); p.dot(22, 33, Y, 0);
      p.f(Pg([[20, 19], [23, 10], [26, 18]]), Hn);
      p.f(E(13, 32, 8.5, 7), Hd);
      p.f(Pg([[8, 29], [1, 19], [2, 8], [6, 3], [7, 13], [14, 26]]), Hn);
      p.f(Pg([[1.5, 13], [2, 8], [6, 3], [6.8, 11]]), Em, { line: false }); p.f(Pg([[3, 8], [5.5, 4.5], [5.5, 8.5]]), Y, { flat: true, line: false });
      p.eye(10.5, 31, { w: 3.4, h: 3.6, glow: '#ffd04a', look: 'angry' }); p.eye(16.5, 31, { w: 3.4, h: 3.6, glow: '#ffd04a', look: 'angry', flip: true });
      p.mouth(13, 36.5, 'fang');
    } }
});
/* ================= starter evolution art: Firewhirl, Geode and Mossback lines ================= */
(() => {
const Wd = '#c8f4ff', Wd2 = '#8ad8f0';
/* ---- fire line: fox head, facing left ---- */
function foxHead(p, k, o = {}) {
  const { F, Cr, In } = k, x = o.x || 15, y = o.y || 16, s = o.s || 1;
  const X = v => x + (v - 15) * s, Y = v => y + (v - 16) * s;
  const earL = Pg([[X(9), Y(11)], [X(7), Y(0)], [X(15), Y(8)]]), earR = Pg([[X(17), Y(8)], [X(23), Y(-1)], [X(24), Y(12)]]);
  p.f(U(E(X(15), Y(16), 9 * s, 7.5 * s), Pg([[X(8), Y(13)], [X(1), Y(19)], [X(10), Y(21)]]), earL, earR), F);
  p.f(E(X(9), Y(19.5), 5.5 * s, 3 * s), Cr, { line: false });
  p.f(Pg([[X(9.5), Y(9.5)], [X(8.5), Y(3.5)], [X(13.5), Y(8.5)]]), In, { flat: true, line: false }); p.f(Pg([[X(18.5), Y(8.5)], [X(22), Y(2.5)], [X(22), Y(10)]]), In, { flat: true, line: false });
  p.eye(X(12), Y(14.5), { w: 4 * s, h: 5 * s, iris: '#8a2a14', look: 'angry' }); p.eye(X(19), Y(14.5), { w: 3.6 * s, h: 5 * s, iris: '#8a2a14', look: 'angry', flip: true });
  p.dot(X(3), Y(18.5), '#2a1010'); p.mouth(X(9), Y(21.5), 'fang');
}
const K2 = { F: '#e8622c', Cr: '#fde3bd', Y: '#ffd04a', O: '#ff9a2a', D: '#6a2a1c', In: '#b83a26' };
const K3 = { F: '#c8392a', Cr: '#fde3bd', Y: '#ffd04a', O: '#ff8a2a', D: '#5a2218', In: '#8e2418', W: '#fff6c0' };
SPECIES.cindervix.draw = function (p) {
  const { F, Cr, Y, O, D } = K2;
  const funnel = Pg([[34, 31], [38, 27], [40, 21], [43, 14], [47.5, 7], [47.5, 3.5], [39, 2], [34, 5], [37, 9], [36, 16], [33, 24]]);
  p.f(funnel, O, { k: 1.5 });
  for (const [x, y, rx] of [[35.5, 25.5, 2.6], [37.8, 19.5, 3.6], [40.4, 13, 4.8], [42.4, 7, 5.6]]) p.f(Ix(funnel, ringF(x, y, rx, rx * 0.42, -0.35, 1)), Y, { flat: true, line: false });
  for (const [x, y] of [[41, 4], [45, 9], [38, 13]]) p.dot(x, y, '#fff6c0');
  p.f(K(34, 34, 36, 44, 3.2, 2.6), F);
  p.f(E(28, 31, 12.5, 7.5, -0.08), F); p.f(E(25, 35.5, 8, 3), Cr, { line: false });
  p.f(K(19, 33, 17, 44.5, 3.2, 2.6), F); p.f(K(26, 34, 26, 44.5, 3.2, 2.6), F);
  p.f(E(17, 45, 3.3, 1.8), D); p.f(E(26, 45, 3.3, 1.8), D); p.f(E(36, 44.5, 3.3, 1.8), D);
  p.f(Pg([[9, 27], [12, 18], [16, 23], [19, 13], [22, 21], [27, 15], [28, 28], [18, 33]]), O, { line: false });
  p.f(Pg([[13, 26], [15, 21], [18, 24], [21, 18], [23, 26], [18, 30]]), Y, { flat: true, line: false });
  foxHead(p, K2);
  for (const [a, b] of [[[6.5, 3.5], [4, -0.5]], [[23, 2.5], [26, -0.5]]]) lnp(p, [a, b], Wd);
  lnp(p, [[12, 46.5], [20, 47.5], [30, 47.2], [40, 46.5]], Wd2, 0.04);
};
SPECIES.vulpyre.draw = function (p) {
  const { F, Cr, Y, O, D, W } = K3;
  const funnel = Pg([[34, 40], [37, 32], [38, 24], [40, 16], [44, 8], [47.8, 2], [47.8, 0], [30, 0], [26, 2], [31, 7], [33, 15], [32, 24], [31, 32]]);
  p.f(funnel, O, { k: 1.6 });
  for (const [x, y, rx] of [[34, 33, 3], [35.4, 26, 4], [37, 18.5, 5.5], [38.6, 11, 7], [40, 4, 8.5]]) p.f(Ix(funnel, ringF(x, y, rx, rx * 0.4, -0.3, 1.1)), Y, { flat: true, line: false });
  for (const [x, y] of [[33, 3], [44, 5], [36, 12], [41, 20]]) p.dot(x, y, W);
  p.f(E(33, 37.5, 9, 7.5), F); p.f(E(38.5, 45.2, 4.6, 1.8), D);
  p.f(E(23, 31, 8.5, 11), F); p.f(E(20, 33.5, 5, 7.5), Cr, { line: false });
  p.f(K(17, 35, 16, 45, 2.9, 2.5), F); p.f(K(24, 36, 24, 45, 2.9, 2.5), F);
  p.f(E(16, 45.5, 3.3, 1.6), D); p.f(E(24, 45.5, 3.3, 1.6), D);
  p.f(Pg([[10, 28], [11.5, 20], [15, 23], [16.5, 15], [21, 21], [26, 14.5], [28, 22.5], [32, 20.5], [29.5, 29], [19, 31]]), O, { line: false });
  // a scarf of wind tied at its throat
  p.f(Pg([[11, 22], [26, 21], [27, 24], [12, 25.5]]), Wd, { k: 1 }); p.f(Pg([[25, 22], [33, 26], [38, 24.5], [34, 29], [26, 25]]), Wd, { k: 1 });
  lnp(p, [[13, 23.5], [25, 22.8]], Wd2);
  foxHead(p, K3, { x: 20, y: 14, s: 0.92 });
  p.f(Pg([[17.5, 8.5], [20.5, 1.5], [23.5, 8.5], [20.5, 10.5]]), Y, { line: false }); p.dot(20.5, 6, W, 0);
};

/* ---- water line: axolotl, front view, with crystal growing from it ---- */
function axoRig(p, k, g, o) {
  const big = g === 3, B = k.B, L = k.L;
  p.f(K(30, 38, 44, 30, big ? 6 : 5, 2.5), B); if (o.tail) o.tail(); else p.f(Pg([[39, 27], [47.5, 21], [47, 37], [41.5, 33]]), k.Fn);
  p.f(E(16.5, 43, big ? 5.6 : 4.8, 3.8), B); p.f(E(31.5, 43, big ? 5.6 : 4.8, 3.8), B);
  p.f(E(24, big ? 32.5 : 33, big ? 13 : 11, big ? 11.5 : 10.5), B); p.f(E(23.5, big ? 34.5 : 35, big ? 8.5 : 7, big ? 8.5 : 7.5), L, { line: false });
  if (o.belly) o.belly();
  const aw = big ? 3.4 : 2.6;
  p.f(K(big ? 12.5 : 14, 29, big ? 6.5 : 9, 37, aw, aw * 0.85), B); p.f(K(big ? 35.5 : 33, 29, big ? 41.5 : 37, 37, aw, aw * 0.85), B);
  if (o.arms) o.arms();
  if (o.shoulders) o.shoulders();
  o.gills(1); o.gills(-1);
  p.f(E(24, big ? 15 : 16, big ? 14 : 13, big ? 10.5 : 10), B);
  p.dot(14.5, 12, k.Sp, 1); p.dot(33.5, 12, k.Sp, 1);
  if (o.crest) o.crest();
  const ey = big ? 15 : 16, look = big ? 'angry' : undefined;
  p.eye(18, ey, { w: 4, h: 5, iris: '#1c3a7a', look }); p.eye(30, ey, { w: 4, h: 5, iris: '#1c3a7a', look, flip: true });
  p.mouth(24, ey + 5, big ? 'fang' : 'smile'); if (!big) { p.blush(13, 20); p.blush(35, 20); }
}
const KB = { B: '#3b8fd8', L: '#d6efff', Fn: '#86d4f6', Sp: '#7cc4f2' };
const KB3 = { B: '#2f74c4', L: '#cfe8ff', Fn: '#7ac8f0', Sp: '#6ab4ea' };
const Cy = '#c8a8ff', Cy2 = '#f0e6ff', Cyd = '#8a6ae0', Gp = '#ff8ab8';
const shard = (p, x, y, h, w, a, c = Cy) => { const dx = Math.sin(a), dy = -Math.cos(a), nx = Math.cos(a), ny = Math.sin(a);
  p.f(Pg([[x - nx * w, y - ny * w], [x - nx * w + dx * h * 0.75, y - ny * w + dy * h * 0.75], [x + dx * h, y + dy * h], [x + nx * w + dx * h * 0.75, y + ny * w + dy * h * 0.75], [x + nx * w, y + ny * w]]), c, { k: 1 });
  p.f(Pg([[x - nx * w * 0.3, y - ny * w * 0.3], [x - nx * w * 0.3 + dx * h * 0.7, y - ny * w * 0.3 + dy * h * 0.7], [x + dx * h * 0.92, y + dy * h * 0.92]]), Cy2, { flat: true, line: false }); };
const agate = (p, cx, cy, rings) => { for (const [r, c] of rings) p.f(Df(E(cx, cy, r[0], r[1]), E(cx, cy, r[0] - r[2], r[1] - r[2])), c, { flat: true, line: false }); };
SPECIES.brooklotl.draw = function (p) {
  axoRig(p, KB, 2, {
    gills: sx => { const X = x => 24 + (x - 24) * sx; for (const [x, y, a] of [[13, 10, -1.0], [12, 16, -1.5], [13, 21, -2.1]]) shard(p, X(x), y, 8.5, 1.9, a * sx, Gp); },
    crest: () => { shard(p, 22, 8, 7, 1.8, -0.25); shard(p, 26, 8, 8.5, 2, 0.2); },
    shoulders: () => { shard(p, 13.5, 28, 4.5, 1.6, -0.6); shard(p, 34.5, 28, 4.5, 1.6, 0.6); },
    belly: () => agate(p, 23.5, 35.4, [[[5.4, 5.6, 0.9], '#e8e0ff'], [[3.6, 3.8, 0.9], '#d6efff'], [[1.8, 2, 0.9], '#e8e0ff']]),
  });
};
SPECIES.tidalotl.draw = function (p) {
  axoRig(p, KB3, 3, {
    gills: sx => { const X = x => 24 + (x - 24) * sx; for (const [x, y, a, h] of [[12, 9, -0.9, 10], [11, 15, -1.5, 11], [12, 21, -2.2, 10]]) shard(p, X(x), y, h, 2.2, a * sx, Gp); },
    // a crest of crystal shaped like a breaking wave
    crest: () => { shard(p, 17, 8, 6, 1.8, -0.7); shard(p, 21, 6.5, 8.5, 2, -0.35); shard(p, 25.5, 6, 10, 2.3, 0.05); shard(p, 30, 7, 7.5, 2, 0.55, Cyd); },
    shoulders: () => { shard(p, 11.5, 27, 6.5, 2, -0.7); shard(p, 14.5, 25.5, 4, 1.4, -0.2, Cyd); shard(p, 36.5, 27, 6.5, 2, 0.7); shard(p, 33.5, 25.5, 4, 1.4, 0.2, Cyd); },
    arms: () => { shard(p, 6, 37, 4, 1.6, -1.3, Cy); shard(p, 42, 37, 4, 1.6, 1.3, Cy); },
    belly: () => agate(p, 23.5, 34.6, [[[7, 7, 1], '#e8e0ff'], [[5, 5, 1], '#cfe8ff'], [[3, 3, 1], '#e8e0ff'], [[1.2, 1.2, 1], '#cfe8ff']]),
    tail: () => { p.f(Pg([[39, 25], [47.8, 18], [47.6, 39], [41.5, 34]]), KB3.Fn); shard(p, 42.5, 29, 5.5, 1.6, 0.9); },
  });
};

/* ---- grass line: deer, facing left, armoured in mossy stone ---- */
function deerRig(p, k, g, o) {
  const big = g === 3, s = big ? 1.12 : 1, lw = big ? 3 : 2.6;
  const { Fr, Cr, Dk } = k;
  p.f(K(36, 31, 37.5, 45, lw, lw * 0.85), Fr); p.f(K(30, 32, 31, 45, lw, lw * 0.85), Fr);
  if (o.tail) o.tail();
  p.f(E(27.5, 27, 13 * s, 8 * s), Fr); p.f(E(26, 31.5, 8 * s, 3), Cr, { line: false });
  if (o.flank) o.flank();
  p.f(K(17, 31, 16, 45, lw, lw * 0.85), Fr); p.f(K(23, 32, 23, 45, lw, lw * 0.85), Fr);
  [[16, 45], [23, 45], [31, 45], [37.5, 45]].forEach(([x, y]) => p.f(E(x, y, lw, 1.4), k.Hf || Dk));
  if (o.back) o.back();
  if (o.collar) o.collar();
  p.f(K(19, 25, 15, 16, big ? 5.2 : 4.6, big ? 4.5 : 4), Fr);
  p.f(E(8, 8, 4, 2, -0.4), Fr); p.f(E(21, 8, 4, 2, 0.4), Fr);
  if (o.antlers) o.antlers();
  p.f(U(E(14, 13, 7, 6.2), E(9, 16, 4.6, 3.6)), Fr); p.f(E(8.5, 17, 3.6, 2.4), Cr, { line: false });
  const look = big ? 'angry' : undefined;
  p.eye(11.5, 12, { w: 3.4, h: 4.5, iris: '#24482a', look }); p.eye(17.5, 12, { w: 3.4, h: 4.5, iris: '#24482a', look, flip: true });
  p.dot(5.5, 16, '#2a1a10'); p.mouth(9, 19, big ? 'flat' : 'smile');
}
const Lf = '#4fae46', L2 = '#86d86a', Rk = '#8e8e98', Rk2 = '#b4b4bc', Ms = '#5aa040', Ms2 = '#8ad060';
const boulder = (p, x, y, rx, ry, rot = 0) => { const b = E(x, y, rx, ry, rot); p.f(b, Rk, { k: 1.5 }); p.f(Ix(b, E(x - rx * 0.2, y - ry * 0.85, rx * 0.95, ry * 0.62)), Ms, { flat: true, line: false }); p.dot(x - rx * 0.35, y - ry * 0.55, Ms2); };
const antler = (p, pts, r) => p.f(chain(pts, r, r * 0.6), Rk2, { k: 1 });
SPECIES.fernhart.draw = function (p) {
  deerRig(p, { Fr: '#9a6a40', Cr: '#efd6ae', Dk: '#4a3a30', Hf: '#5a5a62' }, 2, {
    tail: () => p.f(E(41, 23, 4.5, 2.2, 0.6), Ms),
    back: () => { boulder(p, 24.5, 20, 5.2, 3.4, -0.1); boulder(p, 32, 21, 4.4, 3, 0.1); boulder(p, 38, 22.5, 3, 2.2, 0.2); },
    collar: () => p.f(U(E(17, 24, 5, 3, -0.5), E(21.5, 21.5, 5, 3, -0.2), E(20, 27, 5, 3, 0.2)), Ms2),
    antlers: () => { antler(p, [[11, 9], [6.5, 4.5], [1.5, 3]], 1.5); antler(p, [[6.6, 4.6], [6, 0.8]], 1.1); antler(p, [[17, 9], [22, 4.5], [28, 3]], 1.5); antler(p, [[22, 4.6], [22.8, 0.8]], 1.1);
      for (const [x, y] of [[1.6, 3], [6, 0.9], [28, 3], [22.8, 0.9]]) p.f(E(x, y, 2, 1.3), Ms2, { k: 1 }); },
  });
};
SPECIES.grovestag.draw = function (p) {
  deerRig(p, { Fr: '#7e5634', Cr: '#e4c69a', Dk: '#3a2c22', Hf: '#4a4a52' }, 3, {
    tail: () => p.f(E(42, 22, 4.8, 2.4, 0.6), Ms),
    // a ridge of mossy boulders along its spine, with flowers between the stones
    back: () => { boulder(p, 22, 18.5, 5.4, 4.2, -0.2); boulder(p, 30, 16.5, 6.4, 5); boulder(p, 38, 19, 5, 3.8, 0.2);
      for (const [x, y] of [[28, 11.5], [31.5, 12], [21, 14.2]]) { p.f(K(x, y + 1, x, y - 2, 0.5), Lf, { flat: true, line: false }); p.f(E(x + 0.8, y - 2.4, 1.2, 0.8, 0.4), L2, { flat: true, line: false }); }
      p.dot(36, 15, '#ffd0e0'); p.dot(25, 13.8, '#fff3a0'); },
    collar: () => p.f(U(E(16.5, 24, 5.6, 3.4, -0.5), E(21.5, 21.5, 5.6, 3.4, -0.2), E(20, 27.5, 5.6, 3.4, 0.2)), Ms2),
    flank: () => boulder(p, 33, 31, 3, 2.2),
    antlers: () => { antler(p, [[11, 9], [6, 5], [0.8, 4.5]], 1.9); antler(p, [[6.2, 5.2], [4.5, 0.8]], 1.3); antler(p, [[3, 4.8], [0.6, 1.5]], 1);
      antler(p, [[17, 9], [22.5, 5], [29.5, 4.5]], 1.9); antler(p, [[22.4, 5.2], [24, 0.8]], 1.3); antler(p, [[27, 4.8], [29.5, 1.5]], 1);
      for (const [x, y] of [[0.8, 4.5], [4.5, 0.9], [29.5, 4.5], [24, 0.9]]) p.f(E(x, y, 2.1, 1.4), Ms2, { k: 1 }); p.dot(1, 4, '#ffd0e0'); p.dot(24, 0.4, '#ffd0e0'); },
  });
};
})();
const DEX = ['emberkit', 'cindervix', 'vulpyre', 'puddlop', 'brooklotl', 'tidalotl', 'sprigling', 'fernhart', 'grovestag', 'nibbit', 'thumphare', 'breezle', 'galecrest', 'pebblin', 'granitusk', 'mossnail', 'bloomshell', 'glimmoth', 'stormoth', 'gloop', 'deluglop', 'coalbug', 'kilnhorn'];

/* ================= creature instances ================= */
const LVL_MAX = 100;
const lvTxt = l => l >= 100 ? 'L100' : 'Lv' + l; // keeps a level 100 tag as narrow as the rest
const xpAt = l => l <= 1 ? 0 : Math.floor(0.8 * l ** 3);
function calc(m) {
  const b = SPECIES[m.sp].b, st = (v, iv) => Math.floor((v * 2 + iv) * m.lvl / 100) + 5;
  const old = m.mhp || 0;
  m.mhp = Math.floor((b[0] * 2 + m.iv[0]) * m.lvl / 100) + m.lvl + 10;
  m.atk = st(b[1], m.iv[1]); m.def = st(b[2], m.iv[2]); m.spd = st(b[3], m.iv[3]);
  if (old && m.hp > 0) m.hp = Math.min(m.mhp, m.hp + (m.mhp - old));
}
function mkMon(sp, lvl) {
  const m = { sp, lvl, xp: xpAt(lvl), iv: [irnd(0, 7), irnd(0, 7), irnd(0, 7), irnd(0, 7)], moves: [], hp: 0 };
  const ids = []; for (const [l, id] of SPECIES[sp].learn) if (l <= lvl && !ids.includes(id)) ids.push(id);
  m.moves = ids.slice(-4).map(id => ({ id, pp: MV[id].pp }));
  calc(m); m.hp = m.mhp; return m;
}
const mname = m => m.nick || SPECIES[m.sp].n;
const healMon = m => { m.hp = m.mhp; m.moves.forEach(x => x.pp = MV[x.id].pp); };
