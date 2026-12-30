"use strict";
/* ================= THE UNDERGLOW: three chambers of singing crystal under the Hollow Deep ================= */
// Once there is a new Warden, the great geode at the bottom of the Hollow Deep starts to sing and splits open on a
// ladder down. Every crystal pillar below rings one note, and lights up as it rings, so the songs work with the sound off.
// A Song Stone plays a tune; strike the crystals in the same order. The Singing Hall's tune opens the crystal door.
// Mirror Lake's tune has to be struck backwards, and each right note raises a row of stepping stones to the island.
// In the Heart Geode there is no Song Stone: the whole song, the hall's tune and then the lake's the right way
// round, wakes ECHOLUME. If it's knocked out it settles back on its dais and waits.

/* ---------- the legendary ---------- */
Object.assign(MV, { echochorus: { n: 'Echo Chorus', t: 'stone', p: 100, a: 95, pp: 5, foe: ['atk', -1] } });
{
  const lnp = (p, pts, c, st = 0.04) => line48(p, pts, c, st);
  const spark = (p, x, y, c = '#fff8c8') => { const [X, Y] = p.P(x, y); p.set(X, Y, c); for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) p.set(X + dx, Y + dy, c); };
  SPECIES.echolume = {
    n: 'Echolume', t: 'stone', t2: 'gust', b: [104, 108, 118, 110], cr: 5, xp: 330,
    learn: [[1, 'aircut'], [1, 'rocktoss'], [1, 'windwall'], [30, 'gale'], [36, 'rockslam'], [42, 'stoneskin'], [48, 'skydive'], [54, 'quake'], [60, 'echochorus']],
    d: 'A gargoyle bat of living stone that sleeps on its pillar at the heart of the Underglow. The geode in its chest rings with every breath, and when it wakes every crystal in the caves sings at once.',
    draw(p) {
  const Gr = '#807c8c', Gd = '#5c5868', Wg = '#6a6680', Wd = '#544f68', Cr = '#c9b8ff', Ci = '#a6ecff', Gl = '#7ff4e4', Pl = '#8e8a98';
  // wings raised behind like a cloak, jagged lower hem with dripping stalactite points
  for (const sgn of [-1, 1]) { const X = v => 24 + sgn * v;
    p.f(Pg([[X(4), 20], [X(13), 6], [X(21), 2.8], [X(19.6), 9], [X(23), 12], [X(21.4), 19], [X(22.5), 25], [X(19), 27.5], [X(18), 33], [X(15), 29.5], [X(12.5), 34.5], [X(10.5), 29], [X(7), 32]]), Wg, { k: 1.2 });
    lnp(p, [[X(6), 21], [X(20.5), 3.8]], Wd); lnp(p, [[X(7), 24], [X(21.6), 17]], Wd); lnp(p, [[X(8), 27], [X(17.6), 31]], Wd);
    for (const [dx, dy, h] of [[18, 33, 3], [12.5, 34.5, 3.4], [7, 32, 2.6]]) p.f(Pg([[X(dx) - 0.8, dy - 0.4], [X(dx), dy + h], [X(dx) + 0.8, dy - 0.4]]), Gd, { k: 0.5 });
    p.f(Pg([[X(20.6), 3.2], [X(22), 1.2], [X(22.2), 4.6]]), Ci, { k: 0.5 }); }
  // the stone pillar it perches on
  p.f(Rc(13, 39, 22, 3.4), Pl, { k: 1 }); p.f(Rc(15, 42, 18, 5), '#77737f', { k: 1 });
  lnp(p, [[19, 42.5], [19, 46.5]], '#5c5868'); lnp(p, [[28, 42.5], [28, 46.5]], '#5c5868');
  // crouched granite body, flecked, with the geode cracked open in its chest
  p.f(E(24, 30, 8, 9), Gr, { k: 1.4 });
  for (const [x, y] of [[19.6, 26.5], [28.4, 25.6], [19.4, 34.2], [28.8, 33.6]]) p.dot(x, y, Gd);
  p.f(Pg([[20.4, 28], [22.2, 25.8], [24, 27.4], [25.8, 25.4], [27.6, 28.2], [26.6, 33.4], [24, 34.6], [21.4, 33.4]]), '#3e3058', { k: 0.8 });
  for (const [x, y, h, c] of [[22.3, 33, 5, Cr], [24.1, 33.8, 6.5, Gl], [25.9, 33, 4.6, Ci]]) p.f(Pg([[x - 1.1, y], [x, y - h], [x + 1.1, y]]), c, { k: 0.6 });
  p.dot(23.6, 29, '#ffffff');
  // claws hooked over the pillar's edge
  for (const x of [18.5, 29.5]) { p.f(E(x, 37.4, 3.4, 2.6), Gr, { k: 1 }); for (const d of [-1.6, 0, 1.6]) p.dot(x + d, 40.2, '#efeaf8'); }
  // head: pointed stone ears lined with crystal, a gem on the brow, a toothy grin
  for (const sgn of [-1, 1]) { const X = v => 24 + sgn * v;
    p.f(Pg([[X(3), 15], [X(9.5), 3.6], [X(8.6), 16.4]]), Gr, { k: 1 }); p.f(Pg([[X(4.8), 14.4], [X(8.8), 6.8], [X(7.6), 15.4]]), Cr, { flat: true, line: false }); }
  p.f(E(24, 18.4, 7.4, 6.2), Gr, { k: 1.4 });
  p.f(Pg([[17.4, 15.8], [24, 14], [30.6, 15.8], [30.6, 17.2], [24, 16], [17.4, 17.2]]), Gd, { k: 0.6 });
  p.f(Pg([[24, 11.6], [25.6, 13.8], [24, 15.6], [22.4, 13.8]]), Ci, { k: 0.6 });
  p.eye(21, 18.4, { w: 3.2, h: 3, c: '#140c28', glow: '#a6f6ff', look: 'angry' });
  p.eye(27, 18.4, { w: 3.2, h: 3, c: '#140c28', glow: '#a6f6ff', look: 'angry', flip: true });
  p.mouth(24, 22.2, 'grr');
  for (const [x, y] of [[3, 41], [45, 41], [24, 3]]) spark(p, x, y, '#d6f8ff');
}
  };
  DEX.push('echolume');
  if (typeof NO_BREED !== 'undefined') NO_BREED.add('echolume');
}

