'use strict';
/* ================= CHAPTER 5: FIRST LIGHT =================
   With the Gloam gone, the Summit Trial opens again. Starwatch → the Crestway, where a gate tests all eight crests →
   Emberdeep, the old fire-road under the mountain, where four braziers must be lit in the order a lantern is made
   (wick, glow, frame, flame) → Kindle Summit at dawn → the Summit Hall: four Lamplighters, one for each part of a
   lantern, then the Lightbearer. Win, and your team's names are written in the Hall of First Light. */

/* ---------- moves ---------- */
Object.assign(MV, {
  belltoll: { n: 'Bell Toll', t: 'iron', p: 60, a: 100, pp: 15, foe: ['atk', -1] },
  hornspiral: { n: 'Horn Spiral', t: 'iron', p: 85, a: 90, pp: 10 },
  pinevolley: { n: 'Pine Volley', t: 'leaf', p: 75, a: 95, pp: 15 },
  timberfall: { n: 'Timberfall', t: 'leaf', p: 100, a: 85, pp: 8 },
  lanternlure: { n: 'Lantern Lure', t: 'swarm', p: 0, a: 100, pp: 20, foe: ['def', -2] },
  lightswarm: { n: 'Light Swarm', t: 'swarm', p: 80, a: 100, pp: 10 },
  basaltcrush: { n: 'Basalt Crush', t: 'dragon', p: 100, a: 85, pp: 8 }
});

/* ---------- new wildlings of Mount Kindle ---------- */
{
const ART = {};
/* ===== IRON: Clankit -> Bellwether ===== */
const Gc = '#a6b2c0', Gk = '#7c8898', Mz = '#e2e6ec', Hn = '#5c6674', Hf = '#363b46', Brs = '#dcae3c', Col = '#b8483a';
ART.clankit = { n: 'Clankit', draw(p) {
  // far legs and the stubby tail
  for (const [a, b] of [[[30, 33], [30.5, 42.5]], [[38, 33], [39.5, 42]]]) p.f(K(...a, ...b, 2.3, 2), Gk);
  for (const x of [30.5, 39.5]) p.f(E(x, 43, 2.5, 1.5), Hf, { flat: true });
  p.f(chain([[39.5, 25], [42.5, 21.5], [44, 22.5]], 2, 1.3), Gc);
  // body, neck and near legs
  p.f(E(31, 30, 11, 7.5, -0.06), Gc);
  p.f(K(18.5, 24, 23.5, 28, 5.2, 5), Gc);
  for (const [a, b] of [[[24, 34], [23, 43]], [[35, 34], [34.5, 43.5]]]) p.f(K(...a, ...b, 2.5, 2.2), Gc);
  for (const x of [23, 34.5]) p.f(E(x, 44, 2.8, 1.7), Hf, { flat: true });
  // a fluffy chest tuft
  p.f(E(22.5, 31, 3.5, 3.2), Mz);
  // ears: the near one flops out to the side, the far one peeks over the head
  p.f(E(8.8, 14.5, 3.4, 1.6, -0.55), Gk);
  p.f(E(23.5, 17.5, 4.8, 2, 0.45), Gc); p.f(E(23.8, 17.8, 2.7, 0.9, 0.45), '#e8a0a8', { flat: true, line: false });
  // head and muzzle
  p.f(E(15.5, 20, 7.6, 6.8), Gc);
  p.f(E(9.2, 23.4, 4.6, 3.6, 0.15), Mz);
  // little iron horn nubs
  p.f(chain([[12.5, 15], [13, 11], [15.5, 9]], 1.7, 1.1), Hn); p.f(chain([[17.5, 14.5], [19, 11], [21.8, 9.8]], 1.7, 1.1), Hn);
  lnp(p, [[12.3, 12.6], [13.8, 12.6]], '#8c96a4'); lnp(p, [[17.9, 12.4], [19.4, 12.3]], '#8c96a4');
  // a red collar with a big brass bell
  p.f(chain([[15.5, 26.5], [19.5, 29], [24.5, 28.5]], 1.3, 1.3), Col);
  p.f(Pg([[15.5, 30], [20.5, 30], [22, 36.5], [14, 36.5]]), Brs, { k: 1.4 });
  p.f(E(18, 30.5, 2.6, 1.4), Brs); p.f(E(18, 37, 4.6, 1.3), '#b88a24'); p.dot(18, 38, '#5a4420', 0);
  p.dot(16.2, 32.5, '#fff3c0');
  // face
  p.eye(12.3, 19.3, { w: 3.6, h: 4.6, iris: '#3a4a6a' }); p.eye(18, 19.3, { w: 3.4, h: 4.6, iris: '#3a4a6a', flip: true });
  p.dot(6.3, 22.2, '#5a5060'); p.dot(8.2, 22.4, '#5a5060');
  p.mouth(9.5, 25.6, 'smile'); p.blush(7.8, 22.8); p.blush(20.5, 22.5);
} };
ART.bellwether = { n: 'Bellwether', draw(p) {
  const Wl = '#b2bac6', Wk = '#828c9a', Fc = '#4a5262', Hr = '#6a7482', Hr2 = '#68727f';
  // far legs
  for (const [a, b] of [[[31, 35], [31.5, 44]], [[39, 34], [40.5, 43.5]]]) p.f(K(...a, ...b, 2.8, 2.5), Fc);
  for (const x of [31.5, 40.5]) p.f(E(x, 44.6, 3, 1.6), Hf, { flat: true });
  // a heavy coat of wiry iron wool, in tufts
  const wool = U(E(30, 28, 13.5, 9.5), E(21, 25, 6, 6), E(26, 20.5, 5.5, 4.6), E(33, 20, 5.5, 4.6), E(40, 23, 5, 5), E(43, 30, 4.4, 5), E(38, 36.5, 6, 4), E(28, 37.5, 6, 3.8), E(20, 34, 5, 4.6));
  p.f(wool, Wl, { k: 2 });
  for (const [x, y] of [[26, 22], [33, 21.5], [39.5, 25], [42, 31], [30, 28], [36, 30], [24, 30], [29, 35], [37, 35.5]]) { lnp(p, [[x - 1.5, y + 0.5], [x, y - 0.6], [x + 1.5, y + 0.5]], Wk); }
  for (const [x, y] of [[24.5, 19.5], [31.5, 18.5], [21, 22.5]]) p.dot(x, y, '#d2d8e2', 0);
  // near legs
  for (const [a, b] of [[[23, 37], [22.5, 45]], [[34.5, 38], [34, 45]]]) p.f(K(...a, ...b, 3, 2.7), Fc);
  for (const x of [22.5, 34]) p.f(E(x, 45.4, 3.4, 1.7), Hf, { flat: true });
  // head: a long slate face
  p.f(E(11.5, 21.5, 6.2, 7.2, 0.25), '#7a8496', { k: 1.6 });
  p.f(E(7, 26.4, 4.2, 3.3, 0.25), '#929cae');
  // the great curled iron horns, behind the eyes
  const HC = [19.5, 17.5], curl = ringF(HC[0], HC[1], 6.8, 6.4, 0, 3.2);
  p.f(curl, Hr2, { k: 1.4, lc: '#2a303c' });
  p.f(chain([[13, 15.5], [14, 11.6], [17.5, 10.8]], 2.4, 2.8), Hr2, { k: 1.2, lc: '#2a303c' });
  p.f(chain([[20.5, 24], [17.2, 25.2], [15.4, 23.4]], 2.2, 1.3), Hr2, { k: 1.2, lc: '#2a303c' });
  for (let t = -2.8; t < 2.6; t += 0.55) { const [x, y] = onRing(HC[0], HC[1], 4.1, 3.7, 0, t), [x2, y2] = onRing(HC[0], HC[1], 6.4, 6, 0, t); lnp(p, [[x, y], [x2, y2]], '#8e98a6'); }
  p.f(E(HC[0], HC[1], 3.3, 3), '#4a5262', { k: 1 });
  // a big brass bell on a heavy collar
  p.f(chain([[11, 29], [16, 31.5], [21, 31]], 1.6, 1.6), Col);
  p.f(Pg([[11.5, 32.5], [18, 32.5], [20, 41], [9.5, 41]]), Brs, { k: 1.6 });
  p.f(E(14.8, 33, 3.4, 1.8), Brs); p.f(E(14.8, 41.5, 5.6, 1.5), '#b88a24'); p.dot(14.8, 42.8, '#5a4420', 1);
  lnp(p, [[11, 37.5], [18.8, 37.5]], '#a8801e'); p.dot(12.6, 35, '#fff3c0');
  // a calm, steady face
  p.eye(8.8, 20.6, { w: 3.6, h: 4.4, iris: '#d8a83a', lid: '#465062', lidAmt: 0.3 }); p.eye(13.8, 20.6, { w: 3.2, h: 4.4, iris: '#d8a83a', lid: '#465062', lidAmt: 0.3, flip: true });
  lnp(p, [[6.8, 17.4], [10.4, 17.9]], '#2a303c'); lnp(p, [[12.3, 17.9], [15.4, 17.4]], '#2a303c');
  p.dot(3.8, 25.8, '#2a2a36'); p.dot(5.8, 26.4, '#2a2a36'); p.mouth(7, 28.6, 'smile');
} };

/* ===== LEAF: Conecub -> Conifur ===== */
const Br = '#8c5a34', Brk = '#6a4026', Sc = '#b07840', Sck = '#704626', Sct = '#d8a462', Cr = '#ecd2a2', Nd = '#3e8a40', Nd2 = '#66c050';
function scales(p, clip, cols, rows, x0, y0, dx, dy, sz = 1) {
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = x0 + i * dx + (j % 2) * dx / 2, y = y0 + j * dy; if (!clip(x, y)) continue;
    p.f(Ix(clip, Pg([[x - 2.6 * sz, y - 1], [x, y - 2.4 * sz], [x + 2.6 * sz, y - 1], [x, y + 2.6 * sz]])), Sc, { k: 0.8, lc: Sck });
    p.dot(x, y + 1.2 * sz, Sct, 0);
  }
}
ART.conecub = { n: 'Conecub', draw(p) {
  // a round little body covered in pinecone scales, sitting up
  const body = E(27, 33, 10.5, 9.5);
  p.f(E(34.5, 41.5, 4.4, 2.8), Br); // far foot
  p.f(body, Sc, { k: 1.6, lc: Sck });
  scales(p, body, 7, 7, 18, 25, 3.6, 3, 1);
  p.f(E(24, 35, 4.6, 5.2), Cr); // belly
  // near foot and paws
  p.f(E(21.5, 42.5, 4.8, 3), Br); for (const x of [18.6, 20.8, 23]) p.dot(x, 44.2, Brk, 0);
  p.f(E(17.5, 33.5, 3, 3.6, 0.3), Br); p.f(E(29.5, 34.5, 2.8, 3.3, -0.3), Br);
  // round ears
  p.f(E(9.8, 11.5, 3.4, 3.2), Br); p.f(E(9.8, 11.8, 1.8, 1.6), '#d8a07a', { flat: true, line: false });
  p.f(E(23.5, 10.5, 3.4, 3.2), Br); p.f(E(23.5, 10.8, 1.8, 1.6), '#d8a07a', { flat: true, line: false });
  // head and muzzle
  p.f(E(16.5, 19, 9, 8), Br, { k: 1.8 });
  p.f(E(12.8, 23, 4.8, 3.5), Cr);
  // a tuft of pine needles on top
  for (const [a, b, c] of [[[14, 12], [11.5, 4.5], Nd], [[16, 11.5], [16, 3], Nd2], [[18, 12], [21, 4.5], Nd], [[15, 12], [13.5, 5.5], Nd2], [[17, 12], [18.8, 5], Nd2]]) p.f(K(...a, ...b, 1.1, 0.5), c, { flat: true });
  p.f(E(16, 12, 3.4, 1.5), Nd, { flat: true });
  // face
  p.eye(12.5, 18.5, { w: 3.8, h: 4.8, iris: '#4a2a1a' }); p.eye(19.5, 18.5, { w: 3.6, h: 4.8, iris: '#4a2a1a', flip: true });
  p.f(E(10.5, 21.8, 1.8, 1.2), '#3a2418', { flat: true });
  p.mouth(11.5, 25, 'w'); p.blush(8, 22.5); p.blush(22.5, 22.5);
} };
ART.conifur = { n: 'Conifur', draw(p) {
  const Fr = '#7a4c2c', Frk = '#58341e', Pn = '#2f7a3a', Pn2 = '#4a9e48';
  // far legs
  for (const [a, b] of [[[29, 35], [28.5, 43.5]], [[40, 34], [41, 43]]]) p.f(K(...a, ...b, 3.2, 3), Frk);
  // little pine trees grow all along its back
  const tree = (x, y, h, w) => { for (let i = 0; i < 3; i++) { const yy = y - i * h / 3.4, ww = w * (1 - i * 0.26); p.f(Pg([[x - ww, yy], [x, yy - h / 2.1], [x + ww, yy]]), i % 2 ? Pn2 : Pn, { k: 1.1 }); } p.f(Rc(x - 0.8, y - 0.5, 1.6, 2.4), Frk, { flat: true }); };
  tree(40, 22, 12, 4.6); tree(25, 19.5, 15, 5.6); tree(33, 18, 18, 6.2);
  // a big, heavy body
  p.f(U(E(31, 30, 14, 9.5), E(22, 26, 8, 8)), Fr, { k: 2 });
  // pinecone armour on the shoulders
  const sh = Ix(U(E(31, 30, 14, 9.5), E(22, 26, 8, 8)), E(22.5, 28.5, 7.5, 8));
  scales(p, sh, 5, 5, 15.5, 22, 3.6, 3, 1.05);
  // near legs and claws
  for (const [a, b] of [[[21, 33], [19.5, 44]], [[34, 36], [34, 44.5]]]) p.f(K(...a, ...b, 3.6, 3.2), Fr, { k: 1.6 });
  for (const x of [19.5, 34]) { p.f(E(x, 44.6, 4, 1.8), Fr); for (const d of [-2, 0, 2]) p.dot(x - 0.5 + d, 46, '#e8dcc8', 0); }
  // head, ears and muzzle
  p.f(E(10, 17.6, 2.8, 2.6), Fr); p.f(E(18.5, 16.8, 2.8, 2.6), Fr); p.f(E(18.5, 17, 1.4, 1.3), '#c8906a', { flat: true, line: false });
  p.f(E(13.5, 24.5, 8, 7), Fr, { k: 1.8 });
  p.f(E(8.5, 28, 4.8, 3.5, 0.15), Cr);
  // a ruff of needles around its neck
  for (const [a, b] of [[[17, 30], [14.5, 34]], [[19.5, 30.5], [18.5, 35]], [[22, 30.5], [22.5, 35.5]], [[15, 29], [11.5, 32]]]) p.f(K(...a, ...b, 1.3, 0.5), Pn2, { flat: true });
  // face
  p.eye(9.8, 23.4, { w: 3.4, h: 4.2, iris: '#3a2214', lid: '#58341e', lidAmt: 0.25 }); p.eye(15.8, 23.4, { w: 3.2, h: 4.2, iris: '#3a2214', lid: '#58341e', lidAmt: 0.25, flip: true });
  lnp(p, [[8, 20.6], [11.5, 21]], Frk); lnp(p, [[14.2, 21], [17.4, 20.6]], Frk);
  p.f(E(5.3, 26.8, 1.9, 1.3), '#2a1a12', { flat: true }); p.mouth(7.8, 30, 'smile');
} };

