'use strict';
/* ================= polish =================
   The Gloam's siphons on the Great Lantern, Duskhollow's deep dark and neon signs, overworld wildlings drawn at
   their own size, and a gentler desert (dust that drifts in instead of popping, a softer mirage, no screen wobble). */

/* ---------- Beacon Peak: the siphons drinking the Great Lantern's light ---------- */
{
  const B = MAPS.beacon, d0 = B.draw, k = '#231a2b';
  // the lantern's light leaves through two clamps on its glass and runs down the hoses into the Gloam's tanks
  const HOSES = [{ n: [96, 40], c: [72, 20], t: [56, 56], tank: [3, 4] }, { n: [128, 40], c: [152, 20], t: [168, 56], tank: [10, 4] }];
  const bez = (h, u) => { const a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, q = u * u; return [a * h.n[0] + b * h.c[0] + q * h.t[0], a * h.n[1] + b * h.c[1] + q * h.t[1]]; };
  function tank(c, X, Y, t, i) {
    R(c, X + 1, Y - 8, 14, 23, k); R(c, X + 2, Y - 7, 12, 21, '#4a4458'); R(c, X + 2, Y - 7, 2, 21, '#625a74'); R(c, X + 12, Y - 7, 2, 21, '#34303f');
    R(c, X + 2, Y - 3, 12, 1, '#2a2634'); R(c, X + 2, Y + 10, 12, 1, '#2a2634');
    R(c, X + 4, Y - 1, 8, 10, k); R(c, X + 5, Y, 6, 8, '#1a1424');
    const lv = Math.round(5 + Math.sin(t * 0.8 + i * 2) * 1.5); R(c, X + 5, Y + 8 - lv, 6, lv, '#ffc24a'); R(c, X + 5, Y + 8 - lv, 6, 1, '#fff1a8');
    if (Math.sin(t * 5 + i) > 0.6) R(c, X + 6 + i * 2, Y + 7 - Math.floor((t * 6) % lv), 1, 1, '#fffbe6'); // bubbles rising in the stolen light
    R(c, X + 6, Y - 10, 4, 3, k); R(c, X + 7, Y - 9, 2, 2, '#7a6a90');
    R(c, X + 7, Y - 6, 2, 2, '#9a5ae0'); // the Gloam's mark
    R(c, X + 3, Y + 14, 10, 2, 'rgba(20,10,40,.35)');
  }
  B.draw = (c, cx, cy) => {
    d0(c, cx, cy);
    if (fl('beacon')) return;
    const t = G.time;
    for (let i = 0; i < 2; i++) {
      const h = HOSES[i];
      // a glass hose with a dark band every few pixels
      for (let s = 0; s <= 40; s++) { const [x, y] = bez(h, s / 40); R(c, Math.round(x - cx) - 2, Math.round(y - cy) - 2, 5, 5, k); }
      for (let s = 0; s <= 40; s++) { const [x, y] = bez(h, s / 40); R(c, Math.round(x - cx) - 1, Math.round(y - cy) - 1, 3, 3, s % 8 < 1 ? '#3a2a50' : '#5a4a72'); }
      const NX = h.n[0] - cx, NY = h.n[1] - cy; R(c, NX - 3, NY - 4, 7, 8, k); R(c, NX - 2, NY - 3, 5, 6, '#8a7aa0');
      tank(c, h.tank[0] * 16 - cx, h.tank[1] * 16 - cy, t, i);
    }
  };
  // the light itself shines through the gloom: what's left of the flame, pulled toward the clamps and down the hoses
  const fx0 = B.fx;
  B.fx = (c, cx, cy) => {
    if (fx0) fx0(c, cx, cy);
    if (fl('beacon')) return;
    const t = G.time, gut = 0.55 + Math.sin(t * 9) * 0.12 + Math.sin(t * 23) * 0.07; // the flame gutters as it's drained
    const GX = 112 - cx, GY = 36 - cy;
    // a weak glow still fills the glass, brightest at the heart and thinning out toward the clamps
    for (const [r, al] of [[16, 0.10], [10, 0.18], [5, 0.34]]) { c.fillStyle = `rgba(255,196,90,${(al * gut).toFixed(3)})`; c.fillRect(Math.round(GX - r), Math.round(GY - r * 0.7), r * 2, Math.round(r * 1.4)); }
    c.fillStyle = `rgba(255,170,70,${gut.toFixed(2)})`; c.fillRect(Math.round(GX - 2), Math.round(GY - 2), 5, 5);
    c.fillStyle = `rgba(255,240,170,${(gut * 0.9).toFixed(2)})`; c.fillRect(Math.round(GX - 1), Math.round(GY - 1), 3, 3);
    for (let i = 0; i < 2; i++) {
      const h = HOSES[i], NX = h.n[0] - cx, NY = h.n[1] - cy;
      // threads of light drawn out of the flame toward each clamp
      for (let j = 0; j < 6; j++) {
        const u = (t * 0.8 + j / 6 + i * 0.37) % 1, x = GX + (NX - GX) * u, y = GY + (NY - GY) * u + Math.sin(u * 8 + j * 2) * 2.5, al = 0.9 * (1 - u * 0.4);
        c.fillStyle = `rgba(255,214,110,${(al * 0.4).toFixed(2)})`; c.fillRect(Math.round(x) - 1, Math.round(y) - 1, 4, 4);
        c.fillStyle = `rgba(255,246,200,${al.toFixed(2)})`; c.fillRect(Math.round(x), Math.round(y), 2, 2);
      }
      c.fillStyle = `rgba(255,210,90,${(0.7 + Math.sin(t * 6 + i) * 0.2).toFixed(2)})`; c.fillRect(NX - 1, NY - 1, 3, 2); // the clamp's mouth glows
      // the light running down the hose, a steady stream of glowing drops
      for (let j = 0; j < 7; j++) {
        const u = (t * 0.42 + j / 7 + i * 0.1) % 1, [x, y] = bez(h, u), X = Math.round(x - cx), Y = Math.round(y - cy);
        c.fillStyle = 'rgba(255,214,90,.35)'; c.fillRect(X - 2, Y - 2, 5, 5); R(c, X - 1, Y - 1, 3, 3, '#ffd25a'); R(c, X - 1, Y - 1, 1, 1, '#fffbe6');
      }
      // and the stolen light glowing in each tank's window
      const TX = h.tank[0] * 16 - cx, TY = h.tank[1] * 16 - cy;
      c.fillStyle = `rgba(255,200,80,${(0.22 + Math.sin(t * 2 + i) * 0.06).toFixed(3)})`; c.fillRect(TX + 2, TY - 3, 12, 14);
    }
  };
  B.glows = () => fl('beacon') ? [] : [[112, 36, 22]];
  // the tanks stand in the way until they're smashed
  const b0 = B.blockAt; B.blockAt = (x, y) => (b0 && b0(x, y)) || (!fl('beacon') && y === 4 && (x === 3 || x === 10));
}