/* ---------- Echo Chorus: rings of sound in the four crystal colours, then crystals burst up under the target ---------- */
const UG_NOTES = [
  { c: '#b88cff', d: '#5a4488', hi: '#efe0ff', f: 523.25, n: 'VIOLET' },
  { c: '#6fb8ff', d: '#335a88', hi: '#dff0ff', f: 659.25, n: 'BLUE' },
  { c: '#ffd24a', d: '#8a6a20', hi: '#fff6c8', f: 783.99, n: 'GOLD' },
  { c: '#ff7ab8', d: '#8a3a60', hi: '#ffe0ee', f: 880.0, n: 'ROSE' }];
Object.assign(SIG_FX, {
  async echochorus(b, side, from, to) {
    UG_NOTES.forEach((nt, i) => tones([[nt.f, i * 0.12, 0.7, 1], [nt.f * 2, i * 0.12, 0.4, 1]], 'sine', 0.06));
    await fxOverlay(b, 1200, t => {
      // four rings, one per crystal colour, rolling out from Echolume across the field
      for (let i = 0; i < 4; i++) {
        const k = t * 1.6 - i * 0.16; if (k <= 0 || k > 1) continue;
        const r = 6 + k * 120; ctx.strokeStyle = UG_NOTES[i].c; ctx.globalAlpha = 1 - k; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(from[0], from[1] - 10, r, r * 0.6, 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; ctx.lineWidth = 1;
      }
      // then crystals punch up through the ground beneath the target
      if (t > 0.5) {
        const u = Math.min(1, (t - 0.5) / 0.25);
        for (let i = 0; i < 7; i++) {
          const x = to[0] - 24 + i * 8, h = (10 + (i % 3) * 7) * u, y = to[1] + 8, c = UG_NOTES[i % 4];
          ctx.fillStyle = c.d; ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x, y - h); ctx.lineTo(x + 4, y); ctx.fill();
          ctx.fillStyle = c.c; ctx.beginPath(); ctx.moveTo(x - 2, y); ctx.lineTo(x, y - h + 2); ctx.lineTo(x + 1, y); ctx.fill();
        }
      }
      if (t > 0.86) { const k = (t - 0.86) / 0.14; ctx.fillStyle = `rgba(240,230,255,${(0.6 * (1 - k)).toFixed(2)})`; ctx.fillRect(0, 0, W, H); }
    });
    b.flash = { c: '#efe0ff', t: G.time }; b.shake = 0.6; Snd.sfx('shatter');
    b.burst(to, UG_NOTES.map(n => n.c), 28, 90);
    await wait(200);
  }
});

/* ---------- music ---------- */
Object.assign(SONGS, {
  // the Underglow: slow chimes over a low drone, like the caves are humming to themselves
  underglow: { bpm: 72, ch: [
    { w: 'sine', v: 0.06, s: 'C6 - - . G5 - E5 - | A5 - - - G5 - - . | E5 - G5 - C6 - D6 - | E6 - - - - - - . | D6 - - . A5 - G5 - | E5 - - - D5 - - . | C5 - E5 - G5 - A5 - | G5 - - - - - - .' },
    { w: 'triangle', v: 0.13, s: 'C2 - - - G2 - - - | A1 - - - E2 - - - | F1 - - - C2 - - - | G1 - - - D2 - - - | D2 - - - A2 - - - | A1 - - - E2 - - - | F1 - - - G1 - - - | C2 - - - - - - -' },
    { w: 'sine', v: 0.025, s: 'G6 . . . E7 . . . | C7 . . . A6 . . . | G6 . . . C7 . . . | D7 . . . G6 . . . | A6 . . . F6 . . . | E6 . . . A6 . . . | G6 . . . E6 . . . | D7 . . . C7 . . .' }] },
  // battling Echolume: quick and ringing
  chorus: { bpm: 172, ch: [
    { w: 'square', v: 0.045, s: 'C6 . G5 . E6 . G5 . | A5 . E5 . C6 . E5 . | F5 . C6 . A5 . F6 . | G5 . D6 . B5 . G6 . | E6 . D6 . C6 . G5 . | A5 . G5 . E5 . C5 . | D5 E5 F5 G5 A5 B5 C6 D6 | E6 . . . G5 . C6 .' },
    { w: 'triangle', v: 0.17, s: 'C2 C3 C2 C3 C2 C3 C2 C3 | A1 A2 A1 A2 A1 A2 A1 A2 | F1 F2 F1 F2 F1 F2 F1 F2 | G1 G2 G1 G2 G1 G2 G1 G2 | C2 C3 C2 C3 C2 C3 C2 C3 | A1 A2 A1 A2 E2 E3 E2 E3 | F1 F2 F1 F2 G1 G2 G1 G2 | C2 C3 C2 C3 G1 G2 G1 G2' },
    { w: 'sine', v: 0.03, s: 'G7 - - - E7 - - - | E7 - - - C7 - - - | C7 - - - A6 - - - | D7 - - - B6 - - - | G7 - - - E7 - - - | C7 - - - A6 - - - | F7 - - - G7 - - - | C8 - - - G7 - - -' }] }
});