/* ===== SWARM: Wickfly -> Lampyra ===== */
const Ink = '#2e2a42', Ink2 = '#463f62', Prn = '#e06038', Glw = '#f0ec6a', Glw2 = '#fffbd0', Wng = '#cfe6f6';
const halo = (p, cx, cy, r, n, seed) => { for (let i = 0; i < n; i++) { const a = seed + i * 2.4, d = r * (0.85 + 0.3 * ((i * 37) % 7) / 7); p.dot(cx + Math.cos(a) * d, cy + Math.sin(a) * d, i % 2 ? '#fff8b0' : '#e8f080', 0); } };
ART.wickfly = { n: 'Wickfly', draw(p) {
  halo(p, 37, 30, 10, 7, 0.4);
  // a see-through wing buzzing up behind
  p.f(E(28.5, 14.5, 7, 3.6, -0.6), Wng, { k: 1, lc: '#8ab0d0' }); lnp(p, [[24.5, 19], [31, 11]], '#9ec2de');
  // legs
  for (const pts of [[[21, 28], [18, 33], [19, 37]], [[25, 29], [24, 35], [26.5, 38]], [[29, 29], [31, 34], [34, 36]]]) p.f(chain(pts, 0.8, 0.7), Ink);
  // the glowing tail lantern
  p.f(E(36.5, 29, 7, 6, -0.35), Glw, { k: 1.6, lc: '#b8a830' });
  p.f(E(37.2, 29.3, 4, 3.2, -0.35), Glw2, { flat: true, line: false });
  for (const dx of [-3, 0.5]) lnp(p, [[33 + dx, 25.5], [31.5 + dx, 33]], '#c8c040');
  // wing cases
  p.f(E(27, 24, 8.5, 5.8, -0.25), Ink, { k: 1.6 }); lnp(p, [[20, 24.5], [34.5, 21.5]], '#6a6090');
  p.f(Ix(E(27, 24, 8.5, 5.8, -0.25), Df(E(27, 24, 8.5, 5.8, -0.25), E(27.2, 24.6, 7.4, 4.8, -0.25))), '#f2c443', { flat: true, line: false });
  // a red shield over the head
  p.f(E(19.5, 21, 5.5, 4.6, -0.2), Prn, { k: 1.4 });
  // head, big eyes
  p.f(E(14, 24.5, 6, 5.6), Ink2, { k: 1.4 });
  p.eye(11.4, 23.6, { w: 4.4, h: 5.4, iris: '#5a7ad0' }); p.eye(16.6, 23.8, { w: 3.8, h: 5, iris: '#5a7ad0', flip: true });
  p.mouth(13.5, 28.2, 'smile', { c: '#120e1c' }); p.blush(9.5, 27, '#e87a9a');
  // antennae, one with a little wick-flame at its tip
  p.f(chain([[13, 19.5], [11, 14], [7, 11.5], [6, 9.5]], 0.8, 0.6), Ink);
  p.f(chain([[16.5, 19.5], [17.5, 14], [21, 10.5]], 0.8, 0.6), Ink);
  p.f(Pg([[4.3, 9], [5.8, 3.6], [7.7, 9]]), '#ffa23a', { k: 0.8, lc: '#c8501a' }); p.f(E(6, 7.8, 0.9, 1.4), '#fff2a0', { flat: true, line: false });
} };
ART.lampyra = { n: 'Lampyra', draw(p) {
  halo(p, 35, 32, 13, 11, 1.1);
  // two pairs of long glassy wings
  for (const [cx, cy, rx, ry, r] of [[31, 11, 11.5, 4.2, -0.78], [38.5, 15, 10, 3.6, -0.32]]) {
    p.f(E(cx, cy, rx, ry, r), Wng, { k: 1, lc: '#7aa8cc' });
    const [ax, ay] = [cx - Math.cos(r) * rx * 0.9, cy - Math.sin(r) * rx * 0.9], [bx, by] = [cx + Math.cos(r) * rx * 0.85, cy + Math.sin(r) * rx * 0.85];
    lnp(p, [[ax, ay], [bx, by]], '#a8cce4'); p.dot(bx - Math.cos(r) * 2, by - Math.sin(r) * 2, '#ffffff', 0);
  }
  // legs
  for (const pts of [[[19, 28], [15.5, 33], [16.5, 37.5]], [[23, 29], [22, 35], [24, 39.5]]]) p.f(chain(pts, 0.85, 0.7), Ink);
  // its tail is a paper lantern, ribbed and glowing
  const lan = E(34.5, 32, 8.5, 9.5, -0.3);
  p.f(lan, Glw, { k: 2, lc: '#b8a030' });
  p.f(E(35.2, 32.6, 5, 6, -0.3), Glw2, { flat: true, line: false });
  for (const t of [-0.55, -0.15, 0.25, 0.65]) { const pts = []; for (let k = -1; k <= 1.001; k += 0.25) pts.push([34.5 + t * 8.5 * Math.cos(-0.3) - k * 9.2 * Math.sin(-0.3) * 0.85 * Math.sqrt(1 - t * t), 32 + t * 8.5 * Math.sin(-0.3) + k * 9.2 * Math.cos(-0.3) * Math.sqrt(1 - t * t)]); lnp(p, pts, '#d0b438'); }
  p.f(E(31.8, 23, 4, 1.8, -0.3), '#c8483a', { k: 0.8 }); p.f(E(37.5, 41.3, 3.4, 1.6, -0.3), '#c8483a', { k: 0.8 });
  p.f(chain([[37.8, 42.5], [38.5, 45], [37.5, 47]], 0.9, 0.6), '#e8603a', { flat: true });
  // slender body
  p.f(E(24, 24, 6.5, 4.4, -0.35), Ink, { k: 1.4 }); lnp(p, [[19, 25.5], [29.5, 21.5]], '#6a6090');
  p.f(E(19, 21.5, 4.8, 4, -0.2), Prn, { k: 1.3 });
  // head and eyes
  p.f(E(13.5, 24, 5.8, 5.4), Ink2, { k: 1.4 });
  p.eye(11, 23.2, { w: 4, h: 5, iris: '#5a7ad0' }); p.eye(15.8, 23.4, { w: 3.4, h: 4.6, iris: '#5a7ad0', flip: true });
  p.mouth(12.8, 27.6, 'smile', { c: '#120e1c' });
  // feathery antennae, like a crown
  for (const [pts, s] of [[[[12, 19.5], [8, 13], [4.5, 11]], -1], [[[15.5, 19], [16, 12], [19.5, 7.5]], 1]]) {
    p.f(chain(pts, 0.8, 0.6), Ink);
    for (let i = 0; i < 4; i++) { const t = 0.3 + i * 0.22, [a, b] = pts[1], [c, d] = pts[2], x = a + (c - a) * t, y = b + (d - b) * t; lnp(p, [[x, y], [x - 1.6, y - 1.8 * s * s - 0.4]], '#8a7ab8'); }
    const [ex, ey] = pts[2]; p.f(E(ex, ey, 1.4, 1.4), Glw, { flat: true });
  }
} };

/* ===== DRAGON: Craglet -> Basalisk ===== */
const Bs = '#4c4856', Bs2 = '#625e6e', Bsk = '#34303e', Mg = '#ff8a2a', Mg2 = '#ffd05a', Am = '#ffb43a';
const crack = (p, pts) => { lnp(p, pts, Mg); };
ART.craglet = { n: 'Craglet', draw(p) {
  // tail with an ember tip, and the far legs
  p.f(chain([[36, 35], [41.5, 36], [44.5, 32], [43.5, 28]], 2.8, 1.3), Bs);
  for (const [x, y] of [[40, 34.2], [43.4, 32]]) p.f(Pg([[x - 1.3, y], [x + 0.3, y - 2.6], [x + 1.4, y + 0.2]]), Bs2, { k: 0.6 });
  p.f(E(43.3, 26.6, 1.8, 2.6), Mg, { k: 0.8, lc: '#a8401a' }); p.dot(43.3, 26.2, Mg2, 0);
  for (const [a, b] of [[[31, 36], [31.5, 42]], [[36.5, 35.5], [38, 41.5]]]) p.f(K(...a, ...b, 2.6, 2.4), Bsk);
  // little bat-like wings, ember-red
  const wb = [29.5, 25.5], tips = [[28, 11], [34.5, 9.5], [40, 14]], ins = [[31, 16], [36.5, 15.5], [37.5, 22]];
  p.f(Pg([wb, tips[0], ins[0], tips[1], ins[1], tips[2], ins[2]]), '#c85a44', { k: 1, lc: '#4a1a1a' });
  for (const t of tips) p.f(K(...wb, ...t, 0.9, 0.5), '#6a2a24', { flat: true });
  // a chunky body of cooled basalt, spikes down the spine
  for (const [x, y] of [[23.5, 23.6], [27.5, 23], [31.5, 23.4], [35, 25]]) p.f(Pg([[x - 1.8, y + 1.6], [x, y - 2.2], [x + 1.8, y + 1.6]]), Bs2, { k: 0.7 });
  p.f(E(29, 31, 10, 7.8), Bs, { k: 1.8 });
  p.f(E(25, 34, 5.5, 4.2), '#8a8090');
  for (const y of [32, 35]) lnp(p, [[21.5, y], [28.5, y + 0.4]], '#6a6270');
  crack(p, [[30, 25.5], [32, 28], [31, 31], [34, 33]]); crack(p, [[36, 27.5], [37.5, 30.5]]);
  // near legs and claws
  for (const [a, b] of [[[23.5, 35.5], [22.5, 42.5]], [[33, 36.5], [33.5, 43]]]) p.f(K(...a, ...b, 2.9, 2.6), Bs);
  for (const x of [22.5, 33.5]) for (const d of [-1.6, 0, 1.6]) p.dot(x - 0.6 + d, 44, '#d8d0c8', 0);
  // a big head with a dragon's snout
  p.f(E(16, 21.5, 8, 7.2), Bs, { k: 1.8 });
  p.f(E(8.2, 24.2, 5.8, 3.9, 0.12), Bs2, { k: 1.2 });
  p.f(Pg([[3, 25.5], [13, 26], [12, 28.8], [5, 28]]), Bs, { k: 0.8 });
  // two stubby horns, crusted with stone
  p.f(chain([[16, 15], [17.5, 10.5], [20.5, 9]], 1.9, 0.9), '#8a8698'); p.f(chain([[20.5, 16.5], [23.5, 13.5], [26.5, 13.5]], 1.8, 0.9), '#8a8698');
  crack(p, [[14, 16], [16.5, 18], [15.5, 19.6]]); crack(p, [[22.5, 22], [23.8, 25]]);
  // face
  p.eye(12.6, 20.4, { w: 4, h: 5, iris: Am, c: '#20141c' }); p.eye(18.8, 20.4, { w: 3.6, h: 5, iris: Am, c: '#20141c', flip: true });
  p.dot(3.8, 23, '#20141c'); p.mouth(9, 26.8, 'smile'); p.dot(6.2, 26.6, '#ffffff', 0); p.blush(11.5, 25, '#ff8a6a');
} };
ART.basalisk = { n: 'Basalisk', draw(p) {
  // tail and far legs
  p.f(chain([[38, 33], [43, 36.5], [46.5, 32.5], [46, 26]], 4, 1.6), Bs);
  for (const [x, y] of [[42, 34.2], [45.6, 30.2]]) p.f(Pg([[x - 1.6, y], [x + 0.5, y - 3.2], [x + 1.6, y + 0.4]]), Bs2, { k: 0.6 });
  crack(p, [[40.5, 35.5], [43.5, 34.8], [45.4, 31.5]]);
  for (const [a, b] of [[[30.5, 36], [31, 44]], [[39, 35], [41, 43.5]]]) p.f(K(...a, ...b, 3.2, 3), Bsk);
  // tall six-sided columns of basalt rise along its back, magma glowing in the gaps
  const cols = [[22.8, 19, 3.6], [27.2, 14, 3.8], [31.7, 11, 4], [36.2, 14.5, 3.8], [40.4, 20, 3.4]];
  p.f(Pg([[20, 30], [21, 17], [42, 19], [43, 30]]), Mg, { flat: true, line: false });
  for (const [x, top, w] of cols) {
    p.f(Rc(x - w / 2, top + 1.6, w, 30 - top), Bs2, { k: 1.4, lc: '#1e1a26' });
    lnp(p, [[x + w / 6, top + 3], [x + w / 6, 26]], '#4a4656');
    p.f(Pg([[x - w / 2, top + 1.6], [x - w / 4, top], [x + w / 4, top], [x + w / 2, top + 1.6], [x + w / 4, top + 3.2], [x - w / 4, top + 3.2]]), '#a29eb0', { flat: true, lc: '#1e1a26' });
  }
  // a massive body
  p.f(E(31, 31, 13.5, 8), Bs, { k: 2 });
  crack(p, [[26, 28], [29, 31], [28, 34]]); crack(p, [[34.5, 27.5], [37, 30.5], [40.5, 31.5]]); crack(p, [[22, 31.5], [24, 34.5]]);
  // a long neck curving up to the head
  p.f(chain([[24, 30], [18.5, 24], [15, 17.5]], 6.4, 4.6), Bs, { k: 1.8 });
  for (const [x, y] of [[21.5, 22], [18.5, 17.2]]) p.f(Pg([[x - 1.2, y + 1.2], [x + 1.6, y - 2.4], [x + 2.2, y + 1]]), Bs2, { k: 0.6 });
  p.f(E(22.5, 33.5, 5.5, 4.2), '#8a8090');
  // near legs with long claws
  for (const [a, b] of [[[22.5, 34], [20.5, 44.5]], [[35, 35.5], [35, 45]]]) p.f(K(...a, ...b, 3.6, 3.2), Bs, { k: 1.6 });
  for (const x of [20.5, 35]) for (const d of [-2, 0, 2]) p.f(K(x - 0.8 + d, 45, x - 1.6 + d, 47, 0.7, 0.4), '#e0d8d0', { flat: true });
  // a dragon's head: heavy brow, long jaw, horns swept back
  p.f(chain([[14.5, 10], [19.5, 6.5], [24.5, 6]], 1.9, 0.7), '#8a8698'); p.f(chain([[16.5, 12.5], [21.5, 11], [25.5, 12.5]], 1.6, 0.6), '#8a8698');
  p.f(E(13, 14.5, 6.6, 5.4, -0.1), Bs, { k: 1.6 });
  p.f(Pg([[2.5, 15.5], [9, 12], [12, 15.5], [11, 18.5], [3, 18.5]]), Bs2, { k: 1.2 });
  p.f(Pg([[3, 18.4], [12.5, 18], [12.5, 21.6], [5, 20.6]]), Bs, { k: 0.9 });
  lnp(p, [[3.5, 18.6], [12, 18.4]], '#2a1418'); for (const x of [5, 7.5, 10]) p.dot(x, 19.2, Mg, 0);
  crack(p, [[12, 10.5], [14, 13], [13.5, 15.5]]); crack(p, [[17.5, 15.5], [19.2, 18]]);
  p.eye(10.4, 13.8, { w: 3.6, h: 3.4, iris: Mg2, c: '#20141c', look: 'angry' }); p.eye(15, 13.8, { w: 3, h: 3.4, iris: Mg2, c: '#20141c', look: 'angry', flip: true });
  p.dot(3.2, 15.4, '#20141c');
} };

