'use strict';
/* ================= the Farshore: the wild coast past the end of the valley =================
   After the credits, Keeper Nerys unties the rope on the old cliff stairs at the west end of
   Gullwing Bay's beach. They lead down to the Saltglass Coast, the lighthouse town of Lastlight,
   Thistle Moor and the crystal caves of the Hollow Deep, where Warden Ivy waits at the bottom. */

/* ---------- three new wildling lines ---------- */
const FAR_ART = (() => {
const A = {};
const lnp = (p, pts, c, st = 0.04) => line48(p, pts, c, st);
const ring = (p, x, y, c) => { const [X, Y] = p.P(x, y); for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) p.set(X + dx, Y + dy, c); };
// a spiky purple thistle flower on a green cup
function thistle(p, cx, cy, r, rot = 0) {
  const Pu = '#a058c8', Pu2 = '#d08ae8', Gr = '#5a9a4a';
  for (let i = 0; i < 9; i++) { const a = rot - Math.PI * 0.95 + i * Math.PI * 0.9 / 8, ca = Math.cos(a), sa = Math.sin(a);
    p.f(Pg([[cx + ca * r * 0.3 - sa * r * 0.16, cy + sa * r * 0.3 + ca * r * 0.16], [cx + ca * r * 1.35, cy + sa * r * 1.35], [cx + ca * r * 0.3 + sa * r * 0.16, cy + sa * r * 0.3 - ca * r * 0.16]]), i % 2 ? Pu : Pu2, { k: 0.7, lc: '#5a2a78' }); }
  p.f(E(cx, cy + r * 0.15, r * 0.72, r * 0.5, rot), Gr, { k: 0.9 });
  lnp(p, [[cx - r * 0.5, cy + r * 0.05], [cx + r * 0.5, cy + r * 0.35]], '#3a6a32'); lnp(p, [[cx + r * 0.5, cy + r * 0.05], [cx - r * 0.5, cy + r * 0.35]], '#3a6a32');
}
const prism = (x, y, w, h, a) => { const ca = Math.cos(a), sa = Math.sin(a), P = (u, v) => [x + u * ca - v * sa, y + u * sa + v * ca];
  return Pg([P(-w, 0), P(-w, -h), P(0, -h - w * 1.1), P(w, -h), P(w, 0)]); };

// Thistlet: a baby owl that is mostly thistledown
A.thistlet = function (p) {
  const Fz = '#ece2f6', Fz2 = '#fbf8ff', Wg = '#7ab85a', Am = '#e8a030', Bk = '#f0b84a';
  for (const [x, y] of [[5, 12], [42, 9], [44, 30], [3, 33]]) { p.f(E(x, y, 1.8, 1.6), '#ffffff', { k: 0.6, lc: '#b8b0d0' }); lnp(p, [[x + 0.6, y + 1.6], [x + 1.6, y + 3.4]], '#a89cc0'); }
  p.f(E(10, 30, 4.5, 7.5, 0.5), Wg, { k: 1.2 }); p.f(E(38, 30, 4.5, 7.5, -0.5), Wg, { k: 1.2 });
  lnp(p, [[12.5, 25], [8, 35]], '#4a8a3a'); lnp(p, [[35.5, 25], [40, 35]], '#4a8a3a');
  const puff = U(E(24, 29, 13, 12), ...range(0, 13).map(i => { const a = i / 14 * Math.PI * 2; return E(24 + Math.cos(a) * 12.5, 29 + Math.sin(a) * 11.5, 2.4, 2.4); }));
  p.f(puff, Fz, { k: 1.6 });
  p.f(E(24, 33.5, 8, 6.5), Fz2, { flat: true, line: false });
  for (const x of [20, 28]) p.f(U(E(x - 1.5, 41.5, 1.3, 1.2), E(x, 42, 1.3, 1.2), E(x + 1.5, 41.5, 1.3, 1.2)), Bk, { k: 0.8 });
  thistle(p, 24, 15.5, 6.5);
  p.f(U(E(19.5, 25, 5.4, 5.2), E(28.5, 25, 5.4, 5.2)), '#fff6ea', { k: 1 });
  p.eye(19.5, 25, { w: 5, h: 5.6, iris: Am }); p.eye(28.5, 25, { w: 5, h: 5.6, iris: Am, flip: true });
  p.f(Pg([[22.6, 28.4], [25.4, 28.4], [24, 31]]), Bk, { k: 0.8 });
  p.blush(15.5, 30, '#f0a0c0'); p.blush(32.5, 30, '#f0a0c0');
};
// Thornowl: the moor's great horned owl, with ear-tufts of thistle
A.thornowl = function (p) {
  const Bd = '#6a5a46', Bd2 = '#8a7658', Wg = '#3f6a3e', Wg2 = '#5a8a4a', Ch = '#ddd0b0', Am = '#f0a020', Bk = '#e8b040';
  p.f(K(4, 44.5, 44, 43, 1.6), '#5a3a2a', { k: 1 });
  for (const [x, y] of [[8, 42], [12, 42.5], [38, 41.5], [42, 41]]) p.f(E(x, y, 1.6, 1.4), '#c070c8', { k: 0.6 });
  p.f(Pg([[20, 38], [28, 38], [27, 45], [21, 45]]), Wg, { k: 1 });
  const wing = s => Pg([[24 - 10 * s, 18], [24 - 15.5 * s, 26], [24 - 15 * s, 34], [24 - 16.5 * s, 36], [24 - 13 * s, 37], [24 - 13.5 * s, 40], [24 - 10 * s, 39.5], [24 - 9 * s, 42], [24 - 6 * s, 38]]);
  p.f(wing(1), Wg, { k: 1.4 }); p.f(wing(-1), Wg, { k: 1.4 });
  for (const s of [1, -1]) { lnp(p, [[24 - 11 * s, 22], [24 - 13 * s, 34]], Wg2); lnp(p, [[24 - 9 * s, 24], [24 - 10.5 * s, 37]], Wg2); }
  p.f(E(24, 29, 9.5, 11.5), Bd, { k: 1.6 });
  p.f(E(24, 31, 6.5, 8.5), Ch, { flat: true, line: false });
  for (const [y, w] of [[26, 4], [29.5, 5], [33, 5], [36.5, 3.6]]) for (let x = 24 - w; x <= 24 + w; x += 2.4) p.dot(x + (y % 2 ? 1.2 : 0), y, '#8a7658');
  for (const x of [20.5, 27.5]) for (const dx of [-1.4, 0, 1.4]) p.f(K(x + dx, 40.5, x + dx * 1.3, 43.2, 0.7), Bk, { k: 0.6 });
  thistle(p, 15, 8, 4.6, -0.5); thistle(p, 33, 8, 4.6, 0.5);
  p.f(E(24, 15, 10.5, 8.5), Bd, { k: 1.6 });
  p.f(U(E(19.8, 15.5, 4.8, 5), E(28.2, 15.5, 4.8, 5), Pg([[16, 18], [24, 23.5], [32, 18]])), Ch, { k: 1 });
  p.f(U(E(20, 8.6, 3, 1.4, 0.3), E(28, 8.6, 3, 1.4, -0.3)), Bd2, { flat: true, line: false });
  p.eye(19.8, 15.2, { w: 4.4, h: 5, iris: Am, look: 'angry' }); p.eye(28.2, 15.2, { w: 4.4, h: 5, iris: Am, look: 'angry', flip: true });
  p.f(Pg([[22.4, 17.5], [25.6, 17.5], [24.6, 21], [24, 22]]), Bk, { k: 0.8 });
};
// Jarnip: a little hermit crab living in an old lantern jar
A.jarnip = function (p) {
  const Gl = '#b4e2ec', Gl2 = '#e4f8fc', Cp = '#6a7484', Cp2 = '#9aa4b4', Cr = '#3a8ad0', Cr2 = '#6ab0f0', Lt = '#fff0a0';
  p.f(K(36, 20, 42, 14, 1), Cp, { k: 0.8 }); p.f(Df(E(43, 12.5, 3, 3), E(43, 12.5, 1.7, 1.7)), Cp, { k: 0.8 });
  p.f(E(28, 26, 12, 10, -0.1), Gl, { k: 1.6, lc: '#5a9ab0' });
  p.f(E(30, 25, 6, 5), Lt, { flat: true, line: false }); p.f(E(30.5, 24.5, 3, 2.6), '#fffbe0', { flat: true, line: false });
  p.f(U(E(23, 20, 4, 1.6, -0.5), E(33, 31.5, 3, 1, -0.2)), Gl2, { flat: true, line: false });
  p.f(Pg([[37, 16], [41.5, 18], [42, 33], [37.5, 35]]), Cp, { k: 1.2 }); p.f(Rc(38.5, 18, 1.4, 15), Cp2, { flat: true, line: false });
  for (const y of [20, 25, 30]) p.dot(40.5, y, '#d8dce4');
  p.f(Df(E(17, 27, 3.4, 8.4), E(17.6, 27, 2, 7)), Cp, { k: 0.9 });
  for (const pts of [[[10, 38], [7, 42]], [[13, 39], [12, 43.5]], [[17, 39], [18, 43.5]]]) p.f(chain(pts, 1, 0.8), '#2a6aa8');
  p.f(E(14, 33, 6.5, 5.5), Cr, { k: 1.4 });
  p.f(E(13, 34.5, 4, 2.6), Cr2, { flat: true, line: false });
  for (const [x, t] of [[9.5, 23], [16.5, 23.5]]) { p.f(K((x + 13.5) / 2, 30, x, t + 1.5, 0.7), Cr); p.f(E(x, t, 1.7, 1.9), '#ffffff', { k: 0.6, lc: '#1d1626' }); p.dot(x - 0.2, t + 0.3, '#1d1626'); }
  p.f(U(E(5.5, 33, 4.4, 3.6, 0.3), E(3, 30, 2, 1.6, 0.6)), Cr, { k: 1.2 }); p.f(Pg([[1.5, 32.5], [5, 33], [2.5, 34.5]]), '#1d1626', { flat: true });
  p.f(E(19.5, 38.5, 2.6, 2, 0.4), Cr, { k: 0.8 });
  p.mouth(13.5, 35.6, 'smile', { c: '#12304a' });
  for (const [x, y] of [[6, 18], [3, 22], [44, 38]]) ring(p, x, y, '#d8f6ff');
};
// Beaconcrab: a great crab carrying a lighthouse lamp room for a shell
A.beaconcrab = function (p) {
  const Sh = '#2a6a8a', Sh2 = '#4a8aaa', Ir = '#5a6474', Ir2 = '#8a94a4', Gl = '#cdeef2', Lp = '#ffe060', Rf = '#c84a3a', Cl = '#3a7aa0';
  for (const s of [1, -1]) for (const [a, b, c] of [[[14, 36], [7, 38], [4, 45]], [[18, 38], [13, 41], [11, 46]], [[22, 39], [20, 43], [19, 47]]]) {
    const X = x => 24 + (x - 24) * s; p.f(chain([[X(a[0]), a[1]], [X(b[0]), b[1]], [X(c[0]), c[1]]], 1.5, 1), Sh, { k: 1 });
  }
  p.f(E(24, 33, 16, 7.5), Sh, { k: 1.8 });
  p.f(E(24, 31.5, 12, 4), Sh2, { flat: true, line: false });
  p.f(Rc(12, 22.5, 24, 5), Ir, { k: 1 }); p.f(Rc(12, 22.5, 24, 1.4), Ir2, { flat: true, line: false });
  p.f(Rc(14.5, 11, 19, 12), Gl, { k: 1.2 });
  p.f((x, y) => (x - 24) ** 2 / 25 + (y - 16.5) ** 2 / 16 <= 1, Lp, { flat: true, line: false }); p.f(E(24, 16.5, 2.4, 2.2), '#fffbe0', { flat: true, line: false });
  for (const x of [19, 24, 29]) p.f(Rc(x - 0.5, 11, 1.2, 12), Ir, { flat: true, line: false });
  p.f(Pg([[12.5, 11.5], [24, 3.5], [35.5, 11.5]]), Rf, { k: 1.2 }); p.f(E(24, 3, 1.6, 1.6), '#f2c443', { k: 0.8 });
  for (const x of [13, 17, 21, 27, 31, 35]) p.f(Rc(x - 0.4, 19, 0.9, 4), Ir, { flat: true, line: false });
  for (const pts of [[[15, 16], [4, 12]], [[33, 16], [44, 12]], [[15, 19], [5, 22]]]) lnp(p, pts, '#fff4b0');
  p.f(chain([[12, 33], [8, 30], [6, 26]], 2.4, 2), Cl);
  p.f(U(E(5.5, 22.5, 5, 4.4, 0.4), E(2.5, 18.5, 2.2, 3.4, 0.4)), Cl, { k: 1.4 }); p.f(Pg([[1, 21.5], [6, 21], [3, 24]]), '#1d1626', { flat: true });
  for (const [x, y] of [[6.5, 23], [8, 21]]) p.dot(x, y, Ir2);
  p.f(chain([[36, 33], [40, 31], [42, 28]], 1.8, 1.5), Cl); p.f(E(43, 26.5, 3, 2.6, -0.4), Cl, { k: 1 });
  for (const x of [19, 29]) { p.f(K(x, 30, x, 27.5, 0.9), Sh); p.f(E(x, 26.6, 1.9, 1.9), '#1d1626', { k: 0.6 }); p.dot(x - 0.5, 26.1, '#ffffff'); }
  lnp(p, [[21, 35.5], [24, 36.5], [27, 35.5]], '#12304a');
};
// Glimmite: a cluster of violet crystal with a little ghost-light inside
A.glimmite = function (p) {
  const Cv = '#a888f0', Cv2 = '#d4c4ff', Cv3 = '#7a5ac8', Rk = '#6a6a7a', Wi = '#b8a8e8';
  p.f(Pg([[18, 36], [30, 36], [29, 40], [32, 44], [27, 42], [24, 47], [21, 42], [16, 44], [19, 40]]), Wi, { k: 1, lc: '#7a6ab8' });
  p.f(U(E(24, 35, 9, 4), E(18, 33, 4, 3), E(30, 33.5, 4, 3)), Rk, { k: 1.4 });
  p.f(prism(14, 33, 3, 10, -0.5), Cv3, { k: 1 }); p.f(prism(34, 33, 3, 9, 0.55), Cv3, { k: 1 }); p.f(prism(30.5, 31, 2.4, 6, 0.25), Cv, { k: 1 });
  p.f(prism(23, 33, 6.5, 17, -0.08), Cv, { k: 1.6 });
  p.f(Ix(prism(23, 33, 6.5, 17, -0.08), Rc(0, 0, 22, 48)), Cv2, { flat: true, line: false });
  lnp(p, [[22.2, 9.5], [22.5, 32]], '#f0eaff');
  p.eye(20.8, 22, { w: 2.6, h: 3.4, c: '#3a2a6a', glow: '#fff6c0' }); p.eye(26.2, 21.6, { w: 2.6, h: 3.4, c: '#3a2a6a', glow: '#fff6c0', flip: true });
  p.mouth(23.6, 26, 'smile', { c: '#3a2a6a' });
  for (const [x, y, c] of [[8, 18, '#c8b8ff'], [39, 14, '#c8b8ff'], [41, 26, '#fff6c0'], [6, 28, '#fff6c0']]) { p.dot(x, y, c); ring(p, x, y, '#7a6ab8'); }
};
// Geoghast: a split geode with a ghost peering out of the crystals
A.geoghast = function (p) {
  const Sh = '#7a7688', Sh2 = '#9a96a8', Cv = '#a070e0', Cv2 = '#d0b0ff', Vd = '#1a1430', Gh = '#c8c0f0', Gl = '#ffe9a0';
  p.f(Pg([[16, 38], [32, 38], [34, 42], [30, 41], [28, 46], [24, 42], [20, 46], [18, 41], [13, 42]]), Gh, { k: 1, lc: '#7a6ab8' });
  for (const s of [1, -1]) {
    const X = x => 24 + (x - 24) * s;
    p.f(chain([[X(13), 30], [X(7), 33], [X(4), 30]], 2, 1.6), Gh, { lc: '#7a6ab8' });
    p.f(Pg([[X(2), 27], [X(4), 21.5], [X(6), 27], [X(4), 30.5]]), Cv, { k: 0.8 });
  }
  p.f(U(E(24, 22, 13, 15), E(13, 16, 3, 3), E(35, 15, 3, 3), E(18, 8, 3, 3), E(30, 8, 3.4, 3)), Sh, { k: 2 });
  for (const [x, y] of [[14, 22], [33, 26], [20, 11], [31, 18], [16, 31]]) p.f(E(x, y, 1.6, 1.2), Sh2, { flat: true, line: false });
  p.f(E(24, 23, 9.5, 11.5), Cv, { k: 1.2 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, x = 24 + Math.cos(a) * 9, y = 23 + Math.sin(a) * 11, ix = 24 + Math.cos(a) * 5.6, iy = 23 + Math.sin(a) * 7;
    p.f(Pg([[x + Math.sin(a) * 1.8, y - Math.cos(a) * 1.8], [ix, iy], [x - Math.sin(a) * 1.8, y + Math.cos(a) * 1.8]]), i % 2 ? Cv2 : Cv, { k: 0.6, lc: '#5a3a98' }); }
  p.f(E(24, 23.5, 5.6, 7), Vd, { flat: true, line: false });
  p.eye(21.8, 21.5, { w: 2.8, h: 3.8, c: Gl, glow: '#ffffff' }); p.eye(26.2, 21.5, { w: 2.8, h: 3.8, c: Gl, glow: '#ffffff' });
  p.f(Pg([[21, 26], [22.2, 27.4], [23.4, 26.2], [24.6, 27.4], [25.8, 26.2], [27, 27.4]]), Gl, { k: 0.5 });
  for (const [x, y] of [[6, 10], [42, 8], [40, 36], [8, 38]]) { p.dot(x, y, '#c8b8ff'); ring(p, x, y, '#5a4a98'); }
};
return A;
})();

