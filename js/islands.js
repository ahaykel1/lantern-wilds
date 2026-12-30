'use strict';
/* ================= the OPEN SEA, past the top of Gullwing Bay, and its two islands ================= */
// After the credits Ned fits the LAMPLIGHT with a sea motor, so it can climb the swells past the bay.
// North of the Open Sea, GALECROWN ISLE hides inside a reef of currents: once one grabs the skiff it won't let
// go until you hit rock, and only one way through reaches the dock. Its peak is home to GALEWYRM.
// West of the Open Sea, LUMEN REEF lies pitch dark behind a wall of black rock. Light its three old lamps and
// turn every beam onto the Keeper's Eye, and the rock opens onto the atoll where ABYSSARD sleeps.

/* ---------- the two legendaries ---------- */
Object.assign(MV, {
  crowngale: { n: 'Crown Gale', t: 'gust', p: 100, a: 95, pp: 5, me: ['spd', 1] },
  abysspearl: { n: 'Abyss Pearl', t: 'tide', p: 100, a: 95, pp: 5, foe: ['def', -1] }
});
{
  const lnp = (p, pts, c, st = 0.04) => line48(p, pts, c, st);
  const halo = (p, cx, cy, r, n, seed) => { for (let i = 0; i < n; i++) { const a = seed + i * 2.4, d = r * (0.85 + 0.3 * ((i * 37) % 7) / 7); p.dot(cx + Math.cos(a) * d, cy + Math.sin(a) * d, i % 2 ? '#fff8b0' : '#e8f080', 0); } };
  Object.assign(SPECIES, {
    galewyrm: {
      n: 'Galewyrm', t: 'gust', t2: 'dragon', b: [100, 118, 92, 125], cr: 5, xp: 330,
      learn: [[1, 'gale'], [1, 'scaleswipe'], [1, 'windwall'], [30, 'aircut'], [36, 'drakefang'], [42, 'skydive'], [48, 'drakedance'], [54, 'wyrmflame'], [60, 'crowngale']],
      d: 'A sky dragon whose wings are stretched like a ship\'s sails. It nests on the peak of Galecrown Isle, and the wind of its wings keeps the currents spinning round the island day and night.',
      draw(p) {
        const Wh = '#e4f4f2', Wh2 = '#b8dcd8', Sa = '#4aa0b0', Sa2 = '#9ad8d8', Bl = '#f6d6a0', Hn = '#2a5a6a';
        // the curling tail with a fin
        p.f(chain([[30, 40], [38, 44], [45, 41], [45, 35]], 3.2, 1.2), Wh2);
        p.f(Pg([[44, 36], [47.5, 30], [42.5, 33]]), Sa, { k: 1 });
        // far sail-wing
        p.f(Pg([[30, 24], [34, 4], [46, 9], [42, 14], [45, 19], [38, 22], [40, 27]]), Sa, { k: 1.2 });
        p.f(Pg([[31.5, 22.5], [34.5, 7], [43, 10.5], [39.8, 14.2], [42, 18.5], [36.5, 21]]), Sa2, { flat: true, line: false });
        for (const pts of [[[31, 23], [35, 6]], [[32, 23], [43, 11]], [[33, 23], [43, 18.5]]]) lnp(p, pts, Hn);
        // body and the long neck
        p.f(E(30, 33, 9, 7.5, -0.3), Wh, { k: 1.6 });
        p.f(E(27, 35.5, 5, 4, -0.3), Bl, { flat: true, line: false });
        p.f(chain([[27, 30], [22, 23], [18, 17], [15.5, 12]], 4.4, 3), Wh, { k: 1.5 });
        p.f(chain([[25, 31], [20.5, 24], [17, 18.5]], 2, 1.6), Bl, { flat: true, line: false });
        // legs
        for (const [x, y] of [[24, 40], [33, 40]]) { p.f(K(x, y - 2, x - 1.5, y + 4, 2), Wh2); p.f(E(x - 2, y + 4.5, 2.5, 1.2), Hn, { flat: true }); }
        // near sail-wing, ribbed like a ship's sail
        p.f(Pg([[26, 26], [10, 18], [2, 24], [7, 26], [3, 31], [10, 31], [8, 36], [17, 33], [22, 31]]), Sa, { k: 1.2 });
        p.f(Pg([[24.5, 26.8], [10.5, 20], [5, 23.8], [8.8, 26], [5.8, 29.8], [11.5, 30], [10.6, 34], [17, 31.6], [21.5, 30]]), Sa2, { flat: true, line: false });
        for (const pts of [[[25, 27], [3, 24]], [[24, 28], [4, 31]], [[23, 29], [9, 35]]]) lnp(p, pts, Hn);
        // head: a long snout, backswept horns
        p.f(Pg([[16, 6.5], [21, 1.5], [19.5, 6.5]]), Hn, { k: 0.9 }); p.f(Pg([[18.5, 8], [25, 4], [22, 9]]), Hn, { k: 0.9 });
        p.f(U(E(15, 11, 5.5, 4.4, -0.2), E(9, 12.6, 4.2, 2.6, -0.15)), Wh, { k: 1.4 });
        lnp(p, [[5.5, 13.5], [11, 13.8]], Hn); p.dot(6.5, 11.6, Hn);
        p.eye(14.6, 10, { w: 3.4, h: 3.2, iris: '#f0a030', look: 'angry' });
        for (const pts of [[[3, 40], [8, 42], [14, 41]], [[38, 1], [43, 2], [46, 5]]]) lnp(p, pts, '#dff6ff');
      }
    },
    abyssard: {
      n: 'Abyssard', t: 'tide', t2: 'dragon', b: [118, 115, 108, 84], cr: 5, xp: 330,
      learn: [[1, 'ripple'], [1, 'scaleswipe'], [1, 'clamp'], [30, 'torrent'], [36, 'drakefang'], [42, 'drakedance'], [48, 'tsunami'], [54, 'wyrmflame'], [60, 'abysspearl']],
      d: 'A sea dragon from the deepest trench, holding a glowing pearl in its jaws. The old keepers of Lumen Reef lit their lamps so that ships would never wander into its dark.',
      draw(p) {
        const Nv = '#2a3a7a', Nv2 = '#3a52a0', Be = '#7a9ad0', Fn = '#3ab0c0', Ph = '#7ef8ff', Pe = '#f4f0ff';
        // the coils, back to front
        p.f(chain([[16, 30], [10, 36], [14, 43], [24, 44], [34, 42], [42, 36], [42, 28], [36, 24]], 4.2, 4.6), Nv, { k: 1.6 });
        p.f(chain([[15, 39], [24, 41.5], [33, 39.5], [39, 34]], 1.6, 1.6), Be, { flat: true, line: false });
        // a crest of fins along the back
        for (const [x, y, a] of [[11, 33, -2.4], [12.5, 42, 2.6], [24, 46, 1.6], [36, 44, 0.9], [44.5, 32, 0.1], [40, 23, -0.7]]) {
          const dx = Math.cos(a), dy = Math.sin(a); p.f(Pg([[x - dy * 2, y + dx * 2], [x + dx * 5, y + dy * 5], [x + dy * 2, y - dx * 2]]), Fn, { k: 0.9 });
        }
        p.f(chain([[36, 24], [28, 22], [22, 18], [18, 12]], 4.2, 3.4), Nv, { k: 1.6 });
        p.f(chain([[34, 26.5], [27, 24.5], [22, 21]], 1.5, 1.3), Be, { flat: true, line: false });
        // glowing lights along its length
        for (const [x, y] of [[13, 31], [11.5, 37], [16, 41], [22, 42], [29, 42], [36, 39], [40, 33], [39, 27], [32, 22], [26, 19.5], [21, 15.5]]) p.dot(x, y, Ph);
        // head: a long jaw with a pearl held in it, whiskers, fin-ears
        p.f(Pg([[19, 8], [24, 3], [22.5, 9]]), Fn, { k: 0.9 }); p.f(Pg([[21, 11], [28, 8], [24, 13]]), Fn, { k: 0.9 });
        p.f(U(E(17, 11, 5.4, 4.2, -0.25), E(10.5, 13.5, 4.6, 2.6, -0.2)), Nv2, { k: 1.4 });
        p.f(E(8, 15.5, 2.6, 2.6), Pe, { k: 1, lc: '#a8a0d8' }); p.dot(7.2, 14.8, '#ffffff');
        halo(p, 8, 15.5, 4.5, 6, 0.8);
        lnp(p, [[9, 12.5], [5, 10.5], [2, 11.5]], Ph); lnp(p, [[12, 16], [10, 20], [6.5, 21]], Ph);
        p.eye(15.5, 9.6, { w: 3.2, h: 3, iris: Ph, look: 'angry', glow: '#e8ffff' });
      }
    }
  });
  DEX.push('galewyrm', 'abyssard');
  if (typeof NO_BREED !== 'undefined') { NO_BREED.add('galewyrm'); NO_BREED.add('abyssard'); }
}