const L = (...a) => a;
Object.assign(SPECIES, {
  clankit: { n: 'Clankit', t: 'iron', b: [58, 62, 74, 40], cr: 160, xp: 64, evo: [48, 'bellwether'],
    learn: L([1, 'bump'], [1, 'brace'], [5, 'rivet'], [9, 'dash'], [14, 'belltoll'], [20, 'ram'], [27, 'ironbash'], [34, 'rockslam'], [41, 'ironclad'], [47, 'anvildrop']),
    d: 'The bell on its collar rings with every hop. Mountain herders follow the sound to find lost flocks in the fog.', draw: ART.clankit.draw },
  bellwether: { n: 'Bellwether', t: 'iron', b: [92, 100, 116, 52], cr: 45, xp: 172,
    learn: L([1, 'bump'], [1, 'brace'], [5, 'rivet'], [9, 'dash'], [14, 'belltoll'], [20, 'ram'], [27, 'ironbash'], [34, 'rockslam'], [41, 'ironclad'], [47, 'anvildrop'], [48, 'hornspiral'], [56, 'quake']),
    d: 'It leads whole herds over the high passes. When its great bell tolls, every wildling on the mountain stops to listen.', draw: ART.bellwether.draw },
  conecub: { n: 'Conecub', t: 'leaf', b: [62, 60, 66, 42], cr: 160, xp: 66, evo: [48, 'conifur'],
    learn: L([1, 'bump'], [1, 'glare'], [5, 'leafflick'], [9, 'sapsip'], [14, 'rocktoss'], [20, 'vinelash'], [27, 'howl'], [34, 'pinevolley'], [41, 'rockslam'], [47, 'bloombeam']),
    d: 'It curls up into a ball that looks just like a pinecone. Hikers have tried to pick it up more than once.', draw: ART.conecub.draw },
  conifur: { n: 'Conifur', t: 'leaf', b: [104, 110, 92, 56], cr: 45, xp: 178,
    learn: L([1, 'bump'], [1, 'glare'], [5, 'leafflick'], [9, 'sapsip'], [14, 'rocktoss'], [20, 'vinelash'], [27, 'howl'], [34, 'pinevolley'], [41, 'rockslam'], [47, 'bloombeam'], [48, 'timberfall'], [55, 'quake']),
    d: 'Little pine trees take root in its fur and grow as it does. An old Conifur carries a small forest on its back.', draw: ART.conifur.draw },
  wickfly: { n: 'Wickfly', t: 'spark', t2: 'swarm', b: [46, 50, 44, 82], cr: 180, xp: 56, evo: [46, 'lampyra'],
    learn: L([1, 'nip'], [1, 'dazzle'], [5, 'peck'], [9, 'static'], [14, 'swarmrush'], [20, 'aircut'], [27, 'lanternlure'], [34, 'zapbolt'], [40, 'lightswarm']),
    d: 'On summer nights, swarms of Wickfly drift over the meadows. Children catch them in jars to light their way home.', draw: ART.wickfly.draw },
  lampyra: { n: 'Lampyra', t: 'swarm', t2: 'spark', b: [76, 92, 70, 118], cr: 60, xp: 168,
    learn: L([1, 'nip'], [1, 'dazzle'], [5, 'peck'], [9, 'static'], [14, 'swarmrush'], [20, 'aircut'], [27, 'lanternlure'], [34, 'zapbolt'], [40, 'lightswarm'], [46, 'gale'], [50, 'hivestorm'], [56, 'thunder']),
    d: 'Its tail glows like a paper lantern. Old stories say the first Lamplighters learned their craft by watching it.', draw: ART.lampyra.draw },
  craglet: { n: 'Craglet', t: 'dragon', t2: 'ember', b: [62, 80, 76, 48], cr: 20, xp: 84, evo: [50, 'basalisk'],
    learn: L([1, 'scaleswipe'], [1, 'glare'], [6, 'cinder'], [12, 'rocktoss'], [18, 'drakefang'], [26, 'rockslam'], [34, 'drakedance'], [42, 'flamelash'], [48, 'wyrmflame']),
    d: 'It hatches from eggs left in cooling lava, deep under Mount Kindle. It is found nowhere else in the valley.', draw: ART.craglet.draw },
  basalisk: { n: 'Basalisk', t: 'dragon', t2: 'ember', b: [104, 126, 120, 74], cr: 8, xp: 280,
    learn: L([1, 'scaleswipe'], [1, 'glare'], [6, 'cinder'], [12, 'rocktoss'], [18, 'drakefang'], [26, 'rockslam'], [34, 'drakedance'], [42, 'flamelash'], [48, 'wyrmflame'], [50, 'basaltcrush'], [60, 'groundswell']),
    d: 'Columns of basalt grow along its back for hundreds of years. Magma still glows between them when it is angry.', draw: ART.basalisk.draw }
});
}
DEX.push('clankit', 'bellwether', 'conecub', 'conifur', 'wickfly', 'lampyra', 'craglet', 'basalisk');

/* ================= chapter 5 tiles ================= */
// outdoors: f lava (solid, bubbling) · b a brazier (solid) · ground 'a' is ash, with dark basalt cliffs
// indoors (the Summit Hall): D an arched doorway in the back wall · j a standing brazier · U a pedestal
['f', 'b'].forEach(c => SOLID_OUT.add(c)); ['j', 'U'].forEach(c => SOLID_IN.add(c));
Object.assign(ANIM, { f: 1, j: 1 });
const VOLC = { b: '#4a4252', d: '#2e2838', l: '#685e72', k: '#141018', g: '#5c5264', gk: '#2a2232', gl: '#7a7084' };
function ashT(c, X, Y, tx, ty) {
  R(c, X, Y, 16, 16, '#3a3442');
  for (let k = 0; k < 5; k++) { const h = hash(tx, ty, 120 + k), x = X + Math.floor(h * 15), y = Y + Math.floor(hash(tx, ty, 130 + k) * 15); R(c, x, y, 1 + (k % 2), 1, k % 3 ? '#4a4454' : '#2c2834'); }
  if (hash(tx, ty, 139) < 0.12) { const x = X + 3 + Math.floor(hash(tx, ty, 140) * 10), y = Y + 3 + Math.floor(hash(tx, ty, 141) * 10); R(c, x, y, 2, 1, '#c8582a'); R(c, x, y, 1, 1, '#ffb04a'); }
}
function lavaT(c, X, Y, tx, ty, nb, f) {
  R(c, X, Y, 16, 16, '#d8461a');
  for (let r = 0; r < 4; r++) { const y = Y + 2 + r * 4, o = ((f + r + tx) % 3) * 3; R(c, X + o, y, 6, 1, '#ff7a24'); R(c, X + (o + 9) % 16, y + 1, 4, 1, '#ff9a34'); }
  const b = (f + tx * 3 + ty) % 3; R(c, X + 4 + b * 3, Y + 5 + b * 2, 2, 2, '#ffd25a'); R(c, X + 5 + b * 3, Y + 5 + b * 2, 1, 1, '#fff2b0');
  // a dark crust where the lava meets the rock
  if (!nb.u) { R(c, X, Y, 16, 3, '#3a1e1a'); R(c, X, Y + 3, 16, 1, '#a8301a'); }
  if (!nb.d) { R(c, X, Y + 14, 16, 2, '#3a1e1a'); }
  if (!nb.l) R(c, X, Y, 2, 16, '#3a1e1a'); if (!nb.r) R(c, X + 14, Y, 2, 16, '#3a1e1a');
}
function brazierT(c, X, Y) {
  const k = '#1d1626';
  R(c, X + 3, Y + 13, 10, 2, 'rgba(0,0,0,.35)');
  R(c, X + 4, Y + 8, 2, 7, k); R(c, X + 10, Y + 8, 2, 7, k); R(c, X + 7, Y + 9, 2, 6, k);
  R(c, X + 1, Y + 4, 14, 6, k); R(c, X + 2, Y + 5, 12, 4, '#6a5a6a'); R(c, X + 2, Y + 5, 12, 1, '#9a8a9a'); R(c, X + 3, Y + 8, 10, 1, '#4a3e4a');
  R(c, X + 3, Y + 4, 10, 1, '#2a2028');
}
// a flame drawn over a brazier (or any lit bowl); n is its size, f the frame
function flameAt(c, X, Y, f, n = 1) {
  const w = Math.round(6 * n), h = Math.round(9 * n), sway = [0, 1, 0, -1][f % 4];
  R(c, X + 8 - w / 2, Y - h + 6, w, h, '#e8501a');
  R(c, X + 8 - w / 2 + 1 + sway, Y - h + 3, w - 2, 3, '#e8501a');
  R(c, X + 8 - w / 2 + 1, Y - h + 7, w - 2, h - 3, '#ff9a2a');
  R(c, X + 8 - 1 + sway, Y - h + 1, 2, 3, '#ff9a2a');
  R(c, X + 8 - 1, Y - h + 9, 2, h - 6, '#ffe27a');
}
{
  const g0 = groundT;
  groundT = function (c, M, x, y, X, Y) { if (M.ground === 'a') return ashT(c, X, Y, x, y); return g0(c, M, x, y, X, Y); };
  const dt = drawTile;
  drawTile = function (c, M, ch, x, y, X, Y, f = 0) {
    if (!M.indoor) {
      if (ch === ';' && M.ground === 'a') return ashT(c, X, Y, x, y);
      if (ch === 'f') return lavaT(c, X, Y, x, y, nbOf(M, x, y, 'f'), f);
      if (ch === 'b') { groundT(c, M, x, y, X, Y); return brazierT(c, X, Y); }
      if (ch === '^' && M.ground === 'a') {
        cliff(c, X, Y, x, y, nbOf(M, x, y, '^%0'), VOLC);
        if (hash(x, y, 150) < 0.18) { const cx = X + 3 + Math.floor(hash(x, y, 151) * 9); R(c, cx, Y + 6, 1, 3, '#c8502a'); R(c, cx + 1, Y + 8, 1, 3, '#c8502a'); R(c, cx, Y + 7, 1, 1, '#ffb04a'); }
        return;
      }
    } else {
      if (ch === 'D') { stoneT(c, X, Y, x, y); R(c, X, Y, 16, 16, '#1d1626'); R(c, X + 2, Y + 3, 12, 13, '#3a2c3a'); R(c, X + 3, Y + 1, 10, 2, '#3a2c3a'); R(c, X + 1, Y + 2, 1, 14, '#c8a86a'); R(c, X + 14, Y + 2, 1, 14, '#8a6a3a'); R(c, X + 3, Y + 4, 10, 12, '#4a3a4a'); return; }
      if (ch === 'j') { stoneT(c, X, Y, x, y); brazierT(c, X, Y + 1); flameAt(c, X, Y + 5, f, 0.9); return; }
      if (ch === 'U') { stoneT(c, X, Y, x, y); const k = '#1d1626'; R(c, X + 2, Y + 4, 12, 12, k); R(c, X + 3, Y + 5, 10, 10, '#d8d0c4'); R(c, X + 3, Y + 5, 10, 2, '#f4eee4'); R(c, X + 3, Y + 13, 10, 2, '#a89e90'); R(c, X + 1, Y + 3, 14, 2, k); R(c, X + 2, Y + 3, 12, 1, '#e8c86a'); return; }
    }
    return dt(c, M, ch, x, y, X, Y, f);
  };
}

/* ---------- the Summit Hall: a great stone hall with the First Flame burning in its tower ---------- */
{
  const b0 = building;
  building = function (c, b) {
    if (b.kind !== 'summit') return b0(c, b);
    b0(c, Object.assign({}, b, { kind: 'hall' }));
    const X = b.x * 16, Y = b.y * 16, w = b.w * 16, h = b.h * 16, k = '#2a1f2a', cx = X + w / 2, roofH = h - 34;
    // gold trim along the eaves, and banners either side of the door
    R(c, X + 1, Y + roofH - 3, w - 2, 2, '#e8c050'); R(c, X + 1, Y + roofH - 3, w - 2, 1, '#fff0a0');
    for (const bx of [cx - 50, cx + 38]) { R(c, bx, Y + roofH + 3, 12, 22, k); R(c, bx + 1, Y + roofH + 4, 10, 18, b.banner || '#e8693a'); R(c, bx + 4, Y + roofH + 9, 4, 6, '#ffd25a'); R(c, bx + 1, Y + roofH + 22, 4, 2, b.banner || '#e8693a'); R(c, bx + 7, Y + roofH + 22, 4, 2, b.banner || '#e8693a'); }
  };
}

