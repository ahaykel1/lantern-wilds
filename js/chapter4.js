'use strict';
/* ================= CHAPTER 4: THE UNLIT HOUR =================
   Sandmere → Glassdune Road → Hourwell (Keeper Sunniva, EMBER) → the Hourglass Ruins, where the Gloam chain Aeonyx,
   who keeps the hours → Coppervale → Starfall Ridge → Starwatch (Keeper Vega, ASTRAL) → the Folded Sky, where they chain
   Orrerix, who keeps every place in its place → Gloam Keep and the Unlit Engine.
   Vesper's plan: with Aeonyx, turn the valley's hours back to the Unlit Hour, the moment before the first lantern was lit;
   with Orrerix, stretch that one moment over every place at once. No first flame, no lanterns, and no bond between a
   person and a wildling, ever. */

/* ---------- a new type: ASTRAL, the light of stars and the shape of time and space ---------- */
TYPES.astral = ['ASTRAL', '#c25ac8'];
EFF.astral = { dragon: 2, ghost: 2, astral: 0.5, stone: 0.5 };
EFF.ghost.astral = 2; EFF.dragon.astral = 0.5;

/* ---------- moves & items ---------- */
Object.assign(MV, {
  stardust: { n: 'Stardust', t: 'astral', p: 40, a: 100, pp: 25 },
  comettail: { n: 'Comet Tail', t: 'astral', p: 65, a: 95, pp: 15 },
  nova: { n: 'Nova', t: 'astral', p: 90, a: 90, pp: 10 },
  gravity: { n: 'Gravity Well', t: 'astral', p: 0, a: 100, pp: 20, foe: ['spd', -2] },
  rewind: { n: 'Rewind', t: 'astral', p: 0, pp: 10, heal: 0.5, healMsg: '{W} turned back time on its wounds!' },
  stillhour: { n: 'Stillhour', t: 'astral', p: 80, a: 90, pp: 5, stop: 0.5 },
  foldstep: { n: 'Fold Step', t: 'astral', p: 55, a: 100, pp: 15, pri: 1 },
  riftrend: { n: 'Rift Rend', t: 'astral', p: 110, a: 90, pp: 5, pierce: true },
  bask: { n: 'Bask', t: 'ember', p: 0, pp: 20, me: ['atk', 1] },
  scorch: { n: 'Noon Scorch', t: 'ember', p: 80, a: 95, pp: 10 },
  dialslam: { n: 'Dial Slam', t: 'stone', p: 85, a: 90, pp: 10 }
});
Object.assign(IT, {
  cometlantern: { n: 'Comet Lantern', price: 450, d: 'Its flame streaks like a falling star. Works wonders on ASTRAL wildlings.', use: 'catch', bonus: 1.5, vs: ['astral', 4] }
});
ITEM_ORDER.splice(ITEM_ORDER.indexOf('dusklantern') + 1, 0, 'cometlantern');

/* ---------- new wildlings ---------- */
Object.assign(SPECIES, {
  lumote: { n: 'Lumote', t: 'astral', b: [48, 58, 50, 72], cr: 150, xp: 62, evo: [44, 'astrelle'],
    learn: [[1, 'stardust'], [1, 'tailwag'], [8, 'dash'], [16, 'dazzle'], [24, 'comettail'], [33, 'gravity'], [40, 'foldstep']],
    d: 'A mote of starlight that fell asleep in a meadow and woke up with a body. It hums when it is happy, and it is always happy.',
    draw(p) {
      const Y = '#ffe98a', Yl = '#fff6c8', T1 = '#9fd8ff', T2 = '#c8b0ff', Bl = '#ffb0c8';
      // a comet tail of sparkles streaming behind it
      [[33.5, 19.5, 3.8, T1], [39, 15.6, 2.8, T2], [43.4, 12.6, 2, T1], [46.4, 10.6, 1.3, T2]].forEach(([x, y, r, c]) => p.f(E(x, y, r, r), c, { k: 1.2 }));
      const st = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5 - 0.1, r = i % 2 ? 7.6 : 15.5; st.push([22 + Math.cos(a) * r, 27 + Math.sin(a) * r]); }
      p.f(Pg(st), Y, { k: 3 });
      p.f(E(22, 29, 7.5, 6.5), Yl, { flat: true, line: false });
      p.eye(18.5, 27, { w: 4.2, h: 5.4, iris: '#5a6ad8' }); p.eye(25.5, 27, { w: 4.2, h: 5.4, iris: '#5a6ad8' });
      p.mouth(22, 32, 'w'); p.blush(15.5, 31, Bl); p.blush(28.5, 31, Bl);
      p.dot(7, 10, Yl); p.dot(38, 33, T1); p.dot(10, 40, T2);
    } },
  astrelle: { n: 'Astrelle', t: 'astral', t2: 'gust', b: [80, 100, 78, 112], cr: 45, xp: 172,
    learn: [[1, 'stardust'], [1, 'tailwag'], [16, 'dazzle'], [24, 'comettail'], [33, 'gravity'], [40, 'foldstep'], [44, 'nova'], [46, 'gale'], [50, 'skydive']],
    d: 'It glides over mountaintops on clear nights. The stars on its body move into new constellations every season.',
    draw(p) {
      const N = '#2e2f7a', Nd = '#23245e', Nl = '#4a4ab0', R1 = '#9fd8ff', R2 = '#e0a8ff', S = '#fff3c0', G = '#ffd27a';
      // two long ribbon streamers like comet tails
      p.f(K(30, 30, 46, 40, 2.6, 0.8), R2, { k: 1 }); p.f(K(29, 33, 44, 46, 2.2, 0.7), R1, { k: 1 });
      // swept-back wings
      p.f(Pg([[18, 22], [26, 12], [38, 2], [42, 4], [36, 16], [30, 26]]), Nl, { k: 2.5 });
      p.f(Pg([[20, 30], [30, 32], [42, 42], [38, 44], [26, 38]]), Nd, { k: 2.5 });
      p.f(E(24, 27, 11, 6.5, -0.25), N, { k: 3 });
      p.f(E(22, 30, 7, 2.6, -0.2), '#5a5ac8', { flat: true, line: false });
      // a little star-shaped crest
      const st = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 2.6 : 6; st.push([12 + Math.cos(a) * r, 13 + Math.sin(a) * r]); }
      p.f(Pg(st), G, { k: 1.4 });
      p.f(E(11, 23, 7.5, 6.5), N, { k: 2.5 });
      p.f(Pg([[4.5, 23], [-1, 26], [5, 26.5]]), G, { k: 1 });
      p.eye(9.5, 22, { w: 3.8, h: 4.4, iris: G, look: 'angry' });
      // its constellation
      const cs = [[20, 25], [25, 23], [30, 26], [33, 21], [36, 12]];
      line48(p, cs, '#7a7ae0', 0.08); cs.forEach(([x, y]) => p.dot(x, y, S));
      p.dot(27, 34, S); p.dot(36, 40, S);
    } },
  dialtle: { n: 'Dialtle', t: 'stone', b: [64, 58, 92, 28], cr: 160, xp: 62, evo: [42, 'solistoise'],
    learn: [[1, 'bump'], [1, 'shellup'], [8, 'rocktoss'], [15, 'dustkick'], [22, 'rockslam'], [30, 'stoneskin'], [37, 'dialslam']],
    d: 'The fin on its shell casts a shadow that tells the time. Desert folk set their clocks by it, and it is never wrong.',
    draw(p) {
      const Sh = '#c8b088', Df2 = '#ebdfbe', Br = '#b8843a', Sk = '#8ab07a', Mk = '#7a6448';
      p.f(K(32, 36, 40, 39, 2.2, 1.2), Sk);
      p.f(K(17, 36, 15, 42, 3, 2.6), Sk); p.f(K(33, 36, 35, 42, 3, 2.6), Sk);
      p.f(E(26, 31, 15, 10), Sh, { k: 3 });
      p.f(E(26, 27, 11, 4.6), Df2, { flat: true });
      // hour marks around the dial, and the gnomon's shadow
      for (let i = 0; i < 7; i++) { const a = Math.PI + i * Math.PI / 6; p.dot(26 + Math.cos(a) * 9, 27.6 + Math.sin(a) * 3.6, Mk); }
      line48(p, [[27, 27], [33, 26]], '#9a8a6a');
      p.f(Pg([[23, 27], [29.5, 13], [31, 27]]), Br, { k: 1.6 });
      p.f(E(26, 38.5, 13, 2), '#a8946a', { flat: true, line: false });
      p.f(E(10, 32, 6.5, 5.5), Sk);
      p.eye(8, 31, { w: 3.4, h: 4.2, iris: '#3a5a2a' });
      p.mouth(4.5, 35, 'smile'); p.blush(11, 35, '#f0b0a0');
      p.f(K(20, 41, 18, 43.5, 2.6, 2.2), Sk); p.f(K(30, 41, 31, 43.5, 2.6, 2.2), Sk);
    } },
  solistoise: { n: 'Solistoise', t: 'stone', t2: 'astral', b: [104, 92, 128, 32], cr: 45, xp: 176,
    learn: [[1, 'bump'], [1, 'shellup'], [22, 'rockslam'], [30, 'stoneskin'], [37, 'dialslam'], [42, 'scorch'], [45, 'comettail'], [48, 'quake'], [52, 'nova']],
    d: 'An ancient tortoise with a sundial plaza on its back. Towns were once built around it, and it never noticed.',
    draw(p) {
      const Sh = '#b89e70', Shd = '#9a8258', Df2 = '#efe2c0', Br = '#c8902e', Sk = '#7a9a68', Ms = '#5f8a4a', Mk = '#7a6448', Sun = '#ffcf5a';
      p.f(K(13, 36, 11, 45, 4, 3.6), Sk); p.f(K(39, 36, 41, 45, 4, 3.6), Sk);
      p.f(E(27, 31, 19, 12), Sh, { k: 3.5 });
      for (const x of [14, 22, 30, 38]) p.f(Rc(x - 1.5, 33, 3, 7), Shd, { flat: true, line: false });
      p.f(E(27, 25, 15, 5.4), Df2, { flat: true });
      for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; p.dot(27 + Math.cos(a) * 12.5, 25.6 + Math.sin(a) * 4.3, Mk); }
      line48(p, [[28, 25], [37, 24]], '#9a8a6a');
      p.f(Pg([[24, 25], [32, 2], [35, 25]]), Br, { k: 1.8 });
      p.f(E(32.4, 9, 2.6, 2.6), Sun, { k: 1 });
      p.f(K(20, 40, 18, 46, 4, 3.6), Sk); p.f(K(34, 40, 36, 46, 4, 3.6), Sk);
      p.f(E(8, 30, 7.5, 6.5), Sk);
      p.f(Pg([[3, 33], [11, 34], [8, 40], [5, 38]]), Ms, { k: 1 });
      p.eye(6.5, 28.5, { w: 3.6, h: 4, iris: '#3a5a2a', lid: Sk, lidAmt: 0.45 });
      p.mouth(2.5, 32, 'flat');
      p.dot(17, 22, Ms, 1); p.dot(38, 21, Ms, 1);
    } },
  basklet: { n: 'Basklet', t: 'ember', t2: 'ground', b: [52, 64, 50, 66], cr: 160, xp: 62, evo: [40, 'solarisk'],
    learn: [[1, 'swipe'], [1, 'glare'], [6, 'cinder'], [12, 'dash'], [16, 'mudshot'], [19, 'bask'], [26, 'flamelash'], [34, 'scorch']],
    d: 'It naps on hot rocks until its frill glows like an ember. Touch it at noon and you will need a new glove.',
    draw(p) {
      const O = '#e8964a', Od = '#c86a30', Bl = '#fbe0b0', Fr = '#ff7a3a', Fy = '#ffd06a';
      p.f(K(34, 38, 44, 30, 2.6, 1.2), O); p.f(K(44, 30, 42, 24, 1.2, 0.9), O);
      p.f(K(18, 41, 15, 45, 2.4, 2), O); p.f(K(29, 41, 31, 45, 2.4, 2), O);
      p.f(E(24, 37, 12, 6.2), O, { k: 2.5 });
      p.f(E(23, 40, 8, 2.4), Bl, { flat: true, line: false });
      for (const x of [19, 24, 29]) p.f(E(x, 34.4, 2, 1.4), Od, { flat: true, line: false });
      p.f(Pg([[10, 23], [14, 19], [17, 22], [19, 18], [20, 25], [21, 32], [10, 32]]), Fr, { k: 1.5 });
      p.f(Pg([[13, 24], [16, 21.5], [18, 25], [18, 30], [12, 30]]), Fy, { flat: true, line: false });
      p.f(E(10, 31, 8, 5.4, -0.1), O);
      p.eye(8.5, 29.5, { w: 3.6, h: 4, iris: '#6a2a1a', lid: O, lidAmt: 0.4 });
      p.mouth(4, 33, 'smile'); p.blush(11, 33, '#ff9a8a');
      p.f(K(13, 40, 11, 44, 2.2, 1.8), O);
    } },
  solarisk: { n: 'Solarisk', t: 'ember', t2: 'ground', b: [82, 112, 76, 100], cr: 45, xp: 174,
    learn: [[1, 'swipe'], [1, 'glare'], [16, 'mudshot'], [19, 'bask'], [26, 'flamelash'], [30, 'tunnel'], [34, 'scorch'], [40, 'inferno'], [47, 'sunflare']],
    d: 'When it flares its frill, the whole desert seems to have two suns. It hunts at noon, when its prey can only squint.',
    draw(p) {
      const O = '#d8582a', Od = '#a83a1e', Bl = '#ffd8a0', F1 = '#ffd04a', F2 = '#ff8a2a', Fc = '#fff2b0';
      p.f(K(30, 34, 46, 40, 3.2, 1), O);
      p.f(K(26, 38, 30, 46, 3.4, 2.6), O); p.f(K(20, 38, 17, 46, 3.4, 2.6), O);
      p.f(E(25, 31, 9, 10, -0.3), O, { k: 2.5 });
      p.f(E(23, 33, 4.6, 7, -0.3), Bl, { flat: true, line: false });
      // the sun-disc frill: flame rays all around the head
      const rays = []; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, r = i % 2 ? 9.5 : 15; rays.push([14 + Math.cos(a) * r, 16 + Math.sin(a) * r]); }
      p.f(Pg(rays), F2, { k: 2 });
      p.f(E(14, 16, 9.5, 9.5), F1, { k: 1.6 });
      p.f(E(14, 16, 6.5, 6.5), Fc, { flat: true, line: false });
      p.f(E(13, 17, 6.2, 5.4), O);
      p.f(Pg([[8, 17], [2, 19], [8.5, 20.5]]), O, { k: 1 });
      p.eye(11.5, 15.5, { w: 3.6, h: 4.4, iris: '#ffe066', look: 'angry' });
      p.mouth(6, 20, 'fang');
      p.f(K(20, 29, 14, 33, 2, 1.6), O);
      for (const [x, y] of [[29, 26], [32, 30], [27, 35]]) p.f(E(x, y, 1.6, 1.2), Od, { flat: true, line: false });
    } },
  aeonyx: { n: 'Aeonyx', t: 'astral', t2: 'dragon', b: [100, 108, 95, 120], cr: 8, xp: 310,
    learn: [[1, 'stardust'], [1, 'dazzle'], [30, 'comettail'], [36, 'rewind'], [42, 'nova'], [44, 'wyrmflame'], [48, 'stillhour']],
    d: "It coils around the hourglass that keeps the world's hours. When it squeezes, the sand stops and time stands still.",
    draw(p) {
      const Bz = '#b08a40', Bzd = '#7a5a28', Gl = '#d8f2f8', Sd = '#e8b456', Bo = '#4a3aa8', Bl = '#8a6ad8', Fn = '#262a6e', Gd = '#f0c860', St = '#fff3c0', Dk = '#1d1626';
      const path = [[13, 13], [18, 15.5], [24, 18.5], [31, 20.5], [37, 22.5], [40.5, 26.5], [36, 30.5], [28, 31.5], [20, 31.8], [12, 32.5], [9, 36], [13, 39.5], [21, 40.6], [30, 40], [37.5, 37.5], [42.5, 33], [45, 27.5], [44.5, 22]];
      const R = i => 3.6 - i * 0.14;
      const seg = (a, b) => U(...path.slice(a, b).map((q, j) => K(...q, ...path[a + j + 1], R(a + j), R(a + j + 1))));
      // the far side of the coil, behind the glass
      p.f(seg(5, 10), Bo, { k: 2 });
      // the hourglass
      p.f(K(15.5, 8, 15.5, 41.5, 1.2), Bzd, { k: 1 }); p.f(K(34.5, 8, 34.5, 41.5, 1.2), Bzd, { k: 1 });
      const tb = Ix(E(25, 15.5, 8.4, 7.6), Rc(0, 8.5, 48, 16)), bb = Ix(E(25, 33.5, 8.4, 7.6), Rc(0, 24, 48, 17)), nk = K(25, 21, 25, 28, 1.3);
      p.f(U(tb, bb, nk), Gl, { k: 1, flat: true });
      p.f(Ix(tb, Rc(0, 17.5, 48, 8)), Sd, { flat: true, line: false }); p.f(Ix(bb, Pg([[15, 41.5], [35, 41.5], [25, 32.5]])), Sd, { flat: true, line: false });
      p.f(Ix(seg(5, 10), U(tb, bb, nk)), '#a8b4e8', { flat: true, line: false });
      lnp(p, [[25, 22], [25, 34]], Sd); p.dot(20.5, 11.5, '#ffffff'); p.dot(20.5, 29, '#ffffff');
      p.f(Rc(12.5, 4.5, 25, 4), Bz, { k: 1 }); p.f(Rc(12.5, 41, 25, 4), Bz, { k: 1 });
      for (const x of [15.5, 34.5]) { p.dot(x, 6.5, St); p.dot(x, 43, St); }
      // the near coils
      p.f(seg(0, 5), Bo, { k: 2 }); p.f(seg(10, 17), Bo, { k: 2 });
      for (const i of [1, 2, 3, 11, 12, 13, 14]) { const [x, y] = path[i]; p.dot(x, y - R(i) + 1.3, Bl); }
      for (const i of [0, 2, 4, 11, 13, 15]) { const [x, y] = path[i]; p.f(Pg([[x - 1.4, y - R(i) + 0.6], [x + 0.8, y - R(i) - 2.4], [x + 1.6, y - R(i) + 0.6]]), Fn, { k: 1 }); }
      for (const [x, y] of [[21, 18], [33, 22], [17, 40], [33, 39], [43, 31]]) p.dot(x, y, St);
      // tail tip: a clock hand
      p.f(Pg([[44.5, 22.5], [42.6, 19], [44.3, 15.5], [46.2, 19]]), Gd, { k: 1 });
      // the head, facing left, jaws open
      p.f(Pg([[14, 7], [17, 2], [19, 8], [22, 4.5], [21.5, 11], [16, 15]]), Fn, { k: 1.5 });
      p.f(K(12, 7.5, 22, 0.5, 1.3, 0.45), Gd, { k: 1 }); p.f(K(13.5, 9, 23.5, 5, 1.1, 0.4), Gd, { k: 1 });
      p.f(U(E(11, 10, 6.2, 4.8, -0.15), K(10, 10.6, 1.8, 12, 3.4, 2.4)), Bo, { k: 2 });
      p.f(K(10, 14, 3.4, 16.5, 1.7, 1.1), Bo, { k: 1 });
      p.f(Pg([[3, 13], [10, 12.6], [10, 14.2], [3.8, 15.6]]), '#3a0e2a', { flat: true, line: false });
      p.dot(4.4, 13.4, '#ffffff'); p.dot(7.4, 13.2, '#ffffff'); p.dot(5.4, 15.2, '#ffffff');
      p.f(Pg([[6, 7.2], [13, 7.2], [11, 8.6]]), Fn, { flat: true, line: false });
      p.eye(9.6, 9.6, { w: 3.2, h: 3.2, iris: '#6af0e8', look: 'angry', c: '#0c0828' });
      p.dot(2.6, 10.6, Dk);
        } },
  orrerix: { n: 'Orrerix', t: 'astral', t2: 'tide', b: [110, 110, 105, 95], cr: 8, xp: 310,
    learn: [[1, 'stardust'], [1, 'gravity'], [30, 'foldstep'], [36, 'torrent'], [42, 'nova'], [48, 'riftrend']],
    d: 'It swims between the stars with the night sky on its back. Its paths stitch every place in the world together.',
    draw(p) {
      const Nv = '#1e2470', Nv2 = '#2c3488', Be = '#b8b0e8', Ne = '#4a3a98', Te = '#2a6aa8', Br = '#e8c060', Brd = '#a07a30', St = '#fff3c0', Cl = '#6a7ae0', Dk = '#1d1626';
      const rc = [21, 26, 24, 5.5, -0.3];
      p.f(Ix(ringF(...rc, 1.4), halfF(rc[0], rc[1], rc[4], false)), Brd, { flat: true });
      p.f(Pg([[38, 13], [41, 4], [47.5, 0.5], [45, 6.5], [47.5, 12], [42.5, 12.5], [39.5, 17]]), Nv, { k: 1.5 });
      p.f(K(29, 22, 40, 13, 6.5, 2.4), Nv, { k: 2 });
      const body = U(E(20, 27, 17.5, 9.6, -0.3), E(9, 30.5, 8.2, 7.4, -0.15));
      p.f(body, Nv, { k: 3 });
      p.f(Ix(body, E(15, 37, 17, 6.4, -0.3)), Be, { flat: true, line: false });
      for (let i = 0; i < 5; i++) lnp(p, [[3 + i * 4.4, 35.3 - i * 1.25 + (i ? 0 : 0.2)], [9 + i * 4.4, 34.6 - i * 1.6]], '#8a80c8', 0.08);
      p.f(Ix(body, E(27, 20, 7, 4, -0.3)), Ne, { flat: true, line: false }); p.f(Ix(body, E(15, 23.5, 4.8, 2.8, -0.3)), Te, { flat: true, line: false });
      const cons = [[13, 24], [18, 21], [24, 20.5], [28, 17], [33, 18.5]]; lnp(p, cons, Cl, 0.06); for (const [x, y] of cons) p.dot(x, y, St);
      for (const [x, y] of [[21, 26], [30, 23], [8, 26.5], [36, 16]]) p.dot(x, y, St);
      // flipper
      p.f(Pg([[14, 34], [20, 33], [25.5, 42], [23.5, 45.5], [17.5, 40]]), Nv2, { k: 1.5 });
      // mouth line and an ancient eye
      lnp(p, [[1.2, 31.5], [5, 32.6], [10.5, 33]], Dk, 0.06);
      lnp(p, [[6.2, 27.2], [10, 26.6]], '#3c46a0');
      p.f(E(8.2, 28.6, 2, 1.7), '#ffd27a', { k: 1 }); p.dot(8.6, 28.9, Dk); p.dot(7.4, 28, '#ffffff');
      p.f(Ix(ringF(...rc, 1.4), halfF(rc[0], rc[1], rc[4], true)), Br, { flat: true });
      const pl = (t, r, c) => { const [x, y] = onRing(rc[0], rc[1], rc[2] - 0.7, rc[3] - 0.7, rc[4], t); p.f(E(x, y, r, r), c, { k: 1 }); };
      pl(1.95, 2.2, '#e86a5a'); pl(0.55, 1.8, '#8ad07a'); pl(1.25, 1.4, '#5ab0e8');
      for (const [x, y] of [[4, 6], [12, 3], [30, 4], [44, 22], [3, 44], [40, 44]]) p.dot(x, y, St);
        } }
});
DEX.push('lumote', 'astrelle', 'dialtle', 'solistoise', 'basklet', 'solarisk', 'aeonyx', 'orrerix');