/* ---------- their signature moves ---------- */
Object.assign(SIG_FX, {
  // Crown Gale: ribbons of wind wheel up into a crown over the target, then the whole crown slams down
  async crowngale(b, side, from, to) {
    Snd.sfx('gust'); tones([[392, 0, 0.5, 1.6], [523, 0.15, 0.5, 1.5], [784, 0.35, 0.4, 0.6]], 'triangle', 0.07);
    await fxOverlay(b, 1100, t => {
      const cx = to[0], cy = to[1] - 8, lift = t < 0.6 ? t / 0.6 : 1, drop = t > 0.6 ? (t - 0.6) / 0.25 : 0;
      for (let i = 0; i < 10; i++) {
        const a = i / 10 * Math.PI * 2 + t * 10, r = 26 - lift * 8, y = cy - 26 * lift + Math.min(1, drop) * 30, x = cx + Math.cos(a) * r, yy = y + Math.sin(a) * r * 0.35;
        ctx.fillStyle = i % 2 ? '#e8fbff' : '#9ad8d8';
        ctx.fillRect(Math.round(x - Math.sin(a) * 4), Math.round(yy), 5, 1); ctx.fillRect(Math.round(x), Math.round(yy - 1), 2, 1);
        // the crown's points
        if (lift >= 1 && i % 2 === 0) { ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(x), Math.round(yy - 6), 1, 5); }
      }
      // streaks blowing across the field
      for (let i = 0; i < 12; i++) { const k = (t * 2 + i * 0.13) % 1; ctx.fillStyle = 'rgba(232,251,255,.7)'; ctx.fillRect(Math.round(W - k * (W + 40)), 20 + i * 11, 18, 1); }
      if (t > 0.85) { const k = (t - 0.85) / 0.15; ctx.fillStyle = `rgba(230,250,255,${(0.5 * (1 - k)).toFixed(2)})`; ctx.fillRect(0, 0, W, H); }
    });
    b.flash = { c: '#e8fbff', t: G.time }; b.shake = 0.6; Snd.sfx('super');
    b.burst(to, ['#e8fbff', '#9ad8d8', '#4aa0b0', '#ffffff'], 26, 90);
    await wait(200);
  },
  // Abyss Pearl: the pearl in its jaws blazes, the field goes dark as the deep, and a beam of pale light drives through
  async abysspearl(b, side, from, to) {
    tones([[98, 0, 1.0, 0.5], [147, 0.1, 0.9, 0.6], [880, 0.5, 0.5, 1.4]], 'sine', 0.08); Snd.sfx('tide');
    await fxOverlay(b, 1200, t => {
      ctx.fillStyle = `rgba(6,10,40,${(0.55 * Math.min(1, t * 3) * (t > 0.85 ? (1 - t) / 0.15 : 1)).toFixed(2)})`; ctx.fillRect(0, 0, W, H);
      const px = from[0] - 6, py = from[1] - 14, g = Math.min(1, t * 2.5);
      ctx.fillStyle = 'rgba(126,248,255,.35)'; ctx.beginPath(); ctx.arc(px, py, 4 + g * 10, 0, 7); ctx.fill();
      ctx.fillStyle = '#f4f0ff'; ctx.beginPath(); ctx.arc(px, py, 3 + g * 2, 0, 7); ctx.fill();
      if (t > 0.4) {
        const u = Math.min(1, (t - 0.4) / 0.2), ex = px + (to[0] - px) * u, ey = py + (to[1] - 6 - py) * u;
        ctx.strokeStyle = 'rgba(126,248,255,.6)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.stroke();
        ctx.strokeStyle = '#f4f0ff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.stroke(); ctx.lineWidth = 1;
      }
      // bubbles rising all over the field
      for (let i = 0; i < 16; i++) { const k = (t * 1.5 + hash(i, 1, 71)) % 1, bx = Math.round(hash(i, 2, 71) * W), by = Math.round(H - k * H); ctx.fillStyle = '#d8f6ff'; ctx.fillRect(bx, by - 1, 1, 1); ctx.fillRect(bx - 1, by, 1, 1); ctx.fillRect(bx + 1, by, 1, 1); ctx.fillRect(bx, by + 1, 1, 1); }
    });
    b.flash = { c: '#7ef8ff', t: G.time }; b.shake = 0.6; Snd.sfx('super');
    b.burst(to, ['#7ef8ff', '#f4f0ff', '#3a52a0', '#ffffff'], 26, 80);
    await wait(200);
  }
});

/* ---------- music ---------- */
Object.assign(SONGS, {
  // out on the Galecrown reef: a quick, breezy jig
  gale: { bpm: 168, ch: [
    { v: 0.05, s: 'A5 . C#6 . E6 . C#6 A5 | B5 . D6 . F#6 . D6 B5 | A5 . C#6 . E6 . A6 . | G#6 . E6 . B5 . . . | F#6 . E6 . D6 . C#6 . | B5 . C#6 . D6 . E6 . | C#6 . A5 . B5 . G#5 . | A5 . . . E5 . . .' },
    { w: 'triangle', v: 0.16, s: 'A2 . E3 . A2 . E3 . | B2 . F#3 . B2 . F#3 . | A2 . E3 . A2 . E3 . | E2 . B2 . E2 . G#2 . | D3 . A3 . D3 . A3 . | E2 . B2 . E2 . B2 . | A2 . E3 . E2 . B2 . | A2 . E3 . A2 . . .' }] },
  // battling Galewyrm on the peak
  tempest: { bpm: 180, ch: [
    { w: 'square', v: 0.045, s: 'E5 . G5 . B5 . E6 . | D6 . B5 . A5 . B5 . | C6 . B5 . A5 . G5 . | F#5 . A5 . B5 . . . | E6 . D6 . B5 . G5 . | A5 . B5 . C6 . D6 . | E6 D6 C6 B5 A5 G5 F#5 G5 | B5 . . . F#5 . B5 .' },
    { w: 'triangle', v: 0.17, s: 'E2 E3 E2 E3 E2 E3 E2 E3 | G1 G2 G1 G2 G1 G2 G1 G2 | A1 A2 A1 A2 A1 A2 A1 A2 | B1 B2 B1 B2 B1 B2 B1 B2 | E2 E3 E2 E3 E2 E3 E2 E3 | C2 C3 C2 C3 D2 D3 D2 D3 | A1 A2 A1 A2 B1 B2 B1 B2 | B1 B2 B1 B2 B1 B2 B1 B2' },
    { w: 'sine', v: 0.03, s: 'B6 - - - G6 - - - | B6 - - - D7 - - - | E7 - - - C7 - - - | D#7 - - - B6 - - - | B6 - - - G6 - - - | E7 - - - F#7 - - - | G7 - - - E7 - - - | D#7 - - - B6 - - -' }] },
  // Lumen Reef in the dark: slow, wide and cold
  lumen: { bpm: 84, ch: [
    { w: 'sine', v: 0.06, s: 'D5 - - . F5 - A5 - | G5 - - - E5 - - . | C5 - - . E5 - G5 - | F5 - - - D5 - - . | A#4 - - . D5 - F5 - | E5 - - - C#5 - - . | D5 - F5 - E5 - C#5 - | D5 - - - - - - .' },
    { w: 'triangle', v: 0.14, s: 'D2 - - - A2 - - - | C2 - - - G2 - - - | A#1 - - - F2 - - - | A1 - - - E2 - - - | G1 - - - D2 - - - | A1 - - - E2 - - - | A#1 - - - A1 - - - | D2 - - - - - - -' }] },
  // battling Abyssard in the lagoon
  abyss: { bpm: 150, ch: [
    { w: 'square', v: 0.045, s: 'D5 . . F5 . . A5 . | G#5 . . F5 . . D5 . | C#5 . . E5 . . A5 . | G5 . F5 . E5 . C#5 . | D5 . . F5 . . A5 . | A#5 . . A5 . . G5 . | F5 . E5 . D5 . C#5 . | D5 . . . A4 . . .' },
    { w: 'triangle', v: 0.18, s: 'D2 D2 D3 D2 D2 D3 D2 D2 | D2 D2 D3 D2 D2 D3 D2 D2 | A1 A1 A2 A1 A1 A2 A1 A1 | A1 A1 A2 A1 C#2 C#2 C#3 C#2 | D2 D2 D3 D2 D2 D3 D2 D2 | A#1 A#1 A#2 A#1 G1 G1 G2 G1 | A1 A1 A2 A1 A1 A1 A2 A1 | D2 D2 D3 D2 A1 A1 A2 A1' }] }
});