/* ---------- where Echolume fights: inside the Heart Geode, crystals pointing in from every side ---------- */
{
  const bg0 = battleBg;
  battleBg = function (kind) {
    if (kind !== 'geode') return bg0(kind);
    if (BGC[kind]) return BGC[kind];
    const c = mk(W, H), x = c2d(c);
    for (let y = 0; y < 92; y++) { const band = Math.floor(y / 92 * 5) / 5; x.fillStyle = lerpHex('#1a1030', '#3a2460', band); x.fillRect(0, y, W, 1); }
    x.fillStyle = 'rgba(200,170,255,.12)'; x.beginPath(); x.ellipse(W / 2, 46, 70, 40, 0, 0, 7); x.fill();
    // the geode's crystal lining, pointing inwards from the walls and the roof
    for (let i = 0; i < 30; i++) {
      const top = i % 2 === 0, cx = Math.floor(hash(i, 1, 97) * W), h = 12 + Math.floor(hash(i, 2, 97) * 30), w = 3 + Math.floor(hash(i, 3, 97) * 5), col = UG_NOTES[i % 4];
      x.fillStyle = hash(i, 4, 97) < 0.7 ? (i % 3 ? '#5a3a98' : '#7a5ac8') : col.d;
      x.beginPath(); if (top) { x.moveTo(cx - w, 0); x.lineTo(cx + w, 0); x.lineTo(cx, h); } else { x.moveTo(cx - w, 92); x.lineTo(cx + w, 92); x.lineTo(cx, 92 - h); } x.closePath(); x.fill();
      x.fillStyle = 'rgba(255,255,255,.25)'; if (top) x.fillRect(cx - 1, 0, 1, Math.floor(h * 0.6)); else x.fillRect(cx - 1, 92 - Math.floor(h * 0.6), 1, Math.floor(h * 0.6));
    }
    // four big crystals at the edges, one of each colour
    UG_NOTES.forEach((n, i) => { const cx = [14, 54, 122, 162][i], h = [44, 30, 30, 44][i];
      x.fillStyle = n.d; x.beginPath(); x.moveTo(cx - 7, 92); x.lineTo(cx, 92 - h); x.lineTo(cx + 7, 92); x.fill();
      x.fillStyle = n.c; x.beginPath(); x.moveTo(cx - 3, 92); x.lineTo(cx, 92 - h + 4); x.lineTo(cx + 2, 92); x.fill(); });
    for (let i = 0; i < 40; i++) { x.fillStyle = UG_NOTES[i % 4].hi; x.fillRect(Math.floor(hash(i, 5, 97) * W), Math.floor(hash(i, 6, 97) * 90), 1, 1); }
    x.fillStyle = '#2a1e46'; x.fillRect(0, 92, W, H - 92);
    for (let i = 0; i < 70; i++) { x.fillStyle = i % 5 ? '#34285a' : UG_NOTES[i % 4].c; x.fillRect(Math.floor(hash(i, 7, 97) * W), 94 + Math.floor(hash(i, 8, 97) * 80), i % 5 ? 4 : 1, 1); }
    const pc = ['#4a3a78', '#9a86d8', '#1a1434'];
    platC(x, 136, 70, 34, 8, pc); platC(x, 48, 134, 46, 10, pc);
    return (BGC[kind] = c);
  };
}

/* ---------- the song puzzle ---------- */
// lit[k]: when crystal k last rang. got: notes struck right so far in this room. dark: when a wrong note put them out.
const UG = { lit: [-9, -9, -9, -9], got: 0, dark: -9, tune: null, last: -9, rise: {} };
const UG_HALL = [0, 2, 1], UG_LAKE = [3, 1, 0, 2];
const UG_HEART = UG_HALL.concat(UG_LAKE);
function ugRing(k) {
  UG.lit[k] = UG.last = G.time; const f = UG_NOTES[k].f;
  tones([[f, 0, 1.1, 1], [f * 2, 0, 0.6, 1], [f * 3, 0.01, 0.3, 1]], 'sine', 0.07);
}
// a Song Stone plays its tune: the crystals ring one after another, and the strip at the top shows the colours
async function ugPlay(tune) {
  UG.got = 0; if (World.mid === 'ug2' && !fl('ug_lake') && UG.lake) await ugSink();
  UG.tune = { list: tune, i: -1 };
  await wait(300);
  for (let i = 0; i < tune.length; i++) { UG.tune.i = i; ugRing(tune[i]); await wait(720); }
  await wait(350); UG.tune = null;
}
const UG_ROOMS = {
  ug1: { want: UG_HALL, flag: 'ug_door', done: () => ugOpenDoor() },
  ug2: { want: UG_LAKE.slice().reverse(), flag: 'ug_lake', step: n => ugRaise(n), done: () => ugLakeDone(), fail: () => ugSink() },
  ug3: { want: UG_HEART, flag: 'ec_woke', step: n => ugStir(n), done: () => ugWake() }
};
async function ugStrike(k) {
  const R = UG_ROOMS[World.mid]; ugRing(k);
  if (!R || fl(R.flag) || UG.tune) { await wait(220); return; }
  if (R.want[UG.got] === k) {
    UG.got++; if (R.step) await R.step(UG.got); else await wait(220);
    if (UG.got === R.want.length) { UG.got = 0; await wait(500); await R.done(); }
    return;
  }
  // a wrong note: every crystal goes dark, and the song starts over
  const had = UG.got; UG.got = 0; await wait(260);
  UG.dark = G.time; tones([[196, 0, 0.6, 0.7], [185, 0.02, 0.6, 0.7]], 'square', 0.035);
  if (R.fail && had) await R.fail();
  await wait(500);
  if (!fl('ug_wrong')) { setf('ug_wrong'); await say(World.mid === 'ug3' ? "The crystals' light went out. That wasn't the song...|The great bat sighs in its sleep." : "The crystals' light went out. That wasn't the tune...|Press the Song Stone to hear it again."); }
}