Object.assign(MV, {
  thistlestorm: { n: 'Thistle Storm', t: 'leaf', p: 90, a: 95, pp: 10 },
  beaconbeam: { n: 'Beacon Beam', t: 'iron', p: 90, a: 100, pp: 10, foe: ['spd', -1] },
  shardhex: { n: 'Shard Hex', t: 'ghost', p: 85, a: 100, pp: 10, foe: ['def', -1] }
});
{
  const owl = [[1, 'peck'], [1, 'leafflick'], [6, 'sapsip'], [12, 'aircut'], [18, 'vinelash'], [25, 'gale'], [32, 'pinevolley'], [40, 'windwall'], [47, 'bloombeam']];
  const crab = [[1, 'clamp'], [1, 'brace'], [6, 'bubble'], [12, 'rivet'], [18, 'ripple'], [25, 'belltoll'], [32, 'torrent'], [40, 'ironclad'], [47, 'ironbash']];
  const gem = [[1, 'spook'], [1, 'stoneskin'], [6, 'rocktoss'], [12, 'haunt'], [18, 'dustkick'], [25, 'wail'], [32, 'rockslam'], [40, 'mirrorveil'], [47, 'shadeburst']];
  Object.assign(SPECIES, {
    thistlet: { n: 'Thistlet', t: 'leaf', t2: 'gust', b: [50, 58, 46, 72], cr: 140, xp: 70, evo: [52, 'thornowl'], learn: owl,
      d: 'Its body is one big puff of thistledown. On windy days it gets blown right across the moor, then naps wherever it lands.', draw: FAR_ART.thistlet },
    thornowl: { n: 'Thornowl', t: 'leaf', t2: 'gust', b: [84, 104, 80, 114], cr: 45, xp: 190, learn: owl.concat([[52, 'thistlestorm'], [58, 'skydive'], [64, 'timberfall']]),
      d: 'It keeps watch over the moor from the standing stones all night. Its ear-tufts are real thistles, and they sting.', draw: FAR_ART.thornowl },
    jarnip: { n: 'Jarnip', t: 'tide', t2: 'iron', b: [52, 56, 80, 30], cr: 140, xp: 70, evo: [54, 'beaconcrab'], learn: crab,
      d: 'It moves into old lantern jars that wash up on the shore. The glow inside comes from algae it grows in the glass.', draw: FAR_ART.jarnip },
    beaconcrab: { n: 'Beaconcrab', t: 'tide', t2: 'iron', b: [92, 108, 124, 50], cr: 45, xp: 195, learn: crab.concat([[54, 'beaconbeam'], [60, 'tsunami'], [66, 'anvildrop']]),
      d: 'It carries a lighthouse lamp room on its back. Sailors lost in the fog follow its beam home to the Farshore.', draw: FAR_ART.beaconcrab },
    glimmite: { n: 'Glimmite', t: 'stone', t2: 'ghost', b: [50, 60, 78, 46], cr: 120, xp: 72, evo: [56, 'geoghast'], learn: gem,
      d: 'A wisp of ghost-light that fell asleep inside a crystal and never woke up. It hums when lantern light touches it.', draw: FAR_ART.glimmite },
    geoghast: { n: 'Geoghast', t: 'stone', t2: 'ghost', b: [86, 110, 114, 64], cr: 40, xp: 200, learn: gem.concat([[56, 'shardhex'], [62, 'quake'], [68, 'soulsip']]),
      d: 'A ghost that lives inside a split geode. It cracks its shell open to peek at visitors, and hates being left alone.', draw: FAR_ART.geoghast }
  });
}
DEX.push('thistlet', 'thornowl', 'jarnip', 'beaconcrab', 'glimmite', 'geoghast');
FISH_STYLE.jarnip = 'sinker'; FISH_STYLE.beaconcrab = 'heavy';
FISH_POOLS.far = [['jarnip', 24, 1], ['shellsnap', 14, 0], ['kitefin', 14, 0], ['reefclaw', 10, 1], ['lumangler', 8, 2], ['nacrelle', 5, 2], ['beaconcrab', 3, 3], ['sunkoi', 1.4, 3]];