/* ---------- where they fight ---------- */
{
  const bg0 = battleBg;
  battleBg = function (kind) {
    if (kind !== 'galepeak' && kind !== 'abyss') return bg0(kind);
    if (BGC[kind]) return BGC[kind];
    const c = mk(W, H), x = c2d(c);
    if (kind === 'galepeak') {
      // a bright windy sky over the sea, the island's grass flattened by the wind
      for (let y = 0; y < 80; y++) { const band = Math.floor(y / 80 * 6) / 6; x.fillStyle = lerpHex('#5ab8e8', '#e4f8ff', band); x.fillRect(0, y, W, 1); }
      x.fillStyle = '#ffffff'; for (const [cx, cy, r] of [[18, 16, 6], [28, 13, 8], [40, 17, 6], [118, 26, 5], [128, 23, 7], [140, 27, 5]]) { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }
      x.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 14; i++) x.fillRect(Math.floor(hash(i, 1, 81) * W), 8 + Math.floor(hash(i, 2, 81) * 50), 10 + Math.floor(hash(i, 3, 81) * 16), 1);
      x.fillStyle = '#3f8fd0'; x.fillRect(0, 58, W, 14); x.fillStyle = '#d8f0ff'; for (let i = 0; i < 16; i++) x.fillRect(Math.floor(hash(i, 4, 81) * W), 60 + Math.floor(hash(i, 5, 81) * 10), 4, 1);
      hills(x, 70, '#5aa860', 0.08, 4, 3);
      // standing stones on the peak
      for (const [sx, h] of [[10, 18], [34, 12], [150, 16], [166, 20]]) { x.fillStyle = '#3b3448'; x.fillRect(sx - 4, 74 - h, 9, h); x.fillStyle = '#aca6b8'; x.fillRect(sx - 3, 75 - h, 7, h - 1); x.fillStyle = '#d6d2dc'; x.fillRect(sx - 3, 75 - h, 2, h - 1); }
      x.fillStyle = '#6fb860'; x.fillRect(0, 74, W, H - 74);
      for (let i = 0; i < 110; i++) { x.fillStyle = i % 3 ? '#5aa04c' : '#9ad874'; x.fillRect(Math.floor(hash(i, 6, 81) * W), 76 + Math.floor(hash(i, 7, 81) * 100), 4, 1); }
      const pc = ['#8cc86a', '#c8eca0', '#4a8a44'];
      platC(x, 136, 66, 34, 8, pc); platC(x, 48, 132, 46, 10, pc);
    } else {
      // a starless night over the lagoon; the water glows from far below
      for (let y = 0; y < 80; y++) { const band = Math.floor(y / 80 * 6) / 6; x.fillStyle = lerpHex('#04061a', '#16205a', band); x.fillRect(0, y, W, 1); }
      x.fillStyle = '#e8f0ff'; x.beginPath(); x.arc(140, 22, 9, 0, 7); x.fill(); x.fillStyle = '#04061a'; x.beginPath(); x.arc(144, 19, 8, 0, 7); x.fill();
      for (let i = 0; i < 24; i++) { x.fillStyle = i % 3 ? '#8a9ad8' : '#ffffff'; x.fillRect(Math.floor(hash(i, 1, 82) * W), Math.floor(hash(i, 2, 82) * 50), 1, 1); }
      // the black rock of the reef along the horizon
      hills(x, 60, '#0c0a1e', 0.11, 6, 5);
      x.fillStyle = '#0a1848'; x.fillRect(0, 62, W, H - 62);
      for (let i = 0; i < 60; i++) { x.fillStyle = i % 4 ? 'rgba(126,248,255,.35)' : '#7ef8ff'; x.fillRect(Math.floor(hash(i, 3, 82) * W), 64 + Math.floor(hash(i, 4, 82) * 110), i % 4 ? 3 : 1, 1); }
      x.fillStyle = 'rgba(126,248,255,.12)'; x.beginPath(); x.ellipse(W / 2, 120, 90, 30, 0, 0, 7); x.fill();
      const pc = ['#1e2a6a', '#3a52a0', '#0c1238'];
      platC(x, 136, 66, 34, 8, pc); platC(x, 48, 132, 46, 10, pc);
    }
    return (BGC[kind] = c);
  };
}