/* ---------- drawing the crystals, the Song Stones and the strip at the top of the screen ---------- */
function ugPillar(c, X, Y, e) {
  const n = UG_NOTES[e.note], t = G.time, lit = Math.max(0, 1 - (t - UG.lit[e.note]) / 0.6), dark = t - UG.dark < 1.1 && lit <= 0;
  const col = dark ? '#3a3448' : lit > 0 ? n.hi : n.c, sh = dark ? '#25202e' : n.d;
  e.glow = dark ? 0 : 12 + lit * 22;
  c.fillStyle = 'rgba(10,6,20,.4)'; c.fillRect(X + 2, Y + 12, 12, 3);
  // a rock base and a tall six-sided crystal with a pointed top
  c.fillStyle = '#2a2236'; c.fillRect(X + 2, Y + 9, 12, 6); c.fillStyle = '#4a4058'; c.fillRect(X + 3, Y + 9, 10, 3);
  c.fillStyle = INK; c.beginPath(); c.moveTo(X + 3, Y + 10); c.lineTo(X + 3, Y - 6); c.lineTo(X + 8, Y - 13); c.lineTo(X + 13, Y - 6); c.lineTo(X + 13, Y + 10); c.fill();
  c.fillStyle = sh; c.beginPath(); c.moveTo(X + 4, Y + 9); c.lineTo(X + 4, Y - 6); c.lineTo(X + 8, Y - 11.5); c.lineTo(X + 12, Y - 6); c.lineTo(X + 12, Y + 9); c.fill();
  c.fillStyle = col; c.beginPath(); c.moveTo(X + 6, Y + 9); c.lineTo(X + 6, Y - 6); c.lineTo(X + 8, Y - 9.5); c.lineTo(X + 10, Y - 6); c.lineTo(X + 10, Y + 9); c.fill();
  c.fillStyle = dark ? '#4a4458' : '#ffffff'; c.fillRect(X + 6, Y - 5, 1, 10);
  if (lit > 0) {
    c.globalAlpha = lit; c.fillStyle = n.hi;
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + t * 3, r = 9 + (1 - lit) * 8; c.fillRect(Math.round(X + 8 + Math.cos(a) * r), Math.round(Y - 2 + Math.sin(a) * r * 0.8), 1, 1); }
    c.globalAlpha = 1;
  }
}
function ugStone(c, X, Y, e) {
  const t = G.time, g = UG.tune && World.mid === e.room ? 0.5 + 0.5 * Math.sin(t * 8) : 0;
  e.glow = 10 + g * 10;
  c.fillStyle = 'rgba(10,6,20,.4)'; c.fillRect(X + 1, Y + 13, 30, 3);
  c.fillStyle = INK; c.fillRect(X + 1, Y + 1, 30, 14); c.fillRect(X + 3, Y - 1, 26, 2);
  c.fillStyle = '#8e88a0'; c.fillRect(X + 2, Y + 1, 28, 13); c.fillRect(X + 4, Y, 24, 1);
  c.fillStyle = '#a8a2b8'; c.fillRect(X + 3, Y + 1, 26, 3);
  c.fillStyle = '#6a6480'; c.fillRect(X + 2, Y + 12, 28, 2);
  // four carved notes, one in each crystal colour
  UG_NOTES.forEach((n, i) => { const x = X + 6 + i * 6, y = Y + 6, on = UG.tune && UG.tune.list[UG.tune.i] === i && t - UG.lit[i] < 0.6;
    c.fillStyle = on ? n.hi : n.d; c.fillRect(x, y + 3, 3, 2); c.fillRect(x + 2, y - 1, 1, 4); c.fillRect(x + 2, y - 1, 2, 1); });
}
function ugHud(c) {
  const R = UG_ROOMS[World.mid], t = G.time;
  if (!(UG.tune || UG.got > 0 || t - UG.last < 1.6 || t - UG.dark < 1.1)) return;
  const n = R ? R.want.length : 0, w = 82, x0 = Math.round(W / 2 - w / 2), y0 = 4;
  c.fillStyle = 'rgba(16,10,30,.82)'; c.fillRect(x0, y0, w, n && !fl(R.flag) ? 28 : 22); c.fillStyle = '#6a5a9a'; c.fillRect(x0, y0, w, 1);
  UG_NOTES.forEach((nt, k) => {
    const lit = Math.max(0, 1 - (t - UG.lit[k]) / 0.6), dark = t - UG.dark < 1.1 && lit <= 0, X = x0 + 9 + k * 18, Y = y0 + 4;
    if (lit > 0) { c.globalAlpha = lit * 0.6; c.fillStyle = nt.c; c.fillRect(X - 3, Y - 2, 14, 18); c.globalAlpha = 1; }
    c.fillStyle = INK; c.beginPath(); c.moveTo(X + 4, Y - 1); c.lineTo(X + 9, Y + 5); c.lineTo(X + 4, Y + 15); c.lineTo(X - 1, Y + 5); c.fill();
    c.fillStyle = dark ? '#3a3448' : lit > 0 ? nt.hi : nt.d; c.beginPath(); c.moveTo(X + 4, Y + 1); c.lineTo(X + 7.5, Y + 5); c.lineTo(X + 4, Y + 13); c.lineTo(X + 0.5, Y + 5); c.fill();
    if (!dark) { c.fillStyle = lit > 0 ? '#ffffff' : nt.c; c.fillRect(X + 3, Y + 3, 2, 5); }
  });
  // one pip per note of this room's song: lit for each note struck right so far
  if (n && !fl(R.flag) && !UG.tune) for (let i = 0; i < n; i++) { const X = Math.round(W / 2 - n * 3.5 + i * 7); c.fillStyle = i < UG.got ? '#fff4c8' : '#4a3e66'; c.fillRect(X, y0 + 23, 4, 3); }
}

/* ---------- 1. the Singing Hall ---------- */
const UG_CAVE = { music: 'underglow', border: '^', ground: 'c', bg: 'geode', rate: 0.09, encOn: ';', dark: 0.78, darkCol: '#0a0618', lightR: 54,
  enc: [['glimmite', 20, 66, 71], ['geoghast', 16, 67, 72], ['lumidrake', 10, 68, 73], ['solistoise', 12, 67, 72], ['anvilord', 14, 68, 73], ['shadewick', 14, 66, 72], ['excavole', 8, 68, 74], ['montusk', 6, 70, 74]] };
