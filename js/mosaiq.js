'use strict';
/* ================= MOSAIQ: the Journal's last page ================= */
// A hummingbird made of stained glass, every pane a piece of the night sky, with a little ring of starlight orbiting it.
// It waits inside the fourth lantern that appears on Ivy's table once every other page of the Journal is filled
// (see lastpage.js). Plain / Astral. Its signature move, STARGLASS, spirals glass shards into a star and shatters it.
Object.assign(MV, { starglass: { n: 'Starglass', t: 'plain', p: 100, a: 95, pp: 5, me: ['spd', 1] } });
const MOSAIQ_GLASS = ['#2c2a8a', '#5a3ac0', '#9a4ad0', '#d054b8', '#3a7ae0', '#2ab0d0', '#f2c43a', '#e07ad0', '#3ad0c8', '#f6e27a'];
{
  const lnp = (p, pts, c, st = 0.04) => line48(p, pts, c, st);
  const spark = (p, x, y, c = '#fff8c8') => { const [X, Y] = p.P(x, y); p.set(X, Y, c); for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) p.set(X + dx, Y + dy, c); };
  SPECIES.mosaiq = {
    n: 'Mosaiq', t: 'plain', t2: 'astral', b: [104, 112, 100, 116], cr: 8, xp: 320,
    learn: [[1, 'dash'], [1, 'stardust'], [1, 'glare'], [20, 'comettail'], [30, 'ram'], [40, 'rewind'], [50, 'foldstep'], [60, 'nova'], [66, 'starglass']],
    d: 'A hummingbird of stained glass, every pane a piece of the night sky. It sips the light from lanterns the way other hummingbirds sip from flowers, and a tiny world of starlight circles it as it flies.',
    draw(p) {
  // panes: deep indigo, violet, nebula pink and teal, with a gold star pane here and there
  const T = ['#2c2a8a', '#5a3ac0', '#9a4ad0', '#d054b8', '#3a7ae0', '#2ab0d0', '#f2c43a', '#46309a', '#7a5ae8', '#e07ad0', '#3ad0c8', '#4a5ae0', '#f6e27a'];
  const pane = (fn, i) => p.f(fn, T[i % T.length], { k: 0.9 });
  const ring = (a0, a1) => { const pts = []; for (let a = a0; a <= a1 + 1e-6; a += 0.12) { const cx = 26 + Math.cos(a) * 17, cy = 28 + Math.sin(a) * 4.6, r = -0.28; pts.push([26 + (cx - 26) * Math.cos(r) - (cy - 28) * Math.sin(r), 28 + (cx - 26) * Math.sin(r) + (cy - 28) * Math.cos(r)]); } lnp(p, pts, '#d8ccff'); };
  // the back half of the ring, behind everything
  ring(Math.PI, Math.PI * 2);
  // far wing, raised: three panes
  const fw = E(31, 12, 5.6, 10.5, 0.55); [0, 1, 2].forEach(i => pane(Ix(fw, (x, y) => { const v = y + (x - 31) * 0.6; return v >= 3 + i * 6 && v < 9 + i * 6 || (i === 0 && v < 3) || (i === 2 && v >= 21); }), i + 7));
  // tail fan of panes, down to the right, trailing stardust like a comet
  const tips = [[45.5, 35], [42.2, 40.8], [36.6, 43.8]];
  [[[33, 30], [46, 33], [44.5, 37]], [[32.5, 31.5], [44, 39.5], [40.5, 42]], [[31.5, 32], [38.5, 43.5], [34.6, 44]]].forEach((t, i) => pane(Pg(t.concat([[30.5, 31]])), [4, 9, 5][i]));
  // body: a teardrop split into panes by lead lines
  const body = U(E(25, 27, 8.4, 6.2, 0.35), Pg([[27, 22], [36, 30], [29, 33]]));
  [[0, 1.2], [1.2, 2.4], [2.4, 3.6], [3.6, 4.8], [4.8, 6.3]].forEach(([a, b2], i) => pane(Ix(body, (x, y) => { const t = Math.atan2(y - 27, x - 25) + Math.PI; return t >= a && t < b2; }), [0, 1, 3, 11, 2][i]));
  // near wing, a big pane split in two, with a crescent moon of gold glass
  const nw = E(22, 13, 5, 10, -0.35); pane(Ix(nw, (x, y) => y < 13), 8); pane(Ix(nw, (x, y) => y >= 13), 4);
  p.f(Df(E(21, 9.2, 2.4, 2.4), E(22.2, 8.4, 2, 2)), T[12], { k: 0.6 });
  // stars shining through the glass
  for (const [x, y] of [[33, 9], [29.5, 15], [34, 18], [24, 16.4], [19.4, 18], [22.4, 26.5], [27.8, 24.6], [30.6, 29.4], [24.6, 30.6], [40, 34], [37.5, 39.5], [42.6, 37.6]]) p.dot(x, y, '#ffffff');
  p.dot(26.4, 28, '#fff6c0'); p.dot(20.6, 29, '#fff6c0');
  // head: midnight blue, a four-point star for a crest, the long thin beak tipped with a spark
  p.f(Pg([[15.4, 17.8], [16.4, 12.4], [17.4, 17.8]]), T[6], { k: 0.6 }); p.f(Pg([[13.8, 15.6], [16.4, 14.6], [19, 15.6], [16.4, 16.6]]), T[6], { k: 0.6 });
  p.f(E(16.2, 21.6, 4.6, 4), '#c8d0ff', { k: 1 }); p.f(Ix(E(16.2, 21.6, 4.6, 4), (x, y) => x > 17.4), '#8a96e8', { k: 0.6 });
  p.dot(13.6, 23, '#ffffff');
  p.f(K(12.4, 22.6, 2.6, 25.2, 0.85, 0.4), '#e8e0ff', { k: 0.6 });
  p.eye(15.2, 20.8, { w: 2.6, h: 2.8, c: '#141230', glow: '#ffffff' });
  // the front half of the ring, with a tiny moon riding on it
  ring(0, Math.PI);
  p.f(E(41.6, 26.4, 1.6, 1.6), '#f6e27a', { k: 0.6 });
  // a comet trail of stardust behind the tail, joined like a constellation
  lnp(p, [tips[0], [46.6, 40]], '#9a8ae8'); lnp(p, [tips[1], [45, 45]], '#9a8ae8'); lnp(p, [tips[2], [40, 46.4]], '#9a8ae8');
  for (const [x, y] of [[46.6, 40], [45, 45], [40, 46.4]]) p.dot(x, y, '#fff6c0');
  spark(p, 2.6, 25.4, '#fff6c0');
  for (const [x, y, c] of [[7, 8, '#fff6c0'], [40, 4, '#ffffff'], [5, 37, '#c8b8ff'], [12, 3, '#ffffff']]) spark(p, x, y, c);
    }
  };
  DEX.push('mosaiq');
  if (typeof NO_BREED !== 'undefined') NO_BREED.add('mosaiq');
}
Object.assign(MYTH, {
  id: 'mosaiq', bg: 'stars',
  look: 'A fourth lantern sits on the table. Light pours through it in every colour at once, like a stained-glass window at night.',
  meet: "The lantern's glass loosens into a hundred tiny panes of night sky...|They swirl up off the table and fit themselves together into a hummingbird!",
  intro: 'MOSAIQ darted out of the lantern!',
  caught: 'MOSAIQ settles into its new lantern. Its little ring of starlight keeps circling, even as it falls asleep.',
  wait: "MOSAIQ breaks into a hundred panes of light and pours back into the lantern.|It's still glowing. It will be waiting whenever you're ready."
});