/* ---------- new sea tiles: sea stacks ('R') and coral shoals ('r') ---------- */
SOLID_OUT.add('R'); SOLID_OUT.add('r');
function seaStack(c, X, Y, tx, ty, dark) {
  const k = dark ? '#05040c' : '#2a2436', a = dark ? '#17152c' : '#6f6880', b = dark ? '#26243f' : '#9c96aa', h = dark ? '#3c3a5e' : '#cfcad6';
  const v = hash(tx, ty, 77), sx = v < 0.5 ? 0 : 1, big = (x, y) => ((x - 7 + sx) / 6.2) ** 2 + ((y - 8) / 6.6) ** 2 <= 1, small = (x, y) => ((x - 11.5 + sx * 7) / 3.4) ** 2 + ((y - 10.5) / 3.2) ** 2 <= 1;
  const fill = (x, y) => y <= 13 && (big(x + 0.5, y + 0.5) || small(x + 0.5, y + 0.5));
  // foam where the swell breaks round its foot
  R(c, X + 1, Y + 12, 14, 3, dark ? 'rgba(126,248,255,.22)' : 'rgba(255,255,255,.6)'); R(c, X + 3, Y + 15, 10, 1, dark ? 'rgba(126,248,255,.12)' : 'rgba(255,255,255,.35)');
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    if (fill(x, y)) { const lit = -(((x - 7 + sx) / 6.2) * 0.6 + ((y - 8) / 6.6) * 0.8); R(c, X + x, Y + y, 1, 1, lit > 0.45 ? h : lit > -0.2 ? b : a); }
    else if (fill(x - 1, y) || fill(x + 1, y) || fill(x, y - 1) || fill(x, y + 1)) R(c, X + x, Y + y, 1, 1, k);
  }
  // cracks and a wet line at the waterline
  R(c, X + 6 - sx, Y + 6, 1, 3, a); R(c, X + 7 - sx, Y + 9, 2, 1, a); R(c, X + 3, Y + 12, 10, 1, dark ? '#0c0a1e' : '#5a5468');
  if (!dark && v > 0.7) { R(c, X + 5 - sx, Y + 2, 3, 1, '#f6f3ec'); R(c, X + 6 - sx, Y + 1, 1, 1, '#f6f3ec'); } // a gull's perch
}
function shoal(c, X, Y, tx, ty, nb) {
  R(c, X, Y, 16, 16, '#66c4cc');
  for (let k = 0; k < 3; k++) R(c, X + Math.floor(hash(tx, ty, 40 + k) * 12), Y + Math.floor(hash(tx, ty, 50 + k) * 14), 4, 1, '#84d4d6');
  if (hash(tx, ty, 59) < 0.45) R(c, X + 2 + Math.floor(hash(tx, ty, 58) * 10), Y + 3 + Math.floor(hash(tx, ty, 57) * 9), 3, 2, '#54b0bc');
  if (hash(tx, ty, 69) < 0.3) { const cx = X + 3 + Math.floor(hash(tx, ty, 60) * 9), cy = Y + 3 + Math.floor(hash(tx, ty, 70) * 9), col = hash(tx, ty, 71) < 0.5 ? '#e0907e' : '#d8b86e'; R(c, cx, cy, 2, 2, col); R(c, cx + 2, cy - 1, 1, 2, col); }
  // the deep channels' edges
  if (!nb.u) R(c, X, Y, 16, 1, '#b4ece6'); if (!nb.d) R(c, X, Y + 15, 16, 1, '#3e9cb6');
  if (!nb.l) R(c, X, Y, 1, 16, '#b4ece6'); if (!nb.r) R(c, X + 15, Y, 1, 16, '#3e9cb6');
}
{
  const d0 = drawTile;
  drawTile = function (c, M, ch, x, y, X, Y, f) {
    if (M.indoor || (ch !== 'R' && ch !== 'r')) return d0(c, M, ch, x, y, X, Y, f);
    if (ch === 'r') return shoal(c, X, Y, x, y, nbOf(M, x, y, 'r'));
    water(c, X, Y, x, y, nbOf(M, x, y, '~Rr'), f); seaStack(c, X, Y, x, y, M.blackRock);
  };
}

/* ---------- currents: lanes of water that carry the skiff along until it hits something ---------- */
function drawCurrents(M) {
  return (c, cx, cy) => {
    const t = G.time, o = Math.floor((t * 22) % 16);
    for (const [x, y, d] of M.curList) {
      const X = x * 16 - cx, Y = y * 16 - cy; if (X < -16 || Y < -16 || X > W || Y > H) continue;
      c.fillStyle = 'rgba(30,90,170,.35)'; c.fillRect(X, Y, 16, 16);
      for (const s of [0, 8]) {
        const p = (o + s) % 16;
        c.fillStyle = s ? 'rgba(232,251,255,.55)' : '#e8fbff';
        if (d === 'up') { c.fillRect(X + 7, Y + 15 - p, 2, 1); c.fillRect(X + 5, Y + 16 - p, 2, 1); c.fillRect(X + 9, Y + 16 - p, 2, 1); }
        else if (d === 'down') { c.fillRect(X + 7, Y + p, 2, 1); c.fillRect(X + 5, Y + p - 1, 2, 1); c.fillRect(X + 9, Y + p - 1, 2, 1); }
        else if (d === 'left') { c.fillRect(X + 15 - p, Y + 7, 1, 2); c.fillRect(X + 16 - p, Y + 5, 1, 2); c.fillRect(X + 16 - p, Y + 9, 1, 2); }
        else { c.fillRect(X + p, Y + 7, 1, 2); c.fillRect(X + p - 1, Y + 5, 1, 2); c.fillRect(X + p - 1, Y + 9, 1, 2); }
      }
    }
  };
}
function drift() {
  const M = World.map, p = World.p;
  if (!S.boat || !M.cur || World.busy || p.mv) return;
  const d = M.cur[p.x + ',' + p.y];
  if (!d) { p.drift = false; return; }
  const [dx, dy] = DIRS[d];
  if (!canWalk(p.x + dx, p.y + dy, p)) { p.drift = false; return; } // pushed up against rock: you can steer off
  if (!p.drift) {
    Snd.sfx('gust'); p.drift = true;
    if (!fl('gc_cur')) { setf('gc_cur'); run(() => say("A current grabbed the LAMPLIGHT!|It won't let go until you run up against a rock.")).then(drift); return; }
  }
  p.dir = d; p.mv = { fx: p.x, fy: p.y, t: 0, d: 0.09 }; p.x += dx; p.y += dy;
}
{
  const os0 = World.onStep;
  World.onStep = function () { os0.call(this); drift(); };
}

/* ---------- the swells at the top of Gullwing Bay, and Ned's sea motor ---------- */
{
  const B = MAPS.bay, b0 = B.blockAt;
  for (let x = 0; x < 40; x++) B.warps.push({ x, y: 0, to: 'widesea', tx: x, ty: 34, dir: 'up' });
  B.blockAt = (x, y) => (b0 && b0(x, y)) || (S.boat && y <= 1 && !fl('sea_motor'));
  // big swells rolling in from the open sea along the top of the bay
  const d0 = B.draw;
  B.draw = (c, cx, cy) => {
    d0(c, cx, cy);
    if (-cy > H || 32 - cy < -8) return;
    c.fillStyle = 'rgba(20,50,130,.22)'; c.fillRect(-cx, -cy, 40 * 16, 32);
    for (let r = 0; r < 2; r++) for (let x = 0; x < 40; x++) {
      const X = x * 16 - cx, ph = (G.time * 0.9 + x * 0.23 + r * 0.5) % 1, Y = r * 16 - cy + 4 + Math.round(ph * 7); if (X < -16 || X > W) continue;
      // a rolling crest that curls over at one end
      c.fillStyle = `rgba(255,255,255,${(0.85 - ph * 0.5).toFixed(2)})`; c.fillRect(X + 2, Y, 11, 1); c.fillRect(X + 1, Y + 1, 2, 1); c.fillRect(X + 12, Y - 1, 2, 1);
      c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(X + 3, Y + 2, 8, 1);
    }
  };
  const st1 = World.step;
  World.step = function (d, runF) {
    const r = st1.call(this, d, runF);
    if (!r && S.boat && this.mid === 'bay' && d === 'up' && this.p.y === 2 && !fl('sea_motor') && !this.busy && G.time - (this.swellT || 0) > 1.2)
      run(async () => { await say(fl('ch5') ? "Big swells roll in from the open sea. The LAMPLIGHT's little motor can't climb them.|Ned in Rillmouth might know what to do." : "Big swells roll in from the open sea. The LAMPLIGHT's little motor can't climb them."); this.swellT = G.time; });
    return r;
  };
  // Ned has been saving a proper sea motor for the day the LAMPLIGHT needed one
  const ned = MAPS.rillmouth.npcs.find(n => n.id === 'ned2'), t0 = ned.talk;
  ned.talk = async n => {
    if (!fl('ch5') || fl('sea_motor')) return t0(n);
    if (!fl('skiff')) await t0(n);
    await say("NED: The new Lightbearer, in my harbor! Ha!|Listen, {P}. I've been saving something for a day like this. Come see.");
    await fade(1, 300); Snd.sfx('tock'); await wait(250); Snd.sfx('tock'); await wait(250); Snd.sfx('iron'); await wait(300); await fade(0, 300);
    setf('sea_motor'); Snd.jingle('item');
    await say("Ned fitted the LAMPLIGHT with a big sea motor!|Now she can climb the swells past the top of Gullwing Bay.");
    return say("NED: Out past the bay there's the open sea, and two islands nobody's set foot on in a hundred years.|Galecrown to the north, ringed by currents. And Lumen Reef to the west, dark as ink since its lamps went out.|Bring her back in one piece!");
  };
  // old Wynn remembers the reef's lamps
  const wy = B.npcs.find(n => n.id === 'wynn'), w0 = wy.talk;
  wy.talk = async n => {
    if (!fl('ch5') || !fl('wynn_gift') || fl('lr_open')) return w0(n);
    return say("WYNN: Going out past the swells, are you? Then listen to an old keeper.|My grandmother kept the three lamps of LUMEN REEF. A wall of black rock hides that reef's heart, she said, and only the lamps can open it.|\"All three lights upon the KEEPER'S EYE,\" she used to sing, \"and the black rock lets you pass.\"");
  };
  // the sailor at Lastlight has heard about the motor
  const ll = MAPS.lastlight && MAPS.lastlight.npcs.find(n => n.id === 'lls');
  if (ll) { const l0 = ll.talk; ll.talk = n => fl('sea_motor') ? say("SAILOR: You took that little red skiff out past the swells? To the islands?|Ha! The currents round Galecrown would spin me like a top. Rather you than me!") : l0(n); }
}