// the Summit Hall's tower and the First Flame on top: drawn live, over the clouds, so the flame can flicker
function drawSummitTower(c, b, cx, cy) {
  const X = b.x * 16 - cx, Y = b.y * 16 - cy, w = b.w * 16, h = b.h * 16, k = '#2a1f2a', mid = X + w / 2, roofH = h - 34, f = Math.floor(G.time * 6);
  if (X > W + 40 || X + w < -40 || Y > H + 60 || Y + h < -60) return;
  { const cx = mid;
    const tw = 30, tx = cx - tw / 2, ty = Y - 30;
    R(c, tx - 1, ty, tw + 2, roofH + 30, k); R(c, tx, ty + 1, tw, roofH + 28, '#c8c0b4');
    for (let r = 0, yy = ty + 6; yy < Y + roofH; yy += 6, r++) { R(c, tx, yy, tw, 1, '#a69e92'); for (let xx = tx + 3 + (r % 2) * 5; xx < tx + tw; xx += 10) R(c, xx, yy, 1, 6, '#a69e92'); }
    R(c, tx, ty + 1, 3, roofH + 28, '#ddd6cc'); R(c, tx + tw - 3, ty + 1, 3, roofH + 28, '#a69e92');
    // a tall arched window, glowing
    R(c, cx - 6, ty + 14, 12, 20, k); R(c, cx - 5, ty + 15, 10, 18, '#ffb84a'); R(c, cx - 4, ty + 13, 8, 2, k); R(c, cx - 4, ty + 14, 8, 1, '#ffb84a'); R(c, cx - 1, ty + 15, 2, 18, '#e8803a'); R(c, cx - 5, ty + 23, 10, 1, '#e8803a'); R(c, cx - 3, ty + 16, 2, 5, '#fff0b0');
    // the cupola and the First Flame on top
    R(c, tx - 4, ty - 4, tw + 8, 6, k); R(c, tx - 3, ty - 3, tw + 6, 4, '#e8c050'); R(c, tx - 3, ty - 3, tw + 6, 1, '#fff0a0');
    R(c, cx - 9, ty - 16, 18, 13, k); R(c, cx - 8, ty - 15, 16, 12, '#8a6a3a'); R(c, cx - 6, ty - 14, 12, 10, '#ffcf5a'); R(c, cx - 4, ty - 12, 8, 7, '#fff2b0');
    R(c, cx - 10, ty - 19, 20, 4, k); R(c, cx - 9, ty - 18, 18, 2, '#e8c050');
    R(c, cx - 2, ty - 25, 4, 7, k); R(c, cx - 1, ty - 24, 2, 6, '#e8c050');
  }
  // the First Flame itself
  const fx = mid - 8, fy = Y - 30 - 10;
  flameAt(c, fx, fy, f, 0.8);
  c.fillStyle = `rgba(255,214,120,${(0.16 + Math.sin(G.time * 5) * 0.05).toFixed(2)})`; c.fillRect(mid - 14, fy - 10, 28, 24);
}

/* ---------- battle backgrounds ---------- */
function platC(x, cx, cy, rx, ry, cols) {
  for (let y = -ry - 1; y <= ry + 1; y++) for (let i = -rx - 1; i <= rx + 1; i++) {
    const d = (i * i) / (rx * rx) + (y * y) / (ry * ry);
    if (d <= 1) { x.fillStyle = d > 0.6 && y > 0 ? cols[0] : y < -ry * 0.4 && d > 0.5 ? cols[1] : lerpHex(cols[0], cols[1], 0.55); x.fillRect(cx + i, cy + y, 1, 1); }
    else if (d <= 1.25) { x.fillStyle = cols[2]; x.fillRect(cx + i, cy + y, 1, 1); }
  }
}
{
  const bg0 = battleBg;
  battleBg = function (kind) {
    if (!['summit', 'ember', 'hall5', 'light'].includes(kind)) return bg0(kind);
    if (BGC[kind]) return BGC[kind];
    const c = mk(W, H), x = c2d(c);
    let pc;
    if (kind === 'summit') {
      // dawn over a sea of clouds
      const sky = ['#3a2a6a', '#6a3a7a', '#c8587a', '#f08a5a', '#ffc070', '#ffe2a0'];
      for (let y = 0; y < 76; y++) { x.fillStyle = sky[Math.min(5, Math.floor(y / 76 * 6))]; x.fillRect(0, y, W, 1); }
      x.fillStyle = '#fff2c0'; x.beginPath(); x.arc(122, 66, 14, Math.PI, 0); x.fill(); x.fillStyle = 'rgba(255,240,190,.35)'; x.beginPath(); x.arc(122, 66, 22, Math.PI, 0); x.fill();
      for (let i = 0; i < 10; i++) { x.fillStyle = '#fff3d0'; x.fillRect(Math.floor(hash(i, 2, 31) * W), Math.floor(hash(i, 3, 31) * 26), 1, 1); }
      for (const [cy, col, a] of [[62, '#f4c8b0', 6], [70, '#fce0cc', 5]]) hills(x, cy, col, 0.09, a, cy);
      x.fillStyle = '#8a7a80'; x.fillRect(0, 76, W, H - 76);
      for (let r = 0; r < 7; r++) for (let i = 0; i < 12; i++) { x.fillStyle = (r + i) % 2 ? '#9a8a8e' : '#a8989a'; x.fillRect(i * 16 - (r % 2) * 8, 78 + r * 16, 15, 15); }
      pc = ['#b0a0a0', '#e0d0c8', '#6a5a62'];
    } else if (kind === 'ember') {
      x.fillStyle = '#1a1220'; x.fillRect(0, 0, W, 76);
      for (let i = 0; i < 14; i++) { const sx = i * 14 + Math.floor(hash(i, 1, 33) * 6), sh = 10 + Math.floor(hash(i, 2, 33) * 22); x.fillStyle = '#2a2232'; x.fillRect(sx, 0, 10, sh); x.fillRect(sx + 3, sh, 4, 4); }
      hills(x, 60, '#2e2636', 0.07, 8, 3);
      x.fillStyle = '#e8501a'; x.fillRect(0, 66, W, 8); x.fillStyle = '#ff9a2a'; for (let i = 0; i < W; i += 7) x.fillRect(i, 68 + (i % 3), 4, 1); x.fillStyle = '#3a1e1a'; x.fillRect(0, 64, W, 2); x.fillRect(0, 74, W, 2);
      x.fillStyle = 'rgba(255,120,40,.18)'; x.fillRect(0, 40, W, 26);
      x.fillStyle = '#3a3442'; x.fillRect(0, 76, W, H - 76);
      for (let i = 0; i < 90; i++) { x.fillStyle = i % 9 ? (i % 3 ? '#4a4454' : '#2c2834') : '#c8582a'; x.fillRect(Math.floor(hash(i, 4, 33) * W), 78 + Math.floor(hash(i, 5, 33) * 98), 2, 1); }
      pc = ['#4a4252', '#6a6074', '#1d1626'];
    } else {
      // inside the Summit Hall: warm stone, tall windows full of sunrise, braziers
      x.fillStyle = '#8a6e5a'; x.fillRect(0, 0, W, 76);
      for (let r = 0; r < 8; r++) for (let i = 0; i < 12; i++) { x.fillStyle = (r + i) % 2 ? '#9a7c66' : '#a4856e'; x.fillRect(i * 16 - (r % 2) * 8, r * 10, 15, 9); }
      for (const wx of [20, 76, 132]) { x.fillStyle = '#231a2b'; x.fillRect(wx - 1, 6, 26, 50); x.fillStyle = '#ffb860'; x.fillRect(wx, 8, 24, 47); x.fillStyle = '#ffe0a0'; x.fillRect(wx, 30, 24, 25); x.fillStyle = '#f08a5a'; x.fillRect(wx, 8, 24, 10); x.fillStyle = '#231a2b'; x.fillRect(wx + 11, 8, 2, 47); x.fillRect(wx, 28, 24, 2); }
      if (kind === 'light') {
        // the great lantern of the First Flame hangs over the Lightbearer's floor
        x.fillStyle = '#231a2b'; x.fillRect(86, 0, 4, 14); x.fillRect(72, 14, 32, 40); x.fillStyle = '#e8c050'; x.fillRect(73, 15, 30, 38); x.fillStyle = '#ffe27a'; x.fillRect(77, 19, 22, 30); x.fillStyle = '#fff6d0'; x.fillRect(83, 26, 10, 18); x.fillStyle = '#ff9a2a'; x.fillRect(85, 34, 6, 10);
        x.fillStyle = 'rgba(255,220,140,.22)'; x.beginPath(); x.arc(88, 34, 40, 0, 7); x.fill();
      } else for (const bx of [4, 160]) { x.fillStyle = '#231a2b'; x.fillRect(bx, 40, 12, 36); x.fillStyle = '#5a4a5a'; x.fillRect(bx + 1, 41, 10, 6); x.fillStyle = '#ff9a2a'; x.fillRect(bx + 2, 30, 8, 11); x.fillStyle = '#ffe27a'; x.fillRect(bx + 4, 34, 4, 7); }
      x.fillStyle = '#c8b8a4'; x.fillRect(0, 76, W, H - 76);
      for (let r = 0; r < 7; r++) for (let i = 0; i < 12; i++) { x.fillStyle = (r + i) % 2 ? '#bcab96' : '#d2c2ae'; x.fillRect(i * 16, 76 + r * 16, 15, 15); }
      x.fillStyle = kind === 'light' ? '#c8a048' : '#a8443a'; x.fillRect(64, 76, 48, H - 76); x.fillStyle = kind === 'light' ? '#e8c86a' : '#c85a4a'; x.fillRect(68, 76, 40, H - 76);
      pc = kind === 'light' ? ['#d8c088', '#fff0c4', '#8a6a3a'] : ['#b8a48e', '#e2d2be', '#6a5a4a'];
    }
    platC(x, 136, 66, 34, 8, pc); platC(x, 48, 132, 46, 10, pc);
    return (BGC[kind] = c);
  };
}

/* ---------- music ---------- */
Object.assign(SONGS, {
  ascent: { bpm: 112, ch: [
    { v: 0.05, s: 'D5 . F#5 . A5 . D6 . | C#6 . B5 . A5 . F#5 . | G5 . B5 . D6 . . . | C#6 . A5 . E5 . . . | D5 . F#5 . A5 . B5 . | C#6 . D6 . E6 . F#6 . | G6 . F#6 . E6 . C#6 . | D6 . . . . . - -' },
    { w: 'triangle', v: 0.15, s: 'D2 . A2 . D3 . A2 . | A1 . E2 . A2 . E2 . | G1 . D2 . G2 . D2 . | A1 . E2 . A2 . E2 . | D2 . A2 . D3 . A2 . | F#1 . C#2 . F#2 . C#2 . | G1 . D2 . A1 . E2 . | D2 . A2 . D2 . - -' },
    { w: 'sine', v: 0.025, s: 'F#6 - - - A6 - - - | E6 - - - A6 - - - | D6 - - - B6 - - - | C#6 - - - E6 - - - | F#6 - - - A6 - - - | F#6 - - - C#7 - - - | B6 - - - G6 - - - | F#6 - - - - - - -' }] },
  ember: { bpm: 84, ch: [
    { v: 0.045, s: 'E4 . . F4 . . E4 . | G4 . F4 . E4 . . - | B4 . . C5 . . B4 . | A4 . G4 . F4 . E4 . | E4 . . F4 . . G4 . | A4 . B4 . C5 . B4 . | A4 . G4 . F4 . . . | E4 . . . . . - -' },
    { w: 'triangle', v: 0.16, s: 'E2 . . . E2 . . . | E2 . . . D2 . . . | A1 . . . A1 . . . | F1 . . . F1 . . . | E2 . . . E2 . . . | A1 . . . A1 . . . | D2 . . . F1 . . . | E2 . . . B1 . . .' },
    { w: 'sine', v: 0.022, s: 'E7 - - - - - - - | - - - - B6 - - - | - - E7 - - - - - | - - - - - - F7 - | E7 - - - - - - - | - - - - C7 - - - | - - B6 - - - - - | - - - - - - - -' }] },
  summit: { bpm: 96, ch: [
    { v: 0.05, s: 'C5 . E5 . G5 . C6 . | B5 . G5 . E5 . G5 . | A5 . C6 . F6 . E6 . | D6 . . . G5 . . . | C5 . E5 . G5 . C6 . | D6 . E6 . F6 . A6 . | G6 . F6 . E6 . D6 . | C6 . . . . . - -' },
    { w: 'triangle', v: 0.15, s: 'C2 . G2 . C3 . G2 . | E2 . B2 . E3 . B2 . | F2 . C3 . F3 . C3 . | G1 . D2 . G2 . D2 . | C2 . G2 . C3 . G2 . | D2 . A2 . F2 . C3 . | G1 . D2 . G2 . B1 . | C2 . G2 . C2 . - -' },
    { w: 'sine', v: 0.025, s: 'E6 - - - G6 - - - | D6 - - - G6 - - - | C6 - - - A6 - - - | B5 - - - D6 - - - | E6 - - - G6 - - - | F6 - - - A6 - - - | D6 - - - B5 - - - | E6 - - - - - - -' }] },
  hall5: { bpm: 104, ch: [
    { v: 0.045, s: 'A4 . C5 . E5 . A5 . | G5 . E5 . C5 . E5 . | F5 . A5 . C6 . A5 . | G#5 . . . E5 . . . | A4 . C5 . E5 . A5 . | B5 . C6 . D6 . E6 . | F6 . E6 . D6 . B5 . | A5 . . . . . - -' },
    { w: 'triangle', v: 0.16, s: 'A1 . A2 . A1 . A2 . | C2 . C3 . C2 . C3 . | F1 . F2 . F1 . F2 . | E1 . E2 . E1 . E2 . | A1 . A2 . A1 . A2 . | G1 . G2 . G1 . G2 . | D2 . D3 . E2 . E3 . | A1 . A2 . E1 . E2 .' }] },
  lamp: { bpm: 176, ch: [
    { v: 0.05, s: 'D5 . A5 . D6 . C6 . | Bb5 . A5 . G5 . A5 . | F5 . A5 . D6 . F6 . | E6 . . . A5 . . . | D5 . A5 . D6 . E6 . | F6 . E6 . D6 . C6 . | Bb5 . A5 . G5 . E5 . | D5 . . . A4 . D5 .' },
    { w: 'triangle', v: 0.17, s: 'D2 D3 D2 D3 D2 D3 D2 D3 | Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 | F1 F2 F1 F2 F1 F2 F1 F2 | A1 A2 A1 A2 A1 A2 A1 A2 | D2 D3 D2 D3 D2 D3 D2 D3 | Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 | G1 G2 G1 G2 A1 A2 A1 A2 | D2 D3 D2 D3 A1 A2 A1 A2' },
    { w: 'sine', v: 0.03, s: 'A6 - - - F6 - - - | A6 - - - F6 - - - | A6 - - - F6 - - - | A6 - - - E6 - - - | A6 - - - F6 - - - | A6 - - - F6 - - - | G6 - - - E6 - - - | F6 - - - E6 - - -' }] },
  lightbearer: { bpm: 184, ch: [
    { v: 0.05, s: 'G5 Bb5 D6 G6 F6 D6 Bb5 D6 | Eb6 . D6 . C6 . Bb5 . | A5 C6 Eb6 A6 G6 Eb6 C6 Eb6 | D6 . . . F#6 . A6 . | G6 . F6 . D6 . Bb5 . | C6 . Eb6 . G6 . Bb6 . | A6 G6 F#6 Eb6 D6 C6 Bb5 A5 | G5 . . . D6 . G6 .' },
    { w: 'triangle', v: 0.17, s: 'G2 G3 G2 G3 G2 G3 G2 G3 | Eb2 Eb3 Eb2 Eb3 Eb2 Eb3 Eb2 Eb3 | C2 C3 C2 C3 C2 C3 C2 C3 | D2 D3 D2 D3 D2 D3 D2 D3 | G2 G3 G2 G3 G2 G3 G2 G3 | C2 C3 C2 C3 C2 C3 C2 C3 | D2 D3 D2 D3 D2 D3 D2 D3 | G2 G3 G2 G3 D2 D3 D2 D3' },
    { w: 'sine', v: 0.03, s: 'D6 - - - Bb5 - - - | G6 - - - Eb6 - - - | Eb6 - - - C6 - - - | F#6 - - - D6 - - - | D6 - - - Bb5 - - - | G6 - - - Eb6 - - - | F#6 - - - C6 - - - | G6 - - - D6 - - -' }] },
  fame: { bpm: 88, ch: [
    { v: 0.05, s: 'F5 . A5 . C6 . F6 . | E6 . . . C6 . . . | D6 . C6 . Bb5 . A5 . | G5 . . . . . - - | F5 . A5 . C6 . F6 . | G6 . F6 . E6 . D6 . | C6 . Bb5 . A5 . G5 . | F5 . . . . . - -' },
    { w: 'triangle', v: 0.15, s: 'F2 . C3 . F3 . C3 . | C2 . G2 . C3 . G2 . | Bb1 . F2 . Bb2 . F2 . | C2 . G2 . C3 . G2 . | F2 . C3 . F3 . C3 . | Bb1 . F2 . G2 . D3 . | C2 . G2 . C2 . E2 . | F2 . C3 . F2 . - -' },
    { w: 'sine', v: 0.028, s: 'A6 - - - C7 - - - | G6 - - - E6 - - - | F6 - - - D6 - - - | E6 - - - C6 - - - | A6 - - - C7 - - - | Bb6 - - - G6 - - - | E6 - - - C6 - - - | A6 - - - - - - -' }] }
});