Object.assign(SIG_FX, {
  // Thistle Storm: a spiral of thistledown and purple spikes whirls across and engulfs the target
  async thistlestorm(b, side, from, to) {
    tones([[880, 0, 0.18], [1175, 0.1, 0.18], [1397, 0.2, 0.3]], 'triangle', 0.05);
    await fxOverlay(b, 1000, t => {
      for (let i = 0; i < 30; i++) {
        const u = Math.max(0, Math.min(1, t * 1.6 - i * 0.02)); if (u <= 0 || u >= 1) continue;
        const a = u * 9 + i * 0.7, r = 4 + (1 - Math.abs(u - 0.5) * 2) * 10;
        const x = from[0] + (to[0] - from[0]) * u + Math.cos(a) * r, y = from[1] - 8 + (to[1] - from[1] + 4) * u + Math.sin(a) * r * 0.6;
        ctx.fillStyle = i % 3 ? '#f2eaff' : i % 2 ? '#a058c8' : '#d08ae8'; ctx.fillRect(Math.round(x), Math.round(y), 2, 2);
        if (i % 3 === 0) ctx.fillRect(Math.round(x) - 1, Math.round(y) + 2, 1, 1);
      }
    });
    b.burst(to, ['#a058c8', '#f2eaff', '#5a9a4a'], 18, 46);
  },
  // Beacon Beam: the lamp room flares and a widening beam of light sweeps onto the target
  async beaconbeam(b, side, from, to) {
    tones([[523, 0, 0.5, 0.9], [784, 0.1, 0.5, 0.8], [1047, 0.2, 0.6, 0.7]], 'sine', 0.06);
    await fxOverlay(b, 1100, t => {
      const k = Math.min(1, t * 2), w = 2 + k * 10, a = (0.5 + 0.5 * Math.sin(t * 40)) * 0.25 + 0.55;
      ctx.fillStyle = `rgba(255,246,180,${(a * (t < 0.85 ? 1 : (1 - t) / 0.15)).toFixed(2)})`;
      ctx.beginPath(); ctx.moveTo(from[0], from[1] - 14); ctx.lineTo(to[0], to[1] - 6 - w); ctx.lineTo(to[0], to[1] - 6 + w); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(from[0], from[1] - 14, 3 + k * 3, 0, 7); ctx.fill();
    });
    b.flash = { c: '#fff6c0', t: G.time };
    b.burst(to, ['#fff6c0', '#ffe060', '#ffffff'], 16, 44);
  },
  // Shard Hex: violet crystal shards ring the target, spin, then snap inward
  async shardhex(b, side, from, to) {
    tones([[1319, 0, 0.12], [988, 0.12, 0.12], [740, 0.24, 0.12], [494, 0.4, 0.4]], 'square', 0.035);
    await fxOverlay(b, 1100, t => {
      const r = t < 0.65 ? 22 : 22 * (1 - (t - 0.65) / 0.35), sp = t * 7;
      for (let i = 0; i < 8; i++) {
        const a = sp + i * Math.PI / 4, x = Math.round(to[0] + Math.cos(a) * r), y = Math.round(to[1] - 8 + Math.sin(a) * r * 0.7);
        ctx.fillStyle = '#5a3a98'; ctx.fillRect(x - 1, y - 3, 3, 7);
        ctx.fillStyle = i % 2 ? '#d0b0ff' : '#a070e0'; ctx.fillRect(x, y - 3, 1, 6); ctx.fillRect(x - 1, y - 1, 3, 2);
      }
      if (t > 0.9) { ctx.fillStyle = `rgba(160,112,224,${((1 - t) * 6).toFixed(2)})`; ctx.fillRect(0, 0, W, H); }
    });
    b.burst(to, ['#a070e0', '#d0b0ff', '#ffe9a0'], 18, 40);
  }
});

/* ---------- the best goods in the valley ---------- */
Object.assign(IT, {
  everlantern: { n: 'Ever Lantern', price: 0, d: 'Its flame has never once gone out. Any wild wildling will come along with you, every single time.', use: 'catch', bonus: 4096 },
  fulltonic: { n: 'Full Tonic', price: 900, d: 'Brewed from Farshore sea-honey. Restores all of a wildling\'s HP.', use: 'heal', amt: 999 },
  dawnleaf: { n: 'Dawn Leaf', price: 1500, d: 'A leaf that only unfurls at sunrise. Revives a fainted wildling with all its HP.', use: 'revive', full: true },
  wickcandy: { n: 'Wick Candy', price: 0, d: 'A sweet shaped like a little lantern wick. Raises a wildling by one level.', use: 'candy' }
});
ITEM_ORDER.splice(ITEM_ORDER.indexOf('cometlantern') + 1, 0, 'everlantern');
ITEM_ORDER.splice(ITEM_ORDER.indexOf('grandtonic') + 1, 0, 'fulltonic');
ITEM_ORDER.splice(ITEM_ORDER.indexOf('leaf') + 1, 0, 'dawnleaf');
ITEM_ORDER.splice(ITEM_ORDER.indexOf('spring') + 1, 0, 'wickcandy');
async function useCandy(m) {
  m.lvl++; m.xp = xpAt(m.lvl); calc(m);
  await wait(Snd.jingle('level') * 0.3);
  await say(`${mname(m)} grew to Lv ${m.lvl}!`);
  for (const [l, id] of SPECIES[m.sp].learn) if (l === m.lvl) await learnMove(m, id);
  const ev = SPECIES[m.sp].evo;
  if (ev && m.lvl >= ev[0]) { await evolve(m); Snd.play(World.map.music); await fade(0, 300); }
}
class FarShop extends Shop {
  constructor(res) {
    super(res);
    this.items = this.items.concat(['fulltonic', 'dawnleaf']);
    this.L = new List(this.items.map(k => ({ t: IT[k].n, r: '¢' + IT[k].price, v: k })).concat([{ t: 'DONE', v: null }]));
  }
}

