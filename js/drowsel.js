'use strict';
/* ================= Drowsel: the moth that keeps the valley's dreams ================= */
// It sleeps somewhere no one can walk to: inside a dream of the Wishing Vale. The moons painted on its wings glow in
// the order of the dream it keeps having. Remember that dream for it, and it wakes.

Object.assign(MV, {
  dreamdust: { n: 'Dream Dust', t: 'swarm', p: 85, a: 100, pp: 10, foe: ['atk', -1] },
  moonlull: { n: 'Moonlull', t: 'ghost', p: 0, pp: 10, heal: 0.5, me: ['def', 1], healMsg: '{W} dozed off under a dream moon and woke up refreshed!' }
});
SPECIES.drowsel = {
  n: 'Drowsel', t: 'ghost', t2: 'swarm', b: [95, 90, 100, 110], cr: 6, xp: 300,
  learn: [[1, 'spook'], [1, 'nip'], [1, 'wail'], [30, 'haunt'], [36, 'swarmrush'], [44, 'soulsip'], [50, 'dreamdust'], [56, 'shadeburst'], [60, 'moonlull']],
  d: 'It keeps the dreams of everyone asleep in the valley, and carries them on its wings so none are lost. Its body ends in mist, because it has never fully woken.',
  draw(p) {
    const Nv = '#252a6a', Nv2 = '#3a3a92', Rim = '#8a7ae0', Fz = '#c8b8f0', Ru = '#f6f2ff', Gd = '#ffd96a', Ms = '#a8b8f0', St = '#fff8d8';
    // a ghostly trail of mist where its body should end
    p.f(Pg([[19, 30], [29, 30], [30, 36], [27, 39], [29, 43], [25, 41], [24, 46], [22, 41], [18.5, 43], [20.5, 38], [18, 35]]), Ms, { k: 1.2, flat: true });
    for (const s of [1, -1]) {
      const X = x => 24 + (x - 24) * s;
      // big round wings painted like the night sky, with the phases of the moon
      p.f(E(X(13.5), 31, 8, 6.5, 0.45 * s), Rim, { k: 1.5 }); p.f(E(X(13.5), 31, 6.8, 5.3, 0.45 * s), Nv, { flat: true, line: false });
      p.f(E(X(11.5), 18, 10.5, 9, -0.55 * s), Rim, { k: 1.5 }); p.f(E(X(11.5), 18, 9.2, 7.7, -0.55 * s), Nv, { flat: true, line: false });
      p.f(E(X(12.5), 18.5, 6, 4.6, -0.55 * s), Nv2, { flat: true, line: false });
      p.f(E(X(7), 14, 1.6, 1.6), Gd, { k: 1 });
      p.f(Df(E(X(11.5), 11.5, 1.5, 1.5), E(X(12.3), 11.1, 1.3, 1.3)), Gd, { flat: true });
      p.f(Ix(E(X(5.5), 21, 1.5, 1.5), Rc(s > 0 ? 0 : X(5.5), 0, 48, 48)), Gd, { flat: true });
      for (const [x, y] of [[9, 23], [14, 16], [4, 17], [16, 22], [11, 29], [15, 34], [9, 33], [17, 28]]) p.dot(X(x), y, St);
      // curled plume antennae
      p.f(U(K(X(22), 10, X(19), 5, 0.9, 0.7), K(X(19), 5, X(16.5), 5.5, 0.7, 0.9)), Fz, { k: 1 });
      p.f(E(X(16.5), 6.3, 1.4, 1.4), Ru, { k: 1 });
    }
    // a fat fuzzy body and a fluffy white ruff
    p.f(E(24, 25, 6.4, 7.2), Fz, { k: 1.8 });
    p.f(U(...[[19.5, 19], [22, 20.5], [24, 21], [26, 20.5], [28.5, 19], [21, 17.6], [27, 17.6]].map(([x, y]) => E(x, y, 2.4, 2.1))), Ru, { k: 1.2 });
    p.f(E(24, 13.8, 5.6, 4.8), Fz, { k: 1.8 });
    // sleepy eyes, half shut, and a crescent moon on its brow
    p.eye(21.6, 14.6, { w: 3, h: 3, lid: '#a898e0', lidAmt: 0.5 }); p.eye(26.4, 14.6, { w: 3, h: 3, lid: '#a898e0', lidAmt: 0.5 });
    p.f(Df(E(24, 9.6, 2.6, 2.6), E(25.4, 8.8, 2.3, 2.3)), Gd, { k: 1 });
    p.blush(20.4, 17, '#e8a0d0'); p.blush(27.6, 17, '#e8a0d0');
    for (const [x, y, r] of [[38, 4, 1], [43, 9, 0], [5, 41, 1], [41, 42, 0]]) p.dot(x, y, '#c8d0ff', r);
  }
};
DEX.push('drowsel');
if (typeof NO_BREED !== 'undefined') NO_BREED.add('drowsel');