/* ---------- people ---------- */
Object.assign(LOOKS, {
  willa: { h: '#9ac85a', H: '#5e8a34', c: '#5a9a48', C: '#3e7034', p: '#5a4632', sk: 'a', fit: { hat: 'sunhat_straw' } },
  corin: { h: '#f2d04a', H: '#c0a028', c: '#3a3a5e', C: '#262642', p: '#2a2a3a', sk: 'c', fit: { glasses: 'goggles_snow' } },
  garrick: { h: '#3a3a40', H: '#22222a', c: '#8494a6', C: '#5c6a7a', p: '#3a3440', sk: 'b', fit: { glasses: 'goggles_works' } },
  kestra: { h: '#2a1e30', H: '#140e1a', c: '#b0342c', C: '#7a1e1a', p: '#2a1a22', sk: 'a' },
  aldra: { h: '#f4f0e8', H: '#c8c0b0', c: '#f2d27a', C: '#c8a048', p: '#f4ecd8', sk: 'b' },
  ace: { h: '#2a3a5a', H: '#18223a', c: '#ecebf2', C: '#b4b2c8', p: '#2a2a4a', sk: 'a', fit: { hat: 'cap_black' } },
  acef: { h: '#c83a4a', H: '#8a2230', c: '#2a4a7a', C: '#1a3256', p: '#ecebf2', sk: 'c' },
  monk: { h: '#5a4a3a', H: '#3a2e24', c: '#d8783a', C: '#a8562a', p: '#7a4a2a', sk: 'b' }
});

/* ================= chapter 5 maps ================= */
// Starwatch opens to the east once the Gloam are gone
{
  const M = MAPS.starwatch; M.rows[8] = M.rows[8].slice(0, 22) + '==';
  M.warps.push({ x: 23, y: 8, to: 'crestway', tx: 1, ty: 22, dir: 'right' });
  M.npcs.push(
    { id: 'swe', look: 'guard', x: 22, y: 8, dir: 'left', cond: () => !fl('c5_call'), talk: async () => say(fl('ch4') ? "GUARD: The Crestway? Keeper Vega wanted a word with you before anyone climbs it." : "GUARD: The Crestway is closed. It climbs to Kindle Summit, and only a tamer with all eight crests may take that road.") },
    { id: 'vega5', look: 'vega', x: 20, y: 7, dir: 'down', cond: () => fl('ch4') && !fl('c5_call'), talk: () => c5Call(true) });
  M.triggers = (M.triggers || []).concat(range(17, 21).map(x => ({ x, y: 8, run: () => c5Call() })));
}
const c5a = 'Ace Tamer';
Object.assign(MAPS, {
  crestway: {
    name: 'The Crestway', music: 'ascent', border: '^', bg: 'peak', rate: 0.12, dark: 0.26, darkCol: '#1a1440', lightR: 60,
    enc: [['clankit', 24, 45, 48], ['conecub', 22, 45, 48], ['wickfly', 20, 45, 48], ['galecrest', 10, 46, 48], ['granitusk', 10, 46, 48], ['bellwether', 5, 48, 50], ['conifur', 5, 48, 50], ['lampyra', 4, 47, 49]],
    rows: paint(30, 28, '.', [
      ['^', 0, 0, 30, 2], ['^', 0, 26, 30, 2], ['^', 0, 0, 2, 22], ['^', 0, 23, 2, 3], ['^', 28, 0, 2, 28],
      ['^', 2, 17, 26, 3], ['^', 2, 7, 26, 3],
      ['_', 22, 17, 5, 1], ['.', 22, 18, 5, 2], ['_', 3, 7, 5, 1], ['.', 3, 8, 5, 2],
      ['"', 12, 21, 6, 3], ['"', 21, 22, 5, 3], ['"', 3, 23, 4, 2],
      ['"', 3, 10, 4, 3], ['"', 11, 10, 6, 2], ['"', 22, 10, 5, 3], ['"', 12, 14, 5, 2],
      ['"', 3, 3, 5, 3], ['"', 23, 2, 4, 4],
      ['=', 0, 22, 9, 1], ['=', 8, 13, 1, 10], ['=', 8, 13, 13, 1], ['=', 20, 4, 1, 10], ['=', 12, 4, 9, 1], ['=', 12, 2, 1, 3], ['0', 12, 1],
      ['T', 2, 20], ['T', 26, 20], ['T', 18, 25], ['T', 10, 25], ['T', 27, 25], ['T', 2, 15], ['T', 27, 14], ['T', 17, 15], ['T', 6, 11], ['T', 2, 5], ['T', 27, 6], ['T', 9, 2],
      ['o', 11, 20], ['o', 24, 25], ['o', 5, 14], ['o', 16, 12], ['o', 25, 4], ['o', 8, 5],
      ['l', 6, 21], ['l', 9, 16], ['l', 19, 12], ['l', 21, 6], ['l', 13, 5],
      ['*', 10, 22], ['*', 15, 16], ['*', 25, 13], ['*', 5, 6], ['*', 18, 3], ['*', 19, 24],
      ['S', 3, 21], ['S', 9, 21], ['S', 24, 6]]),
    warps: [{ x: 0, y: 22, to: 'starwatch', tx: 22, ty: 8, dir: 'left' }, { x: 12, y: 1, to: 'emberdeep', tx: 13, ty: 20, dir: 'up' }],
    signs: { '3,21': 'THE CRESTWAY|North: Emberdeep and Kindle Summit', '9,21': 'THE CREST GATE|"Show us the eight lights of the valley, and the mountain will let you climb."', '24,6': 'KINDLE LOOKOUT|On a clear morning you can see every Trial Hall in the valley from here.' },
    items: [{ x: 26, y: 24, item: 'grandtonic', n: 1, flag: 'i_cw1' }, { x: 2, y: 14, item: 'cometlantern', n: 3, flag: 'i_cw2' }, { x: 27, y: 2, item: 'leaf', n: 2, flag: 'i_cw3' }, { x: 2, y: 2, item: 'spring', n: 2, flag: 'i_cw4' }],
    blockAt: (x, y) => x === 8 && y === 19 && !fl('c5_gate'),
    draw: (c, cx, cy) => drawCrestGate(c, 8 * 16 - cx, 18 * 16 - cy),
    triggers: [{ x: 8, y: 20, run: () => crestGate() }],
    lit: () => true,
    npcs: [
      { id: 'bryn', look: 'hiker', x: 15, y: 24, dir: 'up', tamer: { name: 'Hiker Bryn', team: [['clankit', 48], ['granitusk', 49], ['solistoise', 50]], sight: 2, flag: 't_bryn', intro: "BRYN: Climbing in the dark? Me too! Let's warm up with a battle!", lose: "BRYN: I think I'll just sit on this rock for a while.", after: "BRYN: Clankits ring their bells to find each other in the fog. Follow the jingling and you'll find a whole herd." } },
      { id: 'rook', look: 'ace', x: 14, y: 12, dir: 'down', tamer: { name: c5a + ' Rook', team: [['bellwether', 50], ['skyray', 50], ['stormstoat', 51]], sight: 1, flag: 't_rook', intro: "ROOK: Eight crests, huh? So do I. Only one of us is making it to the top!", lose: "ROOK: ...Looks like it's you.", after: "ROOK: The Lamplighters fight one after another, and there's no inn between them. Pack plenty of tonics." } },
      { id: 'mira', look: 'acef', x: 21, y: 11, dir: 'left', tamer: { name: c5a + ' Mira', team: [['lampyra', 50], ['nacrelle', 50], ['solarisk', 51]], sight: 1, flag: 't_mira', intro: "MIRA: I've been training on this mountain for a year. Show me what eight crests look like!", lose: "MIRA: One more year, then.", after: "MIRA: Lampyra glow brightest just before dawn. That's when the Lightbearer's old partner was born, they say." } },
      { id: 'asha', look: 'monk', x: 16, y: 3, dir: 'down', tamer: { name: 'Pilgrim Asha', team: [['conifur', 50], ['astrelle', 51]], sight: 1, flag: 't_asha', intro: "ASHA: Every pilgrim who climbs to the First Flame must face me. It's tradition. Mine, specifically.", lose: "ASHA: The Flame burns bright in you.", after: "ASHA: The cave ahead is the old fire-road. The door at its end opens only for those who light the way." } }]
  },
  emberdeep: {
    name: 'Emberdeep', music: 'ember', border: '^', ground: 'a', bg: 'ember', rate: 0.07, encOn: ';', dark: 0.86, darkCol: '#100810', lightR: 50,
    enc: [['kilnhorn', 20, 48, 50], ['granitusk', 16, 48, 50], ['wickfly', 14, 47, 49], ['excavole', 12, 48, 50], ['solarisk', 10, 49, 51], ['anvilord', 8, 49, 51], ['lampyra', 6, 49, 50], ['craglet', 4, 46, 49]],
    rows: paint(26, 22, ';', [
      ['^', 0, 0, 26, 2], ['^', 0, 21, 26, 1], ['^', 0, 0, 1, 22], ['^', 25, 0, 1, 22], ['0', 13, 1], [';', 13, 21],
      ['f', 1, 10, 24, 2], [';', 6, 10, 1, 2], [';', 19, 10, 1, 2],
      ['^', 4, 2, 2, 4], ['^', 1, 6, 2, 1], ['^', 20, 2, 2, 4], ['^', 23, 6, 2, 1],
      ['f', 9, 2, 3, 4], ['f', 15, 2, 3, 4], ['^', 12, 2], ['^', 14, 2],
      ['^', 7, 7, 3, 2], ['^', 16, 7, 3, 2], ['f', 2, 8, 2, 1], ['f', 22, 8, 2, 1],
      ['^', 4, 15, 2, 5], ['^', 1, 14, 2, 1], ['^', 20, 15, 2, 5], ['^', 23, 14, 2, 1],
      ['^', 8, 13, 3, 3], ['^', 15, 13, 3, 3], ['f', 10, 17, 2, 2], ['f', 15, 18, 2, 2], ['f', 7, 19, 2, 1],
      ['b', 2, 3], ['b', 23, 3], ['b', 2, 16], ['b', 23, 16]]),
    warps: [{ x: 13, y: 21, to: 'crestway', tx: 12, ty: 2, dir: 'down' }, { x: 13, y: 1, to: 'kindle', tx: 11, ty: 17, dir: 'down' }],
    items: [{ x: 1, y: 2, item: 'cometlantern', n: 2, flag: 'i_ed1' }, { x: 24, y: 7, item: 'grandtonic', n: 1, flag: 'i_ed2' }, { x: 1, y: 13, item: 'leaf', n: 2, flag: 'i_ed3' }, { x: 24, y: 20, item: 'starlantern', n: 3, flag: 'i_ed4' }],
    use: { '2,3': () => brazier(1), '23,3': () => brazier(3), '2,16': () => brazier(2), '23,16': () => brazier(0), '13,2': () => emberDoor() },
    blockAt: (x, y) => x === 13 && y === 2 && !fl('c5_door'),
    draw: (c, cx, cy) => drawEmberdeep(c, cx, cy),
    glows: () => emberGlows(),
    enter: () => emberEnter(),
    npcs: [
      { id: 'fkeep', look: 'monk', x: 11, y: 19, dir: 'right', talk: () => talkFirekeeper() },
      { id: 'oswin', look: 'explorer', x: 6, y: 13, dir: 'down', tamer: { name: 'Explorer Oswin', team: [['excavole', 50], ['kilnhorn', 51], ['anvilord', 51]], sight: 2, flag: 't_oswin', intro: "OSWIN: Careful, the floor's hot! Not as hot as this battle, though!", lose: "OSWIN: I need to cool off.", after: "OSWIN: I swear I saw a little dragon made of rock down here. It ran off into the lava. It was smiling!" } },
      { id: 'nico', look: 'ace', x: 19, y: 8, dir: 'down', tamer: { name: c5a + ' Nico', team: [['lampyra', 51], ['conifur', 51], ['bellwether', 52]], sight: 1, flag: 't_nico', intro: "NICO: You figured out the braziers? Then you've earned a battle with me!", lose: "NICO: Brilliant. Absolutely brilliant.", after: "NICO: The four parts of a lantern: wick, glow, frame and flame. The Lamplighters each guard one." } }]
  },
  kindle: {
    name: 'Kindle Summit', music: 'summit', border: '%', bg: 'summit', tint: 'rgba(255,150,90,.08)',
    rows: paint(24, 20, ';', [
      ['%', 0, 0, 24, 1], ['%', 0, 19, 24, 1], ['%', 0, 0, 1, 20], ['%', 23, 0, 1, 20],
      ['^', 1, 1, 2, 2], ['^', 21, 1, 2, 2], ['^', 1, 17, 2, 2], ['^', 21, 17, 2, 2],
      ['.', 2, 9, 5, 2], ['.', 17, 9, 5, 2], ['.', 3, 17, 6, 2], ['.', 15, 17, 6, 2],
      ['F', 8, 9, 8, 3], ['=', 9, 12, 6, 1], ['=', 9, 12, 1, 6], ['=', 14, 12, 1, 6], ['=', 9, 17, 6, 1],
      ['^', 10, 15, 4, 2], ['0', 11, 16],
      ['=', 4, 16, 6, 1], ['=', 14, 15, 6, 1],
      ['l', 7, 9], ['l', 16, 9], ['l', 7, 12], ['l', 16, 12],
      ['*', 3, 9], ['*', 5, 10], ['*', 18, 10], ['*', 20, 9], ['*', 6, 18], ['*', 17, 18], [',', 2, 4], [',', 20, 5], [',', 3, 7], [',', 19, 7],
      ['S', 8, 13], ['o', 2, 6], ['o', 21, 4]], [
      { x: 7, y: 2, w: 10, h: 7 }, { x: 2, y: 11, w: 6, h: 5 }, { x: 16, y: 11, w: 5, h: 4 }]),
    buildings: [
      { x: 7, y: 2, w: 10, h: 7, kind: 'summit', label: 'SUMMIT', roof: '#8a3a3a', banner: '#e8a03a', door: [11, 8], to: ['sum_lobby', 5, 8] },
      { x: 2, y: 11, w: 6, h: 5, kind: 'inn', roof: '#c8683a', door: [4, 15], to: ['kindle_inn', 5, 7] },
      { x: 16, y: 11, w: 5, h: 4, kind: 'shop', roof: '#4a86d0', door: [18, 14], to: ['kindle_shop', 4, 7] }],
    warps: [{ x: 11, y: 16, to: 'emberdeep', tx: 13, ty: 2, dir: 'down' }],
    signs: { '8,13': 'KINDLE SUMMIT|Where the First Flame was lit.|North: the Summit Hall' },
    enter: () => kindleEnter(),
    draw: (c, cx, cy) => drawSummitTower(c, MAPS.kindle.buildings[0], cx, cy),
    lit: () => true,
    triggers: range(9, 14).map(x => ({ x, y: 12, run: () => junoFinal() })),
    npcs: [
      { id: 'juno', look: 'juno', x: 11, y: 9, dir: 'down', cond: () => !fl('c5_juno'), talk: () => junoFinal(true) },
      { id: 'juno2', look: 'juno', x: 14, y: 10, dir: 'left', cond: () => fl('c5_juno') && !fl('ch5'), talk: async () => say("JUNO: Go on, {P}. The Summit Hall's waiting. I'll be cheering so loud they'll hear me in Hollowbrook!") },
      { id: 'juno3', look: 'juno', x: 14, y: 10, dir: 'left', cond: () => fl('ch5') && !fl('j5done'), talk: () => junoEnd() },
      { id: 'kmonk', look: 'monk', x: 4, y: 9, dir: 'right', wander: true, talk: async () => say("Long ago, a Lumidrake breathed on a little wick right here, and the very first lantern was lit.|The Summit Hall was built around that spot. The First Flame has burned in its tower ever since.") },
      { id: 'kkid', look: 'kid2', x: 19, y: 9, dir: 'left', wander: true, talk: async () => say(fl('ch5') ? "You're the new Lightbearer?! Can I have your autograph? Write it on my hat!" : "I climbed all the way up here to watch the Summit Trial! My legs are jelly.") },
      { id: 'khike', look: 'hiker', x: 18, y: 17, dir: 'up', talk: async () => say("Look at that sunrise. Every morning, the sun comes up right behind the Summit Hall.|They say the Lightbearer watches it every single day.") }]
  },
  kindle_inn: innOf('Kindle Summit', 'kindle', 4, 15, [
    { id: 'ivy5', look: 'ivy', x: 8, y: 4, dir: 'left', cond: () => fl('c5_kindle'), talk: () => talkIvy5() }],
    'Guest book: "Climbed the Crestway in the dark. Saw the sunrise from the top. Cried a little. Worth it."'),
  kindle_shop: shopOf('Kindle Summit', 'kindle', 18, 14, [{ id: 'cust', look: 'ace', x: 7, y: 3, dir: 'left', wander: true, talk: async () => say("Grand Tonics, Spirit Leaves... I'm buying all of it. The Lamplighters don't let you rest between battles!") }])
});
TOWNS.push({ id: 'kindle', n: 'Kindle Summit', at: ['kindle', 4, 16], ok: () => fl('v_kindle') });

