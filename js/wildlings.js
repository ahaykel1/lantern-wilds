'use strict';
/* ================= new types: SWARM and IRON, and their wildlings ================= */
TYPES.swarm = ['SWARM', '#98a81c'];
TYPES.iron = ['IRON', '#8494a6'];
// what the new types hit
EFF.swarm = { leaf: 2, ground: 2, ember: 0.5, gust: 0.5, iron: 0.5 };
EFF.iron = { stone: 2, ghost: 2, ember: 0.5, tide: 0.5, spark: 0.5, iron: 0.5 };
// how the old types hit them: Swarm is weak to Gust, Spark and Ember; Iron is weak to Spark, Ember and Ground
Object.assign(EFF.gust, { swarm: 2 });
Object.assign(EFF.spark, { swarm: 2, iron: 2 });
Object.assign(EFF.ember, { swarm: 2, iron: 2 });
Object.assign(EFF.ground, { iron: 2, swarm: 0.5 });
Object.assign(EFF.leaf, { swarm: 0.5, iron: 0.5 });
Object.assign(EFF.stone, { iron: 0.5 });
Object.assign(EFF.plain, { iron: 0.5 });

Object.assign(MV, {
  nip: { n: 'Nip', t: 'swarm', p: 40, a: 100, pp: 30 },
  antspray: { n: 'Ant Spray', t: 'swarm', p: 30, a: 100, pp: 20, foe: ['def', -1] },
  swarmrush: { n: 'Swarm Rush', t: 'swarm', p: 65, a: 95, pp: 15 },
  hivestorm: { n: 'Hive Storm', t: 'swarm', p: 90, a: 85, pp: 10 },
  rivet: { n: 'Rivet Shot', t: 'iron', p: 40, a: 100, pp: 25 },
  ironbash: { n: 'Iron Bash', t: 'iron', p: 70, a: 90, pp: 15 },
  anvildrop: { n: 'Anvil Drop', t: 'iron', p: 95, a: 85, pp: 10 },
  ironclad: { n: 'Ironclad', t: 'iron', p: 0, pp: 20, me: ['def', 2] }
});