/* ---------- THE OPEN SEA ---------- */
const seaEdge = (to, n, y0, y1, horiz) => range(0, n - 1).map(i => horiz ? { x: i, y: y0, to, tx: i, ty: y1, dir: y0 === 0 ? 'up' : 'down' } : { x: y0, y: i, to, tx: y1, ty: i, dir: y0 === 0 ? 'left' : 'right' });
MAPS.widesea = {
  name: 'The Open Sea', music: 'sea', border: '~', bg: 'shore', rate: 0.05, encOn: '"~',
  enc: [['skyray', 22, 54, 58], ['galecrest', 18, 54, 58], ['deluglop', 16, 54, 58], ['reefclaw', 14, 54, 58], ['beaconcrab', 10, 55, 58], ['nacrelle', 8, 55, 58], ['lumangler', 8, 55, 58]],
  rows: paint(40, 36, '~', [
    // sea stacks
    ['R', 6, 29], ['R', 7, 30], ['R', 22, 24], ['R', 33, 18], ['R', 34, 19], ['R', 12, 11], ['R', 27, 6], ['R', 3, 16], ['R', 36, 31], ['R', 16, 4], ['R', 9, 22], ['R', 25, 15], ['R', 37, 7],
    // the sandbar, with a palm and a sign
    [':', 15, 13, 7, 3], [':', 16, 12, 4, 1], ['J', 16, 13], ['S', 20, 13], ['o', 21, 15],
    // a rocky islet to the southeast
    [':', 28, 26, 5, 3], ['o', 28, 26], ['o', 32, 28],
    // a scrap of sand far to the northwest
    [':', 4, 5, 3, 2]]),
  warps: [...seaEdge('bay', 40, 35, 1, true), ...seaEdge('galesea', 40, 0, 34, true), ...seaEdge('lightsea', 36, 0, 38, false)],
  signs: { '20,13': "THE OPEN SEA|North: GALECROWN ISLE. The currents around it never rest.|West: LUMEN REEF. Its lamps went dark long ago.|South: Gullwing Bay and Rillmouth harbor." },
  items: [{ x: 5, y: 5, item: 'wickcandy', n: 2, flag: 'i_ws1' }, { x: 18, y: 12, item: 'dawnleaf', n: 1, flag: 'i_ws2' }, { x: 31, y: 26, item: 'fulltonic', n: 2, flag: 'i_ws3' }],
  npcs: [
    { id: 'wss', look: 'sailor', x: 17, y: 14, dir: 'down', tamer: { name: 'Sailor Brann', team: [['beaconcrab', 60], ['skyray', 60], ['deluglop', 61]], sight: 3, flag: 't_ws1', intro: "BRANN: A skiff that small, all the way out here? You've got guts. Let's see if your wildlings do!", lose: "BRANN: Capsized!", after: "BRANN: Galecrown's currents carry you round and round. Watch which rock each one runs you into." } },
    { id: 'wsd', look: 'ace', x: 30, y: 27, dir: 'left', tamer: { name: 'Dragon Tamer Wen', team: [['glintwyrm', 61], ['basalisk', 62], ['lumidrake', 63]], sight: 3, flag: 't_ws2', intro: "WEN: I've sailed every sea looking for the dragons of the old songs. One on Galecrown's peak, one in the dark of Lumen Reef!|Show me you're worthy of meeting them!", lose: "WEN: Your wildlings fly like dragons themselves.", after: "WEN: If the songs are true, the reef's dragon sleeps behind the black rock. Find the lamps." } },
    { id: 'wsg', spr: 'skyray', x: 9, y: 18, dir: 'down', talk: async () => say('A wild Skyray glides low over the waves, riding the wind off the swells.') }],
  draw: (c, cx, cy) => drawMoored('widesea')(c, cx, cy)
};
FISH_SPOTS.widesea = ['far', 54, 58];