/* ---------- Duskhollow: a dark you can't see through, and neon shop signs ---------- */
{
  const D = MAPS.duskhollow;
  D.dark = 1; // nothing shows unless your lantern, a lamp or a sign is near it
  // each building's sign turns into a neon tube in the same spot: [door, building, colour, flickers]
  const NEON = { hall: [190, 120, 255], inn: [255, 92, 178], shop: [80, 228, 255] };
  const SIGNS = D.buildings.filter(b => NEON[b.kind]).map(b => {
    const label = b.kind === 'inn' ? 'INN' : b.kind === 'shop' ? 'SHOP' : 'TRIAL', lw = label.length * 8 + 6;
    return { label, lw, x: b.door[0] * 16 + 8 - lw / 2, y: (b.y + b.h) * 16 - 33, col: NEON[b.kind], flick: b.kind === 'shop' };
  });
  D.glows = () => SIGNS.map(s => [s.x + s.lw / 2, s.y + 6, s.lw / 2 + 12]);
  const fx0 = D.fx;
  D.fx = (c, cx, cy) => {
    if (fx0) fx0(c, cx, cy);
    const t = G.time;
    for (const s of SIGNS) {
      const X = Math.round(s.x - cx), Y = Math.round(s.y - cy), [r, g, b] = s.col;
      if (X < -60 || Y < -30 || X > W + 10 || Y > H + 10) continue;
      let on = 0.92 + Math.sin(t * 2.1 + s.x) * 0.06;
      if (s.flick) { const ph = t % 7.3; if (ph > 6.5 && Math.sin(ph * 55) > -0.3) on = 0.3; } // the shop's tube is on its way out
      c.fillStyle = `rgba(${r},${g},${b},${(0.14 * on).toFixed(3)})`; c.fillRect(X - 5, Y - 4, s.lw + 10, 20);
      R(c, X, Y, s.lw, 12, '#0a0612'); R(c, X + 1, Y + 1, s.lw - 2, 10, '#160f22');
      c.fillStyle = `rgba(${r},${g},${b},${(0.9 * on).toFixed(3)})`; c.fillRect(X + 1, Y + 1, s.lw - 2, 1); c.fillRect(X + 1, Y + 10, s.lw - 2, 1); // the tube around the edge
      const glow = `rgba(${r},${g},${b},${(0.5 * on).toFixed(3)})`;
      for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) text(s.label, X + 3 + ox, Y + 2 + oy, glow, c);
      text(s.label, X + 3, Y + 2, `rgb(${Math.round(r + (255 - r) * 0.6 * on)},${Math.round(g + (255 - g) * 0.6 * on)},${Math.round(b + (255 - b) * 0.6 * on)})`, c);
    }
  };
}