/* ---------- new tiles: ruins of the hours, and the folded sky ---------- */
// D sundial plate (walkable; step on it to slip between NOW and THEN) · R rubble · A sinkhole · z sandstone floor
// N the starry void · E star-glass floor · O a rift in space (walkable; it carries you somewhere else)
['R', 'A', 'N'].forEach(c => SOLID_OUT.add(c));
Object.assign(ANIM, { D: 1, N: 1, O: 1 });
function disc(c, cx, cy, r, col) { for (let dy = -r; dy <= r; dy++) { const w = Math.floor(Math.sqrt(r * r - dy * dy) + 0.35); R(c, cx - w, cy + dy, w * 2 + 1, 1, col); } }
function sandstone(c, X, Y, tx, ty) {
  R(c, X, Y, 16, 16, '#e2c48a');
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const o = (j + ty) % 2 ? 4 : 0, x = X + ((i * 8 + o) % 16); R(c, x + 1, Y + j * 8 + 1, 7, 6, hash(tx * 2 + i, ty * 2 + j, 5) < 0.5 ? '#ecd29c' : '#e6cb92'); R(c, x + 1, Y + j * 8 + 1, 7, 1, '#f6e2b4'); }
  R(c, X, Y + 7, 16, 1, '#c8a46a'); R(c, X, Y + 15, 16, 1, '#c8a46a');
}
function ruinFloor(c, M, x, y, X, Y) { if (M.floorT === 'z') sandstone(c, X, Y, x, y); else groundT(c, M, x, y, X, Y); }
function sundialPlate(c, X, Y, f) {
  const cx = X + 8, cy = Y + 8, k = '#2a1f2a';
  disc(c, cx, cy, 7, k); disc(c, cx, cy, 6, '#b8843a'); disc(c, cx, cy, 5, '#efdcaa');
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; R(c, Math.round(cx + Math.cos(a) * 4), Math.round(cy + Math.sin(a) * 4), 1, 1, '#9a7448'); }
  const a = -Math.PI / 2 + f * Math.PI / 2; // the hand creeps round
  for (let r = 0; r <= 4; r++) R(c, Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), 1, 1, '#5a3a6a');
  R(c, cx, cy, 1, 1, '#2a1f2a');
  if (f % 2) { R(c, cx - 1, Y + 1, 3, 1, '#fff4c0'); R(c, X + 1, cy - 1, 1, 3, '#fff4c0'); R(c, X + 14, cy - 1, 1, 3, '#fff4c0'); }
}
function rubble(c, X, Y, tx, ty) {
  const k = '#2a1f2a', s = hash(tx, ty, 61) < 0.5;
  const blk = (x, y, w, h) => { R(c, X + x - 1, Y + y - 1, w + 2, h + 2, k); R(c, X + x, Y + y, w, h, '#c89a62'); R(c, X + x, Y + y, w, 1, '#e8c288'); R(c, X + x, Y + y + h - 1, w, 1, '#a87a48'); };
  if (s) { blk(1, 8, 7, 6); blk(8, 6, 6, 8); blk(4, 2, 7, 5); } else { blk(2, 5, 6, 9); blk(9, 9, 5, 5); blk(8, 2, 5, 5); }
  R(c, X + 1, Y + 14, 14, 1, 'rgba(0,0,0,.2)');
}
function sinkhole(c, X, Y, nb) {
  R(c, X, Y, 16, 16, '#3a2416');
  for (let i = 0; i < 5; i++) R(c, X + 2 + i * 3, Y + 6 + (i % 2) * 4, 2, 1, '#5a3a22');
  if (!nb.u) { R(c, X, Y, 16, 3, '#e8c48a'); R(c, X, Y + 3, 16, 2, '#a87a48'); }
  if (!nb.d) { R(c, X, Y + 14, 16, 2, '#d8b478'); }
  if (!nb.l) { R(c, X, Y, 2, 16, '#d8b478'); R(c, X + 2, Y, 1, 16, '#6a4628'); }
  if (!nb.r) { R(c, X + 14, Y, 2, 16, '#d8b478'); R(c, X + 13, Y, 1, 16, '#6a4628'); }
}
function voidT(c, X, Y, tx, ty, nb, f) {
  R(c, X, Y, 16, 16, '#0c0a26');
  for (let k = 0; k < 3; k++) {
    const x = X + 1 + Math.floor(hash(tx, ty, 70 + k) * 14), y = Y + 1 + Math.floor(hash(tx, ty, 80 + k) * 14), on = (f + k + tx) % 2;
    R(c, x, y, 1, 1, on ? '#fff3c0' : '#6a60b0'); if (on && k === 0) { R(c, x - 1, y, 3, 1, '#c8c0ff'); R(c, x, y - 1, 1, 3, '#c8c0ff'); R(c, x, y, 1, 1, '#ffffff'); }
  }
  if (!nb.u) { R(c, X, Y, 16, 4, '#2a2470'); R(c, X, Y + 4, 16, 1, '#1a1650'); } // the side of a floating platform
}
function starGlass(c, X, Y, tx, ty, nb) {
  R(c, X, Y, 16, 16, '#3a3290');
  R(c, X, Y + 7, 16, 1, '#4a42a8'); R(c, X + 7, Y, 1, 16, '#4a42a8');
  if (hash(tx, ty, 91) < 0.3) R(c, X + 3 + Math.floor(hash(tx, ty, 92) * 9), Y + 3 + Math.floor(hash(tx, ty, 93) * 9), 1, 1, '#c8c0ff');
  if (!nb.u) R(c, X, Y, 16, 1, '#9a8ae8'); if (!nb.l) R(c, X, Y, 1, 16, '#8a7ad8'); if (!nb.r) R(c, X + 15, Y, 1, 16, '#5a4ab8'); if (!nb.d) R(c, X, Y + 15, 16, 1, '#2a2470');
}
function riftT(c, X, Y, f) {
  const cx = X + 8, cy = Y + 8;
  for (const [r, col] of [[7, '#1a1040'], [6, '#5a3aa8'], [4, '#b08af0'], [2, '#e8dcff']]) { for (let dy = -Math.round(r * 0.7); dy <= Math.round(r * 0.7); dy++) { const w = Math.floor(r * Math.sqrt(Math.max(0, 1 - (dy / (r * 0.7)) ** 2))); R(c, cx - w, cy + dy, w * 2 + 1, 1, col); } }
  for (let i = 0; i < 3; i++) { const a = f * 2.1 + i * 2.09; R(c, Math.round(cx + Math.cos(a) * 6), Math.round(cy + Math.sin(a) * 4), 2, 1, '#62d8f0'); }
}
{
  const dt0 = drawTile;
  drawTile = function (c, M, ch, x, y, X, Y, f = 0) {
    if (!M.indoor) switch (ch) {
      case 'z': return sandstone(c, X, Y, x, y);
      case 'D': ruinFloor(c, M, x, y, X, Y); return sundialPlate(c, X, Y, f);
      case 'R': ruinFloor(c, M, x, y, X, Y); return rubble(c, X, Y, x, y);
      case 'A': return sinkhole(c, X, Y, nbOf(M, x, y, 'A'));
      case 'N': return voidT(c, X, Y, x, y, nbOf(M, x, y, 'N'), f);
      case 'E': return starGlass(c, X, Y, x, y, nbOf(M, x, y, 'EOK'));
      case 'O': starGlass(c, X, Y, x, y, { u: 1, d: 1, l: 1, r: 1 }); return riftT(c, X, Y, f);
    }
    return dt0(c, M, ch, x, y, X, Y, f);
  };
}

/* ---------- an observatory dome ---------- */
{
  const b0 = building;
  building = function (c, b) {
    if (b.kind !== 'dome') return b0(c, b);
    b0(c, Object.assign({}, b, { kind: 'hall' }));
    const X = b.x * 16, Y = b.y * 16, w = b.w * 16, h = b.h * 16, k = '#2a1f2a', roofH = h - 34, cx = X + w / 2, r = Math.min(w / 2 - 3, roofH + 6), base = Y + roofH + 2;
    // the dome sits on the walls, with a slit open to the sky and a telescope poking out
    for (let dy = 0; dy <= r; dy++) { const ww = Math.floor(Math.sqrt(r * r - dy * dy)); R(c, cx - ww - 1, base - dy - 1, ww * 2 + 2, 1, k); }
    for (let dy = 0; dy < r; dy++) { const ww = Math.floor(Math.sqrt((r - 1) ** 2 - dy * dy)); const t = dy / r; R(c, cx - ww, base - dy, ww * 2, 1, t > 0.75 ? '#f4f2fa' : t > 0.35 ? '#dcd8ea' : '#bdb6d2'); R(c, cx - ww, base - dy, 2, 1, '#a8a0c4'); }
    R(c, cx - 3, base - r + 1, 6, r - 2, '#2a2456'); R(c, cx - 2, base - r + 2, 4, r - 4, '#3a3478'); R(c, cx - 1, base - r + 4, 1, 1, '#fff3c0'); R(c, cx + 1, base - r + 9, 1, 1, '#fff3c0');
    R(c, cx + 2, base - r - 4, 10, 5, k); R(c, cx + 3, base - r - 3, 8, 3, '#8a96b8'); R(c, cx + 9, base - r - 4, 3, 5, '#5a6488');
    for (let i = -2; i <= 2; i++) R(c, cx + i * 10, base - 1, 1, 2, '#8a84a4');
  };
}

/* ---------- battle backgrounds ---------- */
{
  const bg0 = battleBg;
  battleBg = function (kind) {
    if (!['ruins', 'stars', 'keep', 'glass'].includes(kind)) return bg0(kind);
    if (BGC[kind]) return BGC[kind];
    const c = mk(W, H), x = c2d(c);
    const sky = { ruins: ['#e8904a', '#ffe2a0'], stars: ['#0a0a2a', '#3a2a7a'], keep: ['#120a26', '#3a1e52'], glass: ['#f0a050', '#ffeab0'] }[kind];
    for (let y = 0; y < 80; y++) { const t = y / 80, band = Math.floor(t * 7) / 7; x.fillStyle = lerpHex(sky[0], sky[1], band); x.fillRect(0, y, W, 1); }
    if (kind === 'ruins' || kind === 'glass') {
      x.fillStyle = '#fff2c0'; x.beginPath(); x.arc(140, 22, 11, 0, 7); x.fill();
      hills(x, 60, '#d89a5a', 0.05, 8, 3);
      if (kind === 'ruins') for (const px of [14, 46, 118, 150]) { x.fillStyle = '#3a2416'; x.fillRect(px - 1, 22, 12, 56); x.fillStyle = '#d8aa6a'; x.fillRect(px, 23, 10, 54); x.fillStyle = '#f0cc8a'; x.fillRect(px + 1, 23, 2, 54); x.fillStyle = '#b8864a'; x.fillRect(px + 8, 23, 2, 54); x.fillStyle = '#3a2416'; x.fillRect(px - 3, 20, 16, 4); x.fillStyle = '#e8c48a'; x.fillRect(px - 2, 21, 14, 2); }
      else for (let i = 0; i < 5; i++) { const cx = 20 + i * 34; x.fillStyle = '#2f5a3a'; x.fillRect(cx, 50, 3, 22); x.fillRect(cx - 4, 56, 4, 2); x.fillRect(cx + 3, 60, 4, 2); }
      x.fillStyle = '#e8c890'; x.fillRect(0, 76, W, H - 76);
      for (let i = 0; i < 90; i++) { x.fillStyle = i % 3 ? '#d4b070' : '#f6e2b0'; x.fillRect(Math.floor(hash(i, 3, 12) * W), 78 + Math.floor(hash(i, 4, 12) * 100), 2, 1); }
      if (kind === 'ruins') { x.strokeStyle = '#b8843a'; x.lineWidth = 2; x.beginPath(); x.ellipse(88, 128, 60, 16, 0, 0, 7); x.stroke(); }
    } else if (kind === 'stars') {
      for (let i = 0; i < 70; i++) { x.fillStyle = i % 5 ? '#c8c0ff' : '#fff3c0'; x.fillRect(Math.floor(hash(i, 1, 13) * W), Math.floor(hash(i, 2, 13) * 74), 1, 1); }
      x.fillStyle = 'rgba(98,216,240,.16)'; for (let i = 0; i < W; i++) { const y = 26 + Math.sin(i * 0.05) * 8; x.fillRect(i, y, 1, 10 + Math.sin(i * 0.11) * 4); }
      hills(x, 64, '#1e1a4a', 0.05, 10, 6);
      x.fillStyle = '#2a2470'; x.fillRect(0, 76, W, H - 76);
      for (let r = 0; r < 7; r++) for (let i = 0; i < 12; i++) { x.fillStyle = (r + i) % 2 ? '#3a3290' : '#322a80'; x.fillRect(i * 16, 78 + r * 16, 15, 15); }
    } else {
      // gears and a great clock face in the dark
      x.strokeStyle = '#5a3a7a'; x.lineWidth = 3; x.beginPath(); x.arc(88, 34, 26, 0, 7); x.stroke();
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; x.fillStyle = '#8a6ab0'; x.fillRect(Math.round(88 + Math.cos(a) * 21) - 1, Math.round(34 + Math.sin(a) * 21) - 1, 2, 2); }
      x.fillStyle = '#c8a0f0'; x.fillRect(87, 14, 2, 20); x.fillRect(88, 33, 14, 2);
      for (const [gx, gy, r] of [[22, 40, 14], [152, 30, 18]]) { x.fillStyle = '#2a1a40'; x.beginPath(); x.arc(gx, gy, r, 0, 7); x.fill(); x.fillStyle = '#3a2856'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; x.fillRect(Math.round(gx + Math.cos(a) * r) - 2, Math.round(gy + Math.sin(a) * r) - 2, 4, 4); } }
      x.fillStyle = '#2a1e3a'; x.fillRect(0, 76, W, H - 76);
      for (let r = 0; r < 7; r++) for (let i = 0; i < 12; i++) { x.fillStyle = (r + i) % 2 ? '#342648' : '#3c2c52'; x.fillRect(i * 16 - (r % 2) * 8, 78 + r * 16, 15, 15); }
    }
    return (BGC[kind] = c);
  };
}

/* ---------- sounds ---------- */
{
  const sfx0 = Snd.sfx;
  Snd.sfx = function (n) {
    if (!this.ac) return;
    const t = this.ac.currentTime + 0.005, T = (f, o, d, w = 'square', v = 0.09, sl) => this.note(f, t + o, d, w, v, sl);
    if (n === 'astral') { for (let i = 0; i < 6; i++) T(880 * 2 ** ([0, 4, 7, 11, 14, 19][i] / 12), i * 0.05, 0.12, 'sine', 0.1); T(220, 0, 0.4, 'triangle', 0.08, 2); return; }
    if (n === 'tock') { T(1760, 0, 0.03, 'square', 0.06); T(1175, 0.22, 0.03, 'square', 0.06); T(880, 0.44, 0.05, 'square', 0.05); return; }
    if (n === 'warp') { T(220, 0, 0.45, 'sine', 0.14, 6); T(330, 0.05, 0.4, 'triangle', 0.08, 4); this.noise(t, 0.3, 0.08, 2600); return; }
    if (n === 'era') { for (let i = 0; i < 4; i++) T(1318 / 2 ** (i / 4), i * 0.07, 0.18, 'sine', 0.1); T(165, 0, 0.6, 'triangle', 0.12, 0.5); return; }
    return sfx0.call(this, n);
  };
}
{
  const mf0 = Battle.prototype.moveFx;
  Battle.prototype.moveFx = async function (side, mv) {
    if (mv.t !== 'astral') return mf0.call(this, side, mv);
    const from = this.pos(side), to = this.pos(side === 'me' ? 'foe' : 'me');
    Snd.sfx('astral');
    for (let i = 0; i < 9; i++) { const a = i * 0.7; this.fx.push({ x: to[0] + Math.cos(a) * 34, y: to[1] + Math.sin(a) * 20, vx: -Math.cos(a) * 60, vy: -Math.sin(a) * 36, life: 0.55, delay: i * 0.04, c: i % 3 ? '#e0a8ff' : '#fff3c0', w: 2, h: 2 }); }
    this.shoot(from, to, ['#c25ac8', '#fff3c0', '#9fd8ff'], 14, 0.42, 3, 6); await wait(460);
    this.flash = { c: '#2a1a60', t: G.time }; this.burst(to, ['#fff3c0', '#e0a8ff', '#9fd8ff', '#ffffff'], 20, 70); await wait(200);
  };
}