/* ---------- Starglass: night falls over the field, glass shards spiral in, form a star around the target and shatter ---------- */
Object.assign(SIG_FX, {
  async starglass(b, side, from, to) {
    tones([[1046.5, 0, 0.5, 1.4], [1318.5, 0.08, 0.5, 1.3], [1568, 0.16, 0.6, 1.2], [2093, 0.5, 0.4, 1]], 'triangle', 0.05);
    const tri = (x, y, a, s) => { ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * s, y + Math.sin(a) * s); ctx.lineTo(x + Math.cos(a + 2.5) * s * 0.7, y + Math.sin(a + 2.5) * s * 0.7); ctx.lineTo(x + Math.cos(a - 2.5) * s * 0.7, y + Math.sin(a - 2.5) * s * 0.7); ctx.fill(); };
    await fxOverlay(b, 1150, t => {
      const dark = Math.min(1, t * 4) * (t > 0.9 ? 1 - (t - 0.9) * 10 : 1);
      ctx.fillStyle = `rgba(14,10,44,${(0.6 * dark).toFixed(2)})`; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 26; i++) { ctx.globalAlpha = dark * (0.5 + 0.5 * Math.sin(G.time * 9 + i * 1.7)); ctx.fillStyle = i % 4 ? '#ffffff' : '#fff2a0'; ctx.fillRect(Math.floor(hash(i, 7, 61) * W), Math.floor(hash(i, 8, 61) * H * 0.75), 1, 1); }
      ctx.globalAlpha = 1;
      for (let i = 0; i < 10; i++) {
        let x, y, a;
        if (t < 0.55) { const k = t / 0.55, e = k * k * (3 - 2 * k), sp = i / 10 * Math.PI * 2 + k * 7, r = (1 - e) * 26 + 4;
          x = lerp(from[0], to[0], e) + Math.cos(sp) * r; y = lerp(from[1] - 12, to[1] - 10, e) + Math.sin(sp) * r * 0.6; a = sp + 1.6; }
        else { const k = Math.min(1, (t - 0.55) / 0.3), sp = i / 10 * Math.PI * 2 + t * 4, r = 8 + k * 10 + (i % 2) * k * 8;
          x = to[0] + Math.cos(sp) * r; y = to[1] - 10 + Math.sin(sp) * r; a = sp; }
        ctx.fillStyle = '#1a1430'; tri(x, y, a, 5); ctx.fillStyle = MOSAIQ_GLASS[i % MOSAIQ_GLASS.length]; tri(x, y, a, 3.6);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(x), Math.round(y) - 1, 1, 1);
      }
      if (t > 0.86) { const k = (t - 0.86) / 0.14; ctx.fillStyle = `rgba(240,236,255,${(0.7 * (1 - k)).toFixed(2)})`; ctx.fillRect(0, 0, W, H); }
    });
    b.flash = { c: '#f0ecff', t: G.time }; b.shake = 0.5; Snd.sfx('shatter');
    b.burst(to, MOSAIQ_GLASS, 30, 90);
    await wait(200);
  }
});