const pillar = (room, id, x, y, note) => ({ id, x, y, note, room, paintE: ugPillar, glow: 12, talk: () => ugStrike(note) });
const songStone = (room, x, y, tune, first) => ({ id: room + 'stone', x, y, room, paintE: ugStone, glow: 10, talk: async () => {
  if (UG.tune) return;
  if (!fl(room + '_heard')) { setf(room + '_heard'); await say(first); }
  else await say('You press your hand to the Song Stone...');
  await ugPlay(tune);
} });
MAPS.ug1 = Object.assign({}, UG_CAVE, {
  name: 'The Underglow',
  rows: crystalize(paint(22, 17, '^', [
    ['.', 2, 4, 18, 9], ['.', 4, 2, 14, 2], ['.', 10, 1, 2, 1], ['.', 3, 13, 16, 1], ['.', 6, 14, 10, 1], ['.', 9, 15, 4, 1],
    [';', 2, 4, 2, 9], [';', 18, 4, 2, 9], [';', 4, 2, 3, 2], [';', 15, 2, 3, 2], [';', 3, 13, 3, 1], [';', 16, 13, 3, 1],
    ['K', 2, 4], ['K', 19, 4], ['K', 2, 12], ['K', 19, 12], ['<', 10, 15], ['o', 4, 2], ['o', 17, 3], ['o', 6, 14], ['o', 15, 14]]), 77),
  warps: [{ x: 10, y: 15, to: 'hollowdeep2', tx: 10, ty: 2, dir: 'down' }, { x: 10, y: 1, to: 'ug2', tx: 14, ty: 20, dir: 'up' }, { x: 11, y: 1, to: 'ug2', tx: 15, ty: 20, dir: 'up' }],
  items: [{ x: 18, y: 6, item: 'everlantern', n: 1, flag: 'i_ug1' }],
  npcs: [pillar('ug1', 'p1v', 4, 9, 0), pillar('ug1', 'p1b', 6, 5, 1), pillar('ug1', 'p1g', 15, 5, 2), pillar('ug1', 'p1r', 17, 9, 3),
    songStone('ug1', 10, 8, UG_HALL, "A smooth stone, carved all over with little notes. It's warm to the touch...|You press your hand to it, and the crystals around the hall begin to ring!")],
  use: { '11,8': () => talkTo(npc('ug1stone')) },
  signs: { '9,13': "Scratched into the rock by a long-ago explorer:|THE STONE SINGS FIRST. THEN YOU SING IT BACK." },
  blockAt: (x, y) => (y === 8 && x === 11) || (y === 1 && (x === 10 || x === 11) && !fl('ug_door')),
  glows: () => fl('ug_door') ? [[11 * 16, 1 * 16 + 4, 30]] : [[11 * 16, 1 * 16 + 4, 12]],
  draw: (c, cx, cy) => ugDoor(c, 10 * 16 - cx, 1 * 16 - cy),
  fx: c => ugHud(c),
  enter: async () => { UG.got = 0; }
});
MAPS.ug1.rows = MAPS.ug1.rows.map((r, y) => y === 13 ? r.slice(0, 9) + 'S' + r.slice(10) : r);
// the crystal door at the top of the hall: a wall of violet crystal that shatters when the tune is struck
function ugDoor(c, X, Y) {
  if (X < -40 || X > W + 8 || Y < -40 || Y > H + 8) return;
  if (UG.doorT != null) { const k = Math.min(1, (G.time - UG.doorT) / 0.9); if (k >= 1) UG.doorT = null; else {
    for (let i = 0; i < 18; i++) { const a = i * 0.7, r = k * 34; c.fillStyle = UG_NOTES[i % 4].hi; c.globalAlpha = 1 - k; c.fillRect(Math.round(X + 16 + Math.cos(a) * r), Math.round(Y + 6 + Math.sin(a) * r * 0.7), 2, 2); }
    c.globalAlpha = 1; } }
  if (fl('ug_door')) { c.fillStyle = '#120c20'; c.fillRect(X + 2, Y - 6, 28, 22); c.fillStyle = 'rgba(200,180,255,.25)'; c.fillRect(X + 4, Y - 4, 24, 20); return; }
  const g = 0.5 + 0.5 * Math.sin(G.time * 2);
  c.fillStyle = INK; c.fillRect(X, Y - 8, 32, 24);
  const shards = [[1, 15, 7, -6], [7, 15, 13, -8], [12, 15, 20, -4], [19, 15, 26, -8], [25, 15, 31, -5]];
  shards.forEach(([a, y0, b2, top], i) => { c.fillStyle = i % 2 ? '#7a5ac8' : '#9a7ae0'; c.beginPath(); c.moveTo(X + a, Y + y0); c.lineTo(X + (a + b2) / 2, Y + top); c.lineTo(X + b2, Y + y0); c.fill(); });
  c.fillStyle = `rgba(230,214,255,${(0.35 + 0.3 * g).toFixed(2)})`; for (const [a, h] of [[4, 10], [16, 14], [28, 9]]) c.fillRect(X + a, Y + 14 - h, 1, h);
}
async function ugOpenDoor() {
  await pan(11 * 16 - W / 2, 1 * 16 + 8 - H / 2, 800);
  UG_NOTES.forEach((n, i) => setTimeout(() => ugRing(i), i * 140)); await wait(700);
  await screenShake(500, 2); Snd.sfx('shatter'); setf('ug_door'); UG.doorT = G.time;
  await wait(900);
  await say('The crystal door shattered into a shower of light! The way deeper into the Underglow is open.');
  await pan();
}