/* ---------- music ---------- */
Object.assign(SONGS, {
  ruins: { bpm: 96, ch: [
    { v: 0.045, s: 'E5 . F5 . G#5 . A5 . | B5 . A5 . G#5 . F5 . | E5 . . . B4 . . . | C5 . B4 . A4 . . - | E5 . F5 . G#5 . B5 . | C6 . B5 . A5 . G#5 . | F5 . E5 . F5 . G#5 . | E5 . . . . . - -' },
    { w: 'triangle', v: 0.15, s: 'E2 . E3 . E2 . E3 . | E2 . E3 . E2 . E3 . | A1 . A2 . A1 . A2 . | F2 . F3 . F2 . F3 . | E2 . E3 . E2 . E3 . | A1 . A2 . A1 . A2 . | D2 . D3 . F2 . F3 . | E2 . E3 . E2 . B1 .' },
    { w: 'sine', v: 0.03, s: 'B6 - - - E6 - - - | B6 - - - E6 - - - | B6 - - - E6 - - - | B6 - - - E6 - - - | B6 - - - E6 - - - | B6 - - - E6 - - - | B6 - - - E6 - - - | B6 - - - E6 - - -' }] },
  stars: { bpm: 80, ch: [
    { w: 'sine', v: 0.06, s: 'E5 . G#5 . B5 . D#6 . | C#6 . B5 . G#5 . . . | A5 . C#6 . E6 . . . | D#6 . C#6 . B5 . . . | E5 . G#5 . B5 . E6 . | F#6 . E6 . D#6 . B5 . | C#6 . B5 . A5 . F#5 . | G#5 . . . . . - -' },
    { w: 'triangle', v: 0.1, s: 'E3 B3 E4 G#4 E3 B3 E4 G#4 | C#3 G#3 C#4 E4 C#3 G#3 C#4 E4 | A2 E3 A3 C#4 A2 E3 A3 C#4 | B2 F#3 B3 D#4 B2 F#3 B3 D#4 | E3 B3 E4 G#4 E3 B3 E4 G#4 | C#3 G#3 C#4 E4 C#3 G#3 C#4 E4 | F#2 C#3 F#3 A3 F#2 C#3 F#3 A3 | B2 F#3 B3 D#4 B2 F#3 B3 D#4' },
    { v: 0.018, s: '- - - - B6 - - - | - - E7 - - - - - | - - - - C#7 - - - | - - - - - - D#7 - | - - - - B6 - - - | - - G#6 - - - - - | - - - - A6 - - - | - - - - - - B6 -' }] },
  rift: { bpm: 70, ch: [
    { w: 'sine', v: 0.06, s: 'C5 . . . D5 . . . | E5 . . . F#5 . . . | G#5 . . . A#5 . . . | C6 . . . . . - - | A#5 . . . G#5 . . . | F#5 . . . E5 . . . | D5 . . . E5 . . . | C5 . . . . . - -' },
    { w: 'triangle', v: 0.14, s: 'C2 . . . . . . . | D2 . . . . . . . | E2 . . . . . . . | F#2 . . . . . . . | G#2 . . . . . . . | F#2 . . . . . . . | E2 . . . . . . . | D2 . . . . . . .' },
    { v: 0.02, s: 'G#6 - E6 - C6 - E6 - | A#6 - F#6 - D6 - F#6 - | C7 - G#6 - E6 - G#6 - | D7 - A#6 - F#6 - A#6 - | C7 - G#6 - E6 - G#6 - | A#6 - F#6 - D6 - F#6 - | G#6 - E6 - C6 - E6 - | F#6 - D6 - C6 - D6 -' }] },
  legend2: { bpm: 188, ch: [
    { v: 0.05, s: 'D5 F5 A5 D6 C6 A5 F5 A5 | Bb5 . A5 . G5 . F5 . | E5 G5 Bb5 E6 D6 Bb5 G5 Bb5 | A5 . . . C#6 . E6 . | D6 . C6 . A5 . F5 . | G5 . Bb5 . D6 . F6 . | E6 D6 C#6 Bb5 A5 G5 F5 E5 | D5 . . . A5 . D6 .' },
    { w: 'triangle', v: 0.17, s: 'D2 D3 D2 D3 D2 D3 D2 D3 | Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 | G1 G2 G1 G2 G1 G2 G1 G2 | A1 A2 A1 A2 A1 A2 A1 A2 | D2 D3 D2 D3 D2 D3 D2 D3 | G1 G2 G1 G2 G1 G2 G1 G2 | A1 A2 A1 A2 A1 A2 A1 A2 | D2 D3 D2 D3 A1 A2 A1 A2' },
    { w: 'sine', v: 0.03, s: 'A6 - - - E6 - - - | A6 - - - E6 - - - | A6 - - - E6 - - - | A6 - - - E6 - - - | A6 - - - E6 - - - | A6 - - - E6 - - - | A6 - - - E6 - - - | A6 - - - E6 - - -' }] },
  unlit: { bpm: 172, ch: [
    { v: 0.05, s: 'B4 D5 F#5 B5 A5 F#5 D5 F#5 | G5 . F#5 . E5 . D5 . | C#5 E5 G5 C#6 B5 G5 E5 G5 | F#5 . . . A#5 . C#6 . | B5 . A5 . F#5 . D5 . | E5 . G5 . B5 . D6 . | C#6 B5 A#5 G5 F#5 E5 D5 C#5 | B4 . . . F#5 . B5 .' },
    { w: 'triangle', v: 0.17, s: 'B1 B2 B1 B2 B1 B2 B1 B2 | G1 G2 G1 G2 G1 G2 G1 G2 | A1 A2 A1 A2 A1 A2 A1 A2 | F#1 F#2 F#1 F#2 F#1 F#2 F#1 F#2 | B1 B2 B1 B2 B1 B2 B1 B2 | E1 E2 E1 E2 E1 E2 E1 E2 | F#1 F#2 F#1 F#2 F#1 F#2 F#1 F#2 | B1 B2 B1 B2 F#1 F#2 F#1 F#2' },
    { w: 'sine', v: 0.03, s: 'F#6 - - - - - B5 - | F#6 - - - - - B5 - | F#6 - - - - - B5 - | F#6 - - - - - B5 - | F#6 - - - - - B5 - | F#6 - - - - - B5 - | F#6 - - - - - B5 - | F#6 - - - - - B5 -' }] }
});

/* ---------- crests ---------- */
CRESTS.push({ flag: 'sunniva', n: 'CINDER', c: '#e8693a', g: '#ffd06a', gem: '#fff0c0' }, { flag: 'vega', n: 'STAR', c: '#c25ac8', g: '#e8c8ff', gem: '#fff3c0' });

/* ---------- people ---------- */
Object.assign(LOOKS, {
  quill: { h: '#5a6a7a', H: '#3a4656', c: '#3a3460', C: '#262044', p: '#24163a', sk: 'a', fit: { glasses: 'specs_gold' } },
  sunniva: { h: '#f2a03a', H: '#c06a1a', c: '#f4d07a', C: '#c8a04a', p: '#a8542a', sk: 'c' },
  vega: { h: '#2a2a5a', H: '#16163a', c: '#8a5ad0', C: '#5f3aa0', p: '#2a2a4a', sk: 'b', fit: { glasses: 'specs_black' } },
  echo: { h: '#f4e2a8', H: '#d0b878', c: '#f4e8c0', C: '#d8c490', p: '#c8a86a', sk: 'g' },
  stargazer: { h: '#5a4a7a', H: '#3a2e54', c: '#3a4a8a', C: '#2a3466', p: '#2a2a3a', sk: 'c' },
  nomad: { h: '#3a2a1a', H: '#24180e', c: '#e8c98a', C: '#b8985a', p: '#8a5a3a', sk: 'c' },
  digger: { h: '#c8683a', H: '#9a4a24', c: '#8a9a5a', C: '#5f6e3a', p: '#5a4a3a', sk: 'b' },
  little: { h: '#f2c443', H: '#c0901f', c: '#e8693a', C: '#b84a24', p: '#3b5a9a', sk: 'a' },
  vkid: { h: '#dcd6ee', H: '#9a92b8', c: '#e8c443', C: '#b8942a', p: '#4a4458', sk: 'g' }
});
// thought bubbles: '?' for puzzled, '...' for lost for words
{
  const b0 = bubble;
  bubble = function (c, x, y, ch = '!') {
    if (ch !== '?' && ch !== '...') return b0(c, x, y, ch);
    R(c, x + 3, y, 10, 11, '#231a2b'); R(c, x + 2, y + 1, 12, 9, '#231a2b'); R(c, x + 4, y + 1, 8, 9, '#fff'); R(c, x + 3, y + 2, 10, 7, '#fff'); R(c, x + 7, y + 11, 2, 2, '#231a2b');
    if (ch === '?') { R(c, x + 6, y + 2, 4, 1, '#3f6ad8'); R(c, x + 9, y + 3, 1, 2, '#3f6ad8'); R(c, x + 7, y + 5, 2, 1, '#3f6ad8'); R(c, x + 7, y + 6, 1, 1, '#3f6ad8'); R(c, x + 7, y + 8, 1, 1, '#3f6ad8'); }
    else for (let i = 0; i < 3; i++) R(c, x + 4 + i * 3, y + 6, 2, 2, '#5a4a6a');
  };
}

/* ---------- ruin walls: sandstone blocks, worn down NOW, freshly painted THEN ---------- */
SOLID_OUT.add('W');
function ruinWall(c, M, X, Y, tx, ty, nb) {
  const k = '#2a1f2a', old = M.era !== 'then', h = hash(tx, ty, 41);
  if (nb.d) { // the flat top of a wall
    R(c, X, Y, 16, 16, old ? '#a88452' : '#c0945a'); R(c, X + 1, Y + 1, 14, 14, old ? '#b8925e' : '#d2a66a');
    if (old) { if (h < 0.3) { const x0 = X + 3 + Math.floor(h * 20); for (let i = 0; i < 5; i++) R(c, x0 + i, Y + 4 + i + (i > 2 ? 1 : 0), 1, 1, '#8e6c44'); } }
    else if (h < 0.5) R(c, X + 3 + Math.floor(h * 16), Y + 4 + Math.floor(h * 12), 2, 1, '#e4bc80');
    if (!nb.u) { R(c, X, Y, 16, 1, k); R(c, X, Y + 1, 16, 1, old ? '#d0aa72' : '#f0cc8e'); }
    if (!nb.l) R(c, X, Y, 1, 16, k); if (!nb.r) R(c, X + 15, Y, 1, 16, k);
    return;
  }
  // the face of a wall: courses of blocks
  R(c, X, Y, 16, 16, old ? '#7a5a36' : '#8a6438');
  for (let j = 0; j < 4; j++) {
    const o = (j + ty) % 2 ? 4 : 0, y = Y + j * 4;
    for (let xs = X - 8 + o; xs < X + 16; xs += 8) {
      const a = Math.max(X, xs), b = Math.min(X + 16, xs + 7); if (b <= a) continue;
      const v = hash(tx * 3 + Math.floor((xs - X + 8) / 8), ty * 4 + j, 43);
      R(c, a, y, b - a, 3, old ? (v < 0.5 ? '#b88c58' : '#ac8250') : (v < 0.5 ? '#d2a066' : '#c8965e')); R(c, a, y, b - a, 1, old ? '#cca06a' : '#e8bc80');
    }
  }
  if (old) {
    if (h < 0.3) { for (let i = 0; i < 6; i++) R(c, X + 5 + (i % 2), Y + 2 + i * 2, 1, 2, '#4a3220'); }
    else if (h > 0.82) { R(c, X + 8, Y + 4, 7, 3, '#3a2416'); }
    if (hash(tx, ty, 44) < 0.5) { R(c, X + 2, Y + 13, 8, 3, '#d8b478'); R(c, X + 4, Y + 12, 4, 1, '#e2c48a'); }
  } else {
    R(c, X, Y + 7, 16, 2, '#e8b84a'); R(c, X, Y + 7, 16, 1, '#fff0b0');
    if (h < 0.25) { const gx = X + 6; R(c, gx, Y + 1, 5, 1, '#5a3a6a'); R(c, gx + 1, Y + 2, 3, 1, '#5a3a6a'); R(c, gx + 2, Y + 3, 1, 1, '#5a3a6a'); R(c, gx + 1, Y + 4, 3, 1, '#5a3a6a'); R(c, gx, Y + 5, 5, 1, '#5a3a6a'); }
  }
  if (!nb.u) { R(c, X, Y, 16, 1, k); R(c, X, Y + 1, 16, 1, old ? '#d0aa72' : '#f0cc8e'); }
  R(c, X, Y + 15, 16, 1, '#4a3220');
  if (!nb.l) R(c, X, Y, 1, 16, k); if (!nb.r) R(c, X + 15, Y, 1, 16, k);
}
function ruinDoor(c, M, X, Y, tx, ty) {
  ruinWall(c, M, X, Y, tx, ty, { u: 1, d: 0, l: 1, r: 1 });
  const k = '#2a1f2a';
  R(c, X + 3, Y + 4, 10, 12, k); R(c, X + 4, Y + 2, 8, 2, k); R(c, X + 4, Y + 4, 8, 12, '#160c12'); R(c, X + 5, Y + 3, 6, 1, '#160c12');
  R(c, X + 4, Y + 14, 8, 2, '#3a2416'); R(c, X + 2, Y + 4, 1, 12, '#e8bc80'); R(c, X + 13, Y + 4, 1, 12, '#6a4628');
}
{
  const dt1 = drawTile;
  drawTile = function (c, M, ch, x, y, X, Y, f = 0) {
    if (!M.indoor && ch === 'W') return ruinWall(c, M, X, Y, x, y, nbOf(M, x, y, 'WI'));
    if (!M.indoor && ch === 'I') return ruinDoor(c, M, X, Y, x, y);
    return dt1(c, M, ch, x, y, X, Y, f);
  };
}

/* ---------- Warden Ivy, after the shrine ---------- */
{
  const ivy0 = talkIvy;
  talkIvy = async function () {
    if (!fl('ch3') || fl('ch4')) return ivy0();
    await say("IVY: {P}! You found your way out of Veilux's dream. Juno told me everything. Let me look after your team.");
    await healAll();
    if (fl('aeonyx_taken')) return say("IVY: The Gloam took the Keeper of Time? Then Vesper will want the Keeper of Space next.|Starwatch sits on the ridge past Coppervale. If Orrerix lives anywhere, it's up among the stars there.");
    await say("IVY: Vesper dropped her notebook at the shrine. Most of it is in an old cipher, but two names repeat on every page:|AEONYX, who keeps the hours, and ORRERIX, who keeps every place in its place.");
    await say("IVY: The notes say the Keeper of Time sleeps in ruins east of Sandmere, past the Glassdune Road.|Whatever Vesper wants with them, it can't be good. Be careful out there, {P}.");
    setf('ivy4');
  };
}