/* ---------- wildlings out in the world, each at its own size ---------- */
// a little first-stage wildling is drawn small, a grown one full size; legends keep their size
{
  const PRE = {};
  for (const s in SPECIES) { const e = SPECIES[s].evo; if (Array.isArray(e) && typeof e[1] === 'string') PRE[e[1]] = s; }
  const SZ = {};
  window.owSize = sp => {
    if (SZ[sp]) return SZ[sp];
    const S2 = SPECIES[sp]; if (!S2) return 32;
    let stage = 1, s = sp; while (PRE[s] && stage < 4) { s = PRE[s]; stage++; }
    const next = Array.isArray(S2.evo) && typeof S2.evo[1] === 'string';
    const z = S2.cr <= 12 ? 32 : next ? (stage === 1 ? 22 : 26) : stage === 1 ? 26 : 30;
    return (SZ[sp] = z);
  };
}

/* ---------- the desert: dust drifts in, the mirage shimmers softly, and the screen holds still ---------- */
desertAir = function (M, storm = 0, k = 1) {
  const t = G.time;
  if (k <= 0.01) return;
  // blowing sand: every grain fades in on its own as you walk deeper into the desert, so none of them pop
  const nMax = Math.round(6 + storm * 70);
  for (let i = 0; i < nMax; i++) {
    const want = clamp01(k * nMax - i); if (want <= 0) break;
    const sp = 0.6 + hash(i, 5, 320) * 0.9, x = ((hash(i, 6, 320) * W * 3 + t * (40 + storm * 120) * sp) % W + W) % W, y = ((hash(i, 7, 320) * H + Math.sin(t * 3 + i) * 6 + t * 6 * sp) % H + H) % H;
    const life = (t * 0.25 + hash(i, 8, 320)) % 1, a = want * Math.min(1, life * 6, (1 - life) * 6); // each grain fades in and out over its drift
    if (a <= 0.02) continue;
    ctx.fillStyle = i % 3 ? `rgba(232,196,128,${(0.8 * a).toFixed(2)})` : `rgba(255,236,190,${(0.7 * a).toFixed(2)})`; ctx.fillRect(Math.round(x), Math.round(y), storm > 0.3 && i % 2 ? 3 : 1, 1);
  }
  if (storm > 0) { ctx.fillStyle = `rgba(214,170,100,${(storm * 0.38).toFixed(2)})`; ctx.fillRect(0, 0, W, H); }
  // a tumbleweed now and then: it fades in at the edge of the view and out again, instead of appearing
  const per = 9, i = Math.floor(t / per), u = (t - i * per) / 4.2;
  if (u < 1) {
    const a = clamp01((k - 0.3) / 0.4) * Math.min(1, u * 8, (1 - u) * 8);
    if (a > 0.02) {
      const y0 = 40 + hash(i, 1, 330) * 100, x = -12 + u * (W + 24), y = y0 - Math.abs(Math.sin(u * 10)) * 5, r = t * 6;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(Math.round(x), Math.round(y)); ctx.rotate(r);
      ctx.strokeStyle = '#5a3e22'; ctx.lineWidth = 1; ctx.beginPath(); for (let q = 0; q < 9; q++) { const b = q * 2.3; ctx.moveTo(Math.cos(b) * 5, Math.sin(b) * 5); ctx.lineTo(Math.cos(b + 2.6) * 4, Math.sin(b + 2.6) * 4); } ctx.stroke();
      ctx.strokeStyle = '#b08a52'; ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, 7); ctx.stroke(); ctx.restore();
      ctx.fillStyle = `rgba(120,90,40,${(0.25 * a).toFixed(2)})`; ctx.fillRect(Math.round(x) - 4, Math.round(y0) + 6, 9, 2);
    }
  }
  // the sun beats down from the top of the screen
  const g = ctx.createLinearGradient(0, 0, 0, 50); g.addColorStop(0, `rgba(255,236,180,${(0.24 * k).toFixed(3)})`); g.addColorStop(1, 'rgba(255,236,180,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 50);
};
// shimmering water and palms that fade away as you walk up to them: fainter and calmer than before
mirage = function (c, cx, cy, mx, my) {
  const p = World.p, d = Math.hypot(p.x - mx, p.y - my), a = clamp01((d - 3.5) / 6) * 0.42;
  if (a <= 0.02) return;
  const X = Math.round(mx * 16 - cx), Y = Math.round(my * 16 - cy), t = G.time;
  c.save(); c.globalAlpha = a * (0.94 + Math.sin(t * 1.2) * 0.06);
  for (let r = 0; r < 9; r++) { const w = Math.round(30 * Math.sqrt(1 - ((r - 4) / 4.6) ** 2)), o = Math.round(Math.sin(t * 1.6 + r * 0.7) * 0.6); c.fillStyle = r < 3 ? '#9ad8f0' : r < 6 ? '#6ab8e8' : '#4a98d8'; c.fillRect(X - w + o, Y + r, w * 2, 1); }
  c.fillStyle = '#e8f8ff'; c.fillRect(X - 14 + Math.round(Math.sin(t * 1.3) * 2), Y + 2, 8, 1); c.fillRect(X + 4, Y + 5, 6, 1);
  for (const [px, s] of [[-22, 1], [18, -1]]) { c.fillStyle = '#4a7a4a'; c.fillRect(X + px, Y - 16, 2, 16); for (let q = 0; q < 5; q++) c.fillRect(X + px - 7 * s + q * 3 * s, Y - 18 + Math.abs(q - 2), 3, 1); c.fillRect(X + px - 5, Y - 17, 12, 1); }
  c.restore();
};

