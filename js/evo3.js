// Third stages for six early lines. Each evolves at Lv 36 from the form that used to be final.
(() => {
// Groveshell
const GS = { Bd: '#e0c896', Sh: '#8a5a3a', Sr: '#6a4228', M: '#5fb24a', Pk: '#ff8fb0', Y: '#ffd84a' };
// Montusk
const MT = { S: '#7c7890', Sd: '#5d596f', Sl: '#9a96ac', M: '#5fae46', T: '#f3ead2', Sn: '#a898ac' };
// Quaglop
const QG = { B: '#3fa4e8', L: '#c4ecff', Fm: '#f4fbff', Dp: '#2a7cc4' };
// Thumpion
const TP = { Bn: '#b8987c', L: '#f4ead8', Pk: '#f3a0aa', Rd: '#e8503a' };
// Ironcrest
const IC = { B: '#5f9fe6', L: '#f0f8ff', O: '#f5a03a', Wd: '#3f7ccc', Cr: '#d4ecff', Stl: '#c9d1da', Std: '#8d97a4' };
// Nimbolt
const NB = { Y: '#ecb828', C: '#fff1c4', N: '#33386a', Cl: '#dcd8ee', Z: '#ffe47a' };

function stalks(p, col, tip) { p.f(K(6, 26, 3, 11, 1.7, 1.3), col); p.f(K(11, 26, 13, 10, 1.7, 1.3), col); p.f(E(3, 10, 3.2, 3.2), tip || col); p.f(E(13, 9, 3.2, 3.2), tip || col); }
function boarHead(p, o = {}) {
  const { S, T, Sn } = MT, H = o.h || S;
  p.f(Pg([[6, 22], [4, 13], [12, 19]]), H); p.f(Pg([[15, 19], [19, 12], [21, 21]]), H);
  p.f(E(13.5, 28.5, 10.5, 10), H);
  p.f(E(7.5, 33.5, 6, 4.5), o.sn || Sn); p.dot(5.5, 33.5, '#3a2a3a'); p.dot(10, 33.5, '#3a2a3a');
  p.f(chain([[3, 37.5], [1.2, 33.5], [1.4, 29.5], [3.2, 27.2]], 2, 0.7), T); p.f(chain([[13.5, 38.5], [15.3, 34.5], [15.1, 30.5], [13.3, 28.2]], 2 + 0.75 / p.s, 0.7 + 0.25 / p.s), T);   // the left tusk mirrored; a pixel thicker as its edge line falls inside it
  p.eye(9, 25.5, { w: 3.6, h: 3.6, c: '#2a1410', glow: o.glow || '#ffd27a', look: 'angry' }); p.eye(16.5, 25.5, { w: 3.6, h: 3.6, c: '#2a1410', glow: o.glow || '#ffd27a', look: 'angry', flip: true });
  p.mouth(8.5, 38.5, 'grr');
}
function blobFace(p, x1, x2, y, o = {}) { p.eye(x1, y, { w: 4.6, h: 5.6, iris: o.iris || '#1c4a7a', look: o.look }); p.eye(x2, y, { w: 4.6, h: 5.6, iris: o.iris || '#1c4a7a', look: o.look, flip: true }); p.mouth((x1 + x2) / 2, y + 6, o.m || 'roar'); if (!o.nob) { p.blush(x1 - 5.5, y + 5); p.blush(x2 + 5.5, y + 5); } }
function bolt(p, pts, col = NB.Z, k = 2) { p.f(Pg(pts), col, { k }); }
function stoatHead(p, x, y, o = {}) {
  const { Y, C, N } = NB;
  p.f(Pg([[x + 1, y - 7], [x + 4, y - 16], [x + 7, y - 6]]), o.c || Y); p.f(Pg([[x + 3, y - 8], [x + 4, y - 13], [x + 5.5, y - 8]]), '#f39a7a', { flat: true, line: false });
  p.f(E(x, y, 8, 7, -0.1), o.c || Y);
  p.f(E(x - 6, y + 4, 5, 3.2), C, { line: false });
  p.eye(x - 3.5, y - 1.5, { w: 4, h: 4.5, iris: N, look: 'angry' });
  p.dot(x - 9.5, y + 2, '#2a1a10'); p.mouth(x - 6.5, y + 5, 'fang');
  p.dot(x + 1, y + 4, '#9fd8f2'); p.dot(x + 2.5, y + 5.5, '#ffffff');
}

const NEW = {
  groveshell: { n: 'Groveshell', t: 'swarm', t2: 'leaf', b: [112, 84, 150, 44], cr: 45, xp: 215,
    learn: [[1, 'bump'], [1, 'shellup'], [6, 'leafflick'], [8, 'nip'], [10, 'sapsip'], [15, 'vinelash'], [20, 'stoneskin'], [22, 'rockslam'], [24, 'swarmrush'], [26, 'bloombeam'], [36, 'hivestorm'], [36, 'pinevolley'], [42, 'brace'], [48, 'timberfall']],
    d: 'So old and slow that a whole grove has taken root on its shell. Travellers have napped under its tree without noticing it was walking.',
    draw(p) {
      const { Bd, Sh, Sr, M, Pk, Y } = GS;
     // Groveshell: an old snail whose shell has become a hill with a tree on top
      const Bo = '#d6bb86';
      stalks(p, Bo);
      p.f(U(E(24, 42.5, 23, 5), E(8.5, 33, 7.5, 10.5)), Bo);
      p.f(E(30, 30, 17, 14.5), Sh, { k: 3 });
      p.f(Df(E(31, 33, 11, 8.5), E(31, 33, 9, 6.6)), Sr, { flat: true, line: false });
      p.f(Df(E(32, 33.5, 5.5, 4), E(32, 33.5, 3.5, 2.3)), Sr, { flat: true, line: false });
      p.f(U(E(30, 19.5, 15.5, 6.5), E(17.5, 23, 5, 4), E(43, 23.5, 5, 4.5)), M, { k: 2 });
      for (const [x0, x1] of [[17, 16.5], [21, 21.5], [44, 44.5]]) p.f(K(x0, 25, x1, 31, 0.8, 0.6), '#3f8a3d', { flat: true, line: false }); // hanging vines
      p.f(K(31, 18, 30.5, 7, 1.9, 1.3), '#7a4e2e'); p.f(K(30.8, 11, 35, 8.5, 0.8, 0.6), '#7a4e2e');
      p.f(U(E(30.5, 5.5, 7.5, 4.6), E(24.5, 8, 4.5, 3.6), E(36.5, 8, 4.8, 3.6)), '#4a9a3c', { k: 2 });
      p.dot(27, 4, '#8fd86a', 1); p.dot(34, 5.5, '#8fd86a', 0);
      p.f(U(E(41, 17.5, 2.6, 1.6)), '#e8503a', { k: 1 }); p.f(K(41, 18.5, 41, 20.5, 0.6), '#f4ead8', { flat: true }); p.dot(40.3, 17.2, '#ffffff');
      p.dot(20, 19, Pk, 1); p.dot(24, 16.5, Y, 0); p.dot(37, 15.5, Pk, 0); p.dot(45, 21.5, Y, 0);
      p.eye(3, 10, { w: 3.2, h: 3.6, lid: Bo, lidAmt: 0.45 }); p.eye(13, 9, { w: 3.2, h: 3.6, lid: Bo, lidAmt: 0.45 });
      p.mouth(8.5, 35, 'smile'); p.blush(4.5, 32.5); p.blush(12.5, 32.5);
    } },
  montusk: { n: 'Montusk', t: 'stone', t2: 'ground', b: [104, 118, 124, 48], cr: 45, xp: 215,
    learn: [[1, 'bump'], [1, 'stoneskin'], [5, 'rocktoss'], [9, 'dustkick'], [13, 'rockslam'], [18, 'ram'], [21, 'quake'], [36, 'tunnel'], [42, 'groundswell'], [48, 'brace']],
    d: 'The red-rock mountain on its back is layered with a thousand years of sand. Snow never melts from its peaks, even in high summer.',
    draw(p) {
      const head = boarHead;
     // Montusk in Stratusk's canyon colours: a walking red-rock mountain
      const Sa = '#c8915a', Ru = '#a0603a', Lsa = '#d8b07a', Gr = '#8a7a6a', Dk = '#8a5236';
      const band = (f, cols, y0, h) => cols.forEach((c, i) => p.f(Ix(f, (x, y) => { const v = y + Math.sin(x / 3.5) * 0.8; return v >= y0 + i * h && v < y0 + (i + 1) * h; }), c, { flat: true, line: false }));
      p.f(K(34, 37, 35, 45.5, 4.8, 4.2), Dk); p.f(K(41, 36, 42, 45.5, 4.6, 4), Dk);
      const body = E(29, 31, 18, 12.5);
      p.f(body, Sa, { k: 3 });
      band(Ix(body, (x, y) => y > 27), [Ru, Sa, Gr, Sa, Ru, Lsa], 27, 3);
      const mt = Pg([[13, 25], [18.5, 15], [21.5, 17.5], [27, 5.5], [30.5, 10], [34.5, 2], [38.5, 10.5], [41.5, 7.5], [46.5, 19], [47.5, 28], [30, 31]]);
      p.f(mt, '#b8784a', { k: 2.5 });
      band(Ix(mt, (x, y) => y > 11), [Lsa, Ru, Sa, Gr, Sa, Ru, Lsa, Ru], 11, 2.6);
      p.f(Ix(mt, (x, y) => y < 8.6 + Math.sin(x * 1.3) * 0.7), '#f4f6ff', { k: 1 });
      p.f(Ix(mt, (x, y) => y >= 8.6 + Math.sin(x * 1.3) * 0.7 && y < 11), '#d89a62', { flat: true, line: false });
      p.f(Pg([[34, 14], [36, 18], [40, 21], [33, 24], [29, 19]]), Dk, { flat: true, line: false });
      for (const [x, y] of [[19.5, 19.5], [23, 17], [43.5, 19], [40, 22.5]]) { p.f(Pg([[x, y - 3.4], [x - 1.8, y + 0.6], [x + 1.8, y + 0.6]]), '#3f7a44', { k: 1 }); }
      for (const [x, w] of [[14, 5], [23, 5]]) { const lg = K(x, 36, x - (x === 14 ? 1 : 0), 45.5, w, w - 0.6); p.f(lg, Sa); p.f(Ix(lg, (X, Y) => (Y > 39 && Y < 41) || (Y > 43 && Y < 44.4)), Ru, { flat: true, line: false }); }
      head(p, { h: '#b67a4a', sn: '#d8a878', glow: '#ffe08a', curl: true });
      p.f(Ix(E(13.5, 28.5, 10.5, 10), (x, y) => Math.abs(y + Math.sin(x / 3) - 22.5) < 0.8), Dk, { flat: true, line: false });
    } },
  quaglop: { n: 'Quaglop', t: 'tide', t2: 'leaf', b: [134, 90, 108, 60], cr: 45, xp: 215,
    learn: [[1, 'bump'], [1, 'bubble'], [7, 'brace'], [11, 'ripple'], [19, 'torrent'], [20, 'ram'], [36, 'vinelash'], [38, 'sapsip'], [42, 'bloombeam'], [48, 'tsunami']],
    d: 'Wherever it settles, the ground turns to marsh. Cattails sprout from its back, and frogs ride around on its lily-pad hat.',
    draw(p) {
      const face = blobFace;
     // Quaglop: a murky swamp giant with reeds and a lily pad hat
      const Mk = '#3f9a9a', Md = '#8a6a44';
      for (const [x, top, lean] of [[35, 5, 1.5], [40, 9, 3], [44, 14, 2.5], [31, 9, -0.5]]) { p.f(K(x, 24, x + lean, top + 3, 0.7, 0.55), '#5f9a3a', { flat: true }); p.f(E(x + lean, top + 3, 1.3, 3), '#7a4e2e', { k: 1 }); p.f(K(x + lean, top, x + lean, top - 1.6, 0.35), '#5f9a3a', { flat: true, line: false }); }
      p.f(Pg([[37, 21], [46, 12], [42, 22]]), '#6aaa44'); p.f(Pg([[28, 18], [24, 9], [31, 17]]), '#6aaa44');
      const body = U(E(24, 35.5, 23, 11), E(24, 24.5, 17, 14.5));
      p.f(body, Mk, { k: 3 });
      p.f(Ix(body, (x, y) => y > 35 + Math.sin(x / 2.6) * 1.3), Md, { flat: true });
      p.f(Ix(body, (x, y) => y > 35 + Math.sin(x / 2.6) * 1.3 && y < 36.8 + Math.sin(x / 2.6) * 1.3), '#a8845a', { flat: true, line: false });
      for (const [x, y] of [[12, 40], [30, 43], [38, 39.5]]) p.dot(x, y, '#6a4e30', 1);
      p.f(K(9, 33, 8.5, 38, 0.9, 0.7), Md); p.f(K(40, 33, 40.5, 37, 0.8, 0.6), Md);
      p.f(Df(E(18, 12.6, 8, 2.6), Pg([[18, 12.6], [27, 10], [27, 14]])), '#5fb24a', { k: 1.2 });
      p.dot(13.5, 11.2, '#ff8fb0', 1); p.dot(13.5, 11.2, '#ffd84a', 0);
      p.f(E(14.5, 22, 2.4, 4.4, -0.3), '#9ad8d0', { flat: true, line: false });
      face(p, 18, 30, 26.5, { iris: '#1c4a3a' });
    } },
  thumpion: { n: 'Thumpion', t: 'stone', t2: 'plain', b: [92, 120, 82, 104], cr: 45, xp: 215,
    learn: [[1, 'bump'], [1, 'tailwag'], [5, 'dash'], [9, 'howl'], [13, 'ram'], [16, 'dustkick'], [24, 'quake'], [36, 'rockslam'], [42, 'stoneskin'], [48, 'rocktoss']],
    d: 'It trains by punching boulders until they crack, then wears the pieces as gauntlets. It has never lost a fair fight.',
    draw(p) {
      const { Bn, L, Pk, Rd } = TP;
     // Thumpion: a champion boxer with boulder gauntlets and a title belt
      const B = Bn, Gd = '#ffd24a', St = '#8e8aa4';
      p.f(Pg([[33, 15], [41, 10], [40, 15.5], [44, 19], [34, 17]]), Rd);
      p.f(E(15, 9, 4.6, 10.5, -0.35), B); p.f(E(33, 10, 4.6, 10.5, 0.5), B);
      p.f(E(15, 10, 2.2, 7, -0.35), Pk, { flat: true, line: false }); p.f(E(33, 11, 2.2, 7, 0.5), Pk, { flat: true, line: false });
      p.f(E(40, 39, 4, 4), L);
      p.f(E(13, 44.2, 8, 3.2), L); p.f(E(35, 44.2, 8, 3.2), L);
      p.f(E(24, 34, 13, 10.5), B);
      p.f(E(24, 34.5, 7.5, 6.8), L, { line: false });
      p.f(Ix(E(24, 34, 13.2, 10.7), (x, y) => y > 37.5 && y < 41), '#c23a2a', { k: 1 });
      p.f(Rc(20.5, 36.8, 7, 4.8), Gd, { k: 1.2 }); p.f(E(24, 39.2, 1.6, 1.4), '#ff8a4a', { flat: true }); p.dot(22, 38, '#ffffff');
      p.f(K(14, 30, 9, 27, 3, 2.8), B); p.f(K(34, 30, 39, 27, 3, 2.8), B);
      p.f(U(E(7.5, 25.5, 6, 5.4), E(4.5, 22.5, 2.6, 2.4)), St, { k: 2 }); p.f(U(E(40.5, 25.5, 6, 5.4), E(43.5, 22.5, 2.6, 2.4)), St, { k: 2 });
      for (const [x, y] of [[6, 27], [9.5, 24], [39, 27], [42.5, 24.5]]) p.f(E(x, y, 1.4, 0.9), '#6e6a84', { flat: true, line: false });
      p.f(U(E(24, 20.5, 10, 8.5), Pg([[14, 24], [11, 28], [17, 27]]), Pg([[34, 24], [37, 28], [31, 27]])), B);
      p.f((x, y) => E(24, 20.5, 10.4, 8.9)(x, y) && y > 13.5 && y < 16.5, Rd, { line: false });
      p.f(E(24, 24.5, 5, 3.2), L, { line: false });
      p.eye(19.5, 20, { w: 3.8, h: 4.5, iris: '#5a3a2a', look: 'angry' }); p.eye(28.5, 20, { w: 3.8, h: 4.5, iris: '#5a3a2a', look: 'angry', flip: true });
      p.dot(24, 23, '#e06a7a'); p.mouth(24, 24.5, 'w'); p.f(Rc(23, 25.5, 2, 1.6), '#ffffff', { flat: true, line: false });
      p.f(K(28.5, 17.5, 31, 19.5, 0.45), '#8a6a48', { flat: true, line: false });                  // a scar over its eye
    } },
  ironcrest: { n: 'Ironcrest', t: 'gust', t2: 'iron', b: [84, 106, 94, 112], cr: 45, xp: 215,
    learn: [[1, 'peck'], [3, 'glare'], [7, 'dash'], [11, 'gale'], [16, 'howl'], [20, 'skydive'], [36, 'ironbash'], [40, 'ironclad'], [46, 'anvildrop']],
    d: 'As it ages, its feathers harden into steel blades. When it dives, its wings ring out like drawn swords.',
    draw(p) {
      const { L, O, Stl, Std } = IC;
    // Ironcrest: a raptor whose wing and tail feathers have hardened into steel blades
      const fw = Pg([[25, 25], [23.5, 12], [26.5, 4], [31.5, 0.6], [32.5, 5.5], [35, 7.5], [32.5, 12], [35, 15], [30, 22]]);
      p.f(fw, '#7c8aa0', { k: 1.5 });
      p.f(Pg([[34, 30], [46, 31], [44, 34], [47.5, 36.5], [44, 38], [46, 41.5], [34, 37]]), Std, { k: 1.5 });     // tail blades
      p.f(K(22, 37, 21, 44, 1.5, 1.3), O); p.f(K(28, 37, 28.5, 44, 1.5, 1.3), O);
      for (const x of [17.5, 25]) p.f(Pg([[x, 44.6], [x + 1.6, 43.2], [x + 6.5, 44.4], [x + 6.5, 46.3], [x, 46.3]]), Stl, { k: 1 });
      p.f(E(25, 30, 12.5, 9.2, -0.35), '#4a7fd0');
      p.f(E(19.5, 32, 6.5, 6.5, -0.3), L, { line: false });
      for (const y of [29, 32.5, 36]) p.f(K(16.5, y, 20, y + 0.8, 0.35), '#c4d8f0', { flat: true, line: false });
      const nw = Pg([[23, 28], [29, 15], [36.5, 5.5], [46.5, 0.8], [45.5, 5.5], [47.5, 8.5], [43, 12.5], [46.5, 15.5], [40.5, 20], [43, 24.5], [35, 28.5], [29, 33]]);
      p.f(nw, Stl, { k: 2 });
      for (const [x1, y1] of [[44, 5], [43.5, 12.5], [40, 20], [35, 27.5]]) p.f(K(28, 28, x1 - 2, y1 + 0.5, 0.4), Std, { flat: true, line: false });
      p.f(Ix(nw, (x, y) => y < 12 && x > 36 && y < 19 - (x - 36) * 1.2), '#eef2f6', { flat: true, line: false });
      p.f(Pg([[16, 13], [25, 5.5], [24, 10.5], [33, 9.5], [26.5, 14], [31, 16.5], [21, 17]]), Stl, { k: 1.2 });
      p.f(E(14, 18.5, 8, 6.8), '#4a7fd0');
      p.f(E(12, 21.6, 4.2, 2.6), L, { line: false });
      p.f(Pg([[8.6, 15.8], [2, 16.6], [0.5, 20.8], [3, 19.6], [4, 21.4], [8.6, 21.8]]), '#f5b03a', { k: 1 });
      p.eye(11.8, 17.4, { w: 3.6, h: 3.8, iris: '#c88a1a', look: 'angry' });
      p.f(Pg([[8, 14.6], [16.5, 13.4], [16, 15.6], [9, 16]]), '#2f5fae', { flat: true, line: false });     // raptor brow
    } },
  nimbolt: { n: 'Nimbolt', t: 'spark', t2: 'gust', b: [84, 116, 76, 122], cr: 45, xp: 215,
    learn: [[1, 'swipe'], [1, 'static'], [8, 'dash'], [12, 'dazzle'], [15, 'sparkfang'], [19, 'zapbolt'], [24, 'howl'], [28, 'thunder'], [36, 'gale'], [40, 'windwall'], [46, 'skydive']],
    d: 'It rides a thundercloud of its own making. When it is angry, the cloud rumbles and lightning crackles through its mane.',
    draw(p) {
      const { Y, C, N, Z } = NB, head = stoatHead;
     // Nimbolt: it rides a thundercloud of its own making, its mane a crackling storm
      const Dk = '#5a5f8a', Lt = '#8a90b8';
      bolt(p, [[33, 27], [39, 15], [35.5, 14], [42, 2], [39, 2], [46, 0], [47.5, 11], [44, 11], [47, 20], [42, 21], [37, 30]], Z, 2.5);
      p.f(K(18, 33, 17, 40, 2.8, 2.4), Y); p.f(K(34, 33, 35, 39, 2.8, 2.4), Y);
      p.f(E(27, 29, 13, 8, -0.15), Y);
      p.f(Pg([[24, 23], [28, 25.5], [30, 23], [34, 26], [36, 24.5], [36, 27], [33, 28.5], [30, 26.5], [27, 28.5], [24, 26]]), N, { flat: true, line: false });
      p.f(E(24, 34, 7, 3.4, -0.2), C, { line: false });
      const cloud = U(E(10, 41, 7, 4.5), E(19, 39.5, 7.5, 5.5), E(29, 40, 8, 5.5), E(38, 41, 7, 4.8), E(45, 43, 3.5, 3), E(24, 44.5, 18, 3));
      p.f(cloud, Dk, { k: 2 });
      p.f(Ix(cloud, (x, y) => y < 39 + Math.sin(x / 2) * 0.8), Lt, { flat: true, line: false });
      bolt(p, [[15, 46], [13, 48.5], [15, 48.5], [13.5, 51]], Z, 1); bolt(p, [[33, 46.5], [31.5, 48.6], [33.6, 48.6], [32, 51]], Z, 1);
      const mane = U(E(18, 29, 5.8, 4.8), E(22, 23.5, 6, 5.4), E(23, 16.5, 5.6, 5), E(18.5, 11.5, 5, 4.4), E(13, 9.5, 4.4, 3.6), E(28, 20, 4.6, 4.2));
      p.f(mane, '#7a7fae', { k: 2.4 });
      p.f(Ix(mane, (x, y) => y < 16 || (x > 25 && y < 21)), '#aeb4d8', { flat: true, line: false });
      p.f(chain([[20, 13], [22.5, 16], [20.5, 18], [24, 22]], 0.55), Z, { flat: true, line: false });
      p.f(chain([[26, 17], [28.5, 19.5], [27, 21.5]], 0.5), Z, { flat: true, line: false });
      head(p, 13, 20.5);
    } },
};
Object.assign(SPECIES, NEW);
for (const [from, to] of [['bloomshell', 'groveshell'], ['granitusk', 'montusk'], ['deluglop', 'quaglop'], ['thumphare', 'thumpion'], ['galecrest', 'ironcrest'], ['stormstoat', 'nimbolt']]) {
  SPECIES[from].evo = [36, to];
  DEX.splice(DEX.indexOf(from) + 1, 0, to);
  if (typeof PRE_EVO !== 'undefined') PRE_EVO[to] = from;   // the nursery builds this table before this file loads
}
})();