/* ================= chapter 4 maps ================= */
// Sandmere opens to the east, Coppervale to the east, once chapter 3 is done
{
  const M = MAPS.sandmere; M.rows[15] = M.rows[15].slice(0, 22) + '==';
  M.warps.push({ x: 23, y: 15, to: 'glassdune', tx: 1, ty: 13, dir: 'right' });
  M.signs['21,14'] = 'EAST: GLASSDUNE ROAD|To Hourwell, the town of the Great Sundial.';
  M.rows[14] = M.rows[14].slice(0, 21) + 'S' + M.rows[14].slice(22);
  M.npcs.push({ id: 'sg3', look: 'guard', x: 22, y: 15, dir: 'left', cond: () => !fl('ch3'), talk: async () => say("GUARD: The Glassdune Road is closed while that light burns over the shrine. Keeper Ocher's orders.") });
  const C = MAPS.coppervale; C.rows[7] = C.rows[7].slice(0, 33) + '===';
  C.warps.push({ x: 35, y: 7, to: 'starfall', tx: 1, ty: 26, dir: 'right' });
  C.npcs.push({ id: 'cg9', look: 'guard', x: 34, y: 7, dir: 'left', cond: () => !fl('aeonyx_taken'), talk: async () => say(fl('ch3') ? "GUARD: The Starfall Ridge road? Rockslides, kid. We're still digging it out.|Come back in a few days." : "GUARD: The ridge road is closed. Rockslides all the way up to Starwatch.") });
}
const ch4g = 'Gloam Snuffer';
Object.assign(MAPS, {
  glassdune: {
    name: 'Glassdune Road', music: 'canyon', border: 'Y', ground: ':', bg: 'glass', rate: 0.12, desert: true,
    enc: [['basklet', 22, 37, 39], ['dialtle', 22, 37, 39], ['sandillo', 16, 38, 40], ['snoutle', 14, 38, 40], ['excavole', 10, 39, 41], ['armadune', 8, 39, 41], ['solarisk', 4, 40, 41], ['solistoise', 4, 40, 41]],
    rows: [
      'YYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY',
      'Y:rrrrrrYrrrrrddddd::"":K:rrrrrrrr::ddddd::::Y',
      'Y:^^^rrrrrrrrrddddd::"":::rrrrrerr::ddddd::::Y',
      'Y:^^^rrrrprrrrddddd:K""ddddrrorr""":ddddd::p:Y',
      'Y:rrrerrrrrYrrddddd::::ddddrrrrr""":dddYd::::Y',
      'Y:rrrrrrrrrrrrdddddp:::dddd:::::q::::::::::S:Y',
      'Y::K::ddddddd:ddddd::::dddd:==================',
      'Y::p::ddddddd=========:::q::=::::::::::::::::Y',
      'Y:::::ddddddd=::""":r=rrrrqr=rdddd:::::::^^^:Y',
      'Y:"""":::::::=:K""Y:r=rr"""r=rdddd:::::::^^^:Y',
      'Y:"""":=======::""":r=rr"""r=rdddd:::::e:^^^:Y',
      'Y:"""":=::"""::::::er=rrrrrr=rdddd:::::::::::Y',
      'Y:S:Y::=::""":::::::r========r::::::::::::K:YY',
      '========::o::::ddddddSrrrrrrrr:::rr""""rrrrr:Y',
      'Y:::::::::::e::ddddddrJrrrrKrrY::rr""""rdddddY',
      'Yddddddd:::::Y:ddddddrr~~~r^^^:::rrrrrrrdddddY',
      'Yddddddd:ddddd:dddddd::~~~:^^^:::rprrrrrdddddY',
      'Yddddddd:ddddd:dddddd:::::J^^^:K:rrrrrordddddY',
      'Yddddddd:ddddd:dddddd:::::::::::::::::::dddddY',
      'YYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY'],
    warps: [{ x: 0, y: 13, to: 'sandmere', tx: 22, ty: 15, dir: 'left' }, { x: 45, y: 6, to: 'hourwell', tx: 1, ty: 10, dir: 'right' }],
    signs: { '2,12': 'GLASSDUNE ROAD|East: Hourwell. Carry water, and keep to the trail!|"Where the stars fell, the sand turned to glass."', '21,13': 'WATERHOLE|The only fresh water between Sandmere and Hourwell. Rest a while in the shade.', '43,5': 'HOURWELL, just ahead!|Town of the Great Sundial.' },
    items: [{ x: 1, y: 1, item: 'starlantern', n: 3, flag: 'i_gd1' }, { x: 39, y: 18, item: 'grandtonic', n: 1, flag: 'i_gd2' }, { x: 19, y: 1, item: 'leaf', n: 2, flag: 'i_gd3' }, { x: 44, y: 1, item: 'bigtonic', n: 2, flag: 'i_gd4' }],
    hud: () => desertAir(MAPS.glassdune, Math.max(0, 1 - Math.abs(World.p.x - 34) / 6) * 0.85),
    over: (c, cx, cy) => mirage(c, cx, cy, 36, 10.5),
    npcs: [
      { id: 'kesh', look: 'nomad', x: 10, y: 11, dir: 'up', tamer: { name: 'Nomad Kesh', team: [['basklet', 38], ['sandillo', 38], ['dialtle', 39]], sight: 1, flag: 't_kesh', intro: "KESH: The dunes sing at night, did you know? Let's make some noise of our own!", lose: "KESH: The dunes will sing about this one.", after: "KESH: Basklets sunbathe on the glass all day. Hit them with TIDE and they sizzle right out." } },
      { id: 'pia', look: 'digger', x: 5, y: 14, dir: 'up', tamer: { name: 'Digger Pia', team: [['snoutle', 38], ['excavole', 39]], sight: 1, flag: 't_pia', intro: "PIA: I'm digging for star-glass! Found you instead. Battle!", lose: "PIA: Back to digging...", after: "PIA: The glass out here formed when a star fell, ages ago. Or that's what the Hourwell folks say." } },
      { id: 'gdg', look: 'grunt', x: 21, y: 10, dir: 'up', cond: () => !fl('t_gdg'), tamer: { name: ch4g, team: [['shadewick', 39], ['excavole', 39], ['kilnhorn', 40]], sight: 3, flag: 't_gdg', music: 'gloam', reward: 1300, intro: "GRUNT: Hey! Admin Quill said no tourists on the road to Hourwell!", lose: "GRUNT: Quill's gonna lecture me for an HOUR...", then: async () => { await say("GRUNT: You'll never stop him anyway. He's going to read the dials in the old ruins and wake the Keeper of Time!"); hide('gdg'); } } },
      { id: 'tove', look: 'ranger', x: 34, y: 13, dir: 'left', tamer: { name: 'Ranger Tove', team: [['armadune', 39], ['solarisk', 40]], sight: 3, flag: 't_tove', intro: "TOVE: The sun's high and so is my spirit. Let's go!", lose: "TOVE: Sunstroke. Had to be.", after: "TOVE: Hourwell's Keeper Sunniva battles with the heat of high noon. Bring TIDE or GROUND." } },
      { id: 'ossian', look: 'nomad', x: 25, y: 11, dir: 'down', tamer: { name: 'Wanderer Ossian', team: [['sandillo', 39], ['basklet', 39], ['armadune', 40]], sight: 1, flag: 't_ossian', intro: "OSSIAN: Rest by the water if you like. But first, a battle! The desert taught me to never waste a chance.", lose: "OSSIAN: Hah! Like a sandstorm, you are.", after: "OSSIAN: Out here, a waterhole is worth more than gold. Drink up before the storm stretch to the east." } },
      { id: 'parch', look: 'hiker', x: 34, y: 11, dir: 'right', talk: async () => say(fl('gd_mirage') ? "TRAVELER: The water's gone again... It keeps moving away from me.|The waterhole by the two palms is real, you say? Then that's where I'm going!" : "TRAVELER: Water! Look, a lake with palm trees, just over there!|...Every time I walk toward it, it slides further away. Is the desert playing tricks on me?").then(() => setf('gd_mirage')) },
      { id: 'juno', look: 'juno', x: 40, y: 6, dir: 'left', cond: () => fl('ch3') && !fl('rival6'), talk: () => rivalSix(true) }],
    triggers: range(1, 18).map(y => ({ x: 37, y, run: () => rivalSix() }))
  },
  hourwell: {
    name: 'Hourwell', music: 'ruins', border: 'Y', ground: ':', bg: 'ruins',
    rows: paint(24, 20, ':', [
      ['Y', 0, 0, 2, 20], ['Y', 22, 0, 2, 20], ['Y', 0, 19, 24, 1],
      ['^', 2, 0, 20, 2], ['W', 8, 0, 8, 3], ['I', 11, 2, 2, 1],
      ['=', 0, 10, 8, 1], ['=', 11, 3, 2, 5], ['F', 10, 3, 4, 2], ['X', 9, 3], ['X', 14, 3],
      ['F', 8, 8, 8, 5], ['l', 8, 8], ['l', 15, 8], ['l', 8, 12], ['l', 15, 12],
      ['~', 14, 15, 2, 2], ['"', 19, 18, 2, 1], ['Y', 2, 18], ['Y', 21, 8], ['Y', 2, 9], ['o', 20, 2], ['o', 3, 2], ['S', 10, 13], ['K', 9, 17], ['K', 16, 18]], [
      { x: 2, y: 3, w: 7, h: 5 }, { x: 16, y: 3, w: 5, h: 4 }, { x: 2, y: 13, w: 6, h: 5 }, { x: 16, y: 13, w: 5, h: 4 }, { x: 11, y: 10, w: 2, h: 2 }]),
    buildings: [
      { x: 2, y: 3, w: 7, h: 5, kind: 'hall', roof: '#c8682a', banner: '#e8693a', door: [5, 7], to: ['hour_hall', 5, 12] },
      { x: 16, y: 3, w: 5, h: 4, kind: 'shop', roof: '#4a86d0', door: [18, 6], to: ['hour_shop', 4, 7] },
      { x: 2, y: 13, w: 6, h: 5, kind: 'inn', roof: '#d0703a', door: [4, 17], to: ['hour_inn', 5, 7] },
      { x: 16, y: 13, w: 5, h: 4, kind: 'house', roof: '#b8843a', door: [18, 16], to: ['hour_house', 4, 7] }],
    warps: [{ x: 0, y: 10, to: 'glassdune', tx: 44, ty: 6, dir: 'left' }, { x: 11, y: 2, to: 'ruins_now', tx: 7, ty: 14, dir: 'up' }, { x: 12, y: 2, to: 'ruins_now', tx: 8, ty: 14, dir: 'up' }],
    signs: { '10,13': 'HOURWELL|Town of the Great Sundial.|North: the Hourglass Ruins' },
    use: { '11,10': () => lookDial(), '12,10': () => lookDial(), '11,11': () => lookDial(), '12,11': () => lookDial() },
    paint: c => { paintTemple(c); paintDial(c); }, draw: (c, cx, cy) => drawGnomon(c, cx, cy),
    enter: () => hourIntro(),
    npcs: [
      { id: 'hap1', look: 'digger', x: 11, y: 3, dir: 'down', cond: () => !fl('sunniva'), talk: async () => say("APPRENTICE: The Hourglass Ruins are off limits! Keeper Sunniva's orders.|Some scholar in a hooded coat keeps sneaking in there. We're not letting anyone else get lost.") },
      { id: 'hap2', look: 'nomad', x: 12, y: 3, dir: 'down', cond: () => !fl('sunniva'), talk: async () => say("APPRENTICE: Only a tamer with the Cinder Crest may enter the ruins. Go see the Keeper first!") },
      { id: 'dialman', look: 'elder', x: 14, y: 11, dir: 'left', talk: () => talkDialman() },
      { id: 'hkid', look: 'little', x: 6, y: 10, dir: 'right', wander: true, talk: async () => say(fl('aeonyx_taken') && !fl('ch4') ? "Grandpa says the sundial stopped. The shadow won't move at all! Is time broken?" : "I can tell the time just by looking at the sundial! Right now it's... um... daytime!") },
      { id: 'hnom', look: 'nomad', x: 19, y: 10, dir: 'left', wander: true, talk: async () => say("I trade glass from the dunes. Folks in Starwatch pay a fortune for it. They grind it into telescope lenses!") },
      { id: 'hwell', look: 'girl', x: 13, y: 16, dir: 'left', talk: async () => say("This well is shaped like an hourglass. The water flows down in the morning and up in the evening!|...Okay, it doesn't. But it would be cool.") },
      { id: 'sunv', look: 'sunniva', x: 13, y: 4, dir: 'down', cond: () => fl('aeonyx_taken') && !fl('sv_after'), talk: () => sunnivaAfter() }]
  },
  hour_inn: innOf('Hourwell', 'hourwell', 4, 17, [{ id: 'trav', look: 'stargazer', x: 8, y: 4, dir: 'down', wander: true, talk: async () => say("I came down from Starwatch to buy lens glass. The road through Starfall Ridge has been closed for weeks.") }], 'Guest book: "The sundial outside was three minutes slow. I fixed it. You\'re welcome." The next line reads: "PLEASE stop fixing the sundial."'),
  hour_shop: shopOf('Hourwell', 'hourwell', 18, 6),
  hour_house: houseOf('Dialmaker\'s House', 'hourwell', 18, 16, [{ id: 'dmk', look: 'man', x: 7, y: 3, dir: 'left', talk: async () => say("My family has built sundials for nine generations. The first one learned from the ruins.|The ancient builders worshipped Aeonyx, the Keeper of Time. They say it can turn back a single moment, or a thousand years.") }]),
  hour_hall: hallOf('hourwell', 5, 7, '#e8693a', 'ruins', ['xxxxxxxxxxxx', 'xZxxxxxxxxZx', 'xxxxxxxxxxxx', 'xxxZxxxxZxxx', 'xxxxxxxxxxxx', 'xZxxxxxxxxZx', 'xxxxxxxxxxxx', 'xxxZxxxxZxxx', 'xxxxxxxxxxxx', 'xxxxxxxxxxxx'], [
    { id: 'rho', look: 'nomad', x: 4, y: 9, dir: 'right', tamer: { name: 'Sunseeker Rho', team: [['basklet', 41], ['kilnhorn', 41]], sight: 2, flag: 't_rho', intro: "RHO: Feel that heat? That's the Keeper's flame. You'll need more than sunscreen!", lose: "RHO: Totally scorched.", after: "RHO: Basklets bask in the sun to power up. Knock them out before they get going!" } },
    { id: 'ila', look: 'girl', x: 8, y: 6, dir: 'left', tamer: { name: 'Sunseeker Ila', team: [['coalbug', 41], ['solarisk', 42]], sight: 4, flag: 't_ila', intro: "ILA: High noon, high stakes! Let's battle!", lose: "ILA: Sun's setting on me...", after: "ILA: Keeper Sunniva's Solarisk can melt sand into glass. That's not a figure of speech." } },
    { id: 'sunniva', look: 'sunniva', x: 5, y: 2, dir: 'down', talk: () => talkSunniva() }])
});
TOWNS.push({ id: 'hourwell', n: 'Hourwell', at: ['hourwell', 4, 18], ok: () => fl('v_hourwell') });

/* ---------- Hourwell: the temple gate to the ruins, and the Great Sundial ---------- */
function paintTemple(c) {
  const X = 128, w = 128, k = '#2a1f2a';
  R(c, X, 0, w, 48, k); R(c, X + 1, 0, w - 2, 47, '#b8864e');
  // the stepped roof
  R(c, X + 1, 0, w - 2, 9, '#d2a66a'); R(c, X + 1, 8, w - 2, 1, '#8a6438'); R(c, X + 12, 0, w - 24, 5, '#e2b87a'); R(c, X + 12, 4, w - 24, 1, '#a8783e');
  // a gold lintel with a row of hour marks
  R(c, X + 1, 10, w - 2, 4, '#e8b84a'); R(c, X + 1, 10, w - 2, 1, '#fff0b0'); R(c, X + 1, 13, w - 2, 1, '#a87a2a');
  for (let i = 0; i < 12; i++) R(c, X + 9 + i * 10, 11, 2, 2, '#5a3a6a');
  // four columns
  for (const ox of [6, 30, 88, 112]) { R(c, X + ox - 1, 14, 12, 34, k); R(c, X + ox, 15, 10, 33, '#e8c48a'); R(c, X + ox, 15, 3, 33, '#f6dca8'); R(c, X + ox + 8, 15, 2, 33, '#b8925e'); R(c, X + ox - 1, 15, 12, 2, '#d2a66a'); }
  // blocks between the columns
  for (let y = 18; y < 46; y += 6) for (const [a, b] of [[17, 29], [41, 87], [99, 111]]) { R(c, X + a, y, b - a, 1, '#8a6438'); for (let x = a + ((y / 6) % 2 ? 4 : 0); x < b; x += 9) R(c, X + x, y + 1, 1, 5, '#9a7046'); }
  // the hourglass seal over the door
  disc(c, X + 64, 24, 7, k); disc(c, X + 64, 24, 6, '#e8b84a'); disc(c, X + 64, 24, 4, '#fff0b0');
  for (let i = 0; i < 3; i++) { R(c, X + 62 + i - 1, 21 + i, 5 - i * 2 + 2, 1, '#5a3a6a'); R(c, X + 62 + i - 1, 27 - i, 5 - i * 2 + 2, 1, '#5a3a6a'); }
  // the doorway: two tiles wide, dark inside
  R(c, X + 48, 33, 32, 15, k); R(c, X + 50, 31, 28, 2, k); R(c, X + 49, 34, 30, 14, '#160c12'); R(c, X + 51, 33, 26, 1, '#160c12');
  R(c, X + 48, 33, 1, 15, '#e8c48a'); R(c, X + 79, 33, 1, 15, '#6a4628'); R(c, X + 49, 45, 30, 3, '#3a2416');
  R(c, X, 47, w, 1, '#4a3220');
}

/* ---------- Hourwell's Great Sundial ---------- */
const DIAL = [192, 176]; // where the dial's centre sits on the map, in pixels
function paintDial(c) {
  const [cx, cy] = DIAL, k = '#2a1f2a';
  disc(c, cx, cy + 2, 23, 'rgba(60,30,10,.25)');
  disc(c, cx, cy, 22, k); disc(c, cx, cy, 21, '#b8843a'); disc(c, cx, cy, 19, '#d8b478'); disc(c, cx, cy, 17, '#f0dcaa');
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6 - Math.PI / 2, x = Math.round(cx + Math.cos(a) * 14), y = Math.round(cy + Math.sin(a) * 14);
    R(c, x - (i % 3 ? 0 : 1), y - (i % 3 ? 0 : 1), i % 3 ? 1 : 3, i % 3 ? 1 : 3, i % 3 ? '#9a7448' : '#5a3a6a');
  }
  for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; R(c, Math.round(cx + Math.cos(a) * 20), Math.round(cy + Math.sin(a) * 20), 1, 1, '#f4d48a'); }
  disc(c, cx, cy, 5, '#e8b84a'); disc(c, cx, cy, 3, '#fff0b0');
}
function drawGnomon(c, cx, cy) {
  const [x0, y0] = DIAL, X = x0 - cx, Y = y0 - cy; if (X < -40 || Y < -40 || X > W + 40 || Y > H + 40) return;
  const frozen = fl('aeonyx_taken') && !fl('ch4'), a = frozen ? 2.2 : 1.2 + Math.sin(G.time * 0.05) * 0.9 + G.time * 0.02;
  c.fillStyle = 'rgba(60,30,40,.38)';
  for (let r = 3; r < 16; r++) c.fillRect(Math.round(X + Math.cos(a) * r), Math.round(Y + Math.sin(a) * r * 0.8), 2, 2);
  c.fillStyle = '#2a1f2a'; c.fillRect(X - 1, Y - 11, 3, 12); c.fillStyle = '#8a6438'; c.fillRect(X, Y - 10, 1, 10);
  c.fillStyle = '#e8b84a'; c.fillRect(X - 1, Y - 12, 3, 2);
}