/* ---------- looks, music and battle backdrops ---------- */
wear('jacket_spire', 'top', 'jacket', 'Spire Coat', topC('#c8483a', '#f6f1e6', '#8a2a22'), 0, { d: 'Red as the Lantern Spire, with a white collar. Only from the Spire prize desk!' });
wear('cap_spire', 'hat', 'cap', 'Spire Cap', hatC('#c8483a', '#ffe9a0', '#8a2a22'), 0, { d: 'Its golden badge shines like the great lamp. Only from the Spire prize desk!' });
Object.assign(LOOKS, {
  spirem: npcLook('#d8d4dc', '#a8a2b4', 'b', { top: 'jacket_spire', bottom: 'pants_black', hat: 'cap_spire' }),
  spirea: npcLook('#3a2a1a', '#24180e', 'a', { top: 'jacket_spire', bottom: 'pants_black' })
});
Object.assign(SONGS, {
  // Lastlight: a slow sea waltz in D, like a lighthouse turning
  lastlight: { bpm: 104, ch: [
    { w: 'triangle', v: 0.06, s: 'F#5 . . A5 . B5 | A5 . . F#5 . E5 | D5 . . E5 . F#5 | E5 . . . . - | F#5 . . A5 . D6 | C#6 . . B5 . A5 | B5 . A5 . G5 . | F#5 . . . . -' },
    { w: 'sine', v: 0.14, s: 'D3 . A3 . F#3 . | B2 . F#3 . D3 . | G2 . D3 . B2 . | A2 . E3 . C#3 . | D3 . A3 . F#3 . | A2 . E3 . C#3 . | G2 . D3 . A2 . | D3 . A3 . D3 .' },
    { w: 'sine', v: 0.025, s: 'D6 - - - - - | F#6 - - - - - | G6 - - - - - | A6 - - - - - | D6 - - - - - | E6 - - - - - | G6 - - - - - | F#6 - - - - -' }] },
  // Warden Ivy: an old tamer's theme, warm but relentless
  warden: { bpm: 150, ch: [
    { w: 'square', v: 0.045, s: 'D5 . F5 . A5 . D6 . | C6 . A5 . G5 . A5 . | A#5 . A5 . G5 . F5 . | E5 . G5 . A5 . . . | D5 . F5 . A5 . D6 . | E6 . D6 . C6 . A5 . | A#5 . G5 . E5 . C#5 . | D5 . . . A4 . D5 .' },
    { w: 'triangle', v: 0.17, s: 'D2 D2 D3 D2 D2 D2 D3 D2 | F2 F2 F3 F2 F2 F2 F3 F2 | A#1 A#1 A#2 A#1 A#1 A#1 A#2 A#1 | A1 A1 A2 A1 C#2 C#2 C#3 C#2 | D2 D2 D3 D2 D2 D2 D3 D2 | C2 C2 C3 C2 C2 C2 C3 C2 | A#1 A#1 A#2 A#1 A1 A1 A2 A1 | D2 D2 D3 D2 A1 A1 A2 A1' }] }
});
{
  const bg0 = battleBg;
  battleBg = function (kind) {
    if (kind !== 'spire' && kind !== 'crystal') return bg0(kind);
    if (BGC[kind]) return BGC[kind];
    const c = mk(W, H), x = c2d(c);
    if (kind === 'spire') {
      // the lamp room at the top of the Spire: night sky through the glass, the great lamp behind
      const sky = ['#141c40', '#1c2752', '#253364', '#2e3f74', '#3a4c82'];
      for (let y = 0; y < 80; y++) { x.fillStyle = sky[Math.min(4, Math.floor(y / 16))]; x.fillRect(0, y, W, 1); }
      for (let i = 0; i < 30; i++) { x.fillStyle = '#d8e0ff'; x.fillRect(Math.floor(hash(i, 1, 91) * W), Math.floor(hash(i, 2, 91) * 60), 1, 1); }
      x.fillStyle = 'rgba(255,230,140,.16)'; x.beginPath(); x.arc(88, 30, 46, 0, 7); x.fill();
      x.fillStyle = 'rgba(255,240,180,.3)'; x.beginPath(); x.arc(88, 30, 22, 0, 7); x.fill();
      x.fillStyle = '#fff6c8'; x.beginPath(); x.arc(88, 30, 9, 0, 7); x.fill();
      for (const px of [0, 44, 88, 132, 175]) { x.fillStyle = '#2a1f2a'; x.fillRect(px - 2, 0, 4, 80); x.fillStyle = '#4a4a5a'; x.fillRect(px - 1, 0, 2, 80); }
      x.fillStyle = '#2a1f2a'; x.fillRect(0, 76, W, 4); x.fillStyle = '#c8483a'; x.fillRect(0, 80, W, 8); x.fillStyle = '#f6f1e6'; x.fillRect(0, 88, W, 6);
      x.fillStyle = '#5a4a42'; x.fillRect(0, 94, W, H - 94);
      for (let i = 0; i < 60; i++) { x.fillStyle = i % 2 ? '#6a584e' : '#4e4038'; x.fillRect(Math.floor(hash(i, 3, 91) * W), 96 + Math.floor(hash(i, 4, 91) * 80), 6, 1); }
      const pc = ['#8a6a5a', '#b08a70', '#3a2a24'];
      platC(x, 136, 70, 34, 8, pc); platC(x, 48, 134, 46, 10, pc);
    } else {
      // the crystal chamber at the bottom of the Hollow Deep
      x.fillStyle = '#161226'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 26; i++) {
        const cx = Math.floor(hash(i, 1, 93) * W), h = 14 + Math.floor(hash(i, 2, 93) * 34), w = 4 + Math.floor(hash(i, 3, 93) * 6), top = i % 2 === 0;
        const y0 = top ? 0 : 92 - h;
        x.fillStyle = i % 3 ? '#5a3a98' : '#7a5ac8';
        x.beginPath(); if (top) { x.moveTo(cx - w, 0); x.lineTo(cx + w, 0); x.lineTo(cx, h); } else { x.moveTo(cx - w, 92); x.lineTo(cx + w, 92); x.lineTo(cx, y0); } x.closePath(); x.fill();
      }
      for (let i = 0; i < 40; i++) { x.fillStyle = i % 4 ? '#c8b8ff' : '#fff6c0'; x.fillRect(Math.floor(hash(i, 4, 93) * W), Math.floor(hash(i, 5, 93) * 90), 1, 1); }
      x.fillStyle = '#2a2240'; x.fillRect(0, 92, W, H - 92);
      for (let i = 0; i < 70; i++) { x.fillStyle = i % 5 ? '#342a50' : '#a888f0'; x.fillRect(Math.floor(hash(i, 6, 93) * W), 94 + Math.floor(hash(i, 7, 93) * 80), i % 5 ? 4 : 1, 1); }
      const pc = ['#4a3a6a', '#8a78c0', '#1a1430'];
      platC(x, 136, 70, 34, 8, pc); platC(x, 48, 134, 46, 10, pc);
    }
    return (BGC[kind] = c);
  };
}

/* ---------- the cliff stairs at the west end of Gullwing Bay's beach ---------- */
// little stone steps cut into a cliff or path tile
// a rope slung between two posts across the top of the stairs, and a warning tag, until Nerys unties it.
// The top step is shared by Gullwing Bay and the Saltglass Coast, so both draw it.
function stairsRopeT(c, X, Y) {
  if (fl('fs_open')) return;
  for (const px of [X - 1, X + 30]) { R(c, px, Y - 6, 3, 12, '#2a1f2a'); R(c, px + 1, Y - 5, 1, 10, '#8a5a32'); }
  for (let i = 0; i <= 30; i++) { const sy = Math.round(Y - 3 + Math.sin(i / 30 * Math.PI) * 3); R(c, X + 1 + i, sy, 1, 1, '#d8b878'); }
  R(c, X + 11, Y - 1, 10, 7, '#2a1f2a'); R(c, X + 12, Y, 8, 5, '#f2c443'); R(c, X + 15, Y + 1, 2, 2, '#c8302a');
}
function stairsT(c, X, Y) { for (let i = 0; i < 4; i++) { R(c, X + 1, Y + i * 4, 14, 3, '#c8b8a0'); R(c, X + 1, Y + i * 4 + 3, 14, 1, '#8a7a66'); } R(c, X, Y, 1, 16, '#6a5a4a'); R(c, X + 15, Y, 1, 16, '#6a5a4a'); }
{
  const B = MAPS.bay; B.rows = B.rows.slice();
  for (const x of [36, 37]) B.rows[35] = B.rows[35].slice(0, x) + '=' + B.rows[35].slice(x + 1);
  B.warps.push({ x: 36, y: 35, to: 'glasscove', tx: 36, ty: 1, dir: 'down' }, { x: 37, y: 35, to: 'glasscove', tx: 37, ty: 1, dir: 'down' });
  const blk = B.blockAt; B.blockAt = (x, y) => (y === 35 && (x === 36 || x === 37) && !fl('fs_open')) || blk(x, y);
  const d0 = B.draw; B.draw = (c, cx, cy) => {
    d0(c, cx, cy);
    const X = 36 * 16 - cx, Y = 35 * 16 - cy; if (X < -40 || X > W + 8 || Y < -24 || Y > H + 8) return;
    stairsT(c, X, Y); stairsT(c, X + 16, Y); stairsRopeT(c, X, Y);
  };
  B.use = Object.assign(B.use || {}, {
    '36,35': () => stairsRope(), '37,35': () => stairsRope()
  });
  B.npcs.push({ id: 'nerysb', look: 'nerys', x: 35, y: 34, dir: 'right', cond: () => fl('ch5') && !fl('v_lastlight'), talk: () => nerysStairs() });
}
async function stairsRope() {
  if (fl('fs_open')) return;
  if (!fl('ch5')) return say('Old stone stairs run down the cliff, but they are roped off.|The tag reads: ROCKFALLS! KEEP OUT. By order of KEEPER NERYS.');
  return nerysStairs();
}
async function nerysStairs() {
  const n = npc('nerysb'); if (n) { faceTo(n, World.p); faceTo(World.p, n); }
  if (fl('fs_open')) return say("NERYS: Down the stairs and south along the coast. LASTLIGHT is the last town before the open sea.|The tide's with you, {P}.");
  await say("NERYS: Lightbearer {P}! I hoped you'd come this way.|These are the old cliff stairs. They run down to the FARSHORE, the wild coast past the very end of the valley.");
  await say("NERYS: We roped them off years ago after a rockfall. But Ivy went down this morning, with a pack bigger than she is.|She told me, and I quote: 'Let {P} through. The Journal isn't finished yet.'");
  Snd.sfx('pop'); setf('fs_open'); await say('Nerys untied the rope.');
  await say("NERYS: The coast road leads south to LASTLIGHT. It has the tallest lighthouse you've ever seen.|Oh, and when you're back in Rillmouth, come and find me at the Trial Hall. My team's had a LOT of practice since our first battle.");
}