const Bd = '#c4562e', Bd2 = '#a2402a', Bk = '#7a2e1e', Lf = '#5cbc44', Rib = '#3e8a30';
const rivets = (p, pts, c = '#dfe8ef') => { const r = p.s > 1.1 ? 1 : 0; for (const [x, y] of pts) { p.dot(x + 0.8, y + 0.8, '#36404c', r); p.dot(x, y, c, r); } };
Object.assign(SPECIES, {
  antlet: { n: 'Antlet', t: 'swarm', b: [44, 54, 46, 60], cr: 190, xp: 50, evo: [20, 'colonarch'],
    learn: [[1, 'bump'], [1, 'antspray'], [5, 'nip'], [9, 'dash'], [13, 'leafflick'], [17, 'swarmrush'], [24, 'tunnel'], [30, 'hivestorm']],
    d: 'It carries a leaf many times its size. A line of Antlet can strip a whole hedge bare by sunset.',
    draw(p) {
  // far legs
  for (const pts of [[[22, 33], [19, 38], [19.5, 44.5]], [[25.5, 33], [29, 38], [31, 44.5]]]) p.f(chain(pts, 1.1, 0.9), Bk);
  // the leaf it carries on its back, held up by a middle leg
  const leaf = E(33, 14, 6.5, 12.5, 0.55);
  p.f(K(25, 28, 28.5, 22, 0.7), Rib, { flat: true });
  p.f(leaf, Lf, { k: 1.4 }); lnp(p, [[27, 23], [33, 14], [39.5, 4.5]], Rib);
  for (const [a, b] of [[[31, 17], [27.5, 13]], [[34.5, 11.5], [32, 7]], [[32, 16], [37, 17.5]], [[35.5, 10.5], [40, 11]]]) lnp(p, [a, b], Rib);
  // gaster with darker bands, petiole, thorax
  const g = E(35, 33.5, 9.5, 8, -0.12); p.f(g, Bd);
  for (const dx of [2.6, 6]) p.f(Ix(g, Df(E(35 + dx, 33.5, 9.5, 8.5, -0.12), E(35 + dx + 1.3, 33.5, 9.5, 8.5, -0.12))), Bd2, { flat: true, line: false });
  p.f(E(27, 32.5, 2.4, 2), Bd); p.f(E(22.5, 31, 4.8, 3.8, -0.2), Bd);
  p.f(chain([[24, 29.5], [27.5, 24], [28.5, 21.5]], 1.1, 0.9), Bd);
  // near legs
  for (const pts of [[[20, 33], [15, 38], [12.5, 44.5]], [[23, 34], [22.5, 39], [24, 45]], [[25, 33.5], [32, 37.5], [36, 44.5]]]) p.f(chain(pts, 1.25, 1), Bd);
  // antennae, head, mandibles
  p.f(chain([[10, 19], [7.5, 12], [3, 9]], 1, 0.75), Bd); p.f(E(2.6, 8.6, 1.8, 1.6), Bd);
  p.f(chain([[15.5, 18], [16.5, 10.5], [21, 7]], 1, 0.75), Bd); p.f(E(21.6, 6.6, 1.8, 1.6), Bd);
  p.f(E(12.5, 25, 9.5, 8.5), Bd);
  p.f(Pg([[4.5, 29], [2, 31.5], [4, 33.5], [5, 31.5], [7, 31]]), Bk); p.f(Pg([[8, 31], [7, 34], [9.5, 34.5], [9.5, 32.5], [11, 31.5]]), Bk);
  p.eye(9, 24, { w: 4.2, h: 5.4, iris: '#3a1a10' }); p.eye(16, 24, { w: 3.8, h: 5.4, iris: '#3a1a10', flip: true });
  p.mouth(9, 29.5, 'smile'); p.blush(5, 28); p.blush(19, 28);
    } },
  colonarch: { n: 'Colonarch', t: 'swarm', t2: 'ground', b: [76, 92, 82, 74], cr: 60, xp: 155,
    learn: [[1, 'bump'], [1, 'antspray'], [5, 'nip'], [9, 'dash'], [13, 'leafflick'], [17, 'swarmrush'], [20, 'howl'], [24, 'tunnel'], [32, 'hivestorm'], [40, 'groundswell']],
    d: 'A whole colony lives in the hill on its back. If it is threatened, hundreds of tiny ants pour out.',
    draw(p) {
  const B = '#a8402a', B2 = '#86321f', Dk = '#5a2216', So = '#b8875a', So2 = '#8e623c', Ho = '#3e2614';
  for (const pts of [[[22, 33], [18, 38], [18, 45]], [[26, 33.5], [30.5, 38], [33, 45]]]) p.f(chain(pts, 1.4, 1.1), Dk);
  // gaster
  const g = E(37, 32.5, 10, 8.5, -0.1); p.f(g, B);
  for (const dx of [3, 6.6]) p.f(Ix(g, Df(E(37 + dx, 32.5, 10, 9, -0.1), E(37 + dx + 1.4, 32.5, 10, 9, -0.1))), B2, { flat: true, line: false });
  // the colony on its back: a lumpy anthill with tunnels, and ants climbing it
  const mound = U(E(31, 19.5, 10.5, 7), E(24.5, 23, 6.5, 4.2), E(37.5, 22.5, 6.5, 4.6), E(30.5, 13.5, 6.5, 5), E(31, 9.8, 3.6, 2.6));
  p.f(mound, So, { k: 1.5 });
  for (const [x, y] of [[25, 18.5], [34.5, 15], [28.5, 22], [39, 19.5], [22, 24.5], [32.5, 24.2], [27.5, 13.5], [36, 22.8]]) p.dot(x, y, '#a27a50');
  for (const [x, y] of [[29, 17], [35.5, 19], [24, 21.5], [33, 11.8]]) p.dot(x, y, '#dcb488');
  p.f(E(31, 9.4, 2.4, 1), Ho, { flat: true, line: false });
  p.f(Ix(E(37, 21, 2.2, 2.4), Rc(0, 0, 48, 22.2)), Ho, { flat: true, line: false });
  p.f(Ix(E(25.5, 16.6, 1.6, 1.8), Rc(0, 0, 48, 17.4)), Ho, { flat: true, line: false });
  const ant = (x, y) => { for (const [dx, dy] of [[0, 0], [1, 0.3], [2.2, 0.1], [3, 0.4], [1, 1.2], [2.6, 1.3]]) p.dot(x + dx, y + dy, '#2e1008', p.s > 1.1 ? 1 : 0); };
  for (const [x, y] of [[20.5, 22.8], [27.4, 19.4], [33.5, 13.8]]) ant(x, y);
  // tiny ants carry bits of leaf up to the tunnels
  for (const [x, y] of [[27.4, 19.4], [33.5, 13.8]]) { const r = p.s > 1.1 ? 1 : 0; p.dot(x + 1.4, y - 1.2, Lf, r); p.dot(x + 2.2, y - 1.8, Lf, r); p.dot(x + 1.6, y - 2.4, '#86d86a', r); }
  // thorax, petiole, near legs
  p.f(E(28.5, 31.5, 2.6, 2.2), B); p.f(E(23, 30, 5.6, 4.4, -0.2), B);
  for (const pts of [[[20, 32], [14, 37.5], [11, 45]], [[23.5, 33.5], [23, 39], [25, 45.2]], [[26, 33], [34, 37], [39, 45]]]) p.f(chain(pts, 1.6, 1.2), B);
  // tiny ants marching up its leg and along the ground
  for (const [x, y] of [[2, 46.6], [6, 46.8], [42, 46.6]]) ant(x, y);
  // head with antennae and big curved mandibles
  p.f(chain([[9, 15.5], [6, 8.5], [1, 5.5]], 1.2, 0.85), B); p.f(E(0.8, 5.2, 1.8, 1.6), B);
  p.f(chain([[14.5, 14.5], [16, 7], [21, 3]], 1.2, 0.85), B); p.f(E(21.5, 2.8, 1.8, 1.6), B);
  p.f(U(E(12, 22.5, 9.5, 8.2), Pg([[6, 15], [8, 11], [12, 14]]), Pg([[14, 14], [18, 11], [18.5, 16]])), B);
  p.f(chain([[6, 28], [2.5, 28.6], [1, 31], [2.6, 32.4]], 1.2, 0.7), B2); p.f(chain([[10.5, 29.4], [8, 31.2], [8, 33.4], [10, 34]], 1.2, 0.7), B2);
  p.eye(8.5, 21.5, { w: 3.8, h: 4.6, iris: '#3a1a10', look: 'angry' }); p.eye(15, 21.5, { w: 3.4, h: 4.6, iris: '#3a1a10', look: 'angry', flip: true });
  p.mouth(8.5, 27, 'flat');
    } },
  rivetoad: { n: 'Rivetoad', t: 'iron', b: [54, 50, 70, 32], cr: 170, xp: 54, evo: [24, 'anvilord'],
    learn: [[1, 'bump'], [1, 'brace'], [5, 'rivet'], [9, 'bubble'], [13, 'mudshot'], [17, 'ironbash'], [21, 'ironclad'], [28, 'rockslam'], [34, 'anvildrop']],
    d: 'Iron studs cover its skin instead of warts. Its croak rings out across the quarry like a bell.',
    draw(p) {
  const Ir = '#7f93a6', Ir2 = '#647789', Cu = '#e09a5e', Dk = '#3e4a58';
  // hind leg behind, body, belly
  p.f(E(37, 39.5, 7.5, 5.5, -0.2), Ir2); p.f(E(36.5, 45, 6.5, 1.8), Ir2);
  const body = U(E(26, 34, 14.5, 10), E(14, 31, 10.5, 8));
  p.f(body, Ir);
  p.f(Ix(body, E(16, 39.5, 11, 5.5)), Cu, { line: false });
  // riveted plate seams across its back
  lnp(p, [[22, 24.5], [24, 30], [23.5, 36]], '#4e5e70'); lnp(p, [[31, 25.5], [32.5, 31], [32, 37]], '#4e5e70');
  rivets(p, [[21.5, 26.5], [23.6, 31.5], [30.5, 27.5], [32.5, 32.5], [37.5, 30], [26.5, 27], [16.5, 27.5]]);
  // near hind leg and front leg
  p.f(E(34, 39, 7, 5.2, -0.25), Ir); p.f(E(31.5, 44.8, 6.5, 1.9), Ir);
  p.f(K(12, 37, 9, 44, 2.6, 2.1), Ir); p.f(E(7.5, 45, 3.6, 1.6), Ir);
  // bulging eyes on top
  p.f(E(10, 22.5, 4.6, 4.2), Ir); p.f(E(18.5, 21.5, 4.6, 4.2), Ir);
  p.eye(10, 22.5, { w: 4.2, h: 4.4, iris: '#2a3a5a' }); p.eye(18.5, 21.5, { w: 4.2, h: 4.4, iris: '#2a3a5a', flip: true });
  // wide toad smile
  lnp(p, [[3.8, 28], [6, 29.6], [10, 30.4], [15, 29.6], [17.5, 28.4]], Dk); p.dot(5, 25.6, Dk, 0); p.blush(15.5, 27);
    } },
  anvilord: { n: 'Anvilord', t: 'iron', b: [92, 94, 112, 38], cr: 45, xp: 162,
    learn: [[1, 'bump'], [1, 'brace'], [5, 'rivet'], [9, 'bubble'], [13, 'mudshot'], [17, 'ironbash'], [21, 'ironclad'], [24, 'rockslam'], [30, 'anvildrop'], [38, 'quake']],
    d: 'Smiths once hammered metal on the anvil on its back. When it hops, the ground shakes.',
    draw(p) {
  const Ir = '#62758a', Ir2 = '#4c5d70', Av = '#3c4552', Avh = '#93a0b0', Cu = '#d8894c', Dk = '#2a3340';
  p.f(E(38, 39, 8.5, 6.5, -0.2), Ir2); p.f(E(38, 45.3, 7.5, 1.9), Ir2);
  const body = U(E(27, 33, 17, 11.5), E(13, 30.5, 11, 8.5));
  p.f(body, Ir);
  p.f(Ix(body, E(16, 39.5, 12, 6)), Cu, { line: false });
  // throat sac
  p.f(E(12, 37.5, 5.5, 3.6), '#eaa86a', { line: false });
  rivets(p, [[24, 26], [30, 24.8], [36, 26], [41, 29.5], [27, 31], [34, 31.5], [19.5, 27.5], [39.5, 35]], '#e8c870');
  // an anvil rests on its back, the horn pointing forward over its head
  const anvil = Pg([[8.5, 12.4], [26, 10.5], [45, 10.5], [45.5, 15], [41, 16], [38.5, 20], [42.5, 23.5], [24, 23.5], [28, 20], [26, 16], [24, 15.5], [9, 13.6]]);
  p.f(anvil, Av, { k: 1.3 });
  p.f(Pg([[11, 12.3], [26, 10.6], [45, 10.6], [45.2, 12.2], [26, 12.4]]), Avh, { flat: true, line: false });
  lnp(p, [[27, 21.5], [40, 21.5]], '#56606e');
  // near legs: a heavy hind leg and thick front leg
  p.f(E(35, 38.5, 8, 6, -0.25), Ir); p.f(E(32, 45, 7.5, 2), Ir);
  p.f(K(12, 36, 9, 44.5, 3.4, 2.8), Ir); p.f(E(7.5, 45.4, 4.4, 1.7), Ir); p.f(K(20, 38, 19, 45, 3.2, 2.6), Ir); p.f(E(18.5, 45.6, 4.2, 1.6), Ir);
  // eyes under the horn
  p.f(E(9, 21.5, 4.6, 4), Ir); p.f(E(17.5, 21, 4.6, 4), Ir);
  p.eye(9, 21.8, { w: 4, h: 4, iris: '#2a3a5a', look: 'angry' }); p.eye(17.5, 21.3, { w: 4, h: 4, iris: '#2a3a5a', look: 'angry', flip: true });
  lnp(p, [[2.6, 27.6], [5.5, 29.6], [10, 30.4], [15, 29.8], [18.5, 28.4]], Dk); p.f(Pg([[6.2, 29.7], [7.2, 32], [8.4, 30.1]]), '#ffffff', { flat: true }); p.dot(4, 25.2, Dk, 0);
    } }
});
DEX.push('antlet', 'colonarch', 'rivetoad', 'anvilord');