/* ---------- the Hourglass Ruins, NOW and THEN ---------- */
// one set of halls in two eras. The dial-stones (D) carry you between them, and each era has its own way through:
// sand has swallowed some floors NOW, walls stood where there are gaps NOW, and rubble fell where halls once ran.
function ruinRows(era) {
  const then = era === 'then', f = then ? 'z' : ':', g = Array.from({ length: 16 }, () => Array(18).fill('W'));
  const put = (ch, x, y, w = 1, h = 1) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) g[y + j][x + i] = ch; };
  put(f, 5, 1, 8, 3); put(f, 5, 5, 6, 5); put(f, 5, 11, 6, 4); put(f, 1, 4, 3, 8); put(f, 13, 4, 3, 9); put(f, 7, 15, 2, 1);
  put(f, 2, 2, 3, 1); put(then ? f : 'R', 2, 3);            // west hall to the heart: rubble NOW
  put(then ? f : 'A', 7, 10, 2, 1);                         // south hall to the centre: sinkholes NOW
  put(then ? 'W' : f, 11, 12, 2, 1);                        // south hall to the east hall: a wall THEN
  put(f, 11, 7, 2, 1); if (!then) put('R', 12, 7);           // east hall to the centre: rubble NOW
  put(then ? 'W' : f, 4, 7);                                // centre to the west hall: a wall THEN
  put(then ? 'W' : 'R', 8, 4, 2, 1);                        // the heart's front door: sealed THEN, buried NOW
  for (const [x, y] of [[6, 13], [6, 7], [2, 9], [14, 9]]) put('D', x, y);
  if (then) for (const [x, y] of [[5, 5], [10, 5], [5, 9], [10, 9], [13, 4], [15, 12]]) put('X', x, y);
  else for (const [x, y] of [[10, 5], [15, 4], [10, 14], [1, 11], [13, 5]]) put('R', x, y);
  return g.map(r => r.join(''));
}
const ruinBase = era => ({
  border: 'W', ground: ':', bg: 'ruins', music: 'ruins', era, rows: ruinRows(era),
  warps: [{ x: 7, y: 15, to: 'hourwell', tx: 11, ty: 3, dir: 'down' }, { x: 8, y: 15, to: 'hourwell', tx: 12, ty: 3, dir: 'down' }],
  triggers: [[6, 13], [6, 7], [2, 9], [14, 9]].map(([x, y]) => ({ x, y, run: () => eraShift() })).concat([{ x: 5, y: 2, run: () => heartScene() }, { x: 4, y: 2, run: () => heartScene() }]),
  paint: c => paintHeart(c, era), over: (c, cx, cy) => chainOver(c, cx, cy)
});
MAPS.ruins_now = Object.assign(ruinBase('now'), {
  name: 'Hourglass Ruins', dark: 0.5, darkCol: '#1a0e10', lightR: 56, rate: 0.06, encOn: ':',
  enc: [['dialtle', 24, 40, 42], ['basklet', 20, 40, 42], ['sandillo', 16, 40, 42], ['dimwick', 16, 40, 42], ['mistpup', 14, 40, 42], ['solistoise', 6, 42, 43], ['solarisk', 4, 42, 43]],
  signs: { '9,14': 'A worn plaque: "STAND UPON THE HOUR, AND THE HOUR WILL CARRY YOU."' },
  items: [{ x: 1, y: 4, item: 'grandtonic', n: 1, flag: 'i_rn1' }, { x: 15, y: 12, item: 'starlantern', n: 2, flag: 'i_rn2' }],
  enter: () => ruinsEnter(),
  npcs: [
    { id: 'rg1', look: 'grunt', x: 9, y: 12, dir: 'left', cond: () => !fl('t_rg1'), tamer: { name: ch4g, team: [['dimwick', 41], ['excavole', 42]], sight: 3, flag: 't_rg1', music: 'gloam', reward: 1400, intro: "GRUNT: Admin Quill is busy reading the walls! Scram!", lose: "GRUNT: He's gonna be SO mad...", then: async () => { await say("GRUNT: Quill's been staring at those dial-stones for weeks. He can't make them work. Nobody can!"); hide('rg1'); } } },
    { id: 'rg2', look: 'grunt', x: 13, y: 10, dir: 'right', cond: () => !fl('t_rg2'), tamer: { name: ch4g, team: [['basklet', 41], ['wraithound', 42]], sight: 2, flag: 't_rg2', music: 'gloam', reward: 1400, intro: "GRUNT: This hall's a dead end, kid! Like your journey!", lose: "GRUNT: Okay, that was a dead end for ME.", then: async () => { await say("GRUNT: Quill keeps muttering about 'walking the hours'. Whatever that means."); hide('rg2'); } } }]
});
MAPS.ruins_then = Object.assign(ruinBase('then'), {
  name: 'Ruins: Long Ago', floorT: 'z', tint: 'rgba(255,200,90,.10)',
  signs: { '9,14': 'A freshly carved plaque: "STAND UPON THE HOUR, AND THE HOUR WILL CARRY YOU."' },
  items: [{ x: 15, y: 5, item: 'grandtonic', n: 1, flag: 'i_rt1' }],
  npcs: [
    { id: 'ec1', look: 'echo', alpha: 0.55, x: 9, y: 12, dir: 'down', talk: async () => say("ECHO: Oh! A visitor from a later hour. Don't be frightened.|We built these halls for Aeonyx. The dial-stones let its friends walk between the hours.") },
    { id: 'ec2', look: 'echo', alpha: 0.55, x: 8, y: 6, dir: 'left', talk: async () => say("ECHO: The west hall is sealed in my hour. But hours are long, and walls do not stand forever.|Perhaps in YOUR hour, the way is open?") },
    { id: 'ec3', look: 'echo', alpha: 0.55, x: 14, y: 11, dir: 'up', talk: async () => say("ECHO: In my hour, this hall has no door to the south. Strange, isn't it? You came from there.|Your hour must have knocked a hole in my wall. Rude, but clever.") },
    { id: 'ec4', look: 'echo', alpha: 0.55, x: 2, y: 6, dir: 'down', talk: async () => say("ECHO: The heart lies just north. Aeonyx naps there, between one tick and the next.|Be gentle. It has been awake for a very, very long time.") },
    { id: 'aeonyx', spr: 'aeonyx', x: 8, y: 1, dir: 'down', glow: 34, cond: () => (!fl('aeonyx_taken') || fl('ch4')) && !fl('aeonyx_gone') && !fl('aeonyx_caught'), talk: () => talkAeonyx() }]
});
// the heart: a golden dais THEN, a broken one NOW
function oval(c, cx, cy, rx, ry, col) { for (let dy = -ry; dy <= ry; dy++) { const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (dy / ry) ** 2)) + 0.3); R(c, cx - w, cy + dy, w * 2 + 1, 1, col); } }
function paintHeart(c, era) {
  const cx = 14 * 16, cy = 2 * 16 + 8, k = '#2a1f2a', then = era === 'then';
  oval(c, cx, cy + 2, 27, 10, 'rgba(40,20,10,.3)'); oval(c, cx, cy, 26, 10, k);
  oval(c, cx, cy, 25, 9, then ? '#b8843a' : '#8a6a48'); oval(c, cx, cy - 1, 23, 7, then ? '#e8c47a' : '#b0946a'); oval(c, cx, cy - 1, 17, 5, then ? '#f4dca0' : '#c0a478');
  // an hourglass carved in the middle
  const g = then ? '#5a3a6a' : '#6a5440';
  for (let i = 0; i < 4; i++) { R(c, cx - 4 + i, cy - 5 + i, 9 - i * 2, 1, g); R(c, cx - 4 + i, cy + 3 - i, 9 - i * 2, 1, g); }
  R(c, cx - 5, cy - 6, 11, 1, g); R(c, cx - 5, cy + 4, 11, 1, g);
  if (then) { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; R(c, Math.round(cx + Math.cos(a) * 21), Math.round(cy - 1 + Math.sin(a) * 6), 2, 1, '#fff0b0'); } }
  else { R(c, cx + 6, cy - 6, 1, 4, k); R(c, cx + 7, cy - 3, 1, 3, k); R(c, cx + 8, cy, 1, 3, k); R(c, cx - 18, cy - 2, 9, 4, '#d8b478'); R(c, cx - 16, cy - 3, 5, 1, '#e2c48a'); R(c, cx + 12, cy + 2, 8, 3, '#d8b478'); }
}

/* ---------- night skies: a shooting star every few seconds ---------- */
function shootingStars() {
  const t = G.time / 3.3, i = Math.floor(t), a = t - i; if (a > 0.3) return;
  const x0 = hash(i, 1, 77) * (W - 60), y0 = 6 + hash(i, 2, 77) * 50, k = a / 0.3;
  for (let j = 0; j < 12; j++) { const x = x0 + k * 80 - j * 3, y = y0 + k * 34 - j * 1.3; ctx.fillStyle = j ? `rgba(255,243,192,${((1 - j / 12) * (1 - k)).toFixed(2)})` : '#ffffff'; ctx.fillRect(Math.round(x), Math.round(y), j < 3 ? 2 : 1, 1); }
}
// the Folded Sky's floor is star-glass, so signs and crystals there stand on glass
{
  const g0 = groundT;
  groundT = function (c, M, x, y, X, Y) { if (M.ground === 'E') return starGlass(c, X, Y, x, y, nbOf(M, x, y, 'EOKSQ')); return g0(c, M, x, y, X, Y); };
}

Object.assign(MAPS, {
  starfall: {
    name: 'Starfall Ridge', music: 'stars', border: '^', bg: 'stars', rate: 0.12, alpine: true, encOn: '"h',
    tiers: [[23, 'Elev. 1,200 m'], [15, 'Elev. 1,900 m'], [9, 'Elev. 2,600 m'], [0, 'Summit Pass: 3,100 m']], dark: 0.32, darkCol: '#0a0a30', lightR: 60,
    enc: [['lumote', 24, 43, 45], ['glimmoth', 16, 43, 45], ['stormoth', 14, 44, 45], ['galecrest', 14, 43, 45], ['granitusk', 12, 44, 46], ['skyray', 10, 44, 46], ['astrelle', 4, 45, 46]],
    rows: [
      '^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^',
      '^^^^wwwwwSwwww^^wwww^^^^^^^^^^',
      '^^^^wwwwwwwkwwwwwwkw^^^^^^^^^^',
      '^iwwwwwwhhhhhwwwwwwwwwwwwwwwww',
      '^wwwwwwwhhhhhwwwhhhhwwwwwwwwS^',
      '^wwkwwwkwwwwwwwwhhhhwwwwwww^^^',
      '^wwwww^^^^wwwiwwwwwwwwwkwww^^^',
      '^^^^^^^^^^^^^^^^^^^^^^^^nn^^^^',
      '^^^^^^^^^^^^^^^^^^^^^^^^nn^^^^',
      '^wwwwiwwwijjccccj^^^whhhwwwiw^',
      '^wSwhhkhwwjjxxxxjjwwwwkwwwwww^',
      '^wjjhhhhwwjjccccjjhhhhhwwwwww^',
      '^ijjjwww^^jjccccjjhhihhwwkwww^',
      '^^nn^^^^^^^^^^^^^^^^^^^^^^^^^^',
      '^^nn^^^^^^^^^^^^^^^^^^^^^^^^^^',
      '^jjjjjSjojj^^^jjjjjjjj^^^ojjj^',
      '^ijjjj""""jjij.....i.BBB....j^',
      '^jjjjj""""jjjj.""""..BBB...ij^',
      '^jjjojjjjjjjjj."""".b.......j^',
      '^ijjjj....i.jj.""""...."""".j^',
      '^jjjji..^^^.jj...o.o..."""".j^',
      '^^^^^^^^^^^^^^^^^^^^^^^^^nn^^^',
      '^^^^^^^^^^^^^^^^^^^^^^^^^nn^^^',
      '^i."""""i......^^^^......==..^',
      '^i."""""..o.i.......======..i^',
      '^.S...*....*.i...i..=..,....i^',
      '=====================."""""..^',
      '^i..,....""""""......."""""..^',
      '^.i..i..."""""".i......io..i.^',
      '^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^'],
    warps: [{ x: 0, y: 26, to: 'coppervale', tx: 34, ty: 7, dir: 'left' }, { x: 29, y: 3, to: 'starwatch', tx: 1, ty: 14, dir: 'right' }],
    signs: { '2,25': 'STARFALL RIDGE|The trail to Starwatch climbs steeply from here. Watch your step!', '6,15': 'ELEV. 1,900 m|The trees thin out above this point. Climbers can rest at the camp to the east.', '2,10': 'ELEV. 2,600 m|CLOUDGAP BRIDGE ahead. Cross one at a time, and try not to look down!', '28,4': 'SUMMIT PASS  ELEV. 3,100 m|East: Starwatch', '9,1': 'STARFALL LOOKOUT|"On clear nights, count the falling stars. Make a wish on every seventh one."' },
    items: [{ x: 28, y: 12, item: 'cometlantern', n: 2, flag: 'i_sf1' }, { x: 1, y: 20, item: 'grandtonic', n: 1, flag: 'i_sf2' }, { x: 28, y: 27, item: 'starlantern', n: 3, flag: 'i_sf3' }, { x: 4, y: 1, item: 'spring', n: 1, flag: 'i_sf4' }],
    paint: c => { tent(c, 21 * 16 + 2, 16 * 16 - 4, 44, 36, '#c8503a'); },
    hud: () => { shootingStars(); mountainAir(MAPS.starfall); },
    npcs: [
      { id: 'lyra', look: 'stargazer', x: 16, y: 25, dir: 'down', tamer: { name: 'Stargazer Lyra', team: [['lumote', 43], ['glimmoth', 44]], sight: 1, flag: 't_lyra', intro: "LYRA: Shh! I'm counting falling stars! ...You made me lose count. Battle!", lose: "LYRA: Now I'm seeing stars.", after: "LYRA: Lumotes are bits of starlight that woke up. They're ASTRAL. DRAGON and GHOST wildlings can't stand them!" } },
      { id: 'bo', look: 'hiker', x: 12, y: 18, dir: 'down', tamer: { name: 'Hiker Bo', team: [['montusk', 44], ['ironcrest', 44]], sight: 2, flag: 't_bo', intro: "BO: The rockslides are cleared! First battle on the open road!", lose: "BO: Rolled right down the mountain.", after: "BO: ASTRAL moves don't do much to STONE. Rocks have seen it all before." } },
      { id: 'sfg', look: 'grunt', x: 17, y: 10, dir: 'left', cond: () => !fl('t_sfg'), tamer: { name: ch4g, team: [['stormoth', 44], ['shadewick', 45], ['dialtle', 45]], sight: 2, flag: 't_sfg', music: 'gloam', reward: 1500, intro: "GRUNT: Vesper's waiting for the stars to line up, and you're NOT invited!", lose: "GRUNT: Snuffed... again...", then: async () => { await say("GRUNT: You're too late anyway. Quill says the Keeper of Time will make the stars line up early!"); hide('sfg'); } } },
      { id: 'nim', look: 'stargazer', x: 5, y: 2, dir: 'down', tamer: { name: 'Stargazer Nim', team: [['lumote', 44], ['astrelle', 45]], sight: 3, flag: 't_nim', intro: "NIM: You found my secret lookout! Now you have to battle me. Those are the rules.", lose: "NIM: The stars did not foresee this.", after: "NIM: Up here, the sky feels close enough to touch. Sometimes I think it touches back." } },
      { id: 'edda', look: 'hiker', x: 17, y: 16, dir: 'left', tamer: { name: 'Mountaineer Edda', team: [['montusk', 44], ['ironcrest', 44], ['glimmoth', 45]], sight: 3, flag: 't_edda', intro: "EDDA: Halfway up already? Most climbers turn back at the scree. Show me you've got the legs for it!", lose: "EDDA: Good grip, good heart. You'll make the summit.", after: "EDDA: Above the camp it's snow and ice. Stay on the trail, and don't rush the bridge." } },
      { id: 'holt', look: 'man', x: 20, y: 17, dir: 'down', talk: async () => { await say("HOLT: Welcome to the climbers' camp! Sit by the fire a while. The air's thin up here."); await healAll(); await say('Your wildlings warmed up by the fire. They look full of energy!'); } }]
  },
  starwatch: {
    name: 'Starwatch', music: 'stars', border: '^', bg: 'stars', dark: 0.36, darkCol: '#0a0a30', lightR: 60,
    rows: paint(24, 20, '.', [
      ['^', 0, 0, 24, 1], ['^', 0, 19, 24, 1], ['^', 0, 0, 2, 20], ['^', 22, 0, 2, 20],
      ['=', 0, 14, 21, 1], ['=', 2, 8, 20, 1], ['=', 11, 7, 2, 12],
      ['F', 14, 16, 7, 3], ['K', 14, 16], ['K', 20, 16], ['K', 2, 18], ['K', 21, 11],
      ['l', 10, 7], ['l', 13, 7], ['l', 10, 15], ['l', 13, 15], ['l', 2, 9], ['l', 21, 9],
      ['T', 2, 16, 2, 2], ['T', 8, 17, 2, 2], ['T', 20, 1], ['T', 2, 1], ['*', 7, 9], ['*', 15, 9], ['*', 6, 16], [',', 9, 11], [',', 14, 12], ['S', 10, 13], ['o', 5, 18]], [
      { x: 8, y: 1, w: 8, h: 6 }, { x: 2, y: 2, w: 6, h: 5 }, { x: 16, y: 2, w: 6, h: 5 }, { x: 3, y: 10, w: 5, h: 4 }, { x: 16, y: 10, w: 5, h: 4 }]),
    buildings: [
      { x: 8, y: 1, w: 8, h: 6, kind: 'dome', roof: '#5a5a8a', banner: '#c25ac8', label: 'STARS', door: [11, 6], to: ['obs', 5, 8] },
      { x: 2, y: 2, w: 6, h: 5, kind: 'hall', roof: '#4a3a7a', banner: '#c25ac8', door: [4, 6], to: ['star_hall', 5, 12] },
      { x: 16, y: 2, w: 6, h: 5, kind: 'inn', roof: '#3a5a9a', door: [18, 6], to: ['star_inn', 5, 7] },
      { x: 3, y: 10, w: 5, h: 4, kind: 'shop', roof: '#4a86d0', door: [5, 13], to: ['star_shop', 4, 7] },
      { x: 16, y: 10, w: 5, h: 4, kind: 'house', roof: '#5a4a8a', door: [18, 13], to: ['star_house', 4, 7] }],
    lit: () => true,
    warps: [{ x: 0, y: 14, to: 'starfall', tx: 28, ty: 3, dir: 'left' }],
    signs: { '10,13': 'STARWATCH|The town closest to the stars.' },
    hud: () => shootingStars(),
    enter: () => starIntro(),
    npcs: [
      { id: 'sw1', look: 'stargazer', x: 17, y: 17, dir: 'up', talk: async () => say("Tonight's the Great Alignment! Every star in the Lantern constellation lines up in a row.|It only happens once every hundred and one years. I brought snacks.") },
      { id: 'sw2', look: 'elder', x: 7, y: 15, dir: 'right', wander: true, talk: async () => say(fl('ch4') ? "The night the sky tore open... I'll tell my grandchildren about it. And they'll never believe me." : "My grandmother saw the last Alignment. She said the sky looked like a folded map, just for a moment.") },
      { id: 'sw3', look: 'kid', x: 14, y: 9, dir: 'left', wander: true, talk: async () => say("Keeper Vega can name every star in the sky! I asked her to name one after me, and she did. It's really small.") },
      { id: 'swg', look: 'guard', x: 11, y: 7, dir: 'down', cond: () => !fl('vega'), talk: async () => say("GUARD: The observatory is closed to visitors until the Alignment. Keeper Vega's orders.|If you have business with her, she's in the Trial Hall.") },
      { id: 'juno', look: 'juno', x: 13, y: 8, dir: 'left', cond: () => fl('ch4') && !fl('j4done'), talk: () => junoEpilogue() }]
  },
  star_inn: innOf('Starwatch', 'starwatch', 18, 6, [{ id: 'trav', look: 'stargazer', x: 8, y: 4, dir: 'down', wander: true, talk: async () => say("I've been waiting at this inn for a week to see the Alignment. Yes, I'm the one snoring in room three. Sorry.") }], 'Guest book: "Saw a shooting star. Wished for a Lumote. Woke up with one asleep on my pillow!"'),
  star_shop: shopOf('Starwatch', 'starwatch', 5, 13, [{ id: 'cust', look: 'stargazer', x: 7, y: 3, dir: 'left', wander: true, talk: async () => say("Comet Lanterns burn like falling stars. ASTRAL wildlings can't resist them! The clerk sells them to holders of the Star Crest.") }]),
  star_house: houseOf("Astronomer's House", 'starwatch', 18, 13, [{ id: 'astro', look: 'stargazer', x: 7, y: 3, dir: 'left', talk: async () => say("The old star-charts speak of the Folded Sky, where Orrerix keeps every place in its place.|One chart says: 'When the sky is folded, the falling stars know the way.' Nobody knows what it means.") }]),
  star_hall: hallOf('starwatch', 4, 6, '#c25ac8', 'stars', ['xxxxxxxxxxxx', 'xXxxxxxxxxXx', 'xxxxxxxxxxxx', 'xxxXxxxxXxxx', 'xxxxxxxxxxxx', 'xXxxxxxxxxXx', 'xxxxxxxxxxxx', 'xxxXxxxxXxxx', 'xxxxxxxxxxxx', 'xxxxxxxxxxxx'], [
    { id: 'orin', look: 'stargazer', x: 4, y: 9, dir: 'right', tamer: { name: 'Astronomer Orin', team: [['lumote', 45], ['glimmoth', 46]], sight: 2, flag: 't_orin', intro: "ORIN: Calculating... calculating... yes! There's a 100% chance of a battle!", lose: "ORIN: My math was off by one decimal. A big one.", after: "ORIN: The Keeper's Astrelle moves faster than light. Well, almost." } },
    { id: 'cass', look: 'lass', x: 8, y: 6, dir: 'left', tamer: { name: 'Astronomer Cass', team: [['stormoth', 46], ['astrelle', 46]], sight: 4, flag: 't_cass', intro: "CASS: The stars say you'll lose! ...The stars are usually right.", lose: "CASS: The stars need new glasses.", after: "CASS: ASTRAL wildlings hate GHOST moves. Spooky stuff gets right under their glow." } },
    { id: 'vega', look: 'vega', x: 5, y: 2, dir: 'down', talk: () => talkVega() }]),
  obs: {
    name: 'Starwatch Observatory', indoor: true, wall: 'stone', floor: 'x', music: 'stars', bg: 'stars',
    rows: ['WWWWWWWWWWWW', 'VkVVwVVwVVkV', 'xxxxxxxxxxxx', 'xxxxxMMxxxxx', 'xCCxxMMxxCCx', 'xxxxxxxxxxxx', 'xxxxxxxxxxxx', 'xxxxxxxxxxxx', 'xxxxxxxxxxxx', 'xxxxxmmxxxxx'],
    exit: { to: 'starwatch', x: 11, y: 7, dir: 'down' },
    signs: { '1,1': 'Star-charts cover every inch of the shelves.', '10,1': 'A dusty chart is pinned to the shelf: "WHERE THE STARS FALL, THE SKY FOLDS TRUE."', '1,4': 'Lens glass from the Glassdune Road, polished until it shines.', '2,4': 'A logbook: "Alignment due at midnight. Keeper Vega insists on watching it herself."', '9,4': 'Brass gears and a star-globe.', '10,4': 'Brass gears and a star-globe.' },
    use: { '5,4': () => useScope(), '6,4': () => useScope() },
    over: (c, cx, cy) => drawScope(c, cx, cy),
    enter: () => obsEnter(),
    npcs: [
      { id: 'vesper', look: 'vesper', x: 6, y: 5, dir: 'up', cond: () => fl('vega') && !fl('rift_open') },
      { id: 'quill', look: 'quill', x: 4, y: 5, dir: 'up', cond: () => fl('vega') && !fl('rift_open') },
      { id: 'og1', look: 'grunt', x: 3, y: 7, dir: 'right', cond: () => fl('vega') && !fl('rift_open') },
      { id: 'og2', look: 'grunt', x: 8, y: 7, dir: 'left', cond: () => fl('vega') && !fl('rift_open') },
      { id: 'aeonyx', spr: 'aeonyx', x: 8, y: 3, dir: 'down', glow: 30, chain: [[96, 66], [150, 40]], cond: () => fl('vega') && !fl('rift_open') },
      { id: 'vega', look: 'vega', x: 9, y: 6, dir: 'left', cond: () => fl('rift_open') && !fl('ch4'), talk: async () => say(fl('orrerix_taken') ? "VEGA: Vesper went through a fold in the sky. Wherever it leads, the telescope will take you to its edge." : "VEGA: The telescope is pointed at the tear in the sky. Look through it, and you'll fall right in.|Remember the old charts: where the stars fall, the sky folds true!") }]
  }
});
TOWNS.push({ id: 'starwatch', n: 'Starwatch', at: ['starwatch', 18, 7], ok: () => fl('v_starwatch') });