/* ---------- 2. Mirror Lake ---------- */
const UG_STONES = [15, 14, 13, 12];  // the rows of stepping stones, nearest the shore first
const ugRaised = () => fl('ug_lake') ? 4 : UG.lake || 0;
async function ugRaise(n) {
  UG.lake = n; UG.rise[UG_STONES[n - 1]] = G.time; Snd.sfx('stone'); await wait(380);
}
async function ugSink() { for (const y of UG_STONES) UG.rise[y] = null; UG.lake = 0; Snd.sfx('tide'); await wait(300); }
async function ugLakeDone() {
  setf('ug_lake'); UG.lake = 4;
  UG_NOTES.forEach((n, i) => setTimeout(() => ugRing(i), i * 140)); await wait(800);
  await say('The last row of stepping stones rose out of the lake! A path leads out to the island.');
}
MAPS.ug2 = Object.assign({}, UG_CAVE, {
  name: 'Mirror Lake',
  rows: crystalize(paint(30, 22, '^', [
    ['.', 2, 2, 26, 18], ['~', 5, 4, 20, 12], ['.', 13, 8, 4, 4], ['>', 15, 9],
    [';', 2, 2, 26, 2], [';', 2, 4, 3, 12], [';', 25, 4, 3, 12], ['.', 13, 20, 4, 1], ['.', 14, 21, 2, 1],
    ['^', 2, 2, 3, 1], ['^', 25, 2, 3, 1], ['^', 2, 19, 4, 1], ['^', 24, 19, 4, 1],
    ['K', 5, 2], ['K', 24, 2], ['K', 2, 9], ['K', 27, 11], ['o', 8, 3], ['o', 21, 3], ['o', 3, 15], ['o', 26, 6], ['S', 13, 18]]), 79),
  warps: [{ x: 14, y: 21, to: 'ug1', tx: 10, ty: 2, dir: 'down' }, { x: 15, y: 21, to: 'ug1', tx: 11, ty: 2, dir: 'down' }, { x: 15, y: 9, to: 'ug3', tx: 9, ty: 12, dir: 'up' }],
  items: [{ x: 3, y: 3, item: 'wickcandy', n: 3, flag: 'i_ug2' }, { x: 26, y: 18, item: 'dawnleaf', n: 1, flag: 'i_ug3' }, { x: 13, y: 10, item: 'everlantern', n: 1, flag: 'i_ug4' }],
  npcs: [pillar('ug2', 'p2v', 5, 17, 0), pillar('ug2', 'p2b', 8, 18, 1), pillar('ug2', 'p2g', 21, 18, 2), pillar('ug2', 'p2r', 24, 17, 3),
    songStone('ug2', 10, 17, UG_LAKE, "Another Song Stone, its notes worn smooth by the damp.|You press your hand to it. Across the lake, the crystals answer!"),
    { id: 'ug2a', look: 'explorer', x: 3, y: 6, dir: 'down', tamer: { name: 'Spelunker Odile', team: [['lumidrake', 70], ['anvilord', 70], ['glimmite', 71], ['excavole', 71]], sight: 3, flag: 't_ug1', intro: "ODILE: A whole lake, under the Hollow Deep! I've been mapping it for a week. Want to see how I do it?", lose: "ODILE: I'll put you on the map. Right next to 'beaten by'.", after: "ODILE: The crystals all ring different notes. I've been humming them for days. I can't stop!" } },
    { id: 'ug2b', look: 'medium', x: 26, y: 13, dir: 'down', tamer: { name: 'Medium Amaury', team: [['geoghast', 71], ['shadewick', 71], ['wraithound', 72], ['solistoise', 72]], sight: 3, flag: 't_ug2', intro: "AMAURY: Shh. Listen. Something below us is breathing... and every crystal breathes with it.", lose: "AMAURY: It heard that battle, I'm sure of it.", after: "AMAURY: The lake gives back everything the wrong way round. Your reflection. The echoes. Even the songs." } }],
  use: { '11,17': () => talkTo(npc('ug2stone')) },
  signs: { '13,18': "A brass plate on a post, green with age:|IN THE MIRROR LAKE, EVERYTHING COMES BACK REVERSED." },
  blockAt: (x, y) => y === 17 && x === 11,
  pass: (x, y) => (x === 14 || x === 15) && UG_STONES.indexOf(y) >= 0 && UG_STONES.indexOf(y) < ugRaised(),
  glows: () => [[15 * 16 + 8, 9 * 16 + 8, 18]],
  draw: (c, cx, cy) => ugLake(c, cx, cy),
  fx: c => ugHud(c),
  enter: async () => { UG.got = 0; if (!fl('ug_lake')) UG.lake = 0; }
});
FISH_POOLS.geode = [['glimfin', 30, 0], ['lumangler', 22, 1], ['pearlet', 16, 1], ['nacrelle', 9, 2], ['sunkoi', 1.5, 3]];
FISH_SPOTS.ug2 = ['geode', 66, 72];
// the stepping stones, rising out of the lake one row at a time, and the reflection of the crystals in the water
function ugLake(c, cx, cy) {
  const n = ugRaised(), t = G.time;
  for (let i = 0; i < 4; i++) {
    const y = UG_STONES[i], up = i < n, r0 = UG.rise[y], k = up ? (r0 == null ? 1 : Math.min(1, (t - r0) / 0.5)) : 0;
    for (const x of [14, 15]) {
      const X = x * 16 - cx, Y = y * 16 - cy; if (X < -16 || X > W || Y < -16 || Y > H) continue;
      if (!up) { if (hash(x, y, 5) < 0.5) { c.fillStyle = 'rgba(160,150,190,.22)'; c.fillRect(X + 4, Y + 7, 8, 2); } continue; }
      const sink = Math.round((1 - k) * 6);
      c.fillStyle = 'rgba(200,220,255,.3)'; c.fillRect(X + 1, Y + 11, 14, 2);
      c.fillStyle = INK; c.fillRect(X + 1, Y + 2 + sink, 14, 11 - sink);
      c.fillStyle = '#8a84a0'; c.fillRect(X + 2, Y + 3 + sink, 12, 9 - sink); c.fillStyle = '#aaa4bc'; c.fillRect(X + 3, Y + 3 + sink, 10, 2);
      c.fillStyle = '#5a5470'; c.fillRect(X + 2, Y + 11, 12, 1);
    }
  }
}