/* ---------- inns: nobody stands in front of the Lantern Coach desk ---------- */
// whoever waited in front of the coach desk now stands at its right-hand end, and wanderers keep off the two spots
// you talk to the clerk from (and the gap behind the counter)
{
  const CLEAR = new Set(['8,4', '9,4', '10,3']);
  for (const id in MAPS) {
    const M = MAPS[id]; if (!M.coachDesk) continue;
    M.keepClear = CLEAR;
    const taken = (x, y) => M.npcs.some(n => n.x === x && n.y === y);
    for (const n of M.npcs) {
      if (n.id === 'coach' || !(n.y === 4 && (n.x === 8 || n.x === 9))) continue;
      const [x, y] = [[10, 4], [11, 4], [10, 5], [11, 5]].find(([x, y]) => !taken(x, y)) || [10, 5];
      n.x = x; n.y = y; n.dir = 'left';
    }
  }
  // and everywhere: wanderers keep off doorways, the step in front of a door, doormats and the step inside one,
  // and the mouths of caves and stairs, so nobody strolls into a wall or parks in your way
  function doorways(M) {
    if (M.doorKeep) return M.doorKeep;
    const K = new Set(M.keepClear || []);
    for (const b of M.buildings || []) if (b.door) { const [x, y] = b.door; K.add(x + ',' + y); K.add(x + ',' + (y + 1)); }
    for (const w of M.warps || []) if (!w.seam) K.add(w.x + ',' + w.y);
    for (const k in M.doors || {}) K.add(k);
    if (M.indoor && M.rows && typeof M.rows !== 'function') M.rows.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] === 'm') { K.add(x + ',' + y); K.add(x + ',' + (y - 1)); } });
    return (M.doorKeep = K);
  }
  const cw0 = canWalk;
  canWalk = function (x, y, e) {
    const M = World.map;
    if (e && e.wander && M && doorways(M).has(x + ',' + y)) return false;
    return cw0(x, y, e);
  };
}