/* ---------- the Folded Sky: islands of star-glass in the void, joined by rifts ---------- */
// each rift carries you to a spot on another island. Falling stars streak into the true rift on each island.
const RIFTS = {
  '8,15': [3, 12, 'left'], '4,12': [8, 16, 'down'],      // A (left) and B (bottom right) lead to each other
  '11,15': [16, 12, 'right'], '15,12': [11, 16, 'down'], // A (right) and C (bottom left)
  '1,9': [16, 2, 'right'], '15,2': [1, 10, 'down'],      // B (top left) and F (top left)
  '18,9': [3, 2, 'left'], '4,2': [18, 10, 'down'],       // C (top right) and D (top right)
  '1,5': [9, 12, 'up'], '8,12': [1, 4, 'up'],            // D (bottom left) and the middle isle
  '18,5': [10, 17, 'up'],                                // F tumbles you back to the start
  '11,8': [9, 5, 'up'], '12,5': [10, 8, 'down']          // the middle isle and the core
};
const RIFT_TRUE = ['11,15', '18,9', '1,5', '11,8'];
MAPS.rift = {
  name: 'The Folded Sky', music: 'rift', border: 'N', ground: 'E', bg: 'stars', tint: 'rgba(60,30,140,.10)',
  rows: paint(20, 20, 'N', [
    ['E', 8, 15, 4, 4], ['E', 1, 9, 4, 4], ['E', 15, 9, 4, 4], ['E', 1, 2, 4, 4], ['E', 15, 2, 4, 4], ['E', 8, 8, 4, 5], ['E', 7, 1, 6, 5],
    ...Object.keys(RIFTS).map(k => ['O', ...k.split(',').map(Number)]), ['O', 10, 18], ['K', 7, 1], ['K', 7, 5], ['K', 1, 12], ['K', 18, 2], ['S', 8, 18]]),
  warps: [{ x: 10, y: 18, to: 'obs', tx: 6, ty: 5, dir: 'down' }],
  signs: { '8,18': 'A plaque of star-glass: "WHEN THE SKY IS FOLDED, FOLLOW THE FALLING STARS."' },
  triggers: Object.keys(RIFTS).map(k => { const [x, y] = k.split(',').map(Number); return { x, y, run: () => riftHop(k) }; }).concat([{ x: 12, y: 1, run: () => keepFold() }]),
  draw: (c, cx, cy) => drawRift(c, cx, cy), over: (c, cx, cy) => chainOver(c, cx, cy),
  enter: () => riftEnter(),
  npcs: [
    { id: 'rfg1', look: 'grunt', x: 17, y: 11, dir: 'left', cond: () => !fl('t_rfg1'), tamer: { name: ch4g, team: [['shadewick', 46], ['stormoth', 47]], sight: 2, flag: 't_rfg1', music: 'gloam', reward: 1600, intro: "GRUNT: Whoa, whoa! You can't be up here! I can barely be up here!", lose: "GRUNT: I want to go home. Which way is home?", then: async () => { await say("GRUNT: Vesper went that way. Or that way. Everything's sideways in here!"); hide('rfg1'); } } },
    { id: 'rfg2', look: 'grunt', x: 2, y: 3, dir: 'right', cond: () => !fl('t_rfg2'), tamer: { name: ch4g, team: [['excavole', 47], ['solarisk', 47]], sight: 2, flag: 't_rfg2', music: 'gloam', reward: 1600, intro: "GRUNT: Admin Quill said to guard this island! I think. Was it this one?", lose: "GRUNT: Guarding failed. Totally failed.", then: async () => { await say("GRUNT: The left rift on this island goes somewhere important. Don't tell anyone I told you."); hide('rfg2'); } } },
    { id: 'quill', look: 'quill', x: 10, y: 9, dir: 'down', cond: () => fl('rift_open') && !fl('q_rift'), talk: () => quillRift() },
    { id: 'vesper', look: 'vesper', x: 9, y: 4, dir: 'up', cond: () => fl('rift_open') && !fl('orrerix_taken') },
    { id: 'orrerix', spr: 'orrerix', x: 9, y: 2, dir: 'down', glow: 36, cond: () => !fl('orrerix_taken'), talk: () => talkOrrerix() }]
};

/* ---------- Gloam Keep, a fortress folded away where no map can find it ---------- */
MAPS.keep = {
  name: 'Gloam Keep', indoor: true, wall: 'stone', floor: 'x', music: 'gloam', bg: 'keep', tint: 'rgba(50,10,90,.16)',
  rows: ['WWWWWWWWWWWWWWWW', 'VkVVVVVVVVVVVVkV', 'xxxxxxxxxxxxxxxx', 'xZxxxxMMMMxxxxZx', 'xxxxxxMMMMxxxxxx', 'xxxxxxxxxxxxxxxx', 'xxxxxxxxxxxxxxxx', 'MMMMMMMxMMMMMMMM',
    'xxxxxxxxxxxxxxxx', 'xMMxxxxxxxxxxMMx', 'xxxxxZxxxxZxxxxx', 'xxxMMxxxxxxMMxxx', 'xxxxxxxxxxxxxxxx', 'xMMxxxxxxxxxxMMx', 'xxxxxxxxxxxxxxxx', 'xxxxxxxmmxxxxxxx'],
  exit: { to: 'rift', x: 10, y: 3, dir: 'down' },
  lit: () => true,
  signs: { '1,1': 'Shelves of jars. Every one is dark and empty.', '14,1': 'A blueprint: "THE UNLIT ENGINE. Hours: AEONYX. Places: ORRERIX. Result: the Unlit Hour, everywhere, forever."' },
  over: (c, cx, cy) => drawEngine(c, cx, cy),
  enter: () => keepEnter(),
  triggers: rowTriggers(range(6, 8), 8, () => keepMott()).concat(rowTriggers(range(5, 10), 6, () => vesperFinale())),
  npcs: [
    { id: 'kg1', look: 'grunt', x: 4, y: 12, dir: 'right', cond: () => !fl('ch4'), tamer: { name: ch4g, team: [['wraithound', 49], ['armadune', 49]], sight: 3, flag: 't_kg1', music: 'gloam', reward: 1700, intro: "GRUNT: Nobody gets into the Keep! How did you even FIND it?!", lose: "GRUNT: Vesper's going to unlight me personally...", after: "GRUNT: Once the Engine starts, none of this will ever have happened. Not even this battle." } },
    { id: 'kg2', look: 'grunt', x: 12, y: 12, dir: 'left', cond: () => !fl('ch4'), tamer: { name: ch4g, team: [['shadewick', 49], ['solarisk', 50]], sight: 3, flag: 't_kg2', music: 'gloam', reward: 1700, intro: "GRUNT: The Unlit Hour is coming! No lanterns, no bonds, no MORE BATTLES!", lose: "GRUNT: ...Okay, I'll miss the battles a little.", after: "GRUNT: Honestly? I joined for the free robes." } },
    { id: 'kg3', look: 'grunt', x: 3, y: 8, dir: 'right', cond: () => !fl('ch4'), tamer: { name: ch4g, team: [['stormoth', 49], ['excavole', 50], ['dialtle', 49]], sight: 2, flag: 't_kg3', music: 'gloam', reward: 1700, intro: "GRUNT: Last line of defense! Well, second to last. Mott's the last.", lose: "GRUNT: Mott, it's all yours!", after: "GRUNT: Mott's been quiet all day. That's not like him." } },
    { id: 'mott', look: 'mott', x: 7, y: 7, dir: 'down', cond: () => !fl('k_mott'), talk: () => keepMott() },
    { id: 'vesper', look: 'vesper', x: 7, y: 5, dir: 'up', cond: () => !fl('ch4') },
    { id: 'quill', look: 'quill', x: 10, y: 5, dir: 'up', cond: () => !fl('ch4') },
    { id: 'aeonyx', spr: 'aeonyx', x: 3, y: 3, dir: 'down', glow: 30, chain: [[100, 44], [40, 24]], cond: () => !fl('ch4') },
    { id: 'orrerix', spr: 'orrerix', x: 12, y: 3, dir: 'down', glow: 30, chain: [[156, 44], [232, 24]], cond: () => !fl('ch4') }]
};