/* ---------- a moon, in any of four phases: 0 new, 1 crescent, 2 half, 3 full ---------- */
function moonGlyph(c, x, y, r, ph, col, dim) {
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
    const d = i * i + j * j; if (d > r * r + r * 0.6) continue;
    const rim = d > (r - 1) * (r - 1) + 0.5, ox = i + r * 0.6;
    const on = ph === 3 || (ph === 2 && i >= 0) || (ph === 1 && ox * ox + j * j > r * r);
    if (on || rim) { c.fillStyle = col; c.fillRect(x + i, y + j, 1, 1); } else if (dim) { c.fillStyle = dim; c.fillRect(x + i, y + j, 1, 1); }
  }
}
const MOON_NAMES = ['new moon', 'crescent moon', 'half moon', 'full moon'], MOON_NOTE = [523, 659, 784, 1047];

/* ---------- its signature moves ---------- */
Object.assign(SIG_FX, {
  // Dream Dust: a ribbon of glittering wing-scales drifts across and settles over the target
  async dreamdust(b, side, from, to) {
    tones([[1568, 0, 0.3, 0.8], [1976, 0.12, 0.3, 0.8], [2349, 0.24, 0.4, 0.7]], 'sine', 0.06);
    await fxOverlay(b, 1100, t => {
      for (let i = 0; i < 40; i++) {
        const u = Math.max(0, Math.min(1, t * 1.5 - i * 0.015)), w = Math.sin(u * Math.PI * 2 + i) * 12 * (1 - u * 0.5);
        const x = from[0] + (to[0] - from[0]) * u + Math.cos(i * 1.7) * 6, y = from[1] - 8 + (to[1] - from[1] + 8) * u + w;
        if (u <= 0 || u >= 1) continue;
        const tw = (i + Math.floor(t * 20)) % 4 === 0;
        ctx.fillStyle = tw ? '#ffffff' : i % 3 ? '#c8b8f0' : '#ffd96a'; ctx.fillRect(Math.round(x), Math.round(y), 2, 2);
        if (tw) { ctx.fillRect(Math.round(x) - 1, Math.round(y) + 0.5, 4, 1); }
      }
      if (t > 0.6) { const k = (t - 0.6) / 0.4; ctx.fillStyle = `rgba(200,184,240,${(0.35 * Math.sin(k * Math.PI)).toFixed(2)})`; ctx.beginPath(); ctx.arc(to[0], to[1] - 6, 22, 0, 7); ctx.fill(); }
    });
    b.burst(to, ['#c8b8f0', '#ffd96a', '#ffffff', '#8a7ae0'], 20, 50);
  },
  // Moonlull: a crescent moon rises over it, and it nods off for a moment
  async moonlull(b, side, from) {
    tones([[784, 0, 0.4], [659, 0.3, 0.4], [523, 0.6, 0.7]], 'sine', 0.06);
    await fxOverlay(b, 1300, t => {
      ctx.fillStyle = `rgba(20,16,70,${(0.45 * Math.sin(t * Math.PI)).toFixed(2)})`; ctx.fillRect(0, 0, W, H);
      moonGlyph(ctx, Math.round(from[0] + 14), Math.round(from[1] - 30 - t * 8), 7, 1, '#ffe9a0');
      for (let i = 0; i < 3; i++) {
        const k = (t * 1.6 + i * 0.33) % 1, x = Math.round(from[0] - 6 + i * 6 + Math.sin(k * 6) * 3), y = Math.round(from[1] - 14 - k * 26);
        ctx.fillStyle = `rgba(232,224,255,${(1 - k).toFixed(2)})`; ctx.fillRect(x, y, 4, 1); ctx.fillRect(x + 2, y + 1, 1, 1); ctx.fillRect(x + 1, y + 2, 1, 1); ctx.fillRect(x, y + 3, 4, 1);
      }
    });
    b.flash = { c: '#e8e0ff', t: G.time };
  }
});