// where to find them: Antlet in the woods and fields, Rivetoad in the quarry and mountains
MAPS.whisper.enc.push(['antlet', 18, 7, 10]);
MAPS.ridgeway.enc.push(['antlet', 12, 14, 16]);
MAPS.deepwood.enc.push(['antlet', 10, 25, 27], ['colonarch', 5, 27, 29]);
MAPS.quarry.enc.push(['rivetoad', 20, 10, 13]);
MAPS.skyreach.enc.push(['rivetoad', 10, 19, 21]);
MAPS.dustway.enc.push(['rivetoad', 8, 29, 31]);
MAPS.wyrm2.enc.push(['anvilord', 6, 32, 34]);

/* ---------- battle effects and sounds ---------- */
{
  const sfx0 = Snd.sfx;
  Snd.sfx = function (n) {
    if (!this.ac) return;
    const t = this.ac.currentTime + 0.005, T = (f, o, d, w = 'square', v = 0.09, sl) => this.note(f, t + o, d, w, v, sl);
    if (n === 'swarm') { for (let i = 0; i < 10; i++) T(i % 2 ? 330 : 294, i * 0.035, 0.03, 'sawtooth', 0.05); this.noise(t, 0.35, 0.05, 1400); return; }
    if (n === 'iron') { T(1320, 0, 0.35, 'triangle', 0.12, 0.98); T(1870, 0, 0.25, 'sine', 0.07); T(2490, 0.01, 0.18, 'sine', 0.05); this.noise(t, 0.05, 0.2, 3000); return; }
    return sfx0.call(this, n);
  };
  const mf0 = Battle.prototype.moveFx;
  Battle.prototype.moveFx = async function (side, mv) {
    if (mv.t !== 'swarm' && mv.t !== 'iron') return mf0.call(this, side, mv);
    const from = this.pos(side), to = this.pos(side === 'me' ? 'foe' : 'me');
    Snd.sfx(mv.t);
    if (mv.t === 'swarm') {
      this.shoot(from, to, ['#3a2a10', '#5a4418', '#98a81c'], 26, 0.5, 2, 16); await wait(520);
      for (let i = 0; i < 14; i++) { const a = i * 0.9; this.fx.push({ x: to[0] + Math.cos(a) * 22, y: to[1] + Math.sin(a) * 14, vx: -Math.sin(a) * 90, vy: Math.cos(a) * 56, life: 0.4, delay: i * 0.015, c: i % 3 ? '#3a2a10' : '#c8d84a', w: 2, h: 2 }); }
      await wait(260); return;
    }
    await this.lunge(side);
    this.flash = { c: '#e8f0f8', t: G.time }; this.shake = 0.3;
    this.burst(to, ['#dfe8ef', '#8494a6', '#ffffff', '#ffd27a'], 16, 80, 30); await wait(320);
  };
}