/* ---------- set pieces: chains, the telescope, the sky, the Unlit Engine ---------- */
// an Unlit Chain: links of dark iron that drink a wildling's light, with stolen sparks crawling along them
function chainOver(c, cx, cy) {
  for (const n of World.npcs) {
    if (!n.chain || n.alpha === 0) continue;
    const sx = n.x * 16 + 8, sy = n.y * 16 - 4;
    for (const [ax, ay] of n.chain) {
      const d = Math.hypot(ax - sx, ay - sy), steps = Math.max(4, Math.round(d / 2));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps, x = Math.round(lerp(sx, ax, t) - cx), y = Math.round(lerp(sy, ay, t) + Math.sin(t * Math.PI) * 5 - cy);
        c.fillStyle = i % 2 ? '#1a1028' : '#5a3f7a'; c.fillRect(x, y, 2, 2);
      }
      const t = (G.time * 0.6) % 1; c.fillStyle = '#c8a0ff'; c.fillRect(Math.round(lerp(ax, sx, t) - cx), Math.round(lerp(ay, sy, t) + Math.sin(t * Math.PI) * 5 - cy), 2, 2);
    }
  }
}
// a thick slanted tube drawn as one span per row
function tube(c, x0, y0, x1, y1, r, col) { const n = Math.abs(y1 - y0); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t)); c.fillStyle = col; c.fillRect(x - r, y, r * 2, 1); } }
let SCOPE_BEAM = 0;
function drawScope(c, cx, cy) {
  const k = '#2a1f2a', bx = 96 - cx, by = 66 - cy;
  // tripod and mount
  c.fillStyle = k; c.fillRect(bx - 14, by + 4, 28, 6); c.fillStyle = '#6a5a8a'; c.fillRect(bx - 13, by + 5, 26, 4); c.fillStyle = '#8a7aa8'; c.fillRect(bx - 13, by + 5, 26, 1);
  c.fillStyle = '#8a6a2a'; c.fillRect(bx - 3, by - 6, 6, 11);
  // the tube, aimed at the slit in the dome
  tube(c, bx, by - 4, bx + 20, by - 50, 7, k); tube(c, bx, by - 4, bx + 20, by - 50, 6, '#c8a04a'); tube(c, bx - 3, by - 4, bx + 17, by - 50, 2, '#f0d080'); tube(c, bx + 4, by - 4, bx + 24, by - 50, 1, '#8a6a2a');
  for (const t of [0.2, 0.55, 0.85]) { const x = Math.round(lerp(bx, bx + 20, t)), y = Math.round(lerp(by - 4, by - 50, t)); c.fillStyle = k; c.fillRect(x - 7, y, 14, 3); c.fillStyle = '#e8b84a'; c.fillRect(x - 6, y + 1, 12, 1); }
  c.fillStyle = k; c.fillRect(bx + 12, by - 55, 17, 6); c.fillStyle = '#9fd8ff'; c.fillRect(bx + 13, by - 54, 15, 4); c.fillStyle = '#e8f8ff'; c.fillRect(bx + 14, by - 54, 5, 1);
  if (SCOPE_BEAM || (fl('rift_open') && !fl('ch4'))) {
    const a = SCOPE_BEAM || 0.6;
    for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(200,190,255,${(a * (0.5 - i * 0.07)).toFixed(2)})`; c.fillRect(bx + 15 + i * 2, by - 100, 8 - i, 46); }
    for (let i = 0; i < 5; i++) { const t = (G.time * 0.8 + i / 5) % 1; c.fillStyle = '#fff3c0'; c.fillRect(bx + 18 + Math.round(Math.sin(i * 3 + G.time * 3) * 3), Math.round(by - 54 - t * 60), 1, 2); }
  }
  chainOver(c, cx, cy);
}
// the Folded Sky: faint constellations across the void, and the fold Vesper left behind
const SKYLINES = [[[30, 260], [52, 232], [40, 200], [70, 186]], [[250, 270], [270, 236], [300, 250], [290, 210]], [[110, 120], [140, 104], [170, 118], [196, 100]], [[20, 100], [10, 70]], [[310, 120], [296, 84]]];
function drawRift(c, cx, cy) {
  for (const line of SKYLINES) {
    for (let i = 0; i < line.length - 1; i++) { const [a, b] = line[i], [d, e] = line[i + 1], n = Math.round(Math.hypot(d - a, e - b) / 3); for (let j = 0; j <= n; j++) { c.fillStyle = 'rgba(150,140,255,.35)'; c.fillRect(Math.round(lerp(a, d, j / n) - cx), Math.round(lerp(b, e, j / n) - cy), 1, 1); } }
    for (const [a, b] of line) { c.fillStyle = '#fff3c0'; c.fillRect(a - cx - 1, b - cy, 3, 1); c.fillRect(a - cx, b - cy - 1, 1, 3); }
  }
  // a falling star streaks into the true rift on each island, every few seconds
  RIFT_TRUE.forEach((k, i) => {
    const [x, y] = k.split(',').map(Number), t = (G.time / 2.6 + i * 0.29) % 1; if (t > 0.5) return;
    const u = t / 0.36, X = x * 16 + 8 - cx, Y = y * 16 + 8 - cy, s = x < 10 ? -1 : 1;
    if (u <= 1) {
      const e = u * u, hx = X + s * 80 * (1 - e), hy = Y - 100 * (1 - e);
      for (let j = 0; j < 22; j++) { const v = Math.max(0, e - j * 0.025), px = X + s * 80 * (1 - v), py = Y - 100 * (1 - v); c.fillStyle = `rgba(255,236,170,${Math.max(0, 0.85 - j * 0.04).toFixed(2)})`; c.fillRect(Math.round(px), Math.round(py), 2, 2); }
      c.fillStyle = 'rgba(255,243,192,.45)'; c.fillRect(Math.round(hx) - 3, Math.round(hy) - 3, 7, 7);
      c.fillStyle = '#ffffff'; c.fillRect(Math.round(hx) - 2, Math.round(hy), 5, 1); c.fillRect(Math.round(hx), Math.round(hy) - 2, 1, 5); c.fillRect(Math.round(hx) - 1, Math.round(hy) - 1, 3, 3);
    } else { const w = (u - 1) / 0.39, r = Math.round(4 + w * 16); c.fillStyle = `rgba(255,243,192,${Math.max(0, 0.9 - w * 0.9).toFixed(2)})`; c.fillRect(X - r, Y, r * 2 + 1, 1); c.fillRect(X, Y - r, 1, r * 2 + 1); c.fillRect(X - 2, Y - 2, 5, 5); }
  });
  if (fl('orrerix_taken') && !fl('ch4')) {
    const X = 12 * 16 + 8 - cx, Y = 16 + 8 - cy;
    for (let r = 9; r > 0; r -= 2) { c.fillStyle = r > 6 ? '#1a1040' : r > 4 ? '#5a3a7a' : r > 2 ? '#c8a0ff' : '#ffffff'; const w = Math.round(r * (1 + Math.sin(G.time * 4 + r) * 0.1)); c.fillRect(X - w, Y - r, w * 2, r * 2); }
  }
}
// the Unlit Engine: a black clock with an unlit lantern for a heart
let ENGINE = 0;
function drawEngine(c, cx, cy) {
  const k = '#120a1e', X = 128 - cx, Y = 42 - cy, sp = ENGINE ? -G.time * 3 * ENGINE : G.time * 0.15;
  c.fillStyle = k; c.fillRect(X - 34, Y + 8, 68, 32); c.fillStyle = '#2a1e3a'; c.fillRect(X - 33, Y + 9, 66, 30); c.fillStyle = '#3c2c52'; c.fillRect(X - 33, Y + 9, 66, 2);
  for (let i = 0; i < 4; i++) { c.fillStyle = '#5a3f7a'; c.fillRect(X - 28 + i * 16, Y + 16, 8, 18); c.fillStyle = '#1a1028'; c.fillRect(X - 27 + i * 16, Y + 18, 6, 14); }
  for (let r = 29; r >= 0; r--) { const w = Math.round(Math.sqrt(29 * 29 - r * r)); c.fillStyle = r > 26 ? k : '#1e1430'; c.fillRect(X - w, Y - r, w * 2, 1); c.fillRect(X - w, Y + r - 1, w * 2, 1); }
  for (let r = 0; r < 26; r++) { const w = Math.round(Math.sqrt(26 * 26 - r * r)); c.fillStyle = '#3a2856'; c.fillRect(X - w, Y - r, 2, 1); c.fillRect(X + w - 2, Y - r, 2, 1); c.fillRect(X - w, Y + r - 1, 2, 1); c.fillRect(X + w - 2, Y + r - 1, 2, 1); }
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.fillStyle = i % 3 ? '#6a4a8a' : '#c8a0f0'; c.fillRect(Math.round(X + Math.cos(a) * 22) - 1, Math.round(Y + Math.sin(a) * 22) - 1, 2, 2); }
  for (const [len, f, col] of [[18, 1, '#c8a0f0'], [12, 1 / 12, '#8a6ab0']]) { const a = sp * f * 6 - Math.PI / 2; for (let r = 0; r < len; r++) { c.fillStyle = col; c.fillRect(Math.round(X + Math.cos(a) * r), Math.round(Y + Math.sin(a) * r), 2, 2); } }
  // the unlit lantern in the middle: an empty frame around a black flame
  c.fillStyle = k; c.fillRect(X - 6, Y - 8, 12, 16); c.fillStyle = '#5a3f7a'; c.fillRect(X - 5, Y - 7, 10, 14); c.fillStyle = '#0a0612'; c.fillRect(X - 4, Y - 5, 8, 11);
  const fl2 = Math.floor(G.time * 6) % 2; c.fillStyle = ENGINE ? '#c8a0ff' : '#2a1040'; c.fillRect(X - 2, Y - 2 - fl2, 4, 6 + fl2); c.fillRect(X - 1, Y - 4 - fl2, 2, 2);
  if (ENGINE) { c.fillStyle = `rgba(200,160,255,${(0.15 + Math.sin(G.time * 9) * 0.08).toFixed(2)})`; c.fillRect(X - 30, Y - 30, 60, 60); }
  chainOver(c, cx, cy);
}

/* ================= chapter 4 story ================= */
{
  const och0 = talkOcher;
  talkOcher = async function () {
    if (!fl('ocher') || !fl('ch3')) return och0();
    return say(fl('aeonyx_taken') ? "OCHER: The Gloam stole a legend right out from under Hourwell? Those hooded rats!|Go get it back, kid. Sandmere's rooting for you." : "OCHER: My guards opened the Glassdune Road for you. East of here lies Hourwell, the town of the Great Sundial.|Hooded folks have been hauling digging tools that way all week. Odd thing to bring to a town with no mines...");
  };
}
async function rivalSix(talked) {
  if (!fl('ch3') || fl('rival6')) return;
  const j = npc('juno'); if (!j) return;
  World.p.moving = false;
  if (!talked) { await emote(j, '!'); await approach(j); } else faceTo(j, World.p);
  await say("JUNO: {P}! Ivy showed me Vesper's notebook too. Keeper of Time, Keeper of Space... it sounds like a fairy tale!|But if the Gloam believe it, it's real enough to stop. Let's warm up first. Round six!");
  const rv = RIVAL_OF[S.starter], fin = SPECIES[SPECIES[rv].evo[1]].evo[1];
  const r = await fight({ trainer: { name: 'Juno', look: 'juno', team: [['montusk', 40], ['skyray', 41], ['wraithound', 41], ['dialtle', 40], [fin, 43]], lose: "JUNO: Six times?! You're a force of nature, {P}!" }, bg: 'glass', reward: 2200 });
  if (r !== 'win') return;
  setf('rival6');
  await say("JUNO: I caught a Dialtle on the way here. It has a little sundial on its shell. Isn't that the cutest thing?|I'm heading up to Starwatch. The astronomers there know every old legend about the sky. See you there!");
  j.exitDir = 'left'; j.dir = 'left'; hide('juno'); saveGame(); // back west toward Sandmere and the road north to Starwatch
}
async function hourIntro() {
  if (fl('hw_in')) return; setf('hw_in');
  await say("Hourwell. Sun-bleached houses circle a great sundial, and the old temple of the Hourglass Ruins looms over the north end of town.|Somewhere, a dozen clocks tick in perfect time.");
}
async function lookDial() {
  if (fl('aeonyx_taken') && !fl('ch4')) return say("THE GREAT SUNDIAL|The shadow hasn't moved since the ruins went quiet. Not a single hair.");
  return say("THE GREAT SUNDIAL|Its shadow creeps slowly around the dial. The carving at its edge reads: \"EVERY HOUR RETURNS.\"");
}
async function talkDialman() {
  if (fl('ch4')) return say("The shadow's moving again. I've never been so happy to watch a sundial in my life!");
  if (fl('aeonyx_taken')) return say("Every sundial in town stopped at the same moment. I've kept dials for sixty years and I've never seen anything like it.|Whatever was sleeping in those ruins, it's gone. And it took time with it.");
  return say("The builders of the Hourglass Ruins learned to read time from a wildling called Aeonyx.|Legend says it is a great wyrm coiled around an hourglass, with horns like the hands of a clock.|They built dial-stones into the floors. Stand on one, and you could visit the ruins as they were long ago.");
}
async function talkSunniva() {
  if (fl('sunniva')) return say(fl('aeonyx_taken') ? "SUNNIVA: Starwatch sits on Starfall Ridge, past Coppervale. Ride the Lantern Coach to Coppervale and head east.|The rockslides are cleared now. Go, {P}. Bring the hours home." : "SUNNIVA: The Hourglass Ruins are just north of the plaza. The apprentices will let you through.|Watch for the dial-stones. The builders liked their puzzles.");
  await say("SUNNIVA: Welcome to the hottest hall in the valley! I'm Sunniva, Keeper of Hourwell.|My EMBER wildlings soak up the noon sun until they glow like sunsets. Let's see if you can take the heat!");
  const r = await fight({ trainer: { name: 'Keeper Sunniva', look: 'sunniva', team: [['basklet', 42], ['kilnhorn', 43], ['solarisk', 45]], lose: 'SUNNIVA: Ha! You cooled us right down. Well fought!' }, bg: 'ruins', music: 'boss', reward: 3400 });
  if (r !== 'win') return;
  setf('sunniva'); Snd.jingle('crest'); await say('{P} received the CINDER CREST!');
  await give('grandtonic', 2);
  await say("SUNNIVA: Now listen closely. For weeks, a hooded scholar has been sneaking into the Hourglass Ruins. Spectacles, ink on his fingers, very polite.|He always comes out frustrated. He can't make the dial-stones work.|The ruins were built for Aeonyx, the Keeper of Time. If he's from the Gloam, I don't like what he wants with it.");
  await say("SUNNIVA: Take the Cinder Crest to my apprentices at the temple gate. They'll let you in. And {P}... the dial-stones carry you through time. Don't get lost in it.");
  saveGame();
}
async function ruinsEnter() {
  if (fl('aeonyx_taken') && !fl('ch4')) return;
  if (fl('rn_in')) return; setf('rn_in');
  await say("Sand has drifted through the halls of the old temple. Broken walls, fallen stones, faded paint...|Somewhere deep inside, something is ticking.");
}
async function eraShift() {
  const p = World.p, to = World.mid === 'ruins_now' ? 'ruins_then' : 'ruins_now';
  p.moving = false;
  if (fl('aeonyx_taken') && !fl('ch4')) return say("The dial-stone is cold and still. Its hand won't turn anymore.");
  if (!fl('era_tip')) { setf('era_tip'); await say("The dial-stone under your feet begins to tick... The hand spins faster and faster!"); }
  Snd.sfx('era');
  await tween(420, t => World.wave = t * 3);
  await fade(1, 150, '#fff4c0');
  World.wave = null; World.load(to, p.x, p.y, p.dir);
  await wait(60); await fade(0, 320); G.fade.c = '#000'; saveGame();
  if (to === 'ruins_then' && !fl('then_in')) { setf('then_in'); await say("...The sand is gone. The walls stand tall and freshly painted, and warm light pours in from somewhere.|You've slipped back to the hour when the ruins were new!"); }
}
async function heartScene() {
  if (World.mid !== 'ruins_then' || fl('aeonyx_taken')) return;
  const p = World.p, a = npc('aeonyx'); p.moving = false;
  if (!fl('heart_seen')) {
    setf('heart_seen');
    await say("A great wildling lies coiled around a towering hourglass on a golden dais. Its horns point like the hands of a clock, and the sand inside the glass falls very slowly.|AEONYX, the Keeper of Time.");
    if (a) await emote(a, '?');
    await say("Aeonyx tilts its head at you, curious. It's been a very long time since anyone walked the hours to find it.");
  }
  // the scholar who could never read the dials has been following you
  Snd.sfx('era');
  // step up toward the dais, and they come in through the Sun Door behind you
  if (p.x !== 13) await walk(p, 'left', 1); await walk(p, 'up', 1); p.dir = 'up';
  const q = spawn({ id: 'quill', look: 'quill', x: 14, y: 8, dir: 'up' }), m = spawn({ id: 'mott', look: 'mott', x: 15, y: 8, dir: 'up' });
  await wait(300); p.dir = 'down';
  await say("???: Fascinating. Simply fascinating.");
  await walkTo(q, 14, 5); faceTo(q, p);
  await walkTo(m, 14, 6); faceTo(m, p);
  await say("QUILL: Six weeks I've spent with those dial-stones, and not one of them would turn for me.|Then a child strolls in and reads them like a picture book. I followed right behind you. Thank you, truly.");
  await say("QUILL: Forgive me. Quill, Admin of the Gloam. Historian, mostly. I'm told I'm also a villain.|MOTT: Uh, Quill? That's the kid. THE kid. From the quarry, and the Works, and the shrine...");
  await say("QUILL: Yes, yes. Captain, would you be so kind as to keep our young friend busy?");
  if (!fl('rn_mott')) {
    const r = await fight({ trainer: { name: 'Captain Mott', look: 'mott', team: [['quaglop', 44], ['kilnhorn', 44], ['wraithound', 45], ['excavole', 45]], lose: 'MOTT: FOUR TIMES?! In FOUR different places?!' }, bg: 'ruins', music: 'gloam', reward: 3000 });
    if (r !== 'win') return;
    setf('rn_mott'); saveGame();
  }
  await say("MOTT: Quill, just do the thing! Do the thing NOW!");
  await say("QUILL: Patience, Captain. History cannot be rushed. ...Mostly.|An Unlit Chain. Forged from a lantern that was never lit. It drinks light, and a wildling made of hours is mostly light.");
  Snd.sfx('ghost');
  if (a) { a.chain = [[14 * 16 + 8, 5 * 16 + 4]]; await emote(a, '!'); }
  await say("Dark chains snake across the dais and wrap around Aeonyx! It rears up in alarm, its coils tightening around the glass...");
  // the Stillhour: time stops for everyone but Quill
  Snd.stop(); await stillhourStart(a || q, ['quill', 'mott']);
  await say("...and time STOPS.|The dust in the air hangs motionless. The light stops flickering. You can't move a single muscle!");
  await say("QUILL: Ah, a Stillhour. The chain keeps me just outside of it, you see. Don't worry. You'll start again once we're gone. Probably.");
  await say("QUILL: The Unlit Engine needs the Keeper of Time to turn time back. And at the Great Alignment, it will need the Keeper of Space, too.|Starwatch, I believe. Do try to keep up, young reader.");
  await walkTo(m, 14, 8); hide('mott');
  if (a) await tween(700, t => a.alpha = 1 - t); hide('aeonyx');
  await walkTo(q, 14, 8); hide('quill');
  await stillhourEnd(); setf('aeonyx_taken'); saveGame();
  await say("...With a gasp, you can move again! The dais is empty.|The golden walls flicker like a candle. Without Aeonyx, this hour can't hold together!");
  Snd.sfx('era'); await tween(700, t => World.wave = t * 6); await fade(1, 400, '#fff4c0'); World.wave = null;
  World.load('hourwell', 11, 4, 'down'); await wait(300); await fade(0, 600); G.fade.c = '#000';
  await sunnivaAfter();
}
async function sunnivaAfter() {
  if (fl('sv_after')) return;
  const s = npc('sunv'), p = World.p; if (!s) return;
  p.moving = false; faceTo(p, s); faceTo(s, p); await emote(s, '!');
  await say("SUNNIVA: {P}! You stumbled out of the gate like you'd fallen out of the sky!|For one whole minute, every clock in Hourwell stopped. Birds froze in the air. Even the fountain stood still.");
  await say("SUNNIVA: ...The Gloam took Aeonyx? Then that scholar finally got what he came for.|And he said Starwatch? The Great Alignment is two nights from now. That's when the sky over Starwatch grows thin enough to tear.");
  await say("SUNNIVA: Starwatch sits at the top of Starfall Ridge, east of Coppervale. The rockslides on that road were cleared this morning.|Ride the Lantern Coach from the inn. Hurry, {P}. Bring the hours home.");
  setf('sv_after'); await walkTo(s, 13, 6); hide('sunv'); saveGame();
}
async function starIntro() {
  if (fl('sw_in')) return; setf('sw_in');
  await say("Starwatch. The town sits so high on the ridge that the stars seem to hang just over the rooftops.|A great white dome crowns the town. Its slit is open to the sky.");
}
async function talkVega() {
  if (fl('ch4') && !fl('orrerix_caught') && !fl('orrerix_gone')) return say("VEGA: The Folded Sky has closed, {P}. But look at the peak behind the observatory! Something up there is shining like a whole constellation.|I've unbolted the back door. The old Star Stair will take you to the top.");
  if (fl('vega')) return say(fl('rift_open') ? "VEGA: The observatory, {P}! The sky is open. Follow the falling stars!" : "VEGA: Meet me at the observatory. Whatever the Gloam are planning, they'll try it tonight.");
  await say("VEGA: Hm? Oh! A challenger. Sorry, I was counting. Four thousand and twelve... I'm Vega, Keeper of Starwatch.|My wildlings are made of starlight. They're very old, and very bright. Shall we?");
  const r = await fight({ trainer: { name: 'Keeper Vega', look: 'vega', team: [['lumote', 46], ['stormoth', 47], ['astrelle', 49]], lose: 'VEGA: A new star in the sky. Oh, wait. That was you.' }, bg: 'stars', music: 'boss', reward: 3800 });
  if (r !== 'win') return;
  setf('vega'); Snd.jingle('crest'); await say('{P} received the STAR CREST!');
  await give('cometlantern', 5);
  await say("VEGA: Comet Lanterns. ASTRAL wildlings follow their glow anywhere. The shop will sell them to you now.|...The Gloam took the Keeper of Time? Then I know exactly what they want here.");
  await say("VEGA: Orrerix, the Keeper of Space, lives in the Folded Sky, beyond the stars. Every place in the valley is stitched to every other by Orrerix.|Tonight is the Great Alignment. The sky above the observatory will grow thin. If anyone can tear it open, it's tonight.|Meet me at the observatory, {P}. The guard will let you in.");
  saveGame();
}
async function obsEnter() {
  if (!fl('vega') || fl('rift_open')) return;
  const p = World.p, v = npc('vesper'), q = npc('quill'), a = npc('aeonyx'); if (!v) return;
  p.moving = false; await wait(300);
  await say("The Gloam are already here! Hooded figures crowd the telescope... and Aeonyx is with them, bound in dark chains.");
  v.dir = 'down'; await emote(v, '!');
  await say("VESPER: The little lantern-bearer. Of course. You found your way out of Veilux's dream, and now here you are again.|Do you know what tonight is? The Great Alignment. Once every hundred and one years, the sky grows thin enough to tear.");
  await say("VESPER: But it's still two hours away. And I'm not a patient woman.|Aeonyx. Hurry the hours.");
  if (a) await emote(a, '!');
  Snd.stop();
  for (let i = 0; i < 6; i++) { Snd.sfx('tock'); World.tint = i % 2 ? 'rgba(255,190,110,.22)' : 'rgba(20,20,80,.40)'; await wait(260 - i * 30); }
  World.tint = null;
  await say("Light flickers through the dome's slit: dusk, night, dawn, dusk, night... Hours pass in seconds!|QUILL: The stars are aligned! Two hours early. Remarkable!");
  Snd.sfx('warp'); await tween(700, t => SCOPE_BEAM = t);
  const sky = await skyTearScene();
  Snd.play('rift');
  await say("A beam of starlight blasts out of the telescope, straight through the slit in the dome...|...and the sky over Starwatch tears open like paper!");
  await skyTearDone(sky); await fade(0, 500);
  await say("VESPER: The Folded Sky. Where Orrerix keeps every place in its place.|Quill, with me. You two, keep the child busy.");
  await vanish('vesper', 'quill', 'aeonyx');
  for (const id of ['og1', 'og2']) {
    const g = npc(id); if (!g) continue;
    await emote(g, '!'); await approach(g);
    const r = await fight({ trainer: { name: ch4g, look: 'grunt', team: id === 'og1' ? [['shadewick', 45], ['stormoth', 46]] : [['wraithound', 45], ['solarisk', 46]], lose: 'GRUNT: The sky is torn and I still lost?!' }, bg: 'stars', music: 'gloam', reward: 1600 });
    if (r !== 'win') return;
    await say(id === 'og1' ? "GRUNT: Forget this! I'm going home. Is home still there?" : "GRUNT: Vesper can fold the sky by herself!");
    hide(id);
  }
  const vg = spawn({ id: 'vega', look: 'vega', x: 6, y: 9, dir: 'up', talk: async () => say("VEGA: Watch where the stars fall. Go!") });
  await walkTo(vg, 6, 8); faceTo(vg, p); faceTo(p, vg);
  await say("VEGA: {P}! I saw the light from the hall... Stars above, they actually tore the sky open!|The telescope is pointed straight at the tear. Look through it and you'll fall right in.");
  await say("VEGA: The old charts say the Folded Sky is a maze of rifts. And they say only this: the stars themselves fall toward the true path.|I'll hold the tear open as long as I can. Go, {P}!");
  setf('rift_open'); SCOPE_BEAM = 0; saveGame();
}
async function useScope() {
  if (!fl('vega') || !fl('rift_open')) { if ((await ask('The great telescope points at the night sky. Look through it?', ['YES', 'NO'])) === 0) await starView(); return; }
  if (fl('ch4')) {
    if (!fl('sky_whole')) { setf('sky_whole'); await say("The telescope points at the spot where the sky once tore.|It's whole again. The Folded Sky has closed for good.|But high on the peak behind the observatory, something is glittering. It looks almost like a temple."); }
    if ((await ask('Look through the telescope?', ['YES', 'NO'])) === 0) await starView();
    return;
  }
  const r = await ask('The tear in the sky fills the lens. Look through the telescope?', ['YES', 'NO']);
  if (r !== 0) return;
  Snd.sfx('warp'); await tween(600, t => World.wave = t * 5); await fade(1, 300, '#e8e0ff'); World.wave = null;
  World.load('rift', 14, 24, 'up'); await wait(200); await fade(0, 600); G.fade.c = '#000'; saveGame();
  if (World.map.enter) await World.map.enter();
}
async function riftEnter() {
  if (fl('rf_in')) return; setf('rf_in');
  await say("You're standing on a floor of glass, high above an endless sea of stars.|Islands of star-glass float in every direction, and rifts in space shimmer at their edges.");
}
async function riftHop(k) {
  const [x, y, dir] = RIFTS[k], p = World.p; p.moving = false;
  Snd.sfx('warp');
  await tween(240, t => World.wave = t * 4); await fade(1, 130, '#c8c0ff');
  Object.assign(p, { x, y, dir, mv: null }); World.cam = null; S.x = x; S.y = y; S.dir = dir;
  World.wave = null; await wait(60); await fade(0, 240); G.fade.c = '#000';
  if (k === '1,5' && fl('rift_open') && !fl('q_rift')) await quillRift();
  if (k === '11,8' && fl('rift_open') && !fl('orrerix_taken')) await riftCore();
}
async function quillRift() {
  if (fl('q_rift')) return;
  const q = npc('quill'); if (!q) return;
  World.p.moving = false; await emote(q, '!'); await approach(q);
  await say("QUILL: Ah. You found the right rifts. Of course you did.|I spent a month charting which rift burns which colour, in which fold of the sky. You probably just looked.");
  await say("QUILL: I'm afraid I can't let you reach the core, young reader. Vesper is about to make history. Or rather... unmake it.");
  const r = await fight({ trainer: { name: 'Admin Quill', look: 'quill', team: [['dialtle', 46], ['shadewick', 47], ['solistoise', 48], ['astrelle', 48]], lose: 'QUILL: Remarkable. I shall write a footnote about you.' }, bg: 'stars', music: 'gloam', reward: 4200 });
  if (r !== 'win') return;
  setf('q_rift'); saveGame();
  await say("QUILL: You know... every footnote I've written about you has been longer than the last.|Vesper says the Unlit Engine will undo every lantern. I keep wondering what else it undoes.");
  await say("QUILL: ...Never mind. The rift at the top of this isle opens onto the core, while the sky stays folded. You'll want to hurry.");
  await vanish('quill');
}
async function riftCore() {
  const v = npc('vesper'), o = npc('orrerix'), p = World.p; if (!v || !o) return;
  p.moving = false; await wait(200);
  await say("At the heart of the Folded Sky, a vast whale swims slowly through the starry dark. A golden ring circles its body, and tiny worlds ride along it.|ORRERIX, the Keeper of Space.");
  await say("VESPER: Every place in the valley is stitched to every other by this one wildling. Pull a single thread, and the whole cloth moves.");
  Snd.sfx('ghost'); o.chain = [[12 * 16 + 8, 2 * 16], [16 * 16 + 8, 2 * 16], [13 * 16, 5 * 16], [16 * 16, 5 * 16]];
  await emote(o, '!');
  await say("Dark chains lash out from Vesper's hands and wrap around Orrerix! It thrashes, and the tiny worlds on its ring grind to a stop.");
  await tween(600, t => World.wave = Math.sin(t * Math.PI) * 4); World.wave = null;
  v.dir = 'down'; faceTo(p, v);
  await say("VESPER: With the Keeper of Time, I'll turn the valley back to the Unlit Hour: the last moment before the first lantern was ever lit.|With the Keeper of Space, I'll stretch that single hour over every place at once. Forever.");
  await say("VESPER: No lanterns. No bonds. No one left holding an empty lantern in the rain.|Come to the Keep, if you can find it, lantern-bearer. I want you to see it. You of all people.");
  Snd.sfx('warp'); await tween(500, t => { v.alpha = 1 - t; o.alpha = 1 - t; World.wave = t * 5; });
  hide('vesper'); hide('orrerix'); World.wave = null;
  setf('orrerix_taken'); saveGame();
  await say("Vesper and Orrerix fold away into nothing. Where they stood, a ripple in space hangs in the air at the island's edge.");
}
async function keepFold() {
  if (!fl('orrerix_taken') || fl('ch4')) return;
  World.p.moving = false;
  const r = await ask('Space ripples and folds here, like a crease in a map. Step through the fold?', ['YES', 'NO']);
  if (r !== 0) return;
  Snd.sfx('warp'); await tween(600, t => World.wave = t * 6); await fade(1, 300, '#2a1040'); World.wave = null;
  World.load('keep', 7, 14, 'up'); await wait(200); await fade(0, 600); G.fade.c = '#000'; saveGame();
  if (World.map.enter) await World.map.enter();
}
async function keepEnter() {
  if (fl('kp_in') || fl('ch4')) return; setf('kp_in');
  await say("GLOAM KEEP. A fortress folded away where no map could ever find it.|Gears the size of houses grind in the dark. Far ahead, a great black clock looms over everything: the Unlit Engine.");
}
async function keepMott() {
  if (fl('k_mott')) return;
  const m = npc('mott'), p = World.p; if (!m) return;
  p.moving = false; faceTo(m, p); faceTo(p, m);
  await say("MOTT: ...Kid. Yeah. I figured you'd show up.");
  await say("MOTT: You know, the Boss took me in when nobody else would. Gave me a robe, a team, a reason to get up in the morning.|But this? Rolling time back until nobody ever bonded with a wildling? My Quaglop's been with me since it was a little Gloop, and I was your age.");
  await say("MOTT: So here's the deal. One last battle. A real one. If you win... I'm done with the Gloam.");
  const r = await fight({ trainer: { name: 'Captain Mott', look: 'mott', team: [['quaglop', 49], ['kilnhorn', 49], ['wraithound', 50], ['excavole', 50], ['stormoth', 50]], lose: 'MOTT: Five times. Ha... Five.' }, bg: 'keep', music: 'gloam', reward: 4400 });
  if (r !== 'win') return;
  setf('k_mott'); saveGame();
  await say("MOTT: Heh. Guess that settles it.|Go on, kid. Stop her. And... tell the Boss I'm sorry. She'll know what for.");
  await vanish('mott');
  // Juno caught the fold before it closed
  const j = spawn({ id: 'juno', look: 'juno', x: 7, y: 14, dir: 'up', talk: async () => say("JUNO: Go on, {P}! I'll keep the grunts off your back!") });
  await emote(j, '!'); await walkTo(j, 7, Math.min(14, p.y + 1)); faceTo(j, p); faceTo(p, j);
  await say("JUNO: {P}! I jumped through the fold right behind you! Vega held it open just long enough!|Whoa... is that a giant black clock? Okay. Let me look after your team first.");
  await healAll();
  await say("JUNO: All patched up! Now go stop her. I'll make sure nobody sneaks up behind you.");
  saveGame();
}
async function vesperFinale() {
  if (!fl('k_mott') || fl('ch4')) return;
  const p = World.p, v = npc('vesper'), q = npc('quill'), a = npc('aeonyx'), o = npc('orrerix'); if (!v) return;
  p.moving = false; p.dir = 'up';
  Snd.play('unlit');
  v.dir = 'down'; await wait(400);
  await say("VESPER: You came. Good.|Look at them. The Keeper of Time and the Keeper of Space, side by side for the first time in a thousand years.");
  await say("VESPER: When the Engine turns, Aeonyx will roll the valley's hours back to the Unlit Hour, the last moment before the first lantern was lit.|And Orrerix will stretch that single hour over every place there is. No lanterns. No bonds.");
  await say("VESPER: No wildling will ever again give up everything for a person who didn't deserve it.|If you want to stop me, lantern-bearer... you'll have to put out my light first.");
  const r = await fight({ trainer: { name: 'Vesper', look: 'vesper', team: [['shadewick', 51], ['armadune', 51], ['stormoth', 52], ['solarisk', 52], ['lumidrake', 54]], lose: 'VESPER: ...Even now. Even now, your light won\'t go out.' }, bg: 'keep', music: 'unlit', reward: 7000 });
  if (r !== 'win') return;
  setf('vesper4'); saveGame();
  await say("VESPER: ...It doesn't matter. Nothing will matter once the Engine turns.|QUILL! Start the Engine!");
  if (q) { faceTo(q, v); await emote(q, '...'); }
  await say("QUILL: Vesper... I've checked the readings three times. If we turn the hours back that far, it won't stop at the lanterns.|The dial-builders, the echoes, every story anyone ever wrote down... all of it, gone.|I wanted to READ history, Vesper. Not erase it.");
  await say("VESPER: Then I'll do it myself.");
  v.dir = 'up'; await wait(300);
  Snd.stop(); Snd.sfx('era'); ENGINE = 1;
  await say("Vesper throws the great lever. The Unlit Engine roars to life!|Its black hands spin backward, faster and faster. The hours begin to unwind!");
  await tween(1400, t => { World.wave = t * 3; World.tint = `rgba(150,105,50,${(t * 0.38).toFixed(2)})`; });
  // the rewind: the hours roll back... to Vesper's own worst one
  const vp = await vesperPast();
  await say("The Keep fades away. Wind. Rain. A dark hillside in a storm, years and years ago.|A little girl with silver hair is lost in the rain, crying. A tiny Lumote glows beside her.");
  await say("VESPER: ...No. Not this hour. Anything but this one!");
  vp.go('walk');
  await say("The little Lumote's light grows brighter... and brighter...|...until the whole hillside glows like morning. Step by step, the girl follows it home.");
  vp.go('dawn'); await wait(1800);
  await say("At the village gate, the sun comes up. And the Lumote's glow flickers...|...and slowly fades away.");
  await wait(1500);
  await say("VESPER: Lio... my Lumote. It burned out its own light to lead me home.|Because I was its partner. Because of the bond.");
  vp.go('grown'); await wait(3600);
  await say("Years later, on a rainy street, a young woman puts out a lantern with her bare hand.|VESPER: I swore no wildling would ever have to do that again.");
  vp.go('smile'); await wait(1400);
  await say("But the hours keep turning back... to the very last flicker of Lio's light.|The little Lumote turns back to the girl. It isn't afraid. It isn't sad. It's smiling.");
  await say("VESPER: ...It was happy. It wasn't the lantern that made it stay.|It stayed because it wanted to.");
  await say("VESPER: ...Stop. STOP THE ENGINE!");
  await vesperPastEnd(vp);
  Snd.stop();
  if (q) await emote(q, '!');
  await say("Quill throws himself at the lever and wrenches it back!");
  await tween(900, t => { World.wave = 3 * (1 - t); World.tint = `rgba(150,105,50,${(0.38 * (1 - t)).toFixed(2)})`; });
  World.wave = null; World.tint = null; ENGINE = 0;
  Snd.sfx('super');
  if (a) a.chain = null; if (o) o.chain = null;
  await fade(0.8, 100, '#ffffff'); await fade(0, 500); G.fade.c = '#000';
  Snd.play('legend2');
  await say("The Unlit Chains shatter into a thousand dark sparks!");
  if (a) await emote(a, '!');
  await say("Aeonyx uncoils, and the sand in its hourglass begins to fall again. The hours settle softly back into place.");
  if (o) await emote(o, '!');
  await say("Orrerix bursts free with a deep, rolling song, and its ring spins again. The walls of the Keep begin to fold like paper!");
  await say("VESPER: The Keep is unfolding... Orrerix is putting every place back where it belongs. Including us.");
  Snd.sfx('warp'); await tween(900, t => World.wave = t * 8); await fade(1, 500, '#ffffff'); World.wave = null;
  World.load('starwatch', 11, 10, 'up'); await wait(400); await fade(0, 900); G.fade.c = '#000';
  await ch4End();
}
async function ch4End() {
  if (fl('ch4')) return;
  const p = World.p;
  const vg = spawn({ id: 'vegaE', look: 'vega', x: 11, y: 8, dir: 'down' }), ve = spawn({ id: 'vesperE', look: 'vesper', x: 12, y: 9, dir: 'left' }), qu = spawn({ id: 'quillE', look: 'quill', x: 13, y: 10, dir: 'left' }), mo = spawn({ id: 'mottE', look: 'mott', x: 10, y: 9, dir: 'right' }), ju = spawn({ id: 'junoE', look: 'juno', x: 10, y: 11, dir: 'up' });
  Snd.play('stars');
  await say("...You're standing in the middle of Starwatch, under a perfectly ordinary night sky.|Everyone from the Keep is here too, blinking at the stars.");
  faceTo(vg, p); await emote(vg, '!');
  await say("VEGA: {P}! You dropped out of the sky like a falling star! And you brought... company.");
  faceTo(ve, vg);
  await say("VESPER: I'm done, Keeper. Take me wherever people like me are taken.|QUILL: And me, if you please. Though I'd like to help Hourwell put the echoes' history back together. If they'll have me.|MOTT: Can I come too? I don't really have anywhere else to go.");
  await say("VEGA: Hourwell's ruins could use scholars. And the valley could use people who know exactly what the Gloam know. We'll sort it out together.");
  faceTo(ve, p); faceTo(p, ve);
  await say("VESPER: ...Lantern-bearer. Thank you. For not letting me forget Lio.|Its light led me home once. I think, maybe, it just did it again.");
  await vanish('vesperE', 'quillE', 'mottE', 'vegaE');
  faceTo(ju, p); faceTo(p, ju);
  await say("JUNO: We did it, {P}! The Gloam is finished. For real this time!|Aeonyx went home to its ruins in Hourwell, I think. The dial-stones there should be ticking again!");
  await say("JUNO: And Orrerix... the Folded Sky closed up behind it. Vega says there's an old stair behind the observatory, though.|She's been staring at something glittering on top of the peak all night. Maybe that's where it went?");
  hide('junoE');
  setf('ch4'); saveGame();
}
async function junoEpilogue() {
  await say("JUNO: Eight crests, two legends, and one very weird clock. What a chapter, huh?|I'm going to go tell Ivy everything. Again. She's going to need a bigger notebook!");
  // her partner's line, passed on: an egg from the lantern Juno picked on day one
  if (typeof giveRivalEgg === 'function' && !fl('egg_juno') && S.starter) {
    const sp = RIVAL_OF[S.starter], a = SPECIES[sp].evo && SPECIES[sp].evo[1], top = a && SPECIES[a].evo ? SPECIES[a].evo[1] : a || sp;
    await say(`JUNO: Oh! Wait, wait. I almost forgot the best part.|My ${SPECIES[top].n} has been sitting on something all week and wouldn't let anyone near it... It's an EGG!`);
    await say(`JUNO: It's a ${SPECIES[sp].n} egg. A little one from the same lantern as my partner.|Remember Ivy's table? You and me each picked one. Now you'll have a friend from mine too. Take good care of it, okay?`);
    await giveRivalEgg('juno', sp);
  }
  setf('j4done'); await vanish('juno');
}
// the Keepers of Time and Space, waiting where they belong: catch one, or lose it forever
async function legendFight(id, lv, bg, flagC, flagG, lines) {
  const n = npc(id);
  await say(lines.meet);
  const r = await ask(`${SPECIES[id].n} gazes at you. A moment like this will only come once. Challenge ${SPECIES[id].n}?`, ['YES', 'NO']);
  if (r !== 0) return say(lines.wait);
  const res = await fight({ wild: mkMon(id, lv), bg, music: 'legend2', intro: lines.intro });
  if (res === 'caught') { hide(id); setf(flagC); saveGame(); return say(lines.caught); }
  if (res === 'win') {
    setf(flagG); saveGame(); Snd.sfx('ghost');
    if (n) await tween(1500, t => { n.alpha = 1 - t; World.wave = Math.sin(t * Math.PI) * 3; });
    World.wave = null; hide(id); return say(lines.gone);
  }
  if (res === 'run') return say(lines.wait);
}
async function talkAeonyx() {
  if (!fl('ch4')) return say("Aeonyx watches you from its coils. The sand in its hourglass barely moves.");
  return legendFight('aeonyx', 50, 'ruins', 'aeonyx_caught', 'aeonyx_gone', {
    meet: "Aeonyx lies coiled around its hourglass on the golden dais, free of its chains. It looks at you, and for a moment you hear every clock in Hourwell tick at once.",
    wait: 'Aeonyx settles back around its hourglass and waits. It has all the time in the world.',
    intro: 'Aeonyx turned back the hours to meet you!',
    caught: 'The lantern fills with slowly falling golden sand. The Keeper of Time has chosen to travel with you.',
    gone: "The sand in Aeonyx's hourglass runs out... and it slips away between one tick and the next.|It's gone. Somehow, you know it will never return." });
}
async function talkOrrerix() {
  if (!fl('ch4')) return say("Orrerix drifts slowly through the air, the night sky rippling across its back.");
  return legendFight('orrerix', 50, 'stars', 'orrerix_caught', 'orrerix_gone', {
    meet: "Orrerix swims slowly above the great orrery, the tiny worlds on its ring circling round it. Its song fills the whole temple, and the stars all around seem to lean in closer.",
    wait: 'Orrerix sings softly and keeps swimming, patient as the stars.',
    intro: 'Orrerix folded space around you!',
    caught: 'The lantern fills with tiny circling stars. The Keeper of Space has found its place: with you.',
    gone: "Orrerix's song fades... and it swims away into the starlight.|It's gone. Somehow, you know it will never return." });
}