/* ---------- the Saltglass Coast ---------- */
MAPS.glasscove = {
  name: 'Saltglass Coast', music: 'sea', ground: ':', border: '~', bg: 'shore', rate: 0.1,
  borderAt: (x, y) => x >= 38 || (y < 0 && x >= 8) ? '^' : y >= 26 && x >= 6 ? 'T' : '~',
  enc: [['jarnip', 24, 50, 54], ['skyray', 12, 55, 58], ['ironcrest', 12, 55, 57], ['reefclaw', 12, 55, 58], ['shellsnap', 12, 51, 54], ['lampyra', 9, 55, 58], ['nacrelle', 6, 56, 58], ['beaconcrab', 3, 56, 59]],
  rows: paint(40, 26, ':', [
    ['~', 0, 0, 7, 26], ['~', 7, 5, 2, 6], ['~', 7, 16, 3, 5], ['~', 7, 0, 1, 3], ['~', 7, 23, 1, 3],
    ['^', 8, 0, 30, 2], ['^', 38, 0, 2, 26], ['^', 8, 2, 4, 1],
    ['.', 21, 2, 17, 24], [',', 21, 2, 1, 24],
    ['T', 22, 2, 6, 1], ['T', 31, 2, 4, 1], ['T', 21, 8, 1, 3], ['T', 36, 10, 2, 3], ['T', 36, 18, 2, 4], ['T', 21, 20, 2, 2], ['T', 29, 23, 5, 3],
    ['"', 24, 9, 6, 3], ['"', 31, 8, 5, 4], ['"', 26, 15, 6, 4], ['"', 33, 15, 3, 3], ['"', 23, 22, 5, 3],
    ['"', 12, 4, 4, 2], ['"', 13, 19, 4, 2],
    ['*', 30, 13], ['*', 34, 20], ['*', 25, 13], ['*', 22, 17],
    ['~', 12, 9, 3, 2], ['o', 11, 9], ['o', 15, 10], ['~', 17, 15, 2, 2], ['o', 16, 16], ['~', 10, 23, 2, 2],
    ['o', 9, 3], ['o', 19, 6], ['o', 10, 13], ['o', 19, 21], ['o', 33, 24],
    ['J', 13, 3], ['J', 18, 9], ['J', 11, 15], ['J', 15, 21], ['J', 19, 24], ['J', 9, 19],
    ['=', 36, 0, 2, 7], ['=', 23, 5, 15, 2], ['=', 23, 5, 2, 9], ['=', 16, 12, 9, 2], ['=', 16, 12, 2, 14],
    ['T', 10, 23, 5, 3],
    ['S', 35, 3], ['S', 18, 22]]),
  warps: [{ x: 36, y: 0, to: 'bay', tx: 36, ty: 34, dir: 'up' }, { x: 37, y: 0, to: 'bay', tx: 37, ty: 34, dir: 'up' },
    { x: 16, y: 25, to: 'lastlight', tx: 12, ty: 1, dir: 'down' }, { x: 17, y: 25, to: 'lastlight', tx: 13, ty: 1, dir: 'down' }],
  draw: (c, cx, cy) => { for (const [x, y] of [[36, 0], [37, 0], [36, 1], [37, 1]]) { const X = x * 16 - cx, Y = y * 16 - cy; if (X > -16 && X < W && Y > -16 && Y < H) stairsT(c, X, Y); } const X = 36 * 16 - cx, Y = -cy; if (X > -40 && X < W + 8 && Y > -24 && Y < H + 8) stairsRopeT(c, X, Y); },
  signs: { '35,3': 'SALTGLASS COAST|North: the cliff stairs to Gullwing Bay.|South: LASTLIGHT, the last town on the Farshore.', '18,22': 'LASTLIGHT just ahead!|Home of the LANTERN SPIRE.' },
  items: [{ x: 10, y: 3, item: 'fulltonic', n: 2, flag: 'i_gc1' }, { x: 37, y: 23, item: 'wickcandy', n: 1, flag: 'i_gc2' }, { x: 13, y: 10, item: 'starlantern', n: 3, flag: 'i_gc3' }, { x: 33, y: 9, item: 'dawnleaf', n: 1, flag: 'i_gc4' }],
  npcs: [
    { id: 'gc1', look: 'sailor', x: 14, y: 6, dir: 'down', tamer: { name: 'Sailor Brin', team: [['skyray', 56], ['reefclaw', 57]], sight: 4, flag: 't_gc1', intro: "BRIN: Nobody comes down those stairs! You must be the Lightbearer everyone's on about!", lose: "BRIN: Blown clean out of the water!", after: "BRIN: The tide pools are full of Jarnip. Peek under the jars!" } },
    { id: 'gc2', look: 'lass', x: 28, y: 11, dir: 'left', tamer: { name: 'Lass Coral', team: [['lampyra', 56], ['groveshell', 56], ['nacrelle', 57]], sight: 4, flag: 't_gc2', intro: "CORAL: The Farshore's no place for beginners. Prove you aren't one!", lose: "CORAL: Okay, okay. You're not a beginner.", after: "CORAL: Have you seen the Lantern Spire yet? It's the old lighthouse in Lastlight. Now it's a battle tower!" } },
    { id: 'gc3', look: 'fisher', x: 10, y: 17, dir: 'left', tamer: { name: 'Fisher Dov', team: [['lumangler', 57], ['quaglop', 57], ['jarnip', 56]], sight: 3, flag: 't_gc3', intro: "DOV: Shh! You'll scare the Jarnip. ...Too late. Battle!", lose: "DOV: The one that got away... was my whole team.", after: "DOV: Cast a line anywhere along this coast. Jarnip love a juicy hook, and once in a blue moon a Beaconcrab bites." } },
    { id: 'gc4', look: 'ace', x: 30, y: 18, dir: 'down', tamer: { name: 'Ace Tamer Rhea', team: [['ironcrest', 58], ['nimbolt', 58], ['kilnhorn', 59], ['conifur', 60]], sight: 4, flag: 't_gc4', intro: "RHEA: I came all the way out here to train where it's tough. Let's see if you're tougher!", lose: "RHEA: Tougher. Much tougher.", after: "RHEA: Past Lastlight there's a moor full of standing stones, and a cave so deep nobody's found the bottom." } },
    { id: 'gcj', spr: 'jarnip', x: 13, y: 12, dir: 'down', talk: async () => { Snd.cry && Snd.cry('jarnip'); return say('A Jarnip peeks out of its lantern jar, then ducks back in.'); } }]
};
FISH_SPOTS.glasscove = ['far', 52, 56];

/* ---------- Lastlight ---------- */
const LL_B = bldOf([
  ['spire', 6, 2, 5, 8, [8, 9], ['spire_lobby', 5, 9], { roof: '#c8483a' }],
  ['inn', 15, 3, 6, 5, [17, 7], ['ll_inn', 5, 7], { roof: '#c8683a' }],
  ['shop', 22, 4, 5, 4, [24, 7], ['ll_shop', 4, 7], { roof: '#4a86d0' }],
  ['lodge', 19, 12, 7, 4, [22, 15], ['ll_camp', 4, 7], { roof: '#4f9a5a' }],
  ['house', 6, 13, 5, 4, [8, 16], ['ll_h1', 4, 7], { roof: '#d4574a' }],
  ['house', 22, 17, 5, 4, [24, 20], ['ll_h2', 4, 7], { roof: '#8a6ab0' }]]);