/* ---------- nobody in an area has a twin ---------- */
// After the everyday looks are shared out, two people in one area can still end up looking the same. The second one
// gets a free look of the same age and kind (one from their own line of work first), or else a recoloured copy of
// their own look: new hair, new shirt. Uniforms stay uniforms (Gloam grunts, guards, the echoes in the ruins), and
// one person written in twice for different points in the story keeps one look.
{
  const UNIFORM = new Set(['grunt', 'guard', 'echo', 'player']);
  const FAMS = [
    ['wmn1', 'wmn2', 'wmn3', 'wmn4', 'wmn5', 'wmn6', 'lass', 'mom', 'girl', 'girl3', 'clerkf', 'hikerf'],
    ['man', 'man2', 'man3', 'man4', 'man5', 'hiker', 'worker', 'fisher', 'sailor', 'miner', 'nomad', 'clerk'],
    ['gran', 'gran2'], ['elder', 'gramps', 'gramps2'], ['girl2', 'little'], ['kid', 'kid2', 'kid3', 'kid4']];
  const ROLE = { hiker: ['man5', 'hikerf'], explorer: ['hikerf'], stargazer: ['wmn2'], nomad: ['wmn6'], miner: ['man2'], worker: ['man2', 'wmn5'],
    fisher: ['man2'], sailor: ['wmn2'], clerk: ['clerkf'], lass: ['wmn1', 'wmn3', 'wmn6'], mom: ['wmn1', 'wmn3', 'wmn6'] };
  const HAIR = [['#3a2a1a', '#24180e'], ['#e8cf7a', '#b89a4a'], ['#c8483a', '#8a2a22'], ['#2b2430', '#17121b'], ['#7a4a2c', '#52301c'], ['#9a9aa8', '#6a6a7a'], ['#5a3a7a', '#3a2454']];
  const SHIRT = [['#4f9ae0', '#2f6aa8'], ['#5fae46', '#3a7a2a'], ['#e8693a', '#a8402a'], ['#9a6ac0', '#6a4890'], ['#f2c443', '#c0901f'], ['#3fa89a', '#2a7a70'], ['#d0506a', '#9a3048']];
  const fem = l => !!(LOOKS[l] && LOOKS[l].fem);
  const famOf = l => FAMS.find(f => f.includes(l));
  const hashId = s => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const base = id => id.replace(/\d+$/, '');
  // a recoloured copy of a look (each one made once and shared)
  function variant(l, used) {
    for (let k = 1; k < 12; k++) {
      const id = l + '_v' + k; if (used.has(id)) continue;
      if (!LOOKS[id]) {
        const lum = c => { const v = parseInt(c.slice(1), 16); return (v >> 16) * 0.3 + ((v >> 8) & 255) * 0.59 + (v & 255) * 0.11; };
        const L = LOOKS[l], h = HAIR.filter(c => Math.abs(lum(c[0]) - lum(L.h || '#000000')) > 40), s = SHIRT.filter(c => c[0] !== L.c);
        const q = hashId(l), [hh, HH] = h[(q + k) % h.length], [cc, CC] = s[(Math.floor(q / 7) + k * 3) % s.length];
        LOOKS[id] = Object.assign({}, L, { h: hh, H: HH, c: cc, C: CC, fit: L.fit ? Object.assign({}, L.fit) : L.fit });
      }
      return id;
    }
    return l;
  }
  let changed = 0; const TW = window.TWINS_LOG = [];
  for (const mid in MAPS) {
    const M = MAPS[mid], people = (M.npcs || []).filter(n => n.look && !n.spr && !n.paintE && LOOKS[n.look]);
    const used = new Map(); // look -> the person wearing it
    for (const n of people) {
      if (UNIFORM.has(n.look)) continue;
      const other = used.get(n.look);
      // the same person at another point in the story (ned / ned2, juno / juno2): never on screen together
      if (!other || (base(other.id) === base(n.id) && String(other.cond) !== String(n.cond))) { if (!other) used.set(n.look, n); continue; }
      const taken = new Set(used.keys()), f = fem(n.look);
      // a tamer keeps the outfit of their line of work: a colleague's look, or their own in new colours
      const opts = [...(ROLE[n.look] || []), ...(n.tamer ? [] : famOf(n.look) || [])].filter(l => LOOKS[l] && l !== n.look && !taken.has(l) && fem(l) === f);
      const pick = opts.length ? opts[hashId(mid + ':' + n.id) % Math.min(opts.length, (ROLE[n.look] || []).filter(l => opts.includes(l)).length || opts.length)] : variant(n.look, taken);
      TW.push(mid + ':' + n.id + ' ' + n.look + '>' + pick); n.look = pick; used.set(pick, n); changed++;
    }
    // a pair of tamers shows both of them in battle: keep each one's picture of the other up to date
    for (const n of people) if (n.tamer && n.tamer.look2) {
      const mate = people.find(o => o !== n && o.tamer && o.tamer.flag && o.tamer.flag === n.tamer.flag);
      if (mate) n.tamer.look2 = mate.look;
    }
  }
  window.TWINS_FIXED = changed;
}