/* ---------- music: a lullaby for the dream, and a theme for waking it ---------- */
Object.assign(SONGS, {
  lullaby: { bpm: 72, ch: [
    { w: 'sine', v: 0.05, s: 'E5 . . G5 . . A5 . | G5 . . E5 . . D5 . | C5 . . D5 . . E5 . | D5 . . . . . - - | E5 . . G5 . . C6 . | B5 . . A5 . . G5 . | A5 . . G5 . . E5 . | C5 . . . . . - -' },
    { w: 'triangle', v: 0.11, s: 'C3 . . G3 . . C4 . | A2 . . E3 . . A3 . | F2 . . C3 . . F3 . | G2 . . D3 . . G3 . | C3 . . G3 . . C4 . | E2 . . B2 . . E3 . | F2 . . C3 . . G2 . | C3 . . G3 . . C3 .' },
    { w: 'sine', v: 0.02, s: 'G6 - - - - - - - | E6 - - - - - - - | A6 - - - - - - - | B6 - - - - - - - | G6 - - - - - - - | B6 - - - - - - - | C7 - - - - - - - | G6 - - - - - - -' }] },
  lull: { bpm: 168, ch: [
    { w: 'sine', v: 0.06, s: 'A5 . E6 . C6 . A5 . | B5 . G5 . E5 . G5 . | F5 . A5 . C6 . F6 . | E6 . . . G#5 . B5 . | A5 . C6 . E6 . A6 . | G6 . E6 . C6 . E6 . | F6 E6 D6 C6 B5 A5 G#5 B5 | A5 . . . E5 . A5 .' },
    { w: 'triangle', v: 0.16, s: 'A2 E3 A3 E3 A2 E3 A3 E3 | E2 B2 E3 B2 E2 B2 E3 B2 | F2 C3 F3 C3 F2 C3 F3 C3 | E2 B2 E3 B2 E2 B2 G#2 B2 | A2 E3 A3 E3 A2 E3 A3 E3 | C2 G2 C3 G2 C2 G2 C3 G2 | D2 A2 D3 A2 E2 B2 E3 B2 | A2 E3 A3 E3 E2 B2 E2 B2' },
    { w: 'sine', v: 0.025, s: 'C7 - - - E7 - - - | B6 - - - G6 - - - | A6 - - - C7 - - - | B6 - - - G#6 - - - | C7 - - - E7 - - - | E7 - - - C7 - - - | A6 - - - B6 - - - | C7 - - - E6 - - -' }] }
});

/* ---------- where it fights: a sky full of stars, inside the dream ---------- */
{
  const bg0 = battleBg;
  battleBg = function (kind) {
    if (kind !== 'dreamsky') return bg0(kind);
    if (BGC[kind]) return BGC[kind];
    const c = mk(W, H), x = c2d(c);
    const sky = ['#0c0a30', '#16124a', '#22185e', '#2e2072', '#3a2a80', '#4a3890'];
    for (let y = 0; y < 76; y++) { x.fillStyle = sky[Math.min(5, Math.floor(y / 76 * 6))]; x.fillRect(0, y, W, 1); }
    for (let i = 0; i < 46; i++) { x.fillStyle = i % 5 ? '#c8d0ff' : '#fff8d8'; x.fillRect(Math.floor(hash(i, 1, 81) * W), Math.floor(hash(i, 2, 81) * 70), 1, 1); }
    x.fillStyle = 'rgba(255,240,200,.12)'; x.beginPath(); x.arc(40, 26, 22, 0, 7); x.fill();
    moonGlyph(x, 40, 26, 13, 1, '#ffe9a0', '#2a2470');
    // lanterns drifting up into the dream sky
    for (let i = 0; i < 7; i++) { const lx = 70 + Math.floor(hash(i, 3, 81) * 100), ly = 8 + Math.floor(hash(i, 4, 81) * 50); x.fillStyle = '#1a1440'; x.fillRect(lx - 2, ly - 3, 5, 7); x.fillStyle = '#a8c8ff'; x.fillRect(lx - 1, ly - 2, 3, 5); x.fillStyle = '#ffffff'; x.fillRect(lx, ly - 1, 1, 2); }
    hills(x, 62, '#1e1a50', 0.06, 6, 5); hills(x, 70, '#28225e', 0.09, 4, 2);
    x.fillStyle = '#2a3a5a'; x.fillRect(0, 76, W, H - 76);
    for (let i = 0; i < 120; i++) { x.fillStyle = i % 7 ? (i % 2 ? '#324468' : '#26365a') : '#e8e0ff'; x.fillRect(Math.floor(hash(i, 5, 81) * W), 78 + Math.floor(hash(i, 6, 81) * 98), i % 7 ? 2 : 1, 1); }
    const pc = ['#3a4a7a', '#6a7ab0', '#1a1a40'];
    platC(x, 136, 66, 34, 8, pc); platC(x, 48, 132, 46, 10, pc);
    return (BGC[kind] = c);
  };
}