// the Spire draws itself
{ const b0 = building; building = function (c, b) { if (b.kind !== 'spire') return b0(c, b); }; }
MAPS.lastlight = {
  name: 'Lastlight', music: 'lastlight', border: 'T', bg: 'shore',
  borderAt: (x, y) => x < 4 ? '~' : 'T',
  rows: paint(32, 24, '.', [
    ['~', 0, 0, 4, 24], [':', 4, 0, 3, 24], ['+', 0, 18, 7, 2], ['~', 4, 20, 1, 4],
    ['T', 7, 0, 5, 1], ['T', 14, 0, 18, 1], ['T', 6, 1, 6, 1], ['T', 30, 0, 2, 24], ['T', 7, 23, 5, 1], ['T', 14, 23, 16, 1],
    ['=', 12, 0, 2, 24], ['=', 6, 10, 24, 2], ['=', 16, 16, 12, 1], ['=', 6, 18, 6, 2],
    ['l', 11, 3], ['l', 14, 8], ['l', 11, 13], ['l', 14, 20], ['l', 20, 11], ['l', 27, 11],
    ['*', 15, 2], ['*', 28, 3], ['*', 9, 21], ['*', 26, 21], [',', 18, 14], [',', 8, 12],
    ['#', 22, 22, 6, 1], ['S', 14, 1], ['o', 5, 4], ['J', 5, 9], ['J', 5, 14]], rectsOf(LL_B)),
  buildings: LL_B,
  warps: [{ x: 12, y: 0, to: 'glasscove', tx: 16, ty: 24, dir: 'up' }, { x: 13, y: 0, to: 'glasscove', tx: 17, ty: 24, dir: 'up' },
    { x: 12, y: 23, to: 'thistlemoor', tx: 14, ty: 1, dir: 'down' }, { x: 13, y: 23, to: 'thistlemoor', tx: 15, ty: 1, dir: 'down' }],
  draw: (c, cx, cy) => drawSpire(c, 6 * 16 - cx, 2 * 16 - cy),
  triggers: rowTriggers([12, 13], 2, () => junoFar()),
  signs: { '14,1': 'LASTLIGHT|The last light on the Farshore.|LANTERN SPIRE to the west. Inn, shop and Ivy\'s field camp in town.' },
  items: [{ x: 29, y: 2, item: 'grandtonic', n: 3, flag: 'i_ll1' }, { x: 6, y: 21, item: 'wickcandy', n: 1, flag: 'i_ll2' }],
  npcs: [
    { id: 'junol', look: 'juno', x: 13, y: 5, dir: 'up', cond: () => !fl('fs_juno'), talk: () => junoFar(true) },
    { id: 'junol2', look: 'juno', x: 27, y: 15, dir: 'down', cond: () => fl('fs_juno'), talk: () => say(fl('fs_warden') ? "JUNO: You beat IVY? Our Ivy?! ...I need to sit down.|Okay. New goal. I'm going to train until I can beat you, and then her. In that order." : "JUNO: I'm cataloguing every wildling on the Farshore. Twelve pages so far! Ivy says I have messy handwriting.|Have you tried the Lantern Spire? Pick three wildlings and climb all seven floors!") },
    { id: 'lls', look: 'sailor', x: 3, y: 18, dir: 'left', talk: async () => say("SAILOR: Past the pier there's nothing but open sea. Sailors say there are islands out there, but the currents are wicked.|Me? I'll stick to the coast.") },
    { id: 'llk', look: 'kid', x: 25, y: 10, dir: 'left', talk: async () => say("KID: The Spire's lamp hasn't gone out in a hundred years! Grandpa says it's the brightest light in the whole world.|When I grow up I'm going to climb all seven floors.") },
    { id: 'lle', look: 'elder', x: 9, y: 11, dir: 'up', talk: async () => say("ELDER: The Lantern Spire was Lastlight's lighthouse, once. When the new lamp went up, old Halden turned the tower into a place to battle.|Win enough and he'll trade you prizes for SPIRE TOKENS.") },
    { id: 'llg', look: 'girl', x: 19, y: 19, dir: 'right', talk: async () => say("GIRL: The moor south of town is covered in thistles. Watch out for Thistlet! They get stuck in your hair.") }]
};
FISH_SPOTS.lastlight = ['far', 52, 56];
TOWNS.push({ id: 'lastlight', n: 'Lastlight', at: ['lastlight', 17, 8], ok: () => fl('v_lastlight') });
// the Lantern Spire: an old lighthouse turned battle tower, its great lamp still lit
function drawSpire(c, X, Y) {
  if (X < -120 || X > W + 40 || Y < -160 || Y > H + 80) return;
  const k = '#2a1f2a', w = 80, mid = X + 40, tw = 34, tx = mid - tw / 2, top = Y - 70;
  R(c, X - 2, Y + 102, w + 4, 26, k); R(c, X, Y + 104, w, 22, '#d8d0c4'); R(c, X, Y + 104, w, 3, '#efe8dc');
  for (let xx = X + 4; xx < X + w - 4; xx += 8) R(c, xx, Y + 110, 1, 16, '#c0b6a8');
  R(c, mid - 7, Y + 111, 14, 17, k); R(c, mid - 6, Y + 112, 12, 16, '#5a3a28'); R(c, mid - 1, Y + 112, 1, 16, '#3a2418'); R(c, mid + 3, Y + 120, 1, 2, '#f2c443');
  R(c, tx - 1, top + 26, tw + 2, Y + 104 - top - 26, k);
  for (let yy = top + 27, i = 0; yy < Y + 103; yy += 12, i++) { const h = Math.min(12, Y + 103 - yy); R(c, tx, yy, tw, h, i % 2 ? '#f6f1e6' : '#c8483a'); R(c, tx, yy, 3, h, i % 2 ? '#d8d2c6' : '#a8342a'); R(c, tx + tw - 2, yy, 2, h, i % 2 ? '#e4ddd0' : '#b43a30'); }
  for (const wy of [top + 44, top + 80]) { R(c, mid - 4, wy, 8, 10, k); R(c, mid - 3, wy + 1, 6, 8, '#ffd66a'); R(c, mid - 3, wy + 1, 6, 2, '#fff3c0'); }
  R(c, tx - 7, top + 22, tw + 14, 5, k); R(c, tx - 6, top + 23, tw + 12, 3, '#4a4a5a');
  for (let xx = tx - 5; xx < tx + tw + 6; xx += 4) R(c, xx, top + 18, 1, 5, k);
  R(c, tx - 6, top + 17, tw + 12, 1, k);
  R(c, tx + 2, top + 4, tw - 4, 19, k); R(c, tx + 3, top + 5, tw - 6, 17, '#fff0a0');
  const g = 0.6 + 0.3 * Math.sin(G.time * 3);
  c.fillStyle = `rgba(255,230,140,${(g * 0.4).toFixed(2)})`; c.beginPath(); c.arc(mid, top + 13, 28, 0, 7); c.fill();
  // the lamp's beam sweeping slowly round
  const a = G.time * 0.8, sx = Math.cos(a);
  if (Math.abs(sx) > 0.2) { c.fillStyle = `rgba(255,244,190,${(0.22 * Math.abs(sx)).toFixed(2)})`; c.beginPath(); c.moveTo(mid, top + 13); c.lineTo(mid + sx * 110, top + 2); c.lineTo(mid + sx * 110, top + 26); c.closePath(); c.fill(); }
  R(c, mid - 5, top + 9, 10, 9, '#fffbe0'); for (const ox of [-8, 0, 8]) R(c, mid + ox, top + 5, 1, 17, k);
  R(c, tx, top - 4, tw, 9, k); R(c, tx + 1, top - 3, tw - 2, 7, '#c8483a'); R(c, mid - 9, top - 10, 18, 7, k); R(c, mid - 8, top - 9, 16, 5, '#c8483a');
  R(c, mid - 1, top - 16, 3, 7, k); R(c, mid, top - 15, 1, 5, '#f2c443');
  R(c, X - 5, Y + 95, 90, 10, k); R(c, X - 4, Y + 96, 88, 8, '#3a3a5a'); R(c, X - 4, Y + 96, 88, 1, '#5a5a7a'); textC('LANTERN SPIRE', mid, Y + 97, '#ffe9a0');
}
Object.assign(MAPS, {
  ll_inn: innOf('Lastlight', 'lastlight', 17, 7, [{ id: 'llin', look: 'man', x: 2, y: 4, dir: 'right', talk: async () => say("TRAVELER: I came for the Spire and stayed for the chowder. Third week now.") }],
    'Guest book: "Climbed the Spire. Floor four. Lost to a crab with a lighthouse on its back. Ten out of ten."'),
  ll_shop: shopOf('Lastlight', 'lastlight', 24, 7),
  ll_h1: houseOf("Fisher's House", 'lastlight', 8, 16, [{ id: 'llh1', look: 'fisher', x: 8, y: 3, dir: 'left', talk: async () => say("FISHER: Jarnip move into anything that glows. I lost three lanterns to them last spring!|Mind you, I got a Beaconcrab out of it. Took me all afternoon to reel in.") }]),
  ll_h2: houseOf("Halden's House", 'lastlight', 24, 20, [{ id: 'llh2', look: 'elder', x: 8, y: 3, dir: 'left', talk: async () => say("OLD WOMAN: My husband Halden runs the Spire. Forty years he kept that lamp, and now he spends all day battling!|Tell him to come home for supper, would you?") }]),
  ll_camp: {
    name: "Ivy's Field Camp", indoor: true, wall: 'paper', music: 'town',
    rows: ['WWWWWWWWWW', 'VkkVwVVkkV', '..........', '.tt....b..', '.tt....d..', '..........', '...rrrr...', '....m.....'],
    exit: { to: 'lastlight', x: 22, y: 16, dir: 'down' },
    signs: { '1,1': 'Field notes on Farshore wildlings, pinned up in neat rows. Three pages have big question marks.', '2,1': 'Field notes on Farshore wildlings, pinned up in neat rows. Three pages have big question marks.', '7,1': 'Jars of sand, shells and crystal chips, each one labeled in tidy handwriting.', '8,1': 'Jars of sand, shells and crystal chips, each one labeled in tidy handwriting.' },
    npcs: [
      { id: 'ivyc', look: 'ivy', x: 4, y: 3, dir: 'down', cond: () => !fl('fs_survey') || fl('fs_warden'), talk: () => ivyCamp() },
      { id: 'aide', look: 'girl', x: 7, y: 5, dir: 'left', cond: () => fl('fs_survey') && !fl('fs_warden'), talk: async () => say("AIDE: Professor Ivy went down into the Hollow Deep to finish the survey.|She said to tell you she'll be waiting at the very bottom. She looked... excited? A bit scary, honestly.") }]
  }
});
MAPS.ll_shop.npcs[0].talk = async () => { await say('CLERK: Welcome to the Lastlight Shop! The best goods on the coast, fresh off the boat.'); await scene(FarShop); await say('CLERK: Come again!'); };
// the inn gets its Lantern Coach desk too
{
  const M = MAPS.ll_inn, r = M.rows[3];
  M.rows = M.rows.slice(); M.rows[3] = r.slice(0, 8) + 'CC' + (r[10] === 'p' ? '.p' : r.slice(10));
  M.npcs = M.npcs.filter(n => !(n.x === 9 && n.y === 2)).concat([{ id: 'coach', look: 'coach', x: 9, y: 2, dir: 'down', talk: () => coachTalk() }]);
  M.coachDesk = true;
}