/* ---------- GALECROWN ISLE: a windswept peak inside a reef of currents ---------- */
{
  const ops = [
    // the island
    [':', 8, 1, 24, 13], ['.', 9, 2, 22, 11], ['^', 13, 2, 14, 6], ['.', 14, 3, 12, 3], ['=', 19, 6, 2, 2], ['=', 19, 8, 2, 5],
    ['o', 14, 3], ['o', 25, 3], ['o', 14, 5], ['o', 25, 5], ['T', 10, 3], ['T', 29, 3], ['T', 10, 11], ['T', 29, 11], ['T', 9, 7],
    ['"', 10, 8, 3, 3], ['"', 27, 8, 3, 3], ['"', 14, 9, 3, 2], ['S', 22, 12], ['+', 20, 13, 1, 2], ['*', 23, 9], ['*', 16, 11], ['o', 30, 6]
  ];
  // the reef: shoals everywhere, cut through by one-way lanes of current
  const cur = {}, rows = paint(40, 36, '~', ops).map(r => r.split(''));
  for (let y = 16; y <= 33; y++) for (let x = 0; x < 40; x++) rows[y][x] = 'r';
  const D4 = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const lane = (x, y, d, n) => { const [dx, dy] = D4[d]; for (let i = 0; i < n; i++) { const X = x + dx * i, Y = y + dy * i; rows[Y][X] = '~'; cur[X + ',' + Y] = d; } };
  const rk = (x, y) => { rows[y][x] = 'R'; delete cur[x + ',' + y]; };
  // the one way through: up from the middle mouth, right, up, left, up, right... and up through the gap in the wall
  lane(19, 33, 'up', 5); rk(19, 28);
  lane(20, 29, 'right', 7); rk(27, 29);
  lane(18, 29, 'left', 5); lane(13, 29, 'down', 5);
  lane(26, 28, 'up', 4); rk(26, 24);
  lane(26, 30, 'down', 4);
  lane(25, 25, 'left', 11); rk(14, 25);
  lane(15, 24, 'up', 5); rk(15, 19);
  lane(15, 26, 'down', 3);
  lane(16, 20, 'right', 4); lane(20, 20, 'up', 5);
  lane(14, 20, 'left', 7); lane(7, 20, 'down', 14);
  // a long tease round the east side that only ever spits you back out
  lane(27, 25, 'right', 7); rk(34, 25);
  lane(33, 26, 'down', 8);
  lane(33, 24, 'up', 6); rk(33, 18);
  lane(34, 19, 'right', 4); lane(38, 19, 'down', 15);
  lane(32, 19, 'left', 10); rk(22, 19);
  lane(23, 18, 'up', 2);
  rk(22, 17); lane(24, 17, 'right', 14); lane(38, 17, 'down', 2);
  // a second mouth, west of the first, that loops you straight back out
  lane(11, 33, 'up', 7); rk(11, 26);
  lane(12, 27, 'right', 2); lane(14, 27, 'down', 2);
  lane(10, 27, 'left', 1); lane(9, 27, 'down', 7);
  // the ebb: the one current that runs out from the island side
  lane(5, 16, 'down', 18);
  // a few stacks standing in the calm water around the reef
  for (const [x, y] of [[2, 34], [31, 34], [1, 12], [37, 4], [3, 2], [34, 11]]) rows[y][x] = 'R';
  const M = MAPS.galesea = {
    name: 'Galecrown Isle', music: 'gale', border: '~', bg: 'shore', rate: 0.1, encOn: '"',
    borderAt: (x, y) => y >= 16 && y <= 33 ? 'r' : '~',
    enc: [['galecrest', 25, 56, 60], ['skyray', 20, 56, 60], ['thornowl', 16, 56, 59], ['wraithound', 10, 57, 60], ['astrelle', 6, 58, 60]],
    rows: rows.map(r => r.join('')), cur,
    warps: seaEdge('widesea', 40, 35, 1, true),
    signs: { '22,12': "GALECROWN ISLE|The wind here never stops. Neither do the currents.|Leaving? Ride the ebb current down the west side of the reef." },
    items: [{ x: 11, y: 5, item: 'fulltonic', n: 2, flag: 'i_gc1' }, { x: 28, y: 6, item: 'wickcandy', n: 2, flag: 'i_gc2' }, { x: 15, y: 4, item: 'starlantern', n: 3, flag: 'i_gc3' }],
    npcs: [
      { id: 'pell', look: 'ranger', x: 17, y: 11, dir: 'down', talk: () => pellTalk() },
      { id: 'gwyrm', x: 19, y: 4, px: 8, dir: 'down', paintE: drawGale, cond: () => !fl('gw_caught'), talk: () => galeTalk() }],
    use: { '20,4': () => galeTalk(), '18,4': () => galeTalk(), '21,4': () => galeTalk() },
    blockAt: (x, y) => !fl('gw_caught') && x >= 18 && x <= 21 && y >= 3 && y <= 4 && !(x === 19 && y === 4)
  };
  M.curList = Object.entries(cur).map(([k, d]) => { const [x, y] = k.split(',').map(Number); return [x, y, d]; });
  const dc = drawCurrents(M);
  M.draw = (c, cx, cy) => { dc(c, cx, cy); for (let y = 6; y <= 7; y++) for (const x of [19, 20]) stairsT(c, x * 16 - cx, y * 16 - cy); drawMoored('galesea')(c, cx, cy); };
  // the wind never stops: streaks blowing across the island
  M.fx = (c, cx, cy) => {
    for (let i = 0; i < 9; i++) {
      const k = (G.time * (0.45 + hash(i, 1, 83) * 0.3) + hash(i, 2, 83)) % 1, X = Math.round(W + 20 - k * (W + 60)), Y = Math.round(hash(i, 3, 83) * H + Math.sin(G.time * 2 + i) * 3);
      c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(X, Y, 14 + (i % 3) * 6, 1); c.fillRect(X + 6, Y - 1, 5, 1);
    }
  };
}
FISH_SPOTS.galesea = ['far', 55, 59];

async function pellTalk() {
  if (fl('gw_caught')) return say("SKYWATCHER PELL: Galewyrm chose you! The currents are already slowing, can you feel it?|...No? Well. They're slowing a LITTLE.");
  return say("SKYWATCHER PELL: You made it through the reef! I came out here to watch the weather, and the currents kept me.|The old songs say a dragon with sails for wings nests on the peak. The wind off its wings keeps the sea spinning round this island.|It's up there right now. Go and see. Just... mind its temper.");
}
// Galewyrm in the world: a big sprite in the wind on its peak
function drawGale(c, X, Y, e) {
  const t = G.time, z = 64, cx = X + 8, base = Y + 12, a = e.alpha == null ? 1 : e.alpha;
  if (a <= 0) return;
  c.globalAlpha = a;
  c.fillStyle = 'rgba(20,40,60,.25)'; c.fillRect(cx - 22, base, 44, 3); c.fillRect(cx - 15, base - 1, 30, 5);
  const bob = Math.round(Math.sin(t * 2) * 1.5) - Math.round((e.lift || 0) * 10);
  c.drawImage(monSprite('galewyrm', z), Math.round(cx - z / 2), Math.round(base - z + 2 + bob));
  // the wind ribbons it keeps around itself
  for (let i = 0; i < 6; i++) {
    const k = (t * 0.8 + i / 6) % 1, ang = k * Math.PI * 2, r = 30 + (e.lift || 0) * 10;
    c.fillStyle = i % 2 ? 'rgba(232,251,255,.8)' : 'rgba(154,216,216,.8)';
    c.fillRect(Math.round(cx + Math.cos(ang) * r), Math.round(base - 26 + Math.sin(ang) * r * 0.4), 6, 1);
  }
  c.globalAlpha = 1;
}
async function galeTalk() {
  const n = npc('gwyrm'); if (!n) return;
  const p = World.p;
  if (!fl('gw_met')) {
    setf('gw_met');
    await say('A great white dragon rests on the peak, its sail-wings folded against the wind.|It turns its head... and fixes one amber eye on you.');
  } else await say('Galewyrm watches you from its peak. The wind howls around it.');
  const r0 = await ask('Approach Galewyrm?', ['YES', 'NO']);
  if (r0 !== 0) return say('The wind tugs at your sleeves as you step back.');
  // the wind drops dead... then it rises
  Snd.stop(); World.tint = 'rgba(232,251,255,.12)';
  await wait(500);
  Snd.sfx('gust'); await tween(700, t => { n.lift = Math.sin(t * Math.PI) * 0.6; });
  roar(0.07); await screenShake(800, 3);
  World.tint = null;
  await say("Galewyrm unfurled its great sail-wings and the wind came roaring back!");
  const r = await fight({ wild: mkMon('galewyrm', 70), bg: 'galepeak', music: 'tempest', intro: 'Galewyrm swept down from the peak!', noRun: true, canLose: true });
  p.dir = 'up';
  if (r === 'caught') {
    setf('gw_caught'); hide('gwyrm'); saveGame();
    await say('The wind on the peak falls quiet for the first time in a hundred years.|Galewyrm has chosen to sail with you!');
  } else await say(r === 'lose' ? "Galewyrm folds its wings and settles back onto its peak, watching the sea." : "Galewyrm shakes off the battle and settles back onto its peak. It isn't going anywhere.");
  Snd.play(World.map.music);
}