/* ---------- the Dreaming Hollow: a pocket of night just south of the vale's pool ---------- */
const DZ_BED = [[19, 22], [20, 22]], DZ_WAKE = [19, 21];
const DZ_STONES = [[17, 12], [22, 12], [17, 15], [22, 15]];
const DZ_DROWSEL = [19, 10];
{
  const V = MAPS.secretvale;
  const row = (y, x0, s) => { V.rows[y] = V.rows[y].slice(0, x0) + s + V.rows[y].slice(x0 + s.length); };
  row(19, 19, '..'); row(20, 17, '......'); row(21, 17, '..,...'); row(22, 18, '....');
  const isBed = (x, y) => DZ_BED.some(([a, b]) => a === x && b === y);
  const b0 = V.blockAt; V.blockAt = (x, y) => isBed(x, y) || (b0 ? b0(x, y) : false);
  V.use = Object.assign(V.use || {}, Object.fromEntries(DZ_BED.map(([x, y]) => [x + ',' + y, () => mossBed()])));
  V.triggers = (V.triggers || []).concat([19, 20].map(x => ({ x, y: 19, run: () => gladeEnter() })));
  const d0 = V.draw;
  V.draw = (c, cx, cy) => { if (d0) d0(c, cx, cy); drawGlade(c, cx, cy, false); };
}
// the hollow itself: a cool blue pocket of night, moonflowers and a bed of moss in a hollow log
function drawGlade(c, cx, cy, dream) {
  const X0 = 17 * 16 - cx, Y0 = 19 * 16 - cy, t = G.time;
  if (X0 > W + 16 || Y0 > H + 16 || X0 + 96 < -16 || Y0 + 64 < -16) return;
  if (!dream) {
    // a soft pool of blue night, deepest round the log
    const gx = X0 + 56, gy = Y0 + 40, g = c.createRadialGradient(gx, gy, 6, gx, gy, 62);
    g.addColorStop(0, 'rgba(30,26,110,.50)'); g.addColorStop(0.6, 'rgba(40,36,130,.30)'); g.addColorStop(1, 'rgba(40,36,130,0)');
    c.fillStyle = g; c.fillRect(gx - 64, gy - 64, 128, 128);
    for (let i = 0; i < 6; i++) { const k = (t * 0.15 + i / 6) % 1; c.fillStyle = `rgba(232,224,255,${(Math.sin(k * Math.PI) * 0.8).toFixed(2)})`; c.fillRect(Math.round(X0 + 10 + hash(i, 4, 91) * 76 + Math.sin(t + i) * 3), Math.round(Y0 + 50 - k * 50), 1, 1); }
  }
  // moonflowers: pale bells that sway
  for (let i = 0; i < 9; i++) {
    const fx = X0 + 4 + Math.floor(hash(i, 1, 91) * 88), fy = Y0 + 2 + Math.floor(hash(i, 2, 91) * 50), sw = Math.round(Math.sin(t * 1.5 + i) * 1);
    if (fy > Y0 + 44 && fx > X0 + 24 && fx < X0 + 72) continue;
    R(c, fx, fy + 2, 1, 3, '#3a6a4a'); R(c, fx - 1 + sw, fy, 3, 2, '#e8e8ff'); R(c, fx + sw, fy + 2, 1, 1, '#c8c8f0');
  }
  // the hollow log: bark, tree rings at both ends, a cushion of moss spilling over the top
  const bx = DZ_BED[0][0] * 16 - cx, by = DZ_BED[0][1] * 16 - cy;
  c.fillStyle = 'rgba(10,10,40,.3)'; c.fillRect(bx + 2, by + 13, 28, 3);
  R(c, bx + 4, by + 3, 24, 11, '#2a1f2a'); R(c, bx + 5, by + 4, 22, 9, '#7a5238'); R(c, bx + 5, by + 11, 22, 2, '#5a3a28');
  for (const ox of [8, 13, 19, 24]) R(c, bx + ox, by + 6, 1, 5, '#5a3a28');
  for (const ex of [bx + 4, bx + 28]) {
    // a round end showing the rings
    R(c, ex - 4, by + 4, 8, 9, '#2a1f2a'); R(c, ex - 3, by + 3, 6, 11, '#2a1f2a');
    R(c, ex - 3, by + 5, 6, 7, '#d8b080'); R(c, ex - 2, by + 4, 4, 9, '#d8b080');
    R(c, ex - 2, by + 6, 4, 5, '#a8784a'); R(c, ex - 1, by + 7, 2, 3, '#d8b080'); R(c, ex, by + 8, 1, 1, '#7a5238');
  }
  R(c, bx + 6, by + 2, 20, 4, '#2a4a32'); R(c, bx + 7, by + 1, 18, 4, '#5aa86a'); R(c, bx + 8, by + 1, 16, 2, '#7ac888');
  for (const ox of [6, 11, 17, 22]) R(c, bx + ox, by + 5, 3, 2, '#5aa86a');
  for (const [ox, oy] of [[10, 1], [15, 0], [21, 1]]) { R(c, bx + ox, by + oy, 2, 1, '#e8e8ff'); R(c, bx + ox, by + oy + 1, 1, 1, '#c8c8f0'); }
  if (!fl('drowsel_caught')) {
    // a sleepy "z" drifts up from the moss now and then
    const k = (t * 0.4) % 1, zx = Math.round(bx + 16 + Math.sin(k * 6) * 4), zy = Math.round(by - k * 18);
    c.globalAlpha = 1 - k; R(c, zx, zy, 4, 1, '#e8e0ff'); R(c, zx + 2, zy + 1, 1, 1, '#e8e0ff'); R(c, zx + 1, zy + 2, 1, 1, '#e8e0ff'); R(c, zx, zy + 3, 4, 1, '#e8e0ff'); c.globalAlpha = 1;
  }
}
async function gladeEnter() {
  if (fl('dz_glade')) return;
  setf('dz_glade'); World.p.moving = false;
  await say("The air turns cool and blue here, like a little pocket of night that got left behind.|Pale flowers nod over a hollow log full of soft moss... and all of a sudden you feel very, very sleepy.");
}
async function mossBed() {
  if (fl('drowsel_caught')) return say("The moss is still warm. Somewhere close by, someone is dreaming of you.");
  if (!fl('dz_bed')) await say("A hollow log, filled with the softest moss you have ever touched. It smells of warm milk and lavender.");
  if ((await ask('Lie down in the moss and close your eyes for a moment?', ['YES', 'NO'])) !== 0) return;
  setf('dz_bed');
  World.p.moving = false;
  Snd.stop(); tones([[784, 0, 0.5], [659, 0.4, 0.5], [523, 0.8, 0.9]], 'sine', 0.05);
  await fade(1, 1400, '#0c0a30');
  await say("You curl up in the moss. The flowers close softly over you...|...and you drift off to sleep.");
  dreamReset();
  World.load('dreamvale', DZ_WAKE[0], DZ_WAKE[1], 'up');
  await wait(200); await fade(0, 1200); G.fade.c = '#000';
  if (!fl('dz_dream')) {
    setf('dz_dream');
    await say("You're standing in the vale again... but it's night here, and the stars hang so low you could almost touch them.|The paper lanterns aren't coming down to the pool. They're drifting UP, into the sky.");
    await say("Up by the pool, something huge and soft is glowing faintly in the dark.");
  }
}
async function wakeUp(msg) {
  World.p.moving = false;
  await fade(1, 600, '#f4eeff');
  World.wave = null; dreamReset();
  World.load('secretvale', DZ_WAKE[0], DZ_WAKE[1], 'down');
  await wait(200); await fade(0, 700); G.fade.c = '#000';
  if (msg) await say(msg);
}