/* ---------- Thistle Moor ---------- */
MAPS.thistlemoor = {
  name: 'Thistle Moor', music: 'route', border: 'T', bg: 'field', rate: 0.12,
  borderAt: (x, y) => x < 0 ? '~' : y >= 30 ? '^' : 'T',
  enc: [['thistlet', 24, 50, 54], ['conifur', 12, 55, 58], ['bellwether', 10, 55, 58], ['nimbolt', 12, 55, 57], ['thumpion', 12, 55, 57], ['wraithound', 8, 56, 58], ['lampyra', 9, 55, 58], ['thornowl', 4, 56, 58], ['astrelle', 3, 57, 59]],
  rows: paint(34, 30, '.', [
    ['^', 0, 0, 3, 30], ['T', 3, 0, 9, 1], ['T', 16, 0, 18, 1], ['T', 32, 0, 2, 30],
    ['"', 4, 2, 7, 4], ['"', 18, 2, 3, 1], ['"', 26, 3, 5, 5], ['"', 5, 11, 6, 5], ['"', 18, 10, 3, 3], ['"', 24, 15, 7, 4], ['"', 4, 20, 8, 3], ['"', 17, 21, 6, 3],
    ['~', 22, 1, 2, 12], ['+', 22, 4, 2, 2], ['~', 22, 13, 9, 2], ['~', 29, 15, 2, 4],
    ['o', 7, 8], ['o', 10, 7], ['o', 11, 10], ['o', 7, 11], ['o', 4, 9], ['g', 8, 9],
    ['T', 3, 6], ['T', 12, 13], ['T', 26, 10], ['T', 30, 11], ['T', 3, 17], ['T', 13, 18], ['T', 28, 21], ['T', 24, 25], ['T', 6, 25],
    ['_', 16, 16, 6, 1], ['_', 3, 18, 8, 1],
    ['*', 9, 4], ['*', 20, 7], ['*', 27, 9], ['*', 15, 11], ['*', 8, 14], ['*', 26, 20], ['*', 10, 22], [',', 16, 5], [',', 28, 13],
    ['^', 3, 26, 29, 4], ['0', 16, 26], ['=', 14, 0, 2, 4], ['=', 14, 3, 6, 2], ['=', 18, 3, 8, 2], ['=', 14, 7, 2, 19], ['=', 14, 24, 3, 2],
    ['S', 16, 1], ['S', 17, 24]]),
  warps: [{ x: 14, y: 0, to: 'lastlight', tx: 12, ty: 22, dir: 'up' }, { x: 15, y: 0, to: 'lastlight', tx: 13, ty: 22, dir: 'up' }, { x: 16, y: 26, to: 'hollowdeep', tx: 11, ty: 18, dir: 'up' }],
  triggers: rowTriggers([14, 15], 21, () => sloaneFar()),
  signs: { '16,1': 'THISTLE MOOR|Mind the ledges. The HOLLOW DEEP lies at the foot of the southern hills.', '17,24': 'THE HOLLOW DEEP|Deep caves. Bring a good light, and a better team.' },
  use: { '8,9': () => moorStone() },
  items: [{ x: 31, y: 2, item: 'fulltonic', n: 1, flag: 'i_tm1' }, { x: 4, y: 24, item: 'dawnleaf', n: 1, flag: 'i_tm2' }, { x: 27, y: 4, item: 'grandtonic', n: 3, flag: 'i_tm3' }, { x: 30, y: 24, item: 'wickcandy', n: 1, flag: 'i_tm4' }],
  npcs: [
    { id: 'tm1', look: 'hiker', x: 20, y: 9, dir: 'left', tamer: { name: 'Hiker Tor', team: [['bellwether', 59], ['montusk', 60], ['thumpion', 60]], sight: 4, flag: 't_tm1', intro: "TOR: The moor wind'll knock you flat. So will I!", lose: "TOR: Knocked flat. Fair enough.", after: "TOR: Those standing stones are older than the valley. People leave little gifts at the wisp stone in the middle." } },
    { id: 'tm2', look: 'bug', x: 8, y: 21, dir: 'right', tamer: { name: 'Bug Catcher Wes', team: [['colonarch', 59], ['lampyra', 60], ['stormoth', 60]], sight: 4, flag: 't_tm2', intro: "WES: Thistlet aren't bugs, but they're fluffy, so I'm catching them anyway! After I beat you!", lose: "WES: Not even a little bit of beating you.", after: "WES: Thistlet love the tall heather. They're super easy to spot, they look like dandelions!" } },
    { id: 'tm3', look: 'acef', x: 27, y: 17, dir: 'down', tamer: { name: 'Ace Tamer Faye', team: [['thornowl', 61], ['astrelle', 61], ['wraithound', 62], ['solarisk', 63]], sight: 4, flag: 't_tm3', intro: "FAYE: The Lightbearer? On my moor? I've been waiting for a battle like this!", lose: "FAYE: Now THAT was worth the wait.", after: "FAYE: My Thornowl was a Thistlet once. It grew up at Lv 52. They get so grumpy!" } },
    { id: 'sloanef', look: 'sloane', x: 16, y: 25, dir: 'up', cond: () => !fl('fs_sloane'), talk: () => sloaneFar(true) },
    { id: 'tmw', spr: 'thistlet', x: 6, y: 4, dir: 'down', talk: async () => { Snd.cry && Snd.cry('thistlet'); return say('A Thistlet blinks up at you, then sneezes out a puff of fluff.'); } }]
};
FISH_SPOTS.thistlemoor = ['pond', 52, 56];
async function moorStone() {
  if (fl('fs_wisp')) return say('A pale wisp stone in the middle of the standing stones. Little gifts are piled around its foot.');
  await say('A pale wisp stone stands in the middle of the ring. Travelers have left little gifts at its foot.|Something wrapped in paper glows faintly among them.');
  const r = await ask('Leave a Berry Tonic and take the glowing gift?', ['YES', 'NO']);
  if (r !== 0) return;
  if (!S.bag.tonic) return say("You don't have a Berry Tonic to leave.");
  S.bag.tonic--; setf('fs_wisp'); await say('You left a Berry Tonic among the gifts.');
  await give('wickcandy', 3);
}

/* ---------- the Hollow Deep: two floors of crystal caves ---------- */
// crystals grow out of the cave walls wherever a wall faces open floor
const crystalize = (rows, seed) => rows.map((r, y) => r.split('').map((ch, x) => ch === '^' && y > 0 && y < rows.length - 1 && x > 0 && x < r.length - 1 && rows[y + 1][x] === ';' && hash(x, y, seed) < 0.22 ? 'K' : ch).join(''));
MAPS.hollowdeep = {
  name: 'The Hollow Deep', music: 'cave', border: '^', ground: 'c', bg: 'cave', rate: 0.1, encOn: ';', dark: 0.8, lightR: 54,
  enc: [['glimmite', 24, 52, 55], ['montusk', 14, 57, 60], ['excavole', 12, 57, 60], ['armadune', 10, 58, 60], ['shadewick', 12, 57, 60], ['colonarch', 10, 57, 60], ['anvilord', 8, 58, 60], ['geoghast', 4, 58, 61]],
  rows: [
    '^^^^^^^^^^^^^^^^^^^^^^^^',
    '^^^^^^^^;;;;;^^^^;;;;>;^',
    '^^^^^^^;;;K;;^^^^;;;;;;^',
    '^K;;;;;;;;;;;;;;;;~~~;;^',
    '^;;;;;;;o;;;;;;;;~~~~;;^',
    '^;;;^^^^^;;;;^^^^;~~;;K^',
    '^;;;^^^^^^;;;^^^^^;;;^^^',
    '^;;;;^^^^^;;;;;;;;;;;^^^',
    '^^;;;;;;K^^^^;;;o;;;;;;^',
    '^^;;;;;;^^^^^;;^^^^;;;;^',
    '^^^^;;;;;;;;;;^^^^;;;;K^',
    '^~~~;;;o;;;;;;;;;;;;;;;^',
    '^~~~~;;;;^^^^;;;;;;^^^^^',
    '^~~~;;;;;^^^^;;o;;;^^^^^',
    '^^;;;;K;;;;;;;;;;;;;;;;^',
    '^^;;;;;;;;^^^^;;;;;;;K;^',
    '^;;;;^^;;;^^^^;;;;;;;;;^',
    '^K;;;^^;;;;;;;;;;;;;;;;^',
    '^^^^^^^^^;;;;;^^^^^^^^^^',
    '^^^^^^^^^^^<^^^^^^^^^^^^'],
  warps: [{ x: 11, y: 19, to: 'thistlemoor', tx: 16, ty: 27, dir: 'down' }, { x: 21, y: 1, to: 'hollowdeep2', tx: 3, ty: 16, dir: 'down' }],
  items: [{ x: 1, y: 4, item: 'dawnleaf', n: 1, flag: 'i_hd1' }, { x: 22, y: 16, item: 'wickcandy', n: 1, flag: 'i_hd2' }, { x: 2, y: 16, item: 'fulltonic', n: 2, flag: 'i_hd3' }, { x: 22, y: 7, item: 'dusklantern', n: 3, flag: 'i_hd4' }],
  npcs: [
    { id: 'hd1', look: 'explorer', x: 11, y: 7, dir: 'down', tamer: { name: 'Explorer Lio', team: [['geoghast', 61], ['armadune', 62], ['excavole', 62]], sight: 3, flag: 't_hd1', intro: "LIO: Nobody has ever mapped the bottom of this cave. Nobody! Including you!", lose: "LIO: Fine. Maybe you.", after: "LIO: The little crystal ghosts are Glimmite. They hum when your lantern gets close. Listen!" } },
    { id: 'hd2', look: 'miner', x: 18, y: 10, dir: 'left', tamer: { name: 'Miner Gus', team: [['anvilord', 62], ['montusk', 62], ['colonarch', 63]], sight: 4, flag: 't_hd2', intro: "GUS: Thirty years I've dug these tunnels. You're the first visitor who wasn't lost!", lose: "GUS: Ha! Struck gold, you did.", after: "GUS: The ladder in the far corner goes down to the deepest chamber. Crystals as big as houses down there." } }]
};
MAPS.hollowdeep.rows = crystalize(MAPS.hollowdeep.rows, 71);
MAPS.hollowdeep2 = {
  name: 'The Hollow Deep', music: 'cave', border: '^', ground: 'c', bg: 'cave', rate: 0.1, encOn: ';', dark: 0.82, lightR: 54,
  enc: [['glimmite', 16, 55, 58], ['geoghast', 10, 59, 62], ['anvilord', 12, 59, 62], ['armadune', 12, 59, 62], ['shadewick', 12, 59, 62], ['solistoise', 8, 59, 62], ['montusk', 12, 59, 62]],
  rows: [
    '^^^^^^^^^^^^^^^^^^^^^^',
    '^^^^^^K;;;;;;;;K^^^^^^',
    '^^^^^K;;;;;;;;;;K^^^^^',
    '^^^^K;;;;;;;;;;;;K^^^^',
    '^^^^;;;;;;;;;;;;;;^^^^',
    '^^^^^K;;;;;;;;;;K^^^^^',
    '^^^^^^^^^;;;;^^^^^^^^^',
    '^;;;;;;^^^;;^^^;;;;;;^',
    '^;;K;;;;;;;;;;;;;;o;;^',
    '^;;;;^^^^^;;^^^^^;;;;^',
    '^;o;;^~~~^;;^~~~^;;K;^',
    '^;;;;^~~~~;;~~~~^;;;;^',
    '^^;;;^^^^^;;^^^^^;;;^^',
    '^^;;;;;;;;;;;;;;;;;;^^',
    '^;;;;^^^^;;;;^^^^;;;;^',
    '^;;;K^^^^;;;;^^^^K;;;^',
    '^;<;;^^^^;;;;^^^^;;;;^',
    '^^^^^^^^^^^^^^^^^^^^^^'],
  warps: [{ x: 2, y: 16, to: 'hollowdeep', tx: 21, ty: 2, dir: 'up' }],
  triggers: range(9, 12).map(x => ({ x, y: 6, run: () => wardenIvy() })),
  draw: (c, cx, cy) => drawGeodeAltar(c, cx, cy),
  items: [{ x: 1, y: 7, item: 'wickcandy', n: 2, flag: 'i_hd5' }, { x: 20, y: 15, item: 'starlantern', n: 3, flag: 'i_hd6' }, { x: 7, y: 1, item: 'dawnleaf', n: 1, flag: 'i_hd7' }],
  npcs: [
    { id: 'hd3', look: 'medium', x: 18, y: 13, dir: 'left', tamer: { name: 'Medium Sel', team: [['geoghast', 63], ['shadewick', 63], ['wraithound', 64]], sight: 4, flag: 't_hd3', intro: "SEL: The crystals whisper your name, Lightbearer. They want to see you battle.", lose: "SEL: The crystals are... applauding?", after: "SEL: Someone with a lantern went up to the great chamber. The crystals glowed brighter as she passed." } },
    { id: 'ivyw', look: 'ivy', x: 10, y: 3, dir: 'down', cond: () => fl('fs_survey') && !fl('fs_warden'), talk: () => wardenIvy(true) }]
};
// the great geode at the head of the deepest chamber
function drawGeodeAltar(c, cx, cy) {
  const X = 10 * 16 - cx, Y = 1 * 16 - cy; if (X < -60 || X > W + 40 || Y < -40 || Y > H) return;
  const t = G.time, g = 0.5 + 0.5 * Math.sin(t * 2);
  c.fillStyle = `rgba(168,136,240,${(0.12 + 0.1 * g).toFixed(2)})`; c.beginPath(); c.arc(X + 16, Y + 10, 34, 0, 7); c.fill();
  for (let i = 0; i < 6; i++) { const a = t * 0.6 + i * 1.05, r = 22 + Math.sin(t * 1.3 + i) * 4; c.fillStyle = i % 2 ? '#d0b0ff' : '#fff6c0'; c.fillRect(Math.round(X + 16 + Math.cos(a) * r), Math.round(Y + 12 + Math.sin(a) * r * 0.5), 1, 1); }
}