/* ---------- the Summit Hall: a lobby, four Lamplighters, the Lightbearer, and the Hall of First Light ---------- */
const ROOMS = [
  { id: 'sum_wick', flag: 'sh_wick', banner: '#4fae46', who: 'willa' },
  { id: 'sum_glow', flag: 'sh_glow', banner: '#e2b21f', who: 'corin' },
  { id: 'sum_frame', flag: 'sh_frame', banner: '#8494a6', who: 'garrick' },
  { id: 'sum_flame', flag: 'sh_flame', banner: '#c8302a', who: 'kestra' }];
const roomRows = (pillar = 'X') => ['WWWWWWWWWWWW', 'VnVVVDDVVVnV', 'xxXxxrrxxXxx', 'xjxxxrrxxxjx', 'xxxxxrrxxxxx', `xx${pillar}xxrrxx${pillar}xx`, 'xjxxxrrxxxjx', 'xxxxxrrxxxxx', `xx${pillar}xxrrxx${pillar}xx`, 'xxxxxrrxxxxx'];
const doorTo = (to, tx = 5) => [{ x: 5, y: 1, to, tx, ty: 8, dir: 'up' }, { x: 6, y: 1, to, tx: tx + 1, ty: 8, dir: 'up' }];
MAPS.sum_lobby = {
  name: 'Summit Hall', indoor: true, wall: 'stone', floor: 'x', music: 'hall5', bg: 'hall5', banner: '#e8a03a',
  rows: ['WWWWWWWWWWWW', 'VnVVVDDVVVnV', 'xxxxxrrxxxxx', 'xjxxxrrxxxjx', 'xxxxxrrxxxxx', 'xCCCxrrxxxxx', 'xxxxxrrxxxxx', 'xjxxxrrxxxjx', 'xxxxxrrxxxxx', 'xxxxxmmxxxxx'],
  exit: { to: 'kindle', x: 11, y: 9, dir: 'down' },
  warps: doorTo('sum_wick'),
  blockAt: (x, y) => y === 1 && !fl('sh_go'),
  draw: (c, cx, cy) => drawSealed(c, cx, cy, !fl('sh_go'), '#e8a03a'),
  triggers: [{ x: 5, y: 2, run: () => lobbyGate() }, { x: 6, y: 2, run: () => lobbyGate() }],
  enter: () => lobbyEnter(),
  signs: { '1,1': 'A banner of gold: the First Flame, burning in a lantern.', '10,1': 'A banner of gold: the First Flame, burning in a lantern.' },
  npcs: [{ id: 'attend', look: 'monk', x: 2, y: 4, dir: 'down', talk: () => talkAttendant() }]
};
ROOMS.forEach((r, i) => {
  const next = ROOMS[i + 1] ? ROOMS[i + 1].id : 'sum_light';
  MAPS[r.id] = {
    name: 'Summit Hall', indoor: true, wall: 'stone', floor: 'x', music: 'hall5', bg: 'hall5', banner: r.banner,
    rows: roomRows(), exit: { to: 'kindle', x: 11, y: 9, dir: 'down' },
    warps: doorTo(next),
    blockAt: (x, y) => y === 1 && !fl(r.flag),
    draw: (c, cx, cy) => drawSealed(c, cx, cy, !fl(r.flag), r.banner),
    triggers: range(1, 10).map(x => ({ x, y: 5, run: () => lamplighter(i) })),
    enter: () => roomEnter(i),
    npcs: [{ id: r.who, look: r.who, x: 5, y: 3, dir: 'down', talk: () => lamplighter(i, true) }]
  };
});
MAPS.sum_light = {
  name: 'Summit Hall', indoor: true, wall: 'stone', floor: 'x', music: 'hall5', bg: 'light', banner: '#f2d27a',
  rows: ['WWWWWWWWWWWW', 'VnVVVDDVVVnV', 'xjxxxrrxxxjx', 'xxXxxrrxxXxx', 'xxxxxrrxxxxx', 'xjxxxrrxxxjx', 'xxXxxrrxxXxx', 'xxxxxrrxxxxx', 'xjxxxrrxxxjx', 'xxXxxrrxxXxx', 'xxxxxrrxxxxx', 'xxxxxrrxxxxx'],
  exit: { to: 'kindle', x: 11, y: 9, dir: 'down' },
  warps: [{ x: 5, y: 1, to: 'sum_fame', tx: 5, ty: 8, dir: 'up' }, { x: 6, y: 1, to: 'sum_fame', tx: 6, ty: 8, dir: 'up' }],
  blockAt: (x, y) => y === 1 && !fl('sh_light'),
  draw: (c, cx, cy) => drawSealed(c, cx, cy, !fl('sh_light'), '#f2d27a'),
  triggers: range(1, 10).map(x => ({ x, y: 6, run: () => lightbearer() })),
  enter: () => roomEnter(4),
  npcs: [{ id: 'aldra', look: 'aldra', x: 5, y: 3, dir: 'down', talk: () => lightbearer(true) }]
};
MAPS.sum_fame = {
  name: 'Hall of First Light', indoor: true, wall: 'stone', floor: 'x', music: 'fame', bg: 'light', banner: '#f2d27a',
  rows: ['WWWWWWWWWWWW', 'VnVVVhhVVVnV', 'xxxxxxxxxxxx', 'xUxUxxxxUxUx', 'xxxxxrrxxxxx', 'xUxUxrrxUxUx', 'xxxxxrrxxxxx', 'xjxxxrrxxxjx', 'xxxxxrrxxxxx', 'xxxxxrrxxxxx'],
  exit: { to: 'kindle', x: 11, y: 9, dir: 'down' },
  enter: () => fameEnter(),
  draw: (c, cx, cy) => drawFame(c, cx, cy),
  npcs: [{ id: 'aldraF', look: 'aldra', x: 6, y: 3, dir: 'down', cond: () => !fl('ch5') }]
};

/* ================= chapter 5 story ================= */
// Vega opens the road east of Starwatch
async function c5Call(talked) {
  if (!fl('ch4') || fl('c5_call')) return;
  const p = World.p; p.moving = false;
  const v = npc('vega5') || spawn({ id: 'vega5', look: 'vega', x: 20, y: 7, dir: 'down' });
  if (!talked) { await emote(v, '!'); await approach(v); } else { faceTo(v, p); faceTo(p, v); }
  await say("VEGA: {P}! I was hoping to catch you before you left. The whole valley is talking about you, you know.|The Crest Council met this morning. With the Gloam gone, they've asked me to open the Crestway.");
  await say("VEGA: It climbs east from here, all the way to Kindle Summit, where the First Flame burns.|Only tamers who carry all eight crests may climb it. At the top waits the Summit Trial: four Lamplighters, and then the Lightbearer herself.");
  await say("VEGA: Juno ran past an hour ago. She didn't even stop for breakfast!|The road's steep and the cave beyond it is hot. Take these with you.");
  await give('grandtonic', 3);
  await say("VEGA: Go on, Lightbearer-to-be. I'll be watching for your light from the observatory.");
  setf('c5_call'); saveGame();
  const g = npc('swe');
  if (g) { faceTo(g, p); await say("GUARD: Eight crests! The Crestway is open to you. Good luck up there!"); }
  await vanish('vega5', 'swe');
}

/* ---------- the Crest Gate: eight sockets in a stone arch, one for each crest ---------- */
let GATE_LIT = 0, GATE_UP = 0;
async function crestGate() {
  if (fl('c5_gate')) return;
  const p = World.p; p.moving = false; p.dir = 'up';
  const own = CRESTS.filter(c => fl(c.flag)).length;
  await say("A great stone arch spans the pass, barred by an iron gate.|Eight empty sockets are carved along the top of the arch, each one shaped like a crest.");
  if (own < CRESTS.length) return say(`Only ${own} of the sockets glow faintly. The gate doesn't move.`);
  await say("Your crests begin to glow in your bag...");
  for (let i = 1; i <= CRESTS.length; i++) { GATE_LIT = i; Snd.sfx('tick'); await wait(260); }
  Snd.sfx('super'); await wait(300);
  await say("All eight sockets blaze with light, one for every Keeper in the valley!|With a deep rumble, the gate begins to rise.");
  Snd.sfx('door'); await tween(1100, t => GATE_UP = t);
  setf('c5_gate'); saveGame();
}
function drawCrestGate(c, X, Y, top) {
  // X, Y: the screen position of the pass tile just inside the arch, (8, 18)
  const k = '#2a1f2a', st = '#8a8296', hi = '#b4acc0', lo = '#625a70', open = fl('c5_gate');
  if (top) {
    // the lintel, drawn over walkers so they pass beneath it
    R(c, X - 19, Y - 22, 54, 14, k); R(c, X - 18, Y - 21, 52, 12, st); R(c, X - 18, Y - 21, 52, 2, hi); R(c, X - 18, Y - 11, 52, 2, lo);
    R(c, X - 18, Y - 16, 52, 1, '#e8c050');
    CRESTS.forEach((cr, i) => {
      const sx = X - 15 + i * 6, lit = open || GATE_LIT > i;
      R(c, sx - 1, Y - 20, 6, 6, k); R(c, sx, Y - 19, 4, 4, lit ? cr.c : '#3a3442');
      if (lit) { R(c, sx + 1, Y - 18, 2, 2, cr.g); if (Math.sin(G.time * 4 + i) > 0.3) R(c, sx + 1, Y - 19, 1, 1, '#ffffff'); }
    });
    R(c, X + 6, Y - 25, 4, 4, k); R(c, X + 7, Y - 24, 2, 2, '#e8c050');
    return;
  }
  // the two pillars either side of the pass
  for (const px of [X - 14, X + 18]) {
    R(c, px - 1, Y - 10, 14, 44, k); R(c, px, Y - 9, 12, 42, st); R(c, px, Y - 9, 2, 42, hi); R(c, px + 10, Y - 9, 2, 42, lo);
    for (let yy = Y - 3; yy < Y + 30; yy += 8) R(c, px + 2, yy, 8, 1, lo);
    R(c, px - 2, Y + 28, 16, 5, k); R(c, px - 1, Y + 29, 14, 3, lo);
  }
  // the gate's bars, which rise into the lintel once all eight crests shine
  const up = open ? 1 : GATE_UP, bot = Math.round(Y + 31 - up * 34);
  if (bot > Y - 6) {
    for (let bx = X + 1; bx < X + 16; bx += 3) { R(c, bx, Y - 6, 2, bot - Y + 6, '#3a3648'); R(c, bx, Y - 6, 1, bot - Y + 6, '#6e6a84'); }
    for (const yy of [bot - 3, Math.round((Y - 6 + bot) / 2)]) if (yy > Y - 6) { R(c, X, yy, 16, 2, '#3a3648'); R(c, X, yy, 16, 1, '#6e6a84'); }
    for (let bx = X + 1; bx < X + 16; bx += 3) R(c, bx, bot, 2, 2, '#2a2638');
  }
}
MAPS.crestway.over = (c, cx, cy) => drawCrestGate(c, 8 * 16 - cx, 18 * 16 - cy, true);