/* ---------- the dream of the vale ---------- */
const DRW = { round: 0, seq: [], pos: 0, phase: 'idle', lit: [-9, -9, -9, -9], show: -1, bad: -9 };
const DZ_ROUNDS = [3, 4, 5];
function dreamReset() { Object.assign(DRW, { round: 0, seq: [], pos: 0, phase: 'idle', lit: [-9, -9, -9, -9], show: -1, bad: -9 }); }
{
  const V = MAPS.secretvale, rows = V.rows.slice();
  const stoneAt = (x, y) => DZ_STONES.findIndex(([a, b]) => a === x && b === y);
  const use = {};
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === '~') use[x + ',' + y] = () => say("The water is full of stars. Your line would only catch dreams."); }));
  for (let x = 18; x <= 21; x++) use[x + ',10'] = () => talkDrowsel();
  DZ_STONES.forEach(([x, y], i) => { use[x + ',' + y] = () => touchStone(i); });
  DZ_BED.forEach(([x, y]) => { use[x + ',' + y] = async () => { if ((await ask('Wake up?', ['YES', 'NO'])) === 0) await wakeUp('You wake up in the moss, blinking. The vale is warm and golden again.'); }; });
  use['7,14'] = () => say("In the dream, the Wishing Stone is cold and silent. Its hollows are full of starlight.");
  MAPS.dreamvale = {
    name: 'Dreaming Vale', border: 'T', bg: 'forest', music: 'lullaby', rows,
    dark: 0.55, darkCol: '#0a0a36', lightR: 58, wave: 0.6, tint: 'rgba(80,60,200,.10)',
    blockAt: (x, y) => stoneAt(x, y) >= 0 || DZ_BED.some(([a, b]) => a === x && b === y),
    use,
    draw: (c, cx, cy) => { drawGlade(c, cx, cy, true); drawStones(c, cx, cy, false); },
    fx: (c, cx, cy) => dreamFx(c, cx, cy),
    hud: () => dreamHud(),
    npcs: [{ id: 'drowsel', spr: 'drowsel', big: 64, x: DZ_DROWSEL[0], y: DZ_DROWSEL[1], px: 8, dir: 'down', cond: () => !fl('drowsel_caught'), talk: () => talkDrowsel() }]
  };
}
// the four moonstones round the pool, each carved with a phase of the moon
function drawStones(c, cx, cy, glow) {
  const t = G.time;
  DZ_STONES.forEach(([x, y], i) => {
    const X = x * 16 - cx, Y = y * 16 - cy; if (X < -16 || Y < -16 || X > W || Y > H) return;
    const l = Math.max(0, 1 - (t - DRW.lit[i]) / 0.7), bad = DRW.bad === i ? Math.max(0, 1 - (t - DRW.lit[i]) / 0.7) : 0;
    if (!glow) {
      c.fillStyle = 'rgba(10,10,40,.35)'; c.fillRect(X + 3, Y + 13, 11, 3);
      R(c, X + 3, Y + 1, 10, 14, '#1d1626'); R(c, X + 4, Y + 2, 8, 12, '#5a5a8e'); R(c, X + 4, Y + 2, 8, 2, '#7a7ab8'); R(c, X + 4, Y + 2, 2, 12, '#6a6aa4'); R(c, X + 3, Y + 1, 10, 1, '#1d1626');
      R(c, X + 5, Y + 1, 6, 1, '#1d1626'); R(c, X + 4, Y + 1, 1, 1, '#1d1626');
      return;
    }
    // drawn over the dark: the carved moon glows faintly, and blazes when it's touched
    const col = bad ? '#ff8aa8' : l > 0 ? '#fff6b0' : '#8a90d8';
    if (l > 0) { c.fillStyle = `rgba(${bad ? '255,120,160' : '255,240,170'},${(0.45 * l).toFixed(2)})`; c.beginPath(); c.arc(X + 8, Y + 7, 9 + l * 5, 0, 7); c.fill(); }
    moonGlyph(c, X + 8, Y + 7, 3, i, col, l > 0 ? null : '#3a3a6a');
  });
}
function dreamFx(c, cx, cy) {
  const t = G.time;
  // stars drifting slowly over everything
  for (let i = 0; i < 34; i++) {
    const x = ((hash(i, 1, 93) * (W + 40) - cx * 0.15 + t * 2) % (W + 40) + W + 40) % (W + 40) - 20, y = ((hash(i, 2, 93) * (H + 40) - cy * 0.15) % (H + 40) + H + 40) % (H + 40) - 20;
    const tw = Math.sin(t * (1 + hash(i, 3, 93) * 2) + i) > 0.3;
    c.fillStyle = tw ? '#fff8d8' : '#8a90d8'; c.fillRect(Math.round(x), Math.round(y), 1, 1);
  }
  // the moon, reflected in the pool
  const px = 20 * 16 - cx, py = 9.6 * 16 - cy;
  if (px > -40 && px < W + 40 && py > -40 && py < H + 40) {
    c.fillStyle = 'rgba(255,240,190,.10)'; c.beginPath(); c.ellipse(px, py, 26, 12, 0, 0, 7); c.fill();
    c.globalAlpha = 0.6 + Math.sin(t * 2) * 0.1; moonGlyph(c, Math.round(px - 6 + Math.sin(t * 1.3) * 1), Math.round(py + 2), 6, 3, '#fff3c0'); c.globalAlpha = 1;
  }
  // paper lanterns rising off the pool into the sky
  for (let i = 0; i < 9; i++) {
    const k = (t * 0.05 + i / 9) % 1, bx = 19.5 * 16 + Math.sin(i * 2.3) * 70, x = Math.round(bx + Math.sin(t * 0.8 + i) * 6 - cx), y = Math.round(9.5 * 16 - k * 140 - cy);
    c.globalAlpha = k < 0.15 ? k / 0.15 : k > 0.8 ? (1 - k) / 0.2 : 1;
    R(c, x - 2, y - 3, 5, 7, '#1a1440'); R(c, x - 1, y - 2, 3, 5, '#a8c8ff'); R(c, x, y - 1, 1, 2, '#ffffff');
    c.globalAlpha = 1;
  }
  drawStones(c, cx, cy, true);
  // the moons on its wings glow while it dreams
  const d = npc('drowsel');
  if (d) {
    const X = d.x * 16 - cx + 16, Y = d.y * 16 - cy - 18, sh = DRW.show;
    // it glows softly through the dark, like something seen with your eyes closed
    c.globalAlpha = 0.5 * (d.alpha == null ? 1 : d.alpha); c.drawImage(monSprite('drowsel', 64), Math.round(X - 32), Math.round(d.y * 16 - cy + 10 - 64 + Math.round(Math.sin(G.time * 2.4) * 2))); c.globalAlpha = 1;
    c.fillStyle = `rgba(200,184,255,${(0.14 + Math.sin(t * 1.7) * 0.05).toFixed(2)})`; c.beginPath(); c.arc(X, Y, 34, 0, 7); c.fill();
    if (sh >= 0) { c.fillStyle = 'rgba(255,240,170,.35)'; c.beginPath(); c.arc(X, Y, 40, 0, 7); c.fill(); }
    for (let i = 0; i < 6; i++) { const a = t * 0.7 + i, r = 26 + Math.sin(t + i) * 4; c.fillStyle = i % 2 ? '#fff3c0' : '#c8b8f0'; c.fillRect(Math.round(X + Math.cos(a) * r), Math.round(Y + Math.sin(a) * r * 0.6), 1, 1); }
  }
}
function dreamHud() {
  if (DRW.phase === 'show' && DRW.show >= 0) {
    // the moon its wings are showing right now
    box(70, 6, 36, 36, '#1a1446'); moonGlyph(ctx, 88, 24, 11, DRW.show, '#fff3c0', '#2a2470');
  }
  if (DRW.phase === 'input' || DRW.phase === 'show') {
    const n = DRW.seq.length, x0 = 88 - n * 4;
    for (let i = 0; i < n; i++) { const on = DRW.phase === 'input' && i < DRW.pos; R(ctx, x0 + i * 8, DRW.phase === 'show' ? 46 : 6, 6, 6, '#1d1626'); R(ctx, x0 + i * 8 + 1, (DRW.phase === 'show' ? 46 : 6) + 1, 4, 4, on ? '#fff3c0' : '#4a4a8a'); }
    textO(`DREAM ${DRW.round + 1}/3`, 4, H - 12, '#c8c0f0', '#1a1446');
  }
}
function newSeq(n) { const s = []; while (s.length < n) { const v = Math.floor(Math.random() * 4); if (v !== s[s.length - 1]) s.push(v); } return s; }
async function showSeq() {
  DRW.phase = 'show'; DRW.pos = 0;
  await wait(500);
  for (const i of DRW.seq) {
    DRW.show = i; DRW.lit[i] = G.time; DRW.bad = -9; tones([[MOON_NOTE[i], 0, 0.5, 1], [MOON_NOTE[i] * 2, 0.02, 0.3]], 'sine', 0.07);
    await wait(650); DRW.show = -1; await wait(220);
  }
  DRW.phase = 'input';
}
async function talkDrowsel() {
  World.p.moving = false;
  if (DRW.phase === 'show') return;
  if (DRW.phase === 'input') { await say("Drowsel's wings glow, showing the dream over again."); return showSeq(); }
  if (!fl('dz_met')) {
    setf('dz_met');
    await say("A great moth hangs in the air above the pool, its wings painted like the night sky. It's fast asleep.|The moons on its wings are glowing softly, one after another, as if it's dreaming the same dream over and over.");
    await say("Four standing stones stand around the pool, each carved with a moon: new, crescent, half and full.|...Maybe if you touch the stones in the order of its dream, you can dream it too.");
  } else await say("Drowsel is still fast asleep, dreaming its dream of moons.");
  DRW.round = 0; DRW.seq = newSeq(DZ_ROUNDS[0]);
  return showSeq();
}
async function touchStone(i) {
  World.p.moving = false;
  if (DRW.phase !== 'input') {
    DRW.lit[i] = G.time; DRW.bad = -9; tones([[MOON_NOTE[i], 0, 0.4, 1]], 'sine', 0.05);
    return say(`A standing stone carved with a ${MOON_NAMES[i]}. It hums softly when you touch it.`);
  }
  DRW.lit[i] = G.time;
  if (DRW.seq[DRW.pos] !== i) {
    DRW.bad = i; DRW.phase = 'idle';
    tones([[MOON_NOTE[i] * 0.94, 0, 0.6, 0.7], [MOON_NOTE[i] * 0.66, 0.02, 0.7, 0.6]], 'square', 0.04);
    await tween(900, t => World.wave = 0.6 + Math.sin(t * Math.PI) * 4);
    World.wave = null;
    await say("The stone gives a hollow, wrong note. The whole dream shivers like the surface of the pool...");
    return wakeUp("You wake up in the moss with a start. The vale is warm and golden again.|You can still remember the moon moth. Maybe if you fell asleep again...");
  }
  DRW.bad = -9; DRW.pos++;
  tones([[MOON_NOTE[i], 0, 0.5, 1], [MOON_NOTE[i] * 1.5, 0.04, 0.4]], 'sine', 0.07);
  if (DRW.pos < DRW.seq.length) return;
  // the whole dream remembered
  DRW.phase = 'idle'; await wait(300);
  Snd.sfx('up');
  if (DRW.round < DZ_ROUNDS.length - 1) {
    DRW.round++;
    await say(DRW.round === 1 ? "The four stones glow together. Above the pool, Drowsel stirs in its sleep... and its wings begin a longer dream." : "Drowsel's antennae twitch. Its eyes flutter, almost open... One more dream.");
    DRW.seq = newSeq(DZ_ROUNDS[DRW.round]);
    return showSeq();
  }
  return drowselWakes();
}
async function drowselWakes() {
  const d = npc('drowsel');
  tones([[523, 0, 0.6], [659, 0.15, 0.6], [784, 0.3, 0.6], [1047, 0.45, 1.2]], 'sine', 0.07);
  for (let i = 0; i < 4; i++) DRW.lit[i] = G.time;
  await say("All four moons blaze at once!|Drowsel's eyes open. They are exactly the color of moonlight.");
  if (d) await emote(d, '!');
  await say("A sleepy voice, like someone talking in their sleep, drifts through your head:|...YOU REMEMBERED IT. NOBODY EVER REMEMBERS THEIR DREAMS.|...STAY. STAY AND DREAM WITH ME.");
  const r = await fight({ wild: mkMon('drowsel', 60), bg: 'dreamsky', music: 'lull', intro: 'Drowsel woke from its dream!', noRun: "You try to run, but your legs move like they're wading through honey. You can't run in a dream!", canLose: true });
  dreamReset();
  if (r === 'caught') {
    setf('drowsel_caught'); hide('drowsel'); saveGame();
    await say("The lantern fills with soft moonlight and tiny drifting stars. Inside it, Drowsel has curled up and gone straight back to sleep.");
    return wakeUp("You wake up in the moss. For a moment you think it was all a dream...|...but the lantern at your side is glowing with moonlight. Drowsel is dreaming inside it.");
  }
  if (r === 'lose') return wakeUp("You wake up in the moss, your wildlings curled up around you, fast asleep.|Everyone is well rested. The moon moth is still out there, dreaming.");
  if (d) { Snd.sfx('ghost'); await tween(1200, t => { d.alpha = 1 - t; }); }
  return wakeUp("Drowsel dissolved into a drift of moonlit dust, and you wake up in the moss.|Dreams have a way of coming back. If you fall asleep here again, you might dream of it once more.");
}