/* ---------- LUMEN REEF: three dark lamps, a wall of black rock, and a hidden atoll ---------- */
const REEF_LAMPS = [[26, 5], [32, 17], [25, 28]], EYE = [14, 17];
const LDIRS = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];
const lum = () => S.lumen || (S.lumen = { on: [0, 0, 0], d: [1, 3, 3] });
// where a lamp's beam runs: from the lamp, tile by tile, until it strikes rock or leaves the reef
function beamOf(i) {
  const [x0, y0] = REEF_LAMPS[i], [dx, dy] = LDIRS[fl('lr_open') ? [5, 6, 7][i] : lum().d[i]], M = MAPS.lightsea;
  let x = x0, y = y0;
  for (let k = 0; k < 60; k++) {
    x += dx; y += dy;
    if (x < 0 || y < 0 || x >= M.w || y >= M.h) return { x, y, eye: false };
    if (x === EYE[0] && y === EYE[1]) return { x, y, eye: true };
    if ('Rr'.includes(M.rows[y][x])) return { x, y, eye: false };
  }
  return { x, y, eye: false };
}
const eyeHits = () => [0, 1, 2].filter(i => (fl('lr_open') || lum().on[i]) && beamOf(i).eye).length;
{
  const ops = [
    // the wall of black rock, two stacks thick, from one end of the reef to the other
    ['R', 13, 0, 2, 36],
    // the hidden atoll: a ring of sand round a glowing lagoon
    [':', 1, 8, 11, 20], ['.', 2, 9, 9, 18], ['~', 4, 11, 5, 8], ['+', 6, 17, 1, 2], ['=', 9, 17, 2, 1], ['=', 9, 18, 1, 2], ['=', 6, 19, 3, 1],
    ['J', 2, 9], ['J', 10, 9], ['J', 2, 26], ['J', 10, 26], ['J', 3, 22], ['"', 7, 22, 3, 3], ['"', 2, 13, 2, 3], ['S', 8, 20], ['o', 9, 11],
    // the three lamp-rocks
    [':', 25, 4, 3, 3], [':', 31, 16, 3, 3], [':', 24, 27, 3, 3], ['S', 33, 16],
    // black stacks scattered over the reef
    ['R', 20, 9], ['R', 28, 12], ['R', 36, 8], ['R', 19, 25], ['R', 35, 24], ['R', 30, 33], ['R', 22, 2], ['R', 37, 13], ['R', 17, 31], ['R', 29, 21], ['R', 33, 3], ['R', 18, 15],
    // a sandbar at the mouth of the reef with a warning on it
    [':', 35, 29, 3, 2], ['S', 36, 29]
  ];
  const M = MAPS.lightsea = {
    name: 'Lumen Reef', music: 'lumen', border: '~', bg: 'shore', rate: 0.05, encOn: '"~',
    dark: 0.86, darkCol: '#040818', lightR: 50, blackRock: true,
    borderAt: (x, y) => x === 13 || x === 14 ? 'R' : '~',
    enc: [['lumangler', 24, 56, 60], ['nacrelle', 16, 56, 60], ['deluglop', 14, 56, 60], ['wraithound', 14, 57, 61], ['beaconcrab', 10, 57, 60], ['glimfin', 10, 55, 58]],
    rows: paint(40, 36, '~', ops).map((r, y) => y === EYE[1] ? r.slice(0, 13) + '~~' + r.slice(15) : r),
    warps: seaEdge('widesea', 36, 39, 1, false),
    signs: {
      '36,29': "LUMEN REEF|Three lamps once lit the way through the black rock. They went dark when the last keeper left.|Sail with care.",
      '33,16': "An old brass plaque, green with age:|ALL THREE LIGHTS UPON THE KEEPER'S EYE, AND THE BLACK ROCK LETS YOU PASS.",
      '8,20': "The water in the lagoon glows faintly... from very, very far down."
    },
    items: [{ x: 3, y: 24, item: 'wickcandy', n: 2, flag: 'i_lr1' }, { x: 9, y: 10, item: 'dawnleaf', n: 1, flag: 'i_lr2' }, { x: 24, y: 29, item: 'starlantern', n: 3, flag: 'i_lr3' }, { x: 37, y: 30, item: 'fulltonic', n: 1, flag: 'i_lr4' }],
    npcs: [{ id: 'abyss', x: 6, y: 16, dir: 'down', paintE: drawAbyss, glow: 16, cond: () => !fl('ab_caught'), talk: () => abyssTalk() }],
    use: Object.fromEntries(REEF_LAMPS.map(([x, y], i) => [x + ',' + y, () => turnLamp(i)])),
    blockAt: (x, y) => REEF_LAMPS.some(([lx, ly]) => lx === x && ly === y) || (!fl('lr_open') && y === EYE[1] && (x === 13 || x === 14)),
    lit: () => true,
    glows: () => {
      const out = REEF_LAMPS.map(([x, y], i) => [x * 16 + 8, y * 16 + 2, fl('lr_open') || lum().on[i] ? 34 : 9]);
      const h = eyeHits(); out.push([EYE[0] * 16 + 8, EYE[1] * 16 + 8, fl('lr_open') ? 40 : 8 + h * 9]);
      for (const [x, y] of [[5, 13], [7, 15], [5, 17]]) out.push([x * 16 + 8, y * 16 + 8, 20]);
      return out;
    },
    draw: (c, cx, cy) => { drawReef(c, cx, cy); drawMoored('lightsea')(c, cx, cy); },
    fx: (c, cx, cy) => drawBeams(c, cx, cy)
  };
}
FISH_SPOTS.lightsea = ['dark', 55, 60];