/* ---------- 'r' is coral only out at sea ---------- */
// The islands made 'r' (their coral shoals) solid everywhere, which also walled off the rippled glass sand that
// Glassdune Road is paved with. Now it's solid only on the Gale Sea, where it really is coral.
SOLID_OUT.delete('r');
{
  const M = MAPS.galesea, b0 = M && M.blockAt;
  if (M) M.blockAt = (x, y) => (M.rows[y] && M.rows[y][x] === 'r') || (b0 ? b0(x, y) : false);
}

/* ---------- Palmcrest: a mouse in the house ---------- */
// The Water-Keeper stands on the table because an Excavole has dug up through the floorboards. It dives into the floor
// and pops up elsewhere the first two times you go for it; the third time it's cornered and fights. Win or catch it,
// and the Water-Keeper climbs down and gives you a reward.
{
  const M = MAPS.oasis_house, wk = M && M.npcs.find(n => n.id === 'wkeep');
  if (wk) {
    const HOLES = [[8, 5], [2, 6], [8, 2]], idle = wk.talk;
    let dodges = 0;
    async function keeperTalk() {
      if (!npc('okmouse')) return idle();
      if (!fl('ok_mouse')) {
        setf('ok_mouse');
        await say("WATER-KEEPER: Eek! Don't come any closer! Well, YOU can come closer. IT can't!|There's a mouse in the house! It popped right up through the floorboards!");
        return say("WATER-KEEPER: I keep the whole oasis clean, you know. Forty-one Sunkoi in that pool, and not one of them has ever dug a hole in my floor.|Please, tamer, get it out of here! I'll make it worth your while, I promise!");
      }
      return say(dodges ? "WATER-KEEPER: Corner it! It can't dig forever!" : "WATER-KEEPER: It's still in here! I can hear it scratching! I am NOT coming down until it's gone!");
    }
    async function mouseTalk() {
      const m = npc('okmouse'), p = World.p; if (!m) return;
      p.moving = false; faceTo(m, p);
      if (dodges < 2) {
        dodges++; Snd.cry && Snd.cry('excavole'); await emote(m, '!');
        await say(dodges === 1 ? "The Excavole squeaks and dives into a hole in the floorboards!|...It pops right back up on the other side of the room, sand all over its whiskers."
          : "The Excavole squeaks and dives into the floor again!|...It pops up somewhere else. It seems to think this is a game.");
        const d = ([x, y]) => Math.abs(x - p.x) + Math.abs(y - p.y);
        const [x, y] = HOLES.filter(([x, y]) => !(x === m.x && y === m.y) && !World.npcs.some(n => n.x === x && n.y === y)).sort((a, b) => d(b) - d(a))[0] || [m.x, m.y];
        Snd.sfx('crack'); Object.assign(m, { x, y, ox: x, oy: y, mv: null });
        if (npc('wkeep')) await say(dodges === 1 ? 'WATER-KEEPER: THERE! It went THERE!' : "WATER-KEEPER: Oh, it's so FAST! Corner it, tamer!");
        return;
      }
      await say('The Excavole has dug itself into a corner. It puffs up its cheeks and squares up to you!');
      const r = await fight({ wild: mkMon('excavole', 36), bg: 'canyon', intro: 'The mouse in the house is a wild EXCAVOLE!' });
      if (r === 'run') { dodges = 1; return say('The Excavole scurries back under the rug...'); }
      if (r !== 'win' && r !== 'caught') return;
      setf('ok_mouse_done'); hide('okmouse');
      const w = npc('wkeep');
      if (w) {
        const spot = [[7, 3], [4, 3], [6, 2], [7, 4]].find(([x, y]) => !(World.p.x === x && World.p.y === y) && !World.npcs.some(n => n !== w && n.x === x && n.y === y)) || [7, 3];
        Snd.sfx('bump'); Object.assign(w, { x: spot[0], y: spot[1], mv: null }); faceTo(w, World.p);
      }
      await say(r === 'caught' ? "WATER-KEEPER: You... caught it? So now it's YOUR mouse?|Well! As long as it lives in your house and not mine." : "WATER-KEEPER: Is it gone? Really, truly gone?|...Phew. Thank you, thank you!");
      await say("WATER-KEEPER: Here, these are for you. A traveling candy-maker left them as thanks for a cold drink.|I was saving them for something special. This counts!");
      await give('wickcandy', 2);
      await say("WATER-KEEPER: Now if you'll excuse me, I have a floor to fix. And forty-one Sunkoi to count.");
    }
    Object.assign(wk, { cond: () => !fl('ok_mouse_done'), talk: () => keeperTalk() });
    M.npcs.push(
      { id: 'wkeep2', look: wk.look, x: 7, y: 3, dir: 'left', keepLook: 1, cond: () => fl('ok_mouse_done'), talk: () => idle() },
      { id: 'okmouse', spr: 'excavole', big: 20, x: 8, y: 5, dir: 'left', wander: true, cond: () => !fl('ok_mouse_done'), talk: () => mouseTalk() });
  }
}