MAPS.hollowdeep2.rows = crystalize(MAPS.hollowdeep2.rows, 73);

/* ---------- the post-game story ---------- */
// Juno has come out to the Farshore to fill her journal
async function junoFar(talked) {
  if (fl('fs_juno') || !fl('ch5')) return;
  const j = npc('junol'), p = World.p; if (!j) return;
  p.moving = false;
  if (!talked) { await emote(j, '!'); await approach(j); } else { faceTo(j, p); faceTo(p, j); }
  await say("JUNO: {P}! I KNEW you'd find the stairs! Nerys told me you'd be along. Well, she told me to stop asking.|Isn't this place amazing? Wildlings nobody in the valley has ever seen! I've already filled half a journal.");
  await say("JUNO: Ivy's set up a field camp in town, past the inn. She's got something she wants you to do.|But first... a new place means a new battle. You know the rules!");
  const rv = RIVAL_OF[S.starter], fin = SPECIES[SPECIES[rv].evo[1]].evo[1];
  const r = await fight({ trainer: { name: 'Juno', look: 'juno', team: [['montusk', 63], ['skyray', 63], ['wraithound', 64], ['solistoise', 64], ['conifur', 64], [fin, 66]], lose: "JUNO: Ha... I still can't touch you. Not yet, anyway!", ace: true }, bg: 'shore', music: 'boss', reward: 8000 });
  if (r !== 'win') return;
  setf('fs_juno');
  await say("JUNO: Okay, okay. You're still the best. I'll get you one of these days!|Here, Ivy gave me a bunch of these for the trip. You'll use them better than me.");
  await give('wickcandy', 2);
  await say("JUNO: See the big red-and-white tower? That's the LANTERN SPIRE. It's a battle tower now!|I made it to floor three. Don't laugh.");
  await walkTo(j, 13, 9); await walkTo(j, 27, 9); hide('junol');
}
// Ivy's Farshore survey: three wildlings the Journal has never recorded
const SURVEY = ['thistlet', 'jarnip', 'glimmite'];
const surveyGot = sp => S.caught[sp] || S.caught[SPECIES[sp].evo[1]];
async function ivyCamp() {
  if (fl('fs_warden')) return say("IVY: The Farshore survey is finished, and the Journal's richer for it. So am I, I think.|Come and visit any time, Warden {P}. I'll put the kettle on.");
  if (!fl('fs_ivy')) {
    setf('fs_ivy');
    await say("IVY: {P}! You came! Nerys said you would. Pull up a crate.|Do you know, in forty years of keeping the Journal I never once made it out to the Farshore? There was always someone who needed a lantern.");
    await say("IVY: Now there's a Lightbearer looking after the valley. So I finally packed my bag.|And look! Three wildlings nobody has ever written down. A fluffy owl on the moor. A crab that lives in a jar. And a little ghost in the crystals of the Hollow Deep.");
    await say("IVY: Help me finish the survey. Catch a THISTLET on Thistle Moor, a JARNIP on the Saltglass Coast, and a GLIMMITE in the Hollow Deep.|Bring them by, and I'll write them up properly.");
  }
  const miss = SURVEY.filter(sp => !surveyGot(sp));
  if (miss.length) return say(`IVY: Still to find: ${miss.map(sp => SPECIES[sp].n.toUpperCase()).join(', ')}.|${miss.includes('glimmite') ? "The Hollow Deep is past Thistle Moor, south of town. Mind the dark!" : "You're nearly there! I can hardly sit still."}`);
  await say("IVY: Thistlet, Jarnip and Glimmite! Oh, look at them. Look at them!|...There. Three new pages in the Journal. Do you know how long it's been since I wrote a brand new page?");
  await say("IVY: Thank you, {P}. This is for you. I've been saving it for someone special.");
  await give('everlantern', 1);
  await say("IVY: An EVER LANTERN. Its flame has never gone out, not once in a hundred years. Any wild wildling will come along with you.|Now. There's one more page I want to write, but it's at the very bottom of the Hollow Deep.");
  await say("IVY: Meet me down there, would you? There's something I've wanted to ask you since the day you left Hollowbrook.");
  setf('fs_survey'); await fade(1, 300); hide('ivyc'); await wait(200); await fade(0, 300);
}
// Sloane, waiting outside the Hollow Deep
async function sloaneFar(talked) {
  if (fl('fs_sloane') || !fl('ch5')) return;
  const s = npc('sloanef'), p = World.p; if (!s) return;
  p.moving = false;
  if (!talked) { await emote(s, '!'); await walkTo(p, p.x, 24); faceTo(p, s); faceTo(s, p); } else { faceTo(s, p); faceTo(p, s); }
  await say("SLOANE: Took you long enough. I've been out here a week.|Cinderwick's beacon is lit again, thanks to you. So I don't have anything left to fight for. Except you.");
  await say("SLOANE: I've been training in that cave. The deeper you go, the stronger they get.|Let's see if the Lightbearer's still got it.");
  const b = slLine()[2];
  const r = await slFight([['skyray', 64], ['wraithound', 64], ['shadewick', 65], ['excavole', 65], ['solarisk', 65], [b, 67]], "SLOANE: ...Yeah. You've still got it.");
  if (r !== 'win') return;
  setf('fs_sloane');
  await say(`SLOANE: You know what? Losing to you isn't so bad anymore. My ${SPECIES[b].n} actually looks happy.|...Don't tell anyone I said that.`);
  await give('dawnleaf', 2);
  await say("SLOANE: Ivy went in an hour ago. Said she had a page to write at the bottom.|I've never seen her look like that. Like she was about to battle somebody.");
  await walkTo(s, 18, 25); await walkTo(s, 18, 22); hide('sloanef');
}
// at the very bottom of the Hollow Deep, Ivy asks one last thing
async function wardenIvy(talked) {
  if (!fl('fs_survey') || fl('fs_warden')) return;
  const v = npc('ivyw'), p = World.p; if (!v) return;
  p.moving = false;
  if (!talked) { await emote(v, '!'); await walkTo(p, p.x, 5); } faceTo(v, p); faceTo(p, v);
  Snd.play('warden');
  await say("IVY: You made it! Isn't it beautiful? Crystals that have been growing since before there was a valley.|I've been writing the last page while I waited. Would you like to know what it says?");
  await say("IVY: Before I was a professor, before the lab and the Journal and the lanterns on the table... I was a WARDEN.|The Lamplighters chose one tamer for each wild place. To watch over it, and battle anyone who came to harm it.");
  await say("IVY: Aldra and I set out from Hollowbrook on the very same morning. She became the Lightbearer. I became the Warden of the wilds.|And then I hung up my lanterns and started writing. I've never once regretted it.");
  await say("IVY: But I've watched you grow from a little thing who couldn't tell an Emberkit from a Puddlop... into this.|So here's my question, {P}. Will you battle me? Properly. With everything you've got.");
  await say("IVY: My old team is still here. They've been waiting a long time for a battle worth having!");
  const r = await fight({ trainer: { name: 'Warden Ivy', look: 'ivy', team: [['thornowl', 72], ['beaconcrab', 72], ['geoghast', 73], ['vulpyre', 73], ['tidalotl', 73], ['grovestag', 75]], lose: "IVY: Oh, {P}. That was the finest battle of my life.", ace: true }, bg: 'crystal', music: 'warden', reward: 20000 });
  if (r !== 'win') return;
  setf('fs_warden'); seen('thornowl'); seen('beaconcrab'); seen('geoghast');
  await say("IVY: There. The last page of the survey, finished at last.|It says: 'The wilds of the valley are watched over by a new Warden. Their name is {P}.'");
  await say("IVY: The title is yours now. I couldn't think of anyone better.|And these. A Warden should never run out of light.");
  await give('everlantern', 2); await give('wickcandy', 5);
  await say("IVY: Now, I think I'll stay down here a little longer. Just me and the crystals.|Go on, Warden. The wilds are waiting for you.");
  await fade(1, 400); hide('ivyw'); await wait(250); await fade(0, 400);
  Snd.play(World.map.music);
}