// the lamps, the Keeper's Eye in the black rock, and the glowing lagoon
function drawReef(c, cx, cy) {
  for (let i = 0; i < 3; i++) {
    const [x, y] = REEF_LAMPS[i], X = x * 16 - cx, Y = y * 16 - cy; if (X < -24 || Y < -40 || X > W + 8 || Y > H + 8) continue;
    const on = fl('lr_open') || lum().on[i], [dx, dy] = LDIRS[fl('lr_open') ? [5, 6, 7][i] : lum().d[i]];
    // a squat stone pillar with a brass lamp-head that turns
    R(c, X + 3, Y + 13, 10, 2, 'rgba(0,0,0,.3)');
    R(c, X + 4, Y + 2, 8, 13, '#231a2b'); R(c, X + 5, Y + 3, 6, 11, '#6a6478'); R(c, X + 5, Y + 3, 2, 11, '#8a8498'); R(c, X + 5, Y + 7, 6, 1, '#4a4458');
    R(c, X + 2, Y - 6, 12, 9, '#231a2b'); R(c, X + 3, Y - 5, 10, 7, '#b8862e'); R(c, X + 3, Y - 5, 10, 1, '#e8b84a');
    R(c, X + 5, Y - 4, 6, 5, on ? '#fff3b0' : '#3a3046'); if (on) R(c, X + 6, Y - 3, 2, 2, '#ffffff');
    R(c, X + 6, Y - 9, 4, 3, '#231a2b'); R(c, X + 7, Y - 8, 2, 1, '#b8862e');
    // the lens hood shows which way it points
    R(c, X + 7 + dx * 6, Y - 2 + dy * 5, 2, 2, on ? '#ffe27a' : '#5a5068');
  }
  // the Keeper's Eye: a carved stone in the wall, and its twin behind it, until they sink
  const open = fl('lr_open'), sink = World.eyeSink || 0;
  if (!open || sink) {
    for (const x of [13, 14]) {
      const X = x * 16 - cx, Y = EYE[1] * 16 - cy + Math.round(sink * 14); if (X < -16 || Y < -16 || X > W || Y > H) continue;
      c.save(); c.beginPath(); c.rect(X - 2, EYE[1] * 16 - cy - 4, 20, 20); c.clip();
      seaStack(c, X, Y, x, EYE[1], true);
      if (x === 14) {
        const h = open ? 3 : eyeHits(), g = 0.35 + 0.15 * Math.sin(G.time * 3) + h * 0.2;
        R(c, X + 4, Y + 5, 8, 5, '#05040c'); R(c, X + 5, Y + 6, 6, 3, h ? `rgba(255,236,140,${Math.min(1, g).toFixed(2)})` : 'rgba(126,248,255,.4)'); R(c, X + 7, Y + 6, 2, 3, h ? '#fff8d0' : '#7ef8ff');
      }
      c.restore();
    }
  }
  if (open && !sink) {
    // the open channel glimmers
    for (const x of [13, 14]) { const X = x * 16 - cx, Y = EYE[1] * 16 - cy, a = 0.3 + 0.15 * Math.sin(G.time * 3 + x); c.fillStyle = `rgba(255,236,140,${a.toFixed(2)})`; c.fillRect(X, Y + 3, 16, 1); c.fillRect(X + 2, Y + 12, 12, 1); }
  }
  // light welling up from the bottom of the lagoon
  for (let i = 0; i < 6; i++) {
    const x = 4 + (i % 3) * 2 + 0.5, y = 12 + Math.floor(i / 3) * 4 + 1, X = x * 16 - cx, Y = y * 16 - cy, a = 0.18 + 0.1 * Math.sin(G.time * 1.5 + i);
    if (X < -24 || Y < -24 || X > W + 24 || Y > H + 24) continue;
    c.fillStyle = `rgba(126,248,255,${a.toFixed(2)})`; c.fillRect(Math.round(X - 6), Math.round(Y), 12, 1); c.fillRect(Math.round(X - 3), Math.round(Y + 3), 6, 1);
  }
}
// beams of light, drawn over the dark
function drawBeams(c, cx, cy) {
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) {
    if (!fl('lr_open') && !lum().on[i]) continue;
    const [x0, y0] = REEF_LAMPS[i], b = beamOf(i), sx = x0 * 16 + 8 - cx, sy = y0 * 16 - 1 - cy, ex = b.x * 16 + 8 - cx, ey = b.y * 16 + 8 - cy;
    const g = c.createLinearGradient(sx, sy, ex, ey); g.addColorStop(0, 'rgba(255,230,140,.55)'); g.addColorStop(1, 'rgba(255,230,140,.12)');
    c.strokeStyle = g; c.lineWidth = 9; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.stroke();
    c.strokeStyle = 'rgba(255,248,210,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.stroke();
    if (b.eye) { c.fillStyle = 'rgba(255,240,170,.5)'; c.beginPath(); c.arc(ex, ey, 7 + Math.sin(G.time * 6) * 1.5, 0, 7); c.fill(); }
  }
  c.restore(); c.lineWidth = 1;
}
async function turnLamp(i) {
  const L = lum();
  if (fl('lr_open')) return say('The old lamp burns steadily, its beam fixed on the Keeper\'s Eye.');
  if (!L.on[i]) {
    await say('An old lamp, cold and dark. Its brass head still turns on its pillar.|You hold your Lantern up to the wick...');
    L.on[i] = 1; Snd.sfx('ember'); tones([[523, 0, 0.3, 1.5], [784, 0.12, 0.4, 1.2]], 'triangle', 0.06);
    await say('The lamp flared to life! A beam of light stretched out over the black water.');
    if (beamOf(i).eye) await eyeFlash();
  }
  for (;;) {
    const r = await ask('Turn the lamp?', ['LEFT', 'RIGHT', 'LEAVE IT']);
    if (r === 2 || r < 0) return;
    const before = beamOf(i).eye;
    L.d[i] = (L.d[i] + (r === 0 ? 7 : 1)) % 8; Snd.sfx('tock'); await wait(160);
    if (beamOf(i).eye && !before) { await eyeFlash(); if (eyeHits() === 3) return openReef(); }
  }
}
async function eyeFlash() {
  Snd.sfx('heart'); const h = eyeHits();
  await say(h === 3 ? 'Far off in the black rock, something blazes like a second moon!' : h === 2 ? 'Far off in the black rock, something flashes brightly!' : 'Far off in the black rock, something glints in the light...');
}
async function openReef() {
  const p = World.p;
  await wait(300);
  await pan(EYE[0] * 16 + 8 - W / 2, EYE[1] * 16 + 8 - H / 2, 1100);
  tones([[73, 0, 1.6, 0.5], [110, 0.2, 1.4, 0.6], [880, 0.6, 0.8, 1.5]], 'sawtooth', 0.05);
  await screenShake(900, 2);
  setf('lr_open'); World.eyeSink = 0.001; Snd.sfx('stone');
  await tween(1300, t => { World.eyeSink = Math.max(0.001, t); });
  World.eyeSink = 0; Snd.sfx('tide');
  await wait(400);
  await say("The Keeper's Eye drank in all three beams... and sank beneath the waves!|A channel has opened through the black rock.");
  await pan(); p.mv = null;
}
// Abyssard in the world: two lights deep in the lagoon, until it rises
function drawAbyss(c, X, Y, e) {
  const t = G.time, z = 64, cx = X + 8, base = Y + 12, rise = e.rise || 0;
  if (rise <= 0) {
    // far below: two eyes and the glow of its pearl
    const a = 0.45 + 0.2 * Math.sin(t * 1.3);
    c.fillStyle = `rgba(126,248,255,${(a * 0.4).toFixed(2)})`; c.beginPath(); c.ellipse(cx - 6, base - 8, 12, 5, 0, 0, 7); c.fill();
    c.fillStyle = `rgba(126,248,255,${a.toFixed(2)})`; c.fillRect(cx + 1, base - 12, 3, 1); c.fillRect(cx + 7, base - 12, 3, 1);
    c.fillStyle = `rgba(244,240,255,${a.toFixed(2)})`; c.fillRect(cx - 9, base - 9, 3, 3);
    return;
  }
  c.save(); c.beginPath(); c.rect(cx - 48, base - 90, 96, 90); c.clip();
  const bob = Math.round(Math.sin(t * 1.8) * 1.5);
  c.drawImage(monSprite('abyssard', z), Math.round(cx - z / 2), Math.round(base - z * rise + 6 + bob));
  c.restore();
  // ripples where it breaks the surface
  const k = (t * 0.9) % 1; c.fillStyle = `rgba(200,250,255,${(0.6 * (1 - k)).toFixed(2)})`; const r = 14 + k * 14;
  c.fillRect(Math.round(cx - r), base, Math.round(r * 2), 1); c.fillRect(Math.round(cx - r * 0.7), base + 3, Math.round(r * 1.4), 1);
}
async function abyssTalk() {
  const n = npc('abyss'); if (!n) return;
  const p = World.p;
  await say(fl('ab_met') ? 'Far down in the lagoon, the two lights are waiting.' : 'Far, far down in the lagoon, something huge is glowing.|Two lights open in the deep... like eyes.');
  setf('ab_met');
  const r0 = await ask('Lean out over the water?', ['YES', 'NO']);
  if (r0 !== 0) return say('The lights blink slowly, then drift deeper.');
  Snd.stop();
  tones([[49, 0, 1.8, 0.5], [55, 0.3, 1.6, 0.6]], 'sine', 0.09);
  await screenShake(900, 2);
  Snd.sfx('tide'); n.glow = 34;
  await tween(1400, t => { n.rise = t * t * (3 - 2 * t); });
  roar(0.06); await screenShake(700, 3);
  await say('ABYSSARD rose out of the lagoon, a glowing pearl held in its jaws!');
  const r = await fight({ wild: mkMon('abyssard', 70), bg: 'abyss', music: 'abyss', intro: 'Abyssard rose from the deep!', noRun: true, canLose: true });
  p.dir = 'up';
  if (r === 'caught') {
    setf('ab_caught'); hide('abyss'); saveGame();
    await say('The lagoon goes still. Far below, the light slowly fades.|Abyssard has chosen to leave the deep with you!');
  } else {
    await say(r === 'lose' ? 'Abyssard looks down at you for a long moment...' : 'Abyssard shakes the battle from its coils...');
    Snd.sfx('tide'); await tween(1100, t => { n.rise = 1 - t; }); n.rise = 0; n.glow = 16;
    await say('...and sinks back into the deep. Its two lights still glow far below.');
  }
  Snd.play(World.map.music);
}