/* ---------- Dustway Canyon: the jars, before anyone explains them ---------- */
// A cart lost a crate on the canyon road. Its jars spilled across the sand, all dark except one, and you walk right
// past it on the way to Sandmere. The grunt guarding the road now sees you whichever lane you take.
{
  const M = MAPS.dustway, X = 17 * 16, Y = 12 * 16, K = '#2a1f2a';
  const jar = (c, x, y, side, lit) => {
    if (side) { R(c, x, y + 1, 8, 5, K); R(c, x + 1, y + 2, 6, 3, lit ? '#ffe9a0' : '#8fb0c4'); R(c, x + 7, y + 2, 2, 3, '#8a5a3a'); R(c, x + 2, y + 2, 3, 1, '#e8f4ff'); return; }
    R(c, x, y, 6, 8, K); R(c, x + 1, y + 2, 4, 5, lit ? '#ffe9a0' : '#8fb0c4'); R(c, x + 1, y, 4, 2, '#8a5a3a'); R(c, x + 1, y + 2, 1, 3, '#e8f4ff');
  };
  const p0 = M.paint;
  M.paint = c => {
    p0 && p0(c);
    // the crate, split along one side, its lid flung off into the sand
    R(c, X + 1, Y + 3, 14, 11, K); R(c, X + 2, Y + 4, 12, 9, '#b07a44');
    for (const yy of [6, 9, 12]) R(c, X + 2, Y + yy, 12, 1, '#7a4e2a');
    R(c, X + 10, Y + 3, 5, 11, '#d9b27a'); R(c, X + 10, Y + 3, 1, 11, K); R(c, X + 3, Y + 1, 1, 3, K);
    R(c, X + 3, Y + 15, 12, 1, 'rgba(60,30,10,.25)');
    R(c, X + 18, Y + 1, 12, 3, K); R(c, X + 19, Y + 1, 10, 2, '#c99660');
    jar(c, X + 14, Y + 8, true); jar(c, X + 23, Y + 6, false); jar(c, X + 27, Y + 9, true);
    R(c, X + 20, Y + 13, 2, 1, '#cfe6f2'); R(c, X + 24, Y + 14, 1, 1, '#cfe6f2'); R(c, X + 29, Y + 4, 1, 1, '#cfe6f2'); // shards of glass
  };
  const b0 = M.blockAt;
  M.blockAt = (x, y) => (y === 12 && (x === 17 || x === 18)) || (b0 ? b0(x, y) : false);
  // the last jar still glows, until you've watched its light slip away
  const d0 = M.draw;
  M.draw = (c, cx, cy) => {
    d0 && d0(c, cx, cy);
    if (fl('dw_jar')) return;
    const x = X + 19 - cx, y = Y + 9 - cy, a = 0.55 + Math.sin(G.time * 3) * 0.2;
    c.fillStyle = `rgba(255,214,110,${(a * 0.22).toFixed(2)})`; c.fillRect(x - 6, y - 6, 18, 16);
    c.fillStyle = `rgba(255,224,130,${(a * 0.5).toFixed(2)})`; c.fillRect(x - 2, y - 3, 10, 11);
    jar(c, x, y - 1, false, true);
  };
  M.use = Object.assign({}, M.use, { '17,12': () => say(fl('dw_jar') ? 'A split crate of glass jars, every one of them dark. The lids are stamped in purple ink: PROPERTY OF THE GLOAM.' : 'Glass jars spill out of a split crate. One of them still glows.'), '18,12': () => say('A split crate of glass jars. The lids are stamped in purple ink: PROPERTY OF THE GLOAM.') });
  async function spilled() {
    if (fl('dw_jar')) return; setf('dw_jar');
    World.p.moving = false;
    await say("A broken crate lies by the side of the road. Glass jars have spilled out of it across the sand.|They're all dark... except one. Inside it, a wisp of lantern light swirls around and around.");
    Snd.sfx('crack');
    await say("Its lid is cracked. The little light finds the crack, slips out, and drifts away on the wind...|...then fades. Who would bottle up lantern light?");
  }
  const dcg = M.npcs.find(n => n.id === 'dcg');
  M.triggers = (M.triggers || []).concat(
    [13, 14].flatMap(y => [17, 18, 19].map(x => ({ x, y, run: () => spilled() }))),
    // the grunt watches both lanes of the road
    [21, 22, 23, 24].map(x => ({ x, y: 14, run: () => { const n = World.npcs.find(e => e.id === 'dcg'); if (n && dcg && !fl(dcg.tamer.flag)) return tamerSpot(n); } })));
}