/* ---------- Gloam Keep: dark violet stone, and lamps that burn with stolen, unlit light ---------- */
{
  const wf0 = wallFace;
  wallFace = function (c, X, Y, style) {
    if (style !== 'keep') return wf0(c, X, Y, style);
    R(c, X, Y, 16, 16, '#3e3050');
    for (let r = 0; r < 3; r++) { R(c, X, Y + r * 5 + 1, 16, 1, '#2c2240'); R(c, X + (r % 2 ? 4 : 10), Y + r * 5 + 1, 1, 5, '#2c2240'); }
    R(c, X, Y, 16, 2, 'rgba(0,0,0,.25)'); R(c, X, Y + 13, 16, 3, '#1e1628'); R(c, X, Y + 13, 16, 1, '#6a4a8a');
  };
  const keepFloor = (c, X, Y, tx, ty) => {
    R(c, X, Y, 16, 16, '#2e2640');
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const sh = (i + j + tx + ty) % 2; R(c, X + i * 8 + 1, Y + j * 8 + 1, 7, 7, sh ? '#2a2238' : '#342b48'); R(c, X + i * 8 + 1, Y + j * 8 + 1, 7, 1, '#3e3454'); }
    R(c, X, Y, 16, 1, '#1e1828'); R(c, X, Y + 8, 16, 1, '#1e1828'); R(c, X, Y, 1, 16, '#1e1828'); R(c, X + 8, Y, 1, 16, '#1e1828');
    if (hash(tx, ty, 33) < 0.12) { R(c, X + 3, Y + 4, 3, 1, '#6a4a9a'); R(c, X + 4, Y + 3, 1, 3, '#6a4a9a'); }
  };
  const dt2 = drawTile;
  drawTile = function (c, M, ch, x, y, X, Y, f = 0) {
    if (!M.indoor || M.floor !== 'k') return dt2(c, M, ch, x, y, X, Y, f);
    switch (ch) {
      case 'x': return keepFloor(c, X, Y, x, y);
      case 'M': keepFloor(c, X, Y, x, y); return machine(c, X, Y, x, y, f);
      case 'Z': { keepFloor(c, X, Y, x, y); const k = '#231a2b';
        R(c, X + 2, Y + 11, 12, 5, k); R(c, X + 3, Y + 12, 10, 3, '#4a3a6a');
        R(c, X + 3, Y - 4, 10, 16, k); R(c, X + 4, Y - 3, 8, 14, ['#3a1a5a', '#5a2a8a', '#4a2270'][f % 3]); R(c, X + 6, Y, 4, 6, '#c8a0ff'); R(c, X + 7, Y + 1, 2, 3, '#ffffff');
        R(c, X + 2, Y - 6, 12, 3, k); R(c, X + 3, Y - 5, 10, 1, '#8a6ab0'); return; }
      case 'm': keepFloor(c, X, Y, x, y); R(c, X + 1, Y + 3, 14, 11, '#231a2b'); R(c, X + 2, Y + 4, 12, 9, '#5a2a6a'); for (let i = 0; i < 3; i++) R(c, X + 2, Y + 5 + i * 3, 12, 1, '#8a4a9a'); return;
    }
    return dt2(c, M, ch, x, y, X, Y, f);
  };
}
Object.assign(MAPS.keep, { wall: 'keep', floor: 'k', tint: 'rgba(40,10,80,.12)' });

// build the sprites of everyone in an area while the screen is still faded, so the first frame after a door,
// a coach ride or a slip through time never stalls on a big sprite
{
  const ld0 = World.load;
  World.load = function (id, x, y, dir, seamless) {
    ld0.call(this, id, x, y, dir, seamless);
    if (seamless) return;
    for (const n of this.npcs) { try { if (n.spr) monSprite(n.spr, 32, n.flip ? 'flip' : ''); else charImg(n.look, n.dir, 0); } catch (e) { /* a sprite that can't be built now is built when drawn */ } }
  };
}