/* ---------- Emberdeep: four braziers, lit in the order a lantern is made ---------- */
const BRAZ = [[23, 16, 'WICK', 'a twisted wick'], [2, 3, 'GLOW', 'a ring of rays, like light spilling out'], [2, 16, 'FRAME', 'a little cage of bars'], [23, 3, 'FLAME', 'a tongue of fire']];
const brazLit = i => fl('c5_b' + i) || fl('c5_door');
async function emberEnter() {
  if (fl('ed_in')) return; setf('ed_in');
  await say("Heat rolls up out of the dark. A river of glowing lava crawls across the cavern floor, and the air shimmers.|This is Emberdeep, the old fire-road to the summit.");
}
async function brazier(i) {
  const [, , name, mark] = BRAZ[i];
  if (brazLit(i)) return say(`The ${name} brazier burns brightly.`);
  await say(`A stone brazier full of cold coals. Carved into its bowl is ${mark}.|Above it, one word: ${name}.`);
  const r = await ask('Light the brazier?', ['YES', 'NO']); if (r !== 0) return;
  const n = [0, 1, 2, 3].filter(j => fl('c5_b' + j)).length;
  if (i !== n) {
    Snd.sfx('ghost');
    await tween(500, t => World.tint = `rgba(140,190,255,${(Math.sin(t * Math.PI) * 0.3).toFixed(2)})`); World.tint = null;
    for (let j = 0; j < 4; j++) delete S.flags['c5_b' + j];
    return say(n ? "The coals catch... then a cold wind howls through the cavern!|Every brazier goes out. It seems they must be lit in the right order." : "The coals hiss and refuse to catch. A cold draft blows over them.|Maybe this one isn't meant to be lit first.");
  }
  Snd.sfx('super'); setf('c5_b' + i);
  await say(`You touch your lantern to the coals. The ${name} brazier roars to life!`);
  if (i < 3) return;
  Snd.sfx('door'); await tween(700, t => World.wave = Math.sin(t * Math.PI) * 1.5); World.wave = null;
  setf('c5_door'); saveGame();
  await say("All four braziers blaze at once! Far to the north, stone grinds against stone.|The great door has opened.");
}
async function emberDoor() {
  if (fl('c5_door')) return;
  await say(`A great stone door, carved with four empty sockets.|An inscription runs around its edge: "A LANTERN IS MADE IN FOUR STEPS. FIRST THE WICK, THEN THE GLOW IT GIVES, THEN THE FRAME TO HOLD IT, AND LAST OF ALL THE FLAME."`);
}
function drawEmberdeep(c, cx, cy) {
  const f = Math.floor(G.time * 8);
  BRAZ.forEach(([x, y], i) => { if (brazLit(i)) flameAt(c, x * 16 - cx, y * 16 - cy, f + i, 1); });
  const X = 13 * 16 - cx, Y = 2 * 16 - cy, k = '#1d1626';
  if (fl('c5_door')) { R(c, X - 1, Y - 6, 18, 3, k); R(c, X, Y - 5, 16, 1, '#c8502a'); return; }
  R(c, X - 1, Y - 7, 18, 23, k); R(c, X, Y - 6, 16, 21, '#5a4a52'); R(c, X, Y - 6, 16, 2, '#7a6a70'); R(c, X + 7, Y - 4, 2, 19, '#3a2e36');
  for (let i = 0; i < 4; i++) { const sx = X + 2 + (i % 2) * 8, sy = Y - 1 + Math.floor(i / 2) * 7; R(c, sx, sy, 4, 4, k); R(c, sx + 1, sy + 1, 2, 2, brazLit(i) ? ['#ffe27a', '#ffb84a', '#c8c0d0', '#ff6a2a'][i] : '#2c2430'); }
}
let LAVA_GLOW = null;
function emberGlows() {
  const M = MAPS.emberdeep;
  if (!LAVA_GLOW) {
    const b = {};
    M.rows.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== 'f') return; const k = Math.floor(x / 3) + ',' + Math.floor(y / 2); (b[k] = b[k] || []).push([x, y]); }));
    LAVA_GLOW = Object.values(b).map(t => [t.reduce((a, q) => a + q[0], 0) / t.length * 16 + 8, t.reduce((a, q) => a + q[1], 0) / t.length * 16 + 8, Math.min(24, 13 + t.length * 2)]);
  }
  const out = LAVA_GLOW.slice();
  BRAZ.forEach(([x, y], i) => { if (brazLit(i)) out.push([x * 16 + 8, y * 16 + 2, 40]); });
  return out;
}
async function talkFirekeeper() {
  await say(fl('c5_door') ? "FIREKEEPER: The door is open, and Kindle Summit lies beyond. The Flame is expecting you." : "FIREKEEPER: I tend the braziers of the old fire-road. Four of them, one for each part of a lantern.|Read the words carved on the great door, then look closely at each bowl. The mountain likes things done properly.");
  const r = await ask('FIREKEEPER: Will you warm yourselves by my fire?', ['YES', 'NO']); if (r !== 0) return;
  await fade(1, 250); await healAll(); await fade(0, 250);
  await say("FIREKEEPER: There. Nothing warms a wildling like an old flame.");
}

/* ---------- Kindle Summit ---------- */
async function kindleEnter() {
  if (fl('c5_kindle')) return; setf('c5_kindle');
  await say("You climb out of the cave into thin, cold air... and stop.|The sun is rising over a sea of clouds. Every peak below you glows pink and gold.");
  await say("KINDLE SUMMIT. At the top of the mountain stands the Summit Hall, and in its tower burns the First Flame.");
}
async function junoFinal(talked) {
  if (fl('c5_juno')) return;
  const j = npc('juno'), p = World.p; if (!j) return;
  p.moving = false;
  if (!talked) { await emote(j, '!'); await approach(j); } else { faceTo(j, p); faceTo(p, j); }
  await say("JUNO: {P}! Took you long enough! I've been up here since before the sun. Those braziers took me SIX tries.|...Isn't it beautiful? You can see Hollowbrook from here. Well, almost.");
  await say("JUNO: I've made up my mind about something. I'm not taking the Summit Trial. Not yet, anyway.|Ivy says there are still wildlings out there that nobody has ever written down. I want to find every single one of them first.");
  await say("JUNO: But I couldn't let you walk in there without one more battle. Our biggest one ever!|Everything we've got, {P}. No holding back!");
  const rv = RIVAL_OF[S.starter], fin = SPECIES[SPECIES[rv].evo[1]].evo[1];
  const r = await fight({ trainer: { name: 'Juno', look: 'juno', team: [['granitusk', 55], ['skyray', 56], ['wraithound', 56], ['solistoise', 56], ['conifur', 56], [fin, 58]], lose: "JUNO: ...Yeah. Yeah, I knew it. You were always going to be the one, {P}." }, bg: 'summit', music: 'boss', reward: 4000 });
  if (r !== 'win') return;
  setf('c5_juno'); saveGame();
  await say("JUNO: Seven battles, and I don't think I ever stood a chance. Not really.|But you know what? Every time I lost to you, I got a little bit better. So thanks. For real.");
  await say("JUNO: Here. Let me patch everyone up. You'll need every last bit of strength in there.");
  await healAll();
  await say("JUNO: Ivy came up on the morning coach, by the way. She's at the inn, pretending she isn't nervous for you.|Now go on! I'll be cheering so loud they'll hear me in Hollowbrook!");
  await walkTo(j, 14, 10); j.dir = 'left';
  j.talk = async () => say("JUNO: Go on, {P}. The Summit Hall's waiting. I'll be cheering so loud they'll hear me in Hollowbrook!");
}
async function talkIvy5() {
  if (fl('ch5')) return say("IVY: The Lightbearer of the valley. And I knew you when you couldn't tell an Emberkit from a Puddlop!|Aldra wrote to me last night. She said she hasn't smiled like that in thirty years.");
  if (fl('c5_ivy')) return say("IVY: Go on, {P}. Aldra's waiting. And give her my best!");
  await say("IVY: {P}! Don't look at me like that, of course I came. I wouldn't miss this for all the wildlings in the valley.|Did you know the Lightbearer and I set out from Hollowbrook on the very same morning? Aldra and I were your age.");
  await say("IVY: She went off to battle every tamer she could find. I went off to write down every wildling I could find.|We both ended up exactly where we belonged. Now it's your turn to find out where you belong.");
  setf('c5_ivy');
  await give('grandtonic', 2); await give('leaf', 2);
  await say("IVY: For the Lamplighters. They won't give you a moment's rest, so don't be shy about using them!");
}

/* ---------- the Summit Hall ---------- */
const SH_FLAGS = ['sh_go', 'sh_wick', 'sh_glow', 'sh_frame', 'sh_flame', 'sh_light', 'sh_fame'];
async function lobbyEnter() {
  SH_FLAGS.forEach(k => delete S.flags[k]);
  if (fl('sum_in')) return; setf('sum_in');
  await say("Inside the Summit Hall, warm light spills from tall braziers onto a long red carpet.|At the far end, a great sealed door bears the mark of the First Flame.");
}
async function talkAttendant() {
  if (fl('sh_go')) return say("ATTENDANT: The door is open. The Lamplighters are waiting for you.");
  await say(fl('ch5') ? "ATTENDANT: Lightbearer! Back to test your light again? The Lamplighters will be delighted." : "ATTENDANT: Welcome to the Summit Hall, challenger. Beyond this door wait the four Lamplighters, and beyond them, the Lightbearer.|You will face them one after another. Once you pass through, there is no turning back until you win... or fall.");
  const r = await ask('ATTENDANT: Shall I heal your wildlings and open the door?', ['YES', 'NO']);
  if (r !== 0) return say("ATTENDANT: Take all the time you need. The Flame has waited a long time. It can wait a little longer.");
  await fade(1, 250); await healAll(); await fade(0, 250);
  S.heal = { map: 'kindle_inn', x: 4, y: 4, dir: 'up' };
  Snd.sfx('door'); setf('sh_go'); saveGame();
  await say("ATTENDANT: May your light never go out.|With a low groan, the great door swings open.");
}
async function lobbyGate() {
  if (fl('sh_go')) return;
  World.p.moving = false;
  await say("The great door is sealed shut. The attendant by the wall is watching you.");
}
// a sealed doorway: two heavy doors with the room's banner colour on them
function drawSealed(c, cx, cy, closed, col) {
  const X = 5 * 16 - cx, Y = 16 - cy, k = '#1d1626';
  if (!closed) { for (let i = 0; i < 4; i++) R(c, X + 2, Y + 4 + i * 3, 28, 3, `rgba(255,${200 - i * 20},120,${0.24 - i * 0.05})`); return; }
  R(c, X + 1, Y + 1, 30, 15, k);
  for (const dx of [2, 17]) { R(c, X + dx, Y + 2, 13, 14, '#6a4a3a'); R(c, X + dx, Y + 2, 13, 1, '#8a6a4a'); R(c, X + dx + 2, Y + 4, 9, 10, '#5a3e30'); R(c, X + dx + 3, Y + 5, 7, 1, '#7a5a44'); }
  R(c, X + 15, Y + 2, 2, 14, k);
  R(c, X + 11, Y + 5, 10, 8, k); R(c, X + 12, Y + 6, 8, 6, col); R(c, X + 14, Y + 7, 4, 4, '#ffd25a'); R(c, X + 15, Y + 8, 2, 2, '#fff2b0');
  for (const sx of [X + 4, X + 27]) R(c, sx, Y + 9, 2, 2, '#e8c050');
}
async function roomEnter(i) {
  const flag = i < 4 ? ROOMS[i].flag : 'sh_light', who = i < 4 ? ROOMS[i].who : 'aldra', n = npc(who);
  if (fl(flag) && n) { n.x = 4; n.y = 3; n.dir = 'right'; }
}
const LAMPS = [
  { n: 'Willa', team: [['bloomshell', 55, ['bloombeam', 'rockslam', 'sapsip', 'shellup']], ['colonarch', 56, ['hivestorm', 'groundswell', 'dash', 'howl']], ['armadune', 56, ['groundswell', 'ironbash', 'rockslam', 'shellup']], ['deluglop', 57, ['torrent', 'ram', 'brace', 'ripple']], ['conifur', 58, ['timberfall', 'quake', 'rockslam', 'howl']]], reward: 6200,
    intro: "WILLA: Every lantern starts with a wick. A little twist of plant fiber that drinks up the oil and never lets go.|I'm Willa, Lamplighter of the Wick! My wildlings put down roots, and they don't let go either. Let's grow!",
    lose: 'WILLA: Snipped clean through! Lovely, just lovely.', after: "WILLA: A wick holds on tight so the flame can climb. You hold on like that too, {P}.|Go on through. Corin's waiting, and he's probably too excited to sit still." },
  { n: 'Corin', team: [['stormoth', 56, ['thunder', 'hivestorm', 'gale', 'dazzle']], ['lumangler', 57, ['torrent', 'zapbolt', 'clamp', 'dazzle']], ['stormstoat', 57, ['thunder', 'sparkfang', 'dash', 'howl']], ['astrelle', 58, ['nova', 'skydive', 'foldstep', 'gravity']], ['lampyra', 59, ['lightswarm', 'thunder', 'gale', 'lanternlure']]], reward: 6400,
    intro: "CORIN: Whoa, you're bright! Sorry, it's the goggles. I'm Corin, Lamplighter of the Glow!|A wick is just string until it GLOWS. My wildlings shine, spark, and dazzle. Try not to blink!",
    lose: "CORIN: My eyes! Oh wait, no, that's just me losing.", after: "CORIN: Next up is Garrick. He doesn't laugh at my jokes. He doesn't laugh at anything, actually.|Good luck!" },
  { n: 'Garrick', team: [['granitusk', 57, ['quake', 'rockslam', 'ram', 'stoneskin']], ['solistoise', 58, ['dialslam', 'nova', 'scorch', 'shellup']], ['anvilord', 58, ['anvildrop', 'quake', 'rockslam', 'ironclad']], ['nacrelle', 59, ['tsunami', 'coralspike', 'shellup', 'dazzle']], ['bellwether', 60, ['hornspiral', 'quake', 'belltoll', 'ironclad']]], reward: 6600,
    intro: "GARRICK: Garrick. Lamplighter of the Frame.|Glow without a frame is a spark in the wind. A frame holds the light. A frame does not break. Begin.",
    lose: 'GARRICK: ...Bent. Not broken. Well done.', after: 'GARRICK: Kestra is last. Mind her dragons.|...That was a joke. Corin would have laughed. Go.' },
  { n: 'Kestra', team: [['solarisk', 58, ['sunflare', 'tunnel', 'scorch', 'bask']], ['kilnhorn', 59, ['inferno', 'rockslam', 'flamelash', 'stoneskin']], ['shadewick', 59, ['shadeburst', 'inferno', 'soulsip', 'wail']], ['glintwyrm', 60, ['wyrmflame', 'quake', 'drakedance', 'dash']], ['basalisk', 61, ['basaltcrush', 'groundswell', 'flamelash', 'drakedance']]], reward: 6800,
    intro: "KESTRA: So you're the one who put out the Gloam. I'm Kestra, Lamplighter of the Flame, last of the four.|Wick, glow, frame... none of it means anything without fire. Let's see if yours burns hot enough!",
    lose: "KESTRA: Hah! You're burning brighter than I am.", after: "KESTRA: Beyond this door is the Lightbearer. Aldra has kept the First Flame for thirty years.|She has never once looked away from a challenger. Don't you look away either." }];