/* ---------- 3. the Heart Geode ---------- */
MAPS.ug3 = Object.assign({}, UG_CAVE, {
  name: 'The Heart Geode', rate: 0, encOn: '', dark: 0.7,
  rows: paint(20, 16, '^', [
    ['.', 4, 3, 12, 10], ['.', 6, 2, 8, 1], ['.', 3, 5, 1, 6], ['.', 16, 5, 1, 6], ['.', 6, 13, 8, 1], ['.', 8, 1, 4, 1],
    ['K', 4, 3], ['K', 15, 3], ['K', 4, 12], ['K', 15, 12], ['K', 7, 1], ['K', 12, 1], ['<', 9, 13]]),
  warps: [{ x: 9, y: 13, to: 'ug2', tx: 15, ty: 10, dir: 'down' }],
  items: [{ x: 16, y: 5, item: 'wickcandy', n: 2, flag: 'i_ug5' }],
  npcs: [pillar('ug3', 'p3v', 5, 6, 0), pillar('ug3', 'p3b', 5, 10, 1), pillar('ug3', 'p3g', 14, 10, 2), pillar('ug3', 'p3r', 14, 6, 3),
    { id: 'echo', x: 9, y: 2, paintE: ugEcho, glow: 22, cond: () => !fl('ec_caught'), talk: () => echoTalk() }],
  blockAt: (x, y) => (y === 2 && x === 10) || (y === 1 && (x === 9 || x === 10)),
  use: { '10,2': () => fl('ec_caught') ? say('The dais is empty now. The little crystals round its edge still hum, very softly.') : echoTalk() },
  glows: () => [[10 * 16, 2 * 16, fl('ec_caught') ? 16 : 24]],
  draw: (c, cx, cy) => ugDais(c, 9 * 16 - cx, 1 * 16 - cy),
  fx: c => ugHud(c),
  enter: async () => { UG.got = 0; }
});
// the dais at the head of the geode, ringed with tiny crystals
function ugDais(c, X, Y) {
  c.fillStyle = INK; c.fillRect(X - 1, Y + 8, 34, 22); c.fillStyle = '#5a4a78'; c.fillRect(X, Y + 9, 32, 20);
  c.fillStyle = '#7a68a0'; c.fillRect(X + 1, Y + 9, 30, 4); c.fillStyle = '#3e3258'; c.fillRect(X, Y + 26, 32, 3);
  for (let i = 0; i < 6; i++) { const x = X + 2 + i * 6, n = UG_NOTES[i % 4]; c.fillStyle = n.d; c.fillRect(x, Y + 22, 3, 4); c.fillStyle = n.c; c.fillRect(x + 1, Y + 21, 1, 4); }
}
// Echolume asleep on the dais: dim, breathing slowly, little Zs drifting up until the song wakes it
let ECHO_DIM = null;
function ugEcho(c, X, Y, e) {
  const sp = monSprite('echolume', 48), woke = fl('ec_woke') || UG.waking, b = Math.round(Math.sin(G.time * 1.4) * 1);
  if (!woke) {
    if (!ECHO_DIM) { ECHO_DIM = mk(48, 48); const x = c2d(ECHO_DIM); x.drawImage(sp, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(24,12,56,.45)'; x.fillRect(0, 0, 48, 48); }
    c.drawImage(ECHO_DIM, X + 16 - 24, Y + 14 - 44 + b);
    for (let i = 0; i < 3; i++) { const k = (G.time * 0.5 + i / 3) % 1, zx = Math.round(X + 26 + k * 10), zy = Math.round(Y - 22 - k * 16); c.globalAlpha = 1 - k; c.fillStyle = '#e8dcff';
      c.fillRect(zx, zy, 4, 1); c.fillRect(zx + 2, zy + 1, 1, 1); c.fillRect(zx + 1, zy + 2, 1, 1); c.fillRect(zx, zy + 3, 4, 1); c.globalAlpha = 1; }
  } else c.drawImage(sp, X + 16 - 24, Y + 14 - 44 + b - Math.round((e.lift || 0) * 8));
}
async function ugStir(n) { await wait(220); if (n === 4) Snd.sfx('heart'); }
async function echoTalk() {
  if (!fl('ec_met')) {
    setf('ec_met');
    await say('A great bat of living stone is folded up on the dais, fast asleep.|Every time it breathes out, the crystals around the geode hum along.');
    await say('Words are carved into the front of the dais:|SING ME THE WHOLE SONG. WHAT THE HALL SANG, AND THEN WHAT THE LAKE SANG.');
    return;
  }
  if (!fl('ec_woke')) return say('Echolume is fast asleep. The words on the dais read:|SING ME THE WHOLE SONG. WHAT THE HALL SANG, AND THEN WHAT THE LAKE SANG.');
  const r0 = await ask('Echolume is dozing on its dais. Wake it?', ['YES', 'NO']);
  if (r0 !== 0) return;
  UG_NOTES.forEach((n, i) => setTimeout(() => ugRing(i), i * 120)); await wait(600);
  await echoFight('Echolume stretched its stone wings with a sound like a hundred bells!');
}
async function ugWake() {
  const e = npc('echo'); UG.waking = 1;
  Snd.stop(); await pan(10 * 16 - W / 2, 2 * 16 - H / 2, 700);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { ugRing(i); await wait(130); }
  await wait(300);
  World.tint = 'rgba(230,214,255,.16)'; await screenShake(900, 3); World.tint = null;
  if (e) await tween(600, t => { e.lift = Math.sin(t * Math.PI); });
  setf('ec_woke'); UG.waking = 0;
  await say('The whole song rang out through the geode... and the great stone bat opened its eyes!');
  await echoFight('Echolume swooped down from the dais!');
}
async function echoFight(intro) {
  const r = await fight({ wild: mkMon('echolume', 75), bg: 'geode', music: 'chorus', intro, noRun: true, canLose: true });
  World.p.dir = 'up'; await pan();
  if (r === 'caught') {
    setf('ec_caught'); hide('echo'); saveGame();
    await say('The crystals of the Underglow fall quiet, one by one.|Echolume has chosen to come with you!');
  } else await say(r === 'lose' ? 'Echolume folds its wings and settles back onto its dais, humming to itself.' : 'Echolume shakes off the battle and settles back onto its dais. It isn\'t going anywhere.');
  Snd.play(World.map.music);
}

/* ---------- the way in: the great geode at the bottom of the Hollow Deep ---------- */
{
  const M = MAPS.hollowdeep2, blk = M.blockAt;
  M.warps.push({ x: 10, y: 1, to: 'ug1', tx: 10, ty: 14, dir: 'up' }, { x: 11, y: 1, to: 'ug1', tx: 11, ty: 14, dir: 'up' });
  M.blockAt = (x, y) => (y === 1 && (fl('ug_open') ? x === 9 || x === 12 : x === 10 || x === 11)) || (blk ? blk(x, y) : false);
  M.use = Object.assign(M.use || {}, { '10,1': () => geodeTalk(), '11,1': () => geodeTalk() });
  M.triggers = (M.triggers || []).concat(range(9, 12).map(x => ({ x, y: 5, run: () => fl('fs_warden') && !fl('ug_open') ? geodeWakes() : null })));
  M.glows = () => [[11 * 16, 1 * 16 + 6, fl('ug_open') ? 28 : 14]];
  M.draw = (c, cx, cy) => drawGeode(c, 10 * 16 - cx, 1 * 16 - cy);
  // Ivy's fight ends right in front of the geode: it starts to sing as she leaves
  const ivy = wardenIvy;
  wardenIvy = async function (talked) { const was = fl('fs_warden'); await ivy(talked); if (!was && fl('fs_warden') && !fl('ug_open')) { await wait(500); await geodeWakes(); } };
}
function drawGeode(c, X, Y) {
  if (X < -60 || X > W + 40 || Y < -50 || Y > H + 20) return;
  const t = G.time, g = 0.5 + 0.5 * Math.sin(t * 2), open = fl('ug_open'), k = UG.splitT != null ? Math.min(1, (t - UG.splitT) / 0.8) : open ? 1 : 0;
  if (k >= 1 && UG.splitT != null && open) UG.splitT = null;
  const half = (sx, side) => {
    // one half of the geode: grey rock outside, a rim of violet crystal where it broke
    c.fillStyle = INK; c.beginPath(); c.ellipse(sx, Y + 4, 15, 13, 0, side < 0 ? Math.PI / 2 : -Math.PI / 2, side < 0 ? Math.PI * 1.5 : Math.PI / 2); c.fill();
    c.fillStyle = '#6a6078'; c.beginPath(); c.ellipse(sx, Y + 4, 14, 12, 0, side < 0 ? Math.PI / 2 : -Math.PI / 2, side < 0 ? Math.PI * 1.5 : Math.PI / 2); c.fill();
    c.fillStyle = '#857a96'; c.beginPath(); c.ellipse(sx + side * 3, Y - 1, 8, 5, 0, 0, 7); c.fill();
    c.fillStyle = '#7a5ac8'; c.fillRect(side < 0 ? sx - 3 : sx, Y - 7, 3, 23);
    for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#c8b0ff' : '#9a7ae0'; const yy = Y - 6 + i * 4.5; c.beginPath(); c.moveTo(sx, yy); c.lineTo(sx - side * 5, yy + 2); c.lineTo(sx, yy + 4); c.fill(); }
  };
  if (!open && k === 0) {
    // closed: a great round geode with a glowing crack down its middle
    c.fillStyle = `rgba(168,136,240,${(0.14 + 0.1 * g).toFixed(2)})`; c.beginPath(); c.arc(X + 16, Y + 4, 26, 0, 7); c.fill();
    c.fillStyle = INK; c.beginPath(); c.ellipse(X + 16, Y + 4, 15, 13, 0, 0, 7); c.fill();
    c.fillStyle = '#6a6078'; c.beginPath(); c.ellipse(X + 16, Y + 4, 14, 12, 0, 0, 7); c.fill();
    c.fillStyle = '#857a96'; c.beginPath(); c.ellipse(X + 12, Y - 1, 8, 5, 0, 0, 7); c.fill();
    c.fillStyle = '#4e4660'; c.fillRect(X + 4, Y + 12, 24, 3);
    c.fillStyle = fl('fs_warden') ? `rgba(230,214,255,${(0.6 + 0.4 * g).toFixed(2)})` : '#9a7ae0';
    for (const [x, y, h] of [[16, -7, 5], [15, -2, 5], [17, 3, 5], [16, 8, 6]]) c.fillRect(X + x, Y + y, 1, h);
    for (let i = 0; i < 6; i++) { const a = t * 0.6 + i * 1.05, r = 20 + Math.sin(t * 1.3 + i) * 4; c.fillStyle = i % 2 ? '#d0b0ff' : '#fff6c0'; c.fillRect(Math.round(X + 16 + Math.cos(a) * r), Math.round(Y + 4 + Math.sin(a) * r * 0.5), 1, 1); }
    return;
  }
  // open: the two halves have fallen apart, and a ladder goes down into the light between them
  const d = Math.round(k * 16);
  c.fillStyle = `rgba(220,200,255,${(0.16 + 0.12 * g).toFixed(2)})`; c.beginPath(); c.arc(X + 16, Y + 8, 24, 0, 7); c.fill();
  c.fillStyle = '#120c20'; c.fillRect(X + 16 - d, Y + 1, d * 2, 14);
  c.fillStyle = `rgba(220,200,255,${(0.3 + 0.2 * g).toFixed(2)})`; c.fillRect(X + 18 - d, Y + 3, Math.max(0, d * 2 - 4), 10);
  if (k >= 1) { c.fillStyle = '#8a6a4a'; c.fillRect(X + 9, Y + 1, 2, 15); c.fillRect(X + 21, Y + 1, 2, 15); for (let y = Y + 3; y < Y + 16; y += 4) c.fillRect(X + 9, y, 14, 2); }
  half(X + 16 - d, -1); half(X + 16 + d, 1);
  for (let i = 0; i < 8; i++) { const a = t * 0.8 + i * 0.8, r = 12 + ((t * 9 + i * 5) % 14); c.fillStyle = UG_NOTES[i % 4].hi; c.fillRect(Math.round(X + 16 + Math.cos(a) * 6), Math.round(Y + 8 - r), 1, 1); }
}
async function geodeTalk() {
  if (fl('ug_open')) return say('Light spills up from the ladder between the two halves of the geode. The crystals down there are humming.');
  if (!fl('fs_warden')) return say('A great geode, taller than you are. Something inside it glitters through a crack.');
  return geodeWakes();
}
async function geodeWakes() {
  const p = World.p; p.moving = false;
  await wait(300); await pan(11 * 16 - W / 2, 2 * 16 - H / 2, 900);
  await say('From the head of the chamber comes a sound like a struck glass bell...|The great geode is SINGING.');
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { ugRing(i); await wait(180); }
  await screenShake(700, 2); Snd.sfx('crack');
  setf('ug_open'); UG.splitT = G.time; Snd.sfx('stone');
  await wait(1000);
  await say('The geode split in two! Between the halves, a ladder leads down into a soft violet light.');
  await pan(); saveGame();
}