// the Lightbearer's team: fully trained, every move chosen
const ALDRA_TEAM = [['skyray', 60, ['skydive', 'torrent', 'aircut', 'windwall']], ['reefclaw', 60, ['torrent', 'coralspike', 'clamp', 'shellup']],
  ['stormstoat', 61, ['thunder', 'sparkfang', 'dash', 'howl']], ['excavole', 61, ['groundswell', 'quake', 'rockslam', 'mudshot']],
  ['astrelle', 62, ['nova', 'skydive', 'foldstep', 'gravity']], ['lumidrake', 63, ['starbreath', 'wyrmflame', 'skydive', 'drakedance']]];
// once you're the Lightbearer, the Summit Hall fights you six levels harder
const summitTeam = t => t.map(([sp, l, mv]) => [sp, l + (fl('ch5') ? 6 : 0), mv]);
async function lamplighter(i, talked) {
  const L = LAMPS[i], R0 = ROOMS[i], n = npc(R0.who), p = World.p;
  if (fl(R0.flag)) { if (talked) await say(L.after); return; }
  if (!n) return;
  p.moving = false;
  if (!talked) { await emote(n, '!'); await approach(n); } else { faceTo(n, p); faceTo(p, n); }
  await say(L.intro);
  const r = await fight({ trainer: { name: 'Lamplighter ' + L.n, look: R0.who, team: summitTeam(L.team), lose: L.lose, ace: true, items: 1, swaps: 1 }, bg: 'hall5', music: 'lamp', reward: L.reward });
  if (r !== 'win') return;
  setf(R0.flag); saveGame();
  await say(L.after);
  await walkTo(n, 4, 3); n.dir = 'right';
  Snd.sfx('door'); await say('The door at the end of the chamber swings open.');
}
async function lightbearer(talked) {
  const n = npc('aldra'), p = World.p;
  if (fl('sh_light')) { if (talked) await say("ALDRA: Go on through. The Hall of First Light is waiting for you."); return; }
  if (!n) return;
  p.moving = false;
  if (!talked) { await emote(n, '!'); await approach(n); } else { faceTo(n, p); faceTo(p, n); }
  if (fl('ch5')) await say(fl('hearth_met') ? "ALDRA: You've climbed the mountain again, Lightbearer. Good. The Flame burns a little brighter every time you come.|Show me how much your light has grown." : "ALDRA: You've climbed the mountain again, Lightbearer. Good.|The First Flame has been restless since you left. It roars in the night, as if something inside it is waiting.|Show me how much your light has grown. Perhaps that is what it's waiting for.");
  else {
    Snd.stop();
    await say("ALDRA: So you are the one who brought the light back to the valley. Welcome, {P}.|I am Aldra, the Lightbearer. I have kept the First Flame for thirty years.");
    await say("ALDRA: Long ago, on this very mountain, a Lumidrake breathed on a little wick, and the first lantern was lit.|A wildling chose a person, and a person chose a wildling. Every lantern since has carried a spark of that choice.");
    await say("ALDRA: Vesper believed the lanterns were chains. You showed her that a lantern was never what held a wildling's heart.|I've been waiting a long time for someone who understood that. Not the strongest tamer. The one whose wildlings would follow them into the dark with no lantern at all.");
    await say("ALDRA: Ivy's student, aren't you? She always did find the best ones.|...Now. Show me your light, {P}!");
  }
  const r = await fight({ trainer: { name: 'Lightbearer Aldra', look: 'aldra', team: summitTeam(ALDRA_TEAM), lose: "ALDRA: ...There it is. The brightest light I've seen in thirty years.", ace: true, items: 2, swaps: 2 }, bg: 'light', music: 'lightbearer', reward: 10000 });
  if (r !== 'win') return;
  setf('sh_light'); saveGame();
  if (!fl('hearth_met') && typeof hearthWake === 'function') {
    // the First Flame has been watching this battle, and it has something to say about it
    await say(fl('ch5') ? "ALDRA: Brighter than ever. Go on through, Light..." : "ALDRA: Then it is decided.|Come with me, {P}. Through this door is the Hall of First Li...");
    await hearthWake(npc('aldra'));
    await say(fl('ch5') ? "ALDRA: Well! I think the Flame has had its say. Go on through, Lightbearer. Add today's team to the Hall." : "ALDRA: ...Well. I think the First Flame has said everything it needed to say.|Come with me, {P}. Through this door is the Hall of First Light. Your wildlings have earned their place there.");
  } else await say(fl('ch5') ? "ALDRA: Brighter than ever. Go on through, Lightbearer. Add today's team to the Hall." : "ALDRA: Then it is decided.|Come with me, {P}. Through this door is the Hall of First Light. Your wildlings have earned their place there.");
  Snd.sfx('door');
  if (!fl('ch5')) { await walkTo(n, 5, 1); hide('aldra'); } else { await walkTo(n, 4, 3); n.dir = 'right'; }
}

/* ---------- the Hall of First Light, and the credits ---------- */
let FAME_GLOW = 0;
const FAME_SPOTS = [[3, 3], [8, 3], [1, 3], [10, 3], [3, 5], [8, 5]];
function drawFame(c, cx, cy) {
  const last = S.fame && S.fame.length && fl('sh_fame') ? S.fame[S.fame.length - 1] : null;
  if (!last) return;
  last.team.slice(0, 6).forEach(([sp], i) => {
    const [x, y] = FAME_SPOTS[i], X = x * 16 - cx, Y = y * 16 - cy, bob = Math.round(Math.sin(G.time * 2 + i) * 1);
    if (FAME_GLOW) { c.fillStyle = `rgba(255,226,140,${(0.35 * FAME_GLOW).toFixed(2)})`; c.fillRect(X - 4, Y - 18, 24, 22); }
    c.drawImage(monSprite(sp, 24), X - 4, Y - 18 + bob);
  });
}
async function fameEnter() {
  if (!fl('sh_light') || fl('sh_fame')) return;
  const p = World.p, first = !fl('ch5'), a = npc('aldraF'); p.moving = false;
  S.fame = S.fame || [];
  if (first && a) {
    faceTo(a, p);
    await say("ALDRA: This is the Hall of First Light. Every tamer who has ever won the Summit Trial is remembered here,|along with every wildling who stood beside them.");
    await say("ALDRA: Your partners, {P}. Let them step into the light.");
  }
  S.fame.push({ t: Math.floor(S.time), team: S.party.map(m => [m.sp, m.lvl]) });
  setf('sh_fame');
  Snd.sfx('super'); await tween(900, t => FAME_GLOW = t);
  await say(first ? "Far above, the First Flame flares in its tower. Golden light pours down over your wildlings." : "The First Flame flares in its tower, and your team's names are written beside the ones before them.");
  await tween(900, t => FAME_GLOW = 1 - t * 0.6);
  if (!first) { FAME_GLOW = 0; await say(`The Hall of First Light now remembers ${S.fame.length} of your teams.`); return fameLeave(); }
  await say("ALDRA: With these wildlings at your side, and with the whole valley as my witness...|I name you, {P}, LIGHTBEARER of the valley!");
  await say("ALDRA: The First Flame is yours to keep now. Not to guard it. To carry it.|Wherever you go, remember: the light was never in the lantern. It was always in the bond.");
  FAME_GLOW = 0;
  setf('ch5'); saveGame();
  await fade(1, 600);
  const roll = scene(Credits); await fade(0, 500); await roll;
  await fameLeave();
}
async function fameLeave() {
  await fade(1, 400);
  World.load('kindle', 11, 9, 'down'); Snd.play('summit'); await wait(200); await fade(0, 600); saveGame();
  if (fl('ch5') && !fl('c5_end')) {
    setf('c5_end');
    await say("You step out of the Summit Hall into the morning light. Somewhere below, Juno is cheering so loudly you can hear it over the wind.");
  }
}
class Credits {
  constructor(res) {
    this.res = res; this.t = 0; this.done = false;
    const team = S.party.map(m => mname(m).toUpperCase());
    this.lines = [['LANTERN WILDS', 2], '', '', ['STARRING', 1], S.name.toUpperCase(), '', ['AND', 1], ...team, '', '',
      ['THE KEEPERS', 1], 'BRAM  FERNWICK', 'NERYS  RILLMOUTH', 'TESSA  COPPERVALE', 'SOREN  GALEHOLM', 'MORROW  DUSKHOLLOW', 'OCHER  SANDMERE', 'SUNNIVA  HOURWELL', 'VEGA  STARWATCH', '',
      ['THE LAMPLIGHTERS', 1], 'WILLA', 'CORIN', 'GARRICK', 'KESTRA', '', ['THE LIGHTBEARER', 1], 'ALDRA', '', ...(fl('hearth_met') ? [['THE FIRST FLAME', 1], 'HEARTHMANE', ''] : []),
      ['WITH', 1], 'JUNO', 'IVY', 'MOM', '', ['AND THE GLOAM', 1], 'VESPER', 'QUILL', 'MOTT', '', '',
      ['AND EVERY WILDLING', 1], ['IN THE VALLEY', 1], '', '', '', ['THANK YOU FOR PLAYING!', 2]];
    this.tEnd = (H - 70 + (this.lines.length - 1) * 14) / 18; // the last line comes to rest mid-screen
    this.team = S.party.map(m => m.sp);
    Snd.play('fame');
  }
  get opaque() { return true; }
  end() { if (this.done) return; this.done = true; Snd.sfx('ok'); pop(this); this.res(); }
  update(dt) {
    const rest = this.t >= this.tEnd;
    if (rest) { this.t = this.tEnd; this.rt = (this.rt || 0) + dt; if (this.rt > 1 && (P('a') || P('b') || I.tap)) this.end(); return; }
    this.t = Math.min(this.tEnd, this.t + dt * (I.held.a || I.held.b ? 4 : 1));
    if (this.t > 2 && P('menu')) this.end();
  }
  draw() {
    const y0 = H - this.t * 18, k = clamp(this.t / this.tEnd, 0, 1);
    const sky = ['#120e28', '#2a1e4a', '#5a2a5a', '#a8445a', '#e8804a', '#ffc070'];
    for (let i = 0; i < 6; i++) { ctx.fillStyle = lerpHex(sky[Math.max(0, i - 2)], sky[i], k); ctx.fillRect(0, i * 22, W, 22); }
    ctx.fillStyle = lerpHex('#2a1e3a', '#6a4a5a', k); ctx.fillRect(0, 132, W, H - 132);
    for (let i = 0; i < 30; i++) { const a = (Math.sin(G.time * 2 + i) + 1) / 2 * (1 - k); ctx.fillStyle = `rgba(255,240,200,${a.toFixed(2)})`; ctx.fillRect(Math.floor(hash(i, 7, 5) * W), Math.floor(hash(i, 8, 5) * 110), 1, 1); }
    // the sun comes up as the names roll by
    ctx.fillStyle = 'rgba(255,230,160,.9)'; ctx.beginPath(); ctx.arc(88, 140 - k * 30, 16, Math.PI, 0); ctx.fill();
    ctx.fillStyle = lerpHex('#1a1424', '#3a2a3a', k); ctx.fillRect(0, 140, W, H - 140);
    this.team.forEach((sp, i) => { const n = this.team.length, x = Math.round(88 - n * 13 + i * 26 + 1), bob = Math.round(Math.abs(Math.sin(G.time * 5 + i)) * -2); ctx.drawImage(monSprite(sp, 24, 'flip'), x, 144 + bob); });
    this.lines.forEach((l, i) => {
      const y = Math.round(y0 + i * 14); if (y < -12 || y > 138) return;
      if (Array.isArray(l)) { if (l[1] === 2) textO(l[0], 88 - l[0].length * 4, y, '#ffd58a', '#3a1f10'); else textC(l[0], 88, y, '#ffd58a'); }
      else if (l) textC(l, 88, y, '#efe6d2');
    });
    if (this.rt > 1 && Math.floor(G.time * 2) % 2) textO('PRESS A', 60, 118, '#ffd58a', '#3a1f10');
  }
}

async function junoEnd() {
  await say("JUNO: LIGHTBEARER {P}! I told you they'd hear me in Hollowbrook. Your mom definitely heard me.|So... what now? You could battle the Lamplighters again any time. Aldra says the Hall never gets tired of new teams.");
  await say("JUNO: Me, I'm off to fill up my journal. Did you hear the rumor going round Ridgeway?|Folks say there's a hidden valley somewhere between Whisperwood and Ridgeway. Nobody's ever found the way in.");
  await say("JUNO: If you find it first, you'd better tell me! ...See you out there, {P}.");
  setf('j5done'); await vanish('juno3'); saveGame();
}
