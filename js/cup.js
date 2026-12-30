'use strict';
/* ================= WICKFIELD and the LANTERN CUP ================= */
// South of Hollowbrook, Ivy and Aldra have been building a tournament ground. Until there is a new Warden the road
// is fenced off and the builders are still at work. Then the LANTERN ARENA opens: four Cups, each a knockout of
// eight tamers drawn from everyone you've beaten. Three battles win a Cup, full teams, healed between rounds, no bag.
// Each Cup's final is always against its top seed. Every Cup you win puts a trophy on the shelf in your room.

/* ---------- the prizes: a Cup jacket, a champion's cape and the Lantern Crown ---------- */
TOP_ART.cape = {
  hem: 'g',
  down: ['..kkSSssssSSkk..', '.kcccciSSicccck.', 'kCcckiiCCiikccCk', 'kCcckiiiiiikccCk', 'kCcckiiiiiikccCk', 'kCsskggggggkssCk'],
  up: ['..kkSHHHHHHSkk..', '.kcccccccccccck.', 'kcccccccccccccck', 'kccccccCCcccccck', 'kcccccCccCccccck', 'kCCCCCCCCCCCCCCk'],
  side: { F: 'i', H: 'g' }
};
{ // side view: the shared side torso, with the cape hanging down behind
  const A = TOP_ART.cape, m = Object.assign({}, SIDE_BASE, A.side);
  const fr = [0, 1, 2].map(fi => [m.r12 || '????????????????', ...sideTop(fi, m)]);
  for (const f of fr) for (let r = 1; r < f.length; r++) { const row = f[r].split(''), last = row.lastIndexOf('k'); if (last > 0 && last < 14) { row[last] = 'c'; row[last + 1] = r === f.length - 1 ? 'C' : 'c'; row[last + 2] = 'k'; } f[r] = row.join(''); }
  A.left = fr[0]; A.lw = [fr[1], fr[2]];
}
HAT_ART.crown = {
  down: ['..k...k..k...k..', '.ktk.ktkktk.ktk.', '.kttkttttttkttk.', '.kttattaattattk.', 'kTTTTTTTTTTTTTTk'],
  up: ['..k...k..k...k..', '.ktk.ktkktk.ktk.', '.kttkttttttkttk.', '.kttttttttttttk.', 'kTTTTTTTTTTTTTTk'],
  left: ['..k...k..k......', '.ktk.ktkktk.k...', '.kttkttttttkttk.', '.kattattattttTk.', 'kTTTTTTTTTTTTTTk']
};
wear('jacket_cup', 'top', 'jacket', 'Cup Jacket', topC('#b8682e', '#fff4c8', '#7e4420'), 0, { d: 'Bronze-brown, with a gold lantern stitched on the back. Only for winning the Bronze Cup!' });
wear('cape_champ', 'top', 'cape', "Champion's Cape", topC('#d8a020', '#f6f1e6', '#9a6a10'), 0, { d: 'A short golden cape with a lantern clasp. Only for winning the Gold Cup!' });
wear('crown_lantern', 'hat', 'crown', 'Lantern Crown', hatC('#f2c443', '#e8483a', '#b0801e'), 0, { d: 'A crown with four golden flames. Only for the champion of the Lantern Cup!' });
Object.assign(LOOKS, {
  cupa: npcLook('#4a2e1a', '#2e1a0e', 'a', { top: 'jacket_cup', bottom: 'pants_black' }),
  cupm: npcLook('#d8d4dc', '#a8a2b4', 'b', { top: 'jacket_night', bottom: 'pants_black', hat: 'cap_lantern' })
});

/* ---------- the Cups, and everyone who might be in the draw ---------- */
const CUPS = [
  { id: 'bronze', n: 'BRONZE CUP', lvl: 70, head: 'juno', money: 9000, col: '#d0884a', dk: '#7e4420' },
  { id: 'silver', n: 'SILVER CUP', lvl: 78, head: 'sloane', money: 12000, col: '#d8dce6', dk: '#7a8090' },
  { id: 'gold', n: 'GOLD CUP', lvl: 86, head: 'aldra', money: 16000, col: '#f2c443', dk: '#9a6a10' },
  { id: 'lantern', n: 'LANTERN CUP', lvl: 95, head: 'ivy', money: 25000, col: '#fff0a0', dk: '#e8803a' }];
const CUP_TAMERS = {
  juno: { n: 'Juno', look: 'juno', team: () => ['montusk', 'skyray', 'wraithound', 'solistoise', 'conifur', SPECIES[SPECIES[RIVAL_OF[S.starter]].evo[1]].evo[1]],
    hi: "JUNO: The final! Against YOU! I've been dreaming about this since the morning we picked our partners.|No holding back this time. Not that you ever do!", lose: "JUNO: Argh! So close! ...Okay, not that close. Congrats, {P}!" },
  sloane: { n: 'Sloane', look: 'sloane', team: () => ['skyray', 'wraithound', 'shadewick', 'excavole', 'solarisk', slLine()[2]],
    hi: "SLOANE: ...Of course it's you. It's always you.|Fine. I didn't come all this way to lose in a final.", lose: "SLOANE: ...Tch. Next year." },
  aldra: { n: 'Lightbearer Aldra', look: 'aldra', team: () => ['skyray', 'reefclaw', 'nimbolt', 'excavole', 'astrelle', 'lumidrake'],
    hi: "ALDRA: The Gold Cup final. Ivy bet me a week of dishes that you'd make it here.|I'm glad she won. Now let me see that light again, Warden.", lose: "ALDRA: Ha! Ivy's going to be unbearable about this." },
  ivy: { n: 'Warden Ivy', look: 'ivy', team: () => ['thornowl', 'beaconcrab', 'geoghast', 'vulpyre', 'tidalotl', 'grovestag'],
    hi: "IVY: The Lantern Cup final. The last battle of the biggest day the valley has ever seen.|I wrote your name on the first page of the Journal, {P}. Let's see if it belongs on the last page of this one too!", lose: "IVY: Oh, {P}. Champion of the Lantern Cup. I'm so proud I could burst." },
  mott: { n: 'Captain Mott', look: 'mott', team: () => ['quaglop', 'kilnhorn', 'wraithound', 'excavole', 'stormoth', 'anvilord'],
    hi: "MOTT: Captain Mott! Formerly of the Gloam! Currently of... this tournament!|I paid the entry fee and everything. Let's go!", lose: "MOTT: Out in the first round. Story of my life." },
  bram: { n: 'Keeper Bram', look: 'bram', team: () => KEEPER_RE.bram.team.map(t => t[0]), hi: "BRAM: The Warden! Steady now. The mountains don't rush, and neither do I.", lose: "BRAM: Ha! Solid as bedrock, you are." },
  nerys: { n: 'Keeper Nerys', look: 'nerys', team: () => KEEPER_RE.nerys.team.map(t => t[0]), hi: "NERYS: A Cup battle in front of a crowd! Let's make some waves!", lose: "NERYS: Swept away. What a wave you are!" },
  tessa: { n: 'Keeper Tessa', look: 'tessa', team: () => KEEPER_RE.tessa.team.map(t => t[0]), hi: "TESSA: I built half the lights in this arena! Want to see what my team does with the other half?", lose: "TESSA: Out-sparked again!" },
  soren: { n: 'Keeper Soren', look: 'soren', team: () => KEEPER_RE.soren.team.map(t => t[0]), hi: "SOREN: The wind blows through here even indoors. It says this will be close.", lose: "SOREN: The wind was wrong. It happens." },
  morrow: { n: 'Keeper Morrow', look: 'morrow', team: () => KEEPER_RE.morrow.team.map(t => t[0]), hi: "MORROW: ...So many lanterns. Let us see whose light lasts.", lose: "MORROW: Yours. Still yours." },
  ocher: { n: 'Keeper Ocher', look: 'ocher', team: () => KEEPER_RE.ocher.team.map(t => t[0]), hi: "OCHER: Ha ha! Never been in a Cup before! Never been in a building this big either!", lose: "OCHER: Ha ha! Sand in my boots again!" },
  sunniva: { n: 'Keeper Sunniva', look: 'sunniva', team: () => KEEPER_RE.sunniva.team.map(t => t[0]), hi: "SUNNIVA: It's hot under these lights! Perfect weather for my team!", lose: "SUNNIVA: Cooled right down. Again!" },
  vega: { n: 'Keeper Vega', look: 'vega', team: () => KEEPER_RE.vega.team.map(t => t[0]), hi: "VEGA: Four thousand and fourteen lanterns in the stands. I counted. Shall we begin?", lose: "VEGA: Brightest star in the arena. Noted." },
  willa: { n: 'Lamplighter Willa', look: 'willa', team: () => ['groveshell', 'colonarch', 'armadune', 'quaglop', 'conifur', 'thornowl'], hi: "WILLA: Out of the Summit Hall and into the sunshine! Well, the lamplight. Let's grow!", lose: "WILLA: Pruned right back. Well done!" },
  corin: { n: 'Lamplighter Corin', look: 'corin', team: () => ['stormoth', 'lumangler', 'nimbolt', 'astrelle', 'lampyra', 'bellwether'], hi: "CORIN: The Lamplighters don't usually leave the Summit. For a Cup, though? Absolutely.", lose: "CORIN: Dazzling. Truly." },
  garrick: { n: 'Lamplighter Garrick', look: 'garrick', team: () => ['montusk', 'solistoise', 'anvilord', 'nacrelle', 'bellwether', 'armadune'], hi: "GARRICK: Stone and steel. Same as ever. Brace yourself, Warden.", lose: "GARRICK: Cracked. Hm. Good." },
  kestra: { n: 'Lamplighter Kestra', look: 'kestra', team: () => ['solarisk', 'kilnhorn', 'shadewick', 'glintwyrm', 'basalisk', 'lampyra'], hi: "KESTRA: The crowd wants fire. I'm happy to give it to them!", lose: "KESTRA: Burned out. What a match!" },
  vesper: { n: 'Vesper', look: 'vesper', team: () => ['shadewick', 'armadune', 'stormoth', 'solarisk', 'glintwyrm', 'lumidrake'], hi: "VESPER: ...Ivy invited me. I almost didn't come.|But I wanted to battle you once where nobody was trying to save the world.", lose: "VESPER: ...That was fun. Don't tell anyone I said that." }
};
const CUP_POOL = Object.keys(CUP_TAMERS).filter(id => !CUPS.some(c => c.head === id));
const cupShort = id => id === 'you' ? S.name.toUpperCase().slice(0, 8) : id.toUpperCase();
function cupTeam(id, L, fin) {
  const off = fin ? [-1, 0, 0, 1, 1, 3] : [-2, -2, -1, -1, 0, 1];
  return CUP_TAMERS[id].team().map((sp, i) => [sp, Math.min(LVL_MAX, L + off[i])]);
}
const cupData = () => (S.cup = S.cup || { won: [0, 0, 0, 0], runs: 0 });
const cupOpen = i => i === 0 || fl('cup_' + CUPS[i - 1].id);

/* ---------- music ---------- */
Object.assign(SONGS, {
  // Wickfield on Cup day: bright and bouncy, like a fair
  fair: { bpm: 138, ch: [
    { w: 'square', v: 0.04, s: 'C5 . E5 G5 C6 . G5 . | A5 . F5 . C6 . A5 . | G5 . E5 . C5 . E5 G5 | F5 . D5 . G5 . . . | C5 . E5 G5 C6 . G5 . | A5 . C6 . F6 . E6 D6 | C6 . G5 . E5 . D5 . | C5 . . . G4 . . .' },
    { w: 'triangle', v: 0.15, s: 'C3 . G2 . C3 . G2 . | F2 . C3 . F2 . C3 . | C3 . G2 . C3 . G2 . | G2 . D3 . G2 . B2 . | C3 . G2 . C3 . G2 . | F2 . C3 . F2 . A2 . | G2 . D3 . G2 . B2 . | C3 . G2 . C3 . . .' }] },
  // a Cup final
  cupfinal: { bpm: 178, ch: [
    { w: 'square', v: 0.045, s: 'G5 . C6 . E6 . D6 C6 | B5 . G5 . D6 . . . | A5 . C6 . F6 . E6 D6 | E6 . C6 . G5 . . . | G5 . C6 . E6 . G6 . | F6 . E6 . D6 . C6 . | D6 . B5 . G5 . A5 B5 | C6 . . . G5 . C6 .' },
    { w: 'triangle', v: 0.17, s: 'C2 C3 C2 C3 C2 C3 C2 C3 | G1 G2 G1 G2 G1 G2 G1 G2 | F1 F2 F1 F2 F1 F2 F1 F2 | C2 C3 C2 C3 C2 C3 C2 C3 | C2 C3 C2 C3 E2 E3 E2 E3 | F1 F2 F1 F2 F1 F2 F1 F2 | G1 G2 G1 G2 G1 G2 G1 G2 | C2 C3 C2 C3 G1 G2 G1 G2' },
    { w: 'sine', v: 0.03, s: 'E7 - - - G7 - - - | D7 - - - B6 - - - | C7 - - - A6 - - - | G6 - - - E7 - - - | E7 - - - G7 - - - | A7 - - - F7 - - - | G7 - - - D7 - - - | E7 - - - C7 - - -' }] }
});

/* ---------- the battle backdrop: the arena floor under the lights, a full crowd all round ---------- */
{
  const bg0 = battleBg;
  battleBg = function (kind) {
    if (kind !== 'arena') return bg0(kind);
    if (BGC[kind]) return BGC[kind];
    const c = mk(W, H), x = c2d(c);
    x.fillStyle = '#141a36'; x.fillRect(0, 0, W, 70);
    // strings of lanterns across the roof
    for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) { const px = 6 + i * 15 + r * 7, py = 8 + r * 10 + Math.round(Math.sin(i * 0.9) * 2); x.fillStyle = '#2a1f2a'; x.fillRect(px - 2, py - 1, 5, 6); x.fillStyle = ['#ffc24a', '#ff8a5a', '#fff0a0'][(i + r) % 3]; x.fillRect(px - 1, py, 3, 4); }
    // the stands, packed with people
    for (let row = 0; row < 4; row++) {
      const y = 30 + row * 10; x.fillStyle = row % 2 ? '#2a2e52' : '#323862'; x.fillRect(0, y, W, 10);
      for (let i = 0; i < 44; i++) { const px = i * 4 + (row % 2) * 2, hc = ['#e8b88a', '#c88a5a', '#8a5a3a', '#f0d0b0'][Math.floor(hash(i, row, 31) * 4)], sc = ['#e8483a', '#3f7fd0', '#f2c443', '#4fae46', '#f6f1e6', '#c95a7a'][Math.floor(hash(i, row, 32) * 6)];
        x.fillStyle = sc; x.fillRect(px, y + 5, 3, 5); x.fillStyle = hc; x.fillRect(px, y + 2, 3, 3); }
    }
    // banners in the four Cup colours hanging over the stands
    CUPS.forEach((cu, i) => { const bx = 14 + i * 44; x.fillStyle = '#2a1f2a'; x.fillRect(bx - 1, 22, 14, 22); x.fillStyle = cu.col; x.fillRect(bx, 22, 12, 18); x.fillStyle = cu.dk; x.fillRect(bx, 38, 12, 2); x.fillStyle = '#2a1f2a'; x.fillRect(bx + 5, 26, 2, 6); x.fillRect(bx + 4, 27, 4, 4); });
    x.fillStyle = '#c8483a'; x.fillRect(0, 70, W, 4); x.fillStyle = '#f6f1e6'; x.fillRect(0, 74, W, 2);
    // the floor, with the battle lines chalked on it
    x.fillStyle = '#5a8a5a'; x.fillRect(0, 76, W, H - 76);
    for (let i = 0; i < 80; i++) { x.fillStyle = i % 2 ? '#4e7e4e' : '#669a64'; x.fillRect(Math.floor(hash(i, 3, 33) * W), 78 + Math.floor(hash(i, 4, 33) * 98), 5, 1); }
    x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(0, 118, W, 1); x.fillRect(87, 80, 1, H - 80);
    x.strokeStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.ellipse(88, 118, 22, 9, 0, 0, 7); x.stroke();
    const pc = ['#7aa874', '#b8dca8', '#3e6a3e'];
    platC(x, 136, 70, 34, 8, pc); platC(x, 48, 134, 46, 10, pc);
    return (BGC[kind] = c);
  };
}

/* ---------- the Lantern Arena from outside ---------- */
{
  const b0 = building;
  building = function (c, b) {
    if (b.kind !== 'arena') return b0(c, b);
    const X = b.x * 16, Y = b.y * 16, w = b.w * 16, h = b.h * 16, k = '#2a1f2a', cx = X + w / 2;
    // the great dome, navy with gold ribs
    c.fillStyle = k; c.beginPath(); c.ellipse(cx, Y + 46, w / 2, 46, 0, Math.PI, 0); c.fill();
    c.fillStyle = '#2f3a6e'; c.beginPath(); c.ellipse(cx, Y + 46, w / 2 - 2, 44, 0, Math.PI, 0); c.fill();
    c.fillStyle = '#3e4c8a'; c.beginPath(); c.ellipse(cx - 18, Y + 30, 44, 18, 0, 0, 7); c.fill();
    for (let i = 1; i < 8; i++) { const a = Math.PI + i * Math.PI / 8; c.strokeStyle = '#e8c050'; c.lineWidth = 1; c.beginPath(); c.moveTo(cx + Math.cos(a) * 10, Y + 46 + Math.sin(a) * 9); c.lineTo(cx + Math.cos(a) * (w / 2 - 3), Y + 46 + Math.sin(a) * 43); c.stroke(); }
    R(c, X, Y + 44, w, 5, k); R(c, X + 1, Y + 45, w - 2, 3, '#e8c050'); R(c, X + 1, Y + 45, w - 2, 1, '#fff0a0');
    // the giant lantern on top of the dome
    R(c, cx - 8, Y - 4, 16, 14, k); R(c, cx - 7, Y - 3, 14, 12, '#8a6a3a'); R(c, cx - 5, Y - 1, 10, 9, '#ffcf5a'); R(c, cx - 3, Y + 1, 6, 6, '#fff2b0');
    R(c, cx - 9, Y - 7, 18, 4, k); R(c, cx - 8, Y - 6, 16, 2, '#e8c050'); R(c, cx - 2, Y - 11, 4, 5, k); R(c, cx - 1, Y - 10, 2, 4, '#e8c050');
    // the walls: pale stone with a row of arches
    R(c, X + 1, Y + 48, w - 2, h - 48, k); R(c, X + 2, Y + 49, w - 4, h - 51, '#efe4cc');
    R(c, X + 2, Y + 49, w - 4, 2, 'rgba(0,0,0,.18)'); R(c, X + 2, Y + h - 5, w - 4, 3, '#c8b89a'); R(c, X + 2, Y + h - 5, w - 4, 1, '#ddd0b4');
    for (let i = 0; i < 12; i++) {
      const ax = X + 6 + i * 16; if (ax > cx - 26 && ax < cx + 18) continue;
      R(c, ax, Y + 60, 10, 26, k); R(c, ax + 1, Y + 62, 8, 24, '#3a3a5e'); R(c, ax + 2, Y + 59, 6, 3, k); R(c, ax + 2, Y + 61, 6, 1, '#3a3a5e');
      R(c, ax + 1, Y + 62, 8, 2, '#ffd66a'); R(c, ax + 12, Y + 56, 2, 32, '#d8ccb0');
    }
    // the big sign over the doors
    R(c, cx - 48, Y + 51, 96, 13, k); R(c, cx - 47, Y + 52, 94, 11, '#c8483a'); R(c, cx - 47, Y + 52, 94, 1, '#e8705a');
    text('LANTERN CUP', cx - 44 + 0.5, Y + 53, '#fff4c8', c);
    // wide double doors
    const dx = (b.door[0] - b.x) * 16 + X, dy = Y + h - 22;
    R(c, dx - 1, dy - 3, 34, 22, k); R(c, dx, dy - 2, 32, 20, '#6a3a24'); R(c, dx + 15, dy - 2, 2, 20, '#3a2014');
    R(c, dx, dy - 2, 32, 2, '#8a5a34'); R(c, dx + 11, dy + 8, 2, 2, '#ffd25a'); R(c, dx + 19, dy + 8, 2, 2, '#ffd25a');
    R(c, dx - 2, Y + h - 2, 36, 2, '#8a8078');
    // flags at either end of the dome
    for (const fx of [X + 10, X + w - 12]) { R(c, fx, Y + 16, 2, 30, k); R(c, fx + 2, Y + 17, 10, 7, '#c8483a'); R(c, fx + 2, Y + 20, 10, 1, '#f2c443'); }
  };
}

/* ---------- Hollowbrook: a new road south, fenced off until there's a new Warden ---------- */
{
  const M = MAPS.hollow; M.rows = M.rows.slice();
  const put = (y, x, ch) => { M.rows[y] = M.rows[y].slice(0, x) + ch + M.rows[y].slice(x + 1); };
  for (const x of [9, 10]) { put(16, x, '='); put(17, x, '='); }
  put(16, 12, 'S');
  M.warps.push({ x: 9, y: 17, to: 'wickfield', tx: 12, ty: 1, dir: 'down' }, { x: 10, y: 17, to: 'wickfield', tx: 13, ty: 1, dir: 'down' });
  const blk = M.blockAt; M.blockAt = (x, y) => (y === 17 && (x === 9 || x === 10) && !fl('fs_warden')) || (blk ? blk(x, y) : false);
  const d0 = M.draw; M.draw = (c, cx, cy) => { if (d0) d0(c, cx, cy); if (!fl('fs_warden')) drawBarricade(c, 9 * 16 - cx, 17 * 16 - cy); };
  M.use = Object.assign(M.use || {}, { '12,16': () => say(fl('fs_warden') ? 'SOUTH: WICKFIELD|Home of the LANTERN CUP!' : 'SOUTH: WICKFIELD|Under construction. Opening soon!') });
  M.npcs.push({ id: 'cupwork', look: 'worker', x: 11, y: 16, dir: 'left', cond: () => !fl('fs_warden'), talk: async () => say(fl('ch5')
    ? "WORKER: Sorry, Lightbearer, not even you! Ivy and Aldra made us promise.|They're building something down there for the strongest tamer in the valley. They said it's not ready until there's a new Warden, whatever that means."
    : "WORKER: Sorry, kid, nobody past this point! We're building something big down there for Ivy.|She says it's for the strongest tamers in the valley. Come back when you're one of them!") });
}
// two striped sawhorses and a sign across the road
function drawBarricade(c, X, Y) {
  if (X < -40 || X > W + 8 || Y < -24 || Y > H + 8) return;
  const k = '#2a1f2a';
  for (const bx of [X + 1, X + 17]) {
    R(c, bx + 1, Y + 8, 2, 8, k); R(c, bx + 11, Y + 8, 2, 8, k);
    R(c, bx, Y + 3, 14, 6, k); for (let i = 0; i < 12; i += 4) { R(c, bx + 1 + i, Y + 4, 2, 4, '#ff8a2a'); R(c, bx + 3 + i, Y + 4, 2, 4, '#f6f1e6'); }
  }
  R(c, X + 9, Y - 8, 14, 10, k); R(c, X + 10, Y - 7, 12, 8, '#f2c443'); R(c, X + 15, Y + 2, 2, 4, k);
  R(c, X + 15, Y - 6, 2, 4, k); R(c, X + 15, Y - 1, 2, 1, k);
}

/* ---------- Wickfield ---------- */
const WF_DOOR = [12, 13], WF_STATUE = [12, 17];
MAPS.wickfield = {
  name: 'Wickfield', music: 'fair', border: 'T', bg: 'field',
  rows: paint(26, 22, '.', [
    ['T', 0, 0, 26, 2], ['=', 12, 0, 2, 2], ['T', 0, 2, 2, 20], ['T', 24, 2, 2, 20], ['T', 2, 20, 22, 2],
    ['T', 2, 2, 3, 2], ['T', 21, 2, 3, 2], ['T', 2, 4, 1, 2], ['T', 23, 4, 1, 2],
    ['=', 12, 2, 2, 4], ['=', 5, 6, 16, 2], ['=', 5, 8, 2, 9], ['=', 19, 8, 2, 9], ['=', 5, 14, 16, 3],
    ['*', 8, 3, 3, 2], ['*', 15, 3, 3, 2], [',', 3, 7], [',', 22, 9], [',', 9, 18], [',', 17, 19], ['*', 7, 18, 2, 1], ['*', 16, 18, 3, 1],
    ['l', 11, 4], ['l', 14, 4], ['l', 4, 8], ['l', 21, 8], ['l', 4, 14], ['l', 21, 14], ['S', 11, 2],
    ['~', 2, 16, 3, 3], ['o', 3, 12], ['o', 22, 18], ['T', 22, 15, 2, 2]]),
  warps: [{ x: 12, y: 0, to: 'hollow', tx: 9, ty: 16, dir: 'up' }, { x: 13, y: 0, to: 'hollow', tx: 10, ty: 16, dir: 'up' },
    { x: 13, y: 13, to: 'arena', tx: 7, ty: 7, dir: 'up' }],
  buildings: [{ x: 7, y: 8, w: 12, h: 6, kind: 'arena', door: WF_DOOR, to: ['arena', 6, 7] }],
  pass: (x, y) => x === 13 && y === 13,
  blockAt: (x, y) => (x === 12 || x === 13) && (y === 17 || y === 18),
  signs: { '11,2': 'WICKFIELD|Home of the LANTERN CUP. North: Hollowbrook.' },
  paint: c => drawStatue(c, WF_STATUE[0] * 16, WF_STATUE[1] * 16),
  draw: (c, cx, cy) => { if (!fl('fs_warden')) drawBuilding(c, cx, cy); },
  npcs: [
    { id: 'wfw1', look: 'worker', x: 12, y: 3, dir: 'up', cond: () => !fl('fs_warden'), talk: async () => say('WORKER: Left a bit... no, my left...') },
    { id: 'wfw2', look: 'worker', x: 16, y: 6, dir: 'left', cond: () => !fl('fs_warden'), talk: async () => say('WORKER: Nearly there!') },
    { id: 'wfk', look: 'kid', x: 9, y: 15, dir: 'down', wander: true, cond: () => fl('fs_warden'), talk: async () => say("KID: I'm gonna win the Lantern Cup one day!|I just need eight crests. And a team. And a wildling.") },
    { id: 'wfl', look: 'lass', x: 17, y: 16, dir: 'left', cond: () => fl('fs_warden'), talk: async () => say("LASS: Every tamer in the draw has beaten the Warden at least once. Well, been beaten BY the Warden.|Wait. Are you...?") },
    { id: 'wfe', look: 'elder', x: 3, y: 10, dir: 'right', cond: () => fl('fs_warden'), talk: async () => say("OLD MAN: When I was a boy there was nothing down here but cow fields and one very grumpy goose.|Now look at it! The goose is still here, mind. Somewhere.") },
    { id: 'wfv', look: 'man', x: 17, y: 5, dir: 'down', cond: () => fl('fs_warden'), talk: async () => say("SNACK SELLER: Glowberry buns! Get your glowberry buns!|...Sold out. Again. Who knew tamers ate so much?") },
    { id: 'wff', look: 'fisher', x: 5, y: 17, dir: 'left', cond: () => fl('fs_warden'), talk: async () => say("FISHER: The builders dug this pond by accident. Now it's the best fishing south of Hollowbrook!") }]
};
FISH_SPOTS.wickfield = ['pond', 58, 64];
// a stone statue of the Lantern Cup itself, south of the plaza
function drawStatue(c, X, Y) {
  const k = '#2a1f2a';
  R(c, X + 2, Y + 20, 28, 10, k); R(c, X + 3, Y + 21, 26, 8, '#a8a2b4'); R(c, X + 3, Y + 21, 26, 2, '#c8c2d4');
  R(c, X + 12, Y + 12, 8, 9, k); R(c, X + 13, Y + 12, 6, 9, '#c8c2d4');
  R(c, X + 5, Y - 4, 22, 17, k); R(c, X + 6, Y - 3, 20, 15, '#d8d2e2'); R(c, X + 6, Y - 3, 5, 15, '#ece8f2'); R(c, X + 21, Y - 3, 5, 15, '#b8b2c4');
  R(c, X + 1, Y - 1, 5, 8, k); R(c, X + 2, Y, 3, 6, '#d8d2e2'); R(c, X + 26, Y - 1, 5, 8, k); R(c, X + 27, Y, 3, 6, '#d8d2e2');
  R(c, X + 13, Y - 12, 6, 9, k); R(c, X + 14, Y - 11, 4, 7, '#ece8f2'); R(c, X + 15, Y - 13, 2, 2, k);
}
// while it's still being built: scaffolding over the arena, a digger, cones and stacks of planks
function drawBuilding(c, cx, cy) {
  const k = '#2a1f2a', X = 7 * 16 - cx, Y = 8 * 16 - cy;
  if (X > -200 && X < W + 8 && Y > -120 && Y < H + 16) {
    c.fillStyle = 'rgba(200,190,170,.75)'; c.fillRect(X + 8, Y + 4, 176, 92);
    for (let i = 0; i <= 8; i++) { R(c, X + 8 + i * 22, Y - 6, 2, 102, '#8a6a4a'); }
    for (let j = 0; j < 4; j++) { R(c, X + 6, Y + 8 + j * 24, 180, 3, '#b08a5a'); R(c, X + 6, Y + 10 + j * 24, 180, 1, '#6a4a2a'); }
  }
  for (const [tx, ty] of [[12, 2], [13, 2], [10, 6], [15, 6]]) { const x = tx * 16 - cx, y = ty * 16 - cy; if (x < -16 || x > W || y < -16 || y > H) continue;
    R(c, x + 5, y + 4, 6, 10, k); R(c, x + 6, y + 5, 4, 9, '#ff8a2a'); R(c, x + 6, y + 8, 4, 2, '#f6f1e6'); R(c, x + 3, y + 13, 10, 2, k); }
  { const x = 18 * 16 - cx, y = 3 * 16 - cy; if (x > -48 && x < W + 8 && y > -40 && y < H + 8) {
    // a little yellow digger
    R(c, x - 1, y + 7, 26, 10, k); R(c, x, y + 8, 24, 8, '#f2c443'); R(c, x + 2, y + 1, 12, 8, k); R(c, x + 3, y + 2, 10, 6, '#9fd8f2');
    R(c, x + 1, y + 15, 24, 5, k); R(c, x + 2, y + 16, 22, 3, '#4a4458');
    R(c, x - 10, y - 4, 14, 3, k); R(c, x - 9, y - 3, 12, 1, '#d8a020'); R(c, x - 12, y - 4, 4, 10, k); R(c, x - 11, y + 2, 5, 4, '#8a8698'); } }
  { const x = 6 * 16 - cx, y = 3 * 16 - cy; if (x > -32 && x < W + 8 && y > -16 && y < H + 8) for (let i = 0; i < 3; i++) { R(c, x, y + 10 - i * 3, 24, 3, k); R(c, x + 1, y + 11 - i * 3, 22, 1, '#c8945a'); } }
}

/* ---------- inside the Lantern Arena ---------- */
MAPS.arena = {
  name: 'Lantern Arena', indoor: true, wall: 'stone', floor: 'x', music: 'fair', banner: '#2f3a6e',
  rows: ['WWWWWWWWWWWWWW', 'VnVVVVVVVVVVnV', 'xxxxxxxxxxxxxx', 'xCCCxxxxxxCCCx', 'xxxxxxrrxxxxxx', 'xpxxxxrrxxxxpx', 'xxxxxxrrxxxxxx', 'xxxxxxrrxxxxxx', 'xxxxxxmmxxxxxx'],
  exit: { to: 'wickfield', x: 12, y: 14, dir: 'down' },
  draw: (c, cx, cy) => { drawSpireDoor(c, 6 * 16 - cx, 1 * 16 - cy); drawCupBoard(c, 3 * 16 - cx, 1 * 16 - cy); },
  use: { '6,1': () => say('The doors to the battle hall. You can hear the crowd through them!|Sign up for a Cup at the desk on the left.'), '7,1': () => say('The doors to the battle hall. You can hear the crowd through them!|Sign up for a Cup at the desk on the left.'),
    '3,1': () => cupBoard(), '4,1': () => cupBoard() },
  signs: { '10,1': 'A poster: THE LANTERN CUP. Four Cups. Eight tamers in each. One champion.', '9,1': 'A poster: THE LANTERN CUP. Four Cups. Eight tamers in each. One champion.' },
  enter: () => cupIntro(),
  npcs: [
    { id: 'cupdesk', look: 'cupa', x: 2, y: 2, dir: 'down', talk: () => cupDesk() },
    { id: 'cupheal', look: 'inn', x: 11, y: 2, dir: 'down', talk: async () => { await say("NURSE: Welcome! Let me look after your team before the big match."); await healAll(); S.heal = { map: 'arena', x: 11, y: 4, dir: 'up' }; await say('Your wildlings are fighting fit!'); } },
    { id: 'cupivy', look: 'ivy', x: 4, y: 5, dir: 'right', talk: async () => say(cupData().won[3]
      ? "IVY: Champion of the Lantern Cup! I've put it in the Journal, right on the inside cover.|Come back and defend your title whenever you like. I'll be waiting!"
      : "IVY: Aldra and I have been planning this for years. A real tournament, with everyone who ever stood in your way.|Win all four Cups, and I'll be waiting in the last final. Don't keep me waiting too long!") },
    { id: 'cupald', look: 'aldra', x: 9, y: 5, dir: 'left', talk: async () => say(cupData().won[2]
      ? "ALDRA: The Gold Cup on your shelf, and the Lantern Cup still to come. Ivy has been practising, you know.|She says she isn't. She is."
      : "ALDRA: Every tamer in the draw has battled you once already, and every one of them has been training since.|Don't expect them to go easy on the Warden!") }]
};
MAPS.arena_hall = {
  name: 'Lantern Arena', indoor: true, wall: 'stone', floor: 'x', music: 'boss', banner: '#2f3a6e',
  rows: ['WWWWWWWWWWW', 'VVVVVVVVVVV', 'xxxxxxxxxxx', 'xxxxxxxxxxx', 'xxxxxxxxxxx', 'xxxxxxxxxxx', 'xxxxxxxxxxx', 'xxxxxxxxxxx', 'xxxxxxxxxxx', 'xxxxxxxxxxx', 'xxxxxmxxxxx'],
  exit: { to: 'arena', x: 6, y: 2, dir: 'down' },
  draw: (c, cx, cy) => drawHall(c, cx, cy),
  over: (c, cx, cy) => drawConfetti(c),
  enter: () => { World.cam = [0, 0]; },
  npcs: [{ id: 'cupmc', look: 'cupm', x: 9, y: 7, dir: 'left', talk: async () => say('ANNOUNCER: What a crowd tonight!') }]
};
// the hall: the stands along the back wall and both sides, full of people, and the battle lines on the floor
function drawHall(c, cx, cy) {
  const X = -cx, Y = -cy, t = G.time, k = '#2a1f2a', HW = 11 * 16;
  R(c, X, Y, HW, 30, '#232848');
  for (let row = 0; row < 3; row++) for (let i = 0; i < 44; i++) {
    const px = X + i * 4 + (row % 2) * 2, py = Y + 4 + row * 9, bob = Math.sin(t * 6 + i * 1.7 + row) > 0.6 ? 1 : 0;
    c.fillStyle = ['#e8483a', '#3f7fd0', '#f2c443', '#4fae46', '#f6f1e6', '#c95a7a'][Math.floor(hash(i, row, 41) * 6)]; c.fillRect(px, py + 4 - bob, 3, 5);
    c.fillStyle = ['#e8b88a', '#c88a5a', '#8a5a3a', '#f0d0b0'][Math.floor(hash(i, row, 42) * 4)]; c.fillRect(px, py + 1 - bob, 3, 3);
  }
  R(c, X, Y + 30, HW, 2, '#c8483a'); R(c, X, Y + 32, HW, 1, '#f6f1e6');
  // the side stands, a column of fans on each side
  for (const [sx, side] of [[X, 0], [X + 10 * 16, 1]]) {
    R(c, sx, Y + 33, 16, 8 * 16 - 1, '#232848'); R(c, side ? sx : sx + 14, Y + 33, 2, 8 * 16 - 1, '#c8483a');
    for (let j = 0; j < 14; j++) for (let q = 0; q < 2; q++) { const px = sx + (side ? 4 : 1) + q * 6, py = Y + 36 + j * 9, bob = Math.sin(t * 6 + j * 1.3 + q * 2 + side) > 0.6 ? 1 : 0;
      c.fillStyle = ['#e8483a', '#3f7fd0', '#f2c443', '#4fae46', '#f6f1e6', '#c95a7a'][Math.floor(hash(j, q + side * 2, 43) * 6)]; c.fillRect(px, py + 3 - bob, 4, 5);
      c.fillStyle = ['#e8b88a', '#c88a5a', '#8a5a3a', '#f0d0b0'][Math.floor(hash(j, q + side * 2, 44) * 4)]; c.fillRect(px, py - bob, 4, 3); }
  }
  // the field, with the battle lines chalked on it
  const FX = X + 16, FY = Y + 33, FW = 9 * 16, FH = 8 * 16 - 1;
  R(c, FX, FY, FW, FH, '#5a8a5a');
  for (let i = 0; i < 60; i++) { c.fillStyle = i % 2 ? '#4e7e4e' : '#669a64'; c.fillRect(FX + Math.floor(hash(i, 5, 45) * (FW - 4)), FY + Math.floor(hash(i, 6, 45) * (FH - 2)), 4, 1); }
  for (let i = 0; i < 9; i += 2) { c.fillStyle = 'rgba(0,0,0,.05)'; c.fillRect(FX + i * 16, FY, 16, FH); }
  c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(FX + 6, Y + 104, FW - 12, 1);
  c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1; c.strokeRect(FX + 6.5, FY + 6.5, FW - 13, FH - 13);
  c.beginPath(); c.arc(X + 88, Y + 104.5, 16, 0, 7); c.stroke();
  R(c, X + 88 - 6, Y + 10 * 16 - 1, 12, 1, '#c8483a');
}
// confetti for the champion
function drawConfetti(c) {
  if (!CUP_FX.confetti) return; const t = G.time - CUP_FX.confetti; if (t > 6) { CUP_FX.confetti = 0; return; }
  for (let i = 0; i < 70; i++) { const x = (hash(i, 1, 51) * W + Math.sin(t * 2 + i) * 8) % W, y = ((hash(i, 2, 51) * H) + t * (30 + hash(i, 3, 51) * 40)) % H; c.fillStyle = ['#e8483a', '#3f7fd0', '#f2c443', '#4fae46', '#f6f1e6'][i % 5]; c.fillRect(Math.round(x), Math.round(y), 2, i % 3 ? 1 : 2); }
}
const CUP_FX = { confetti: 0 };
// the champions' board on the lobby wall: a cup for each one you've won
function drawCupBoard(c, X, Y) {
  const k = '#2a1f2a', d = cupData();
  R(c, X + 1, Y - 2, 30, 16, k); R(c, X + 2, Y - 1, 28, 14, '#5a3a24'); R(c, X + 3, Y, 26, 12, '#3a5a3a');
  CUPS.forEach((cu, i) => { const x = X + 5 + i * 6, y = Y + 3; c.fillStyle = d.won[i] ? cu.col : '#2a3a2a'; c.fillRect(x, y, 4, 3); c.fillRect(x + 1, y + 3, 2, 2); c.fillRect(x, y + 5, 4, 1); });
}
async function cupBoard() {
  const d = cupData(), got = CUPS.filter((c, i) => d.won[i]);
  await say(got.length ? `THE CHAMPIONS' BOARD|${CUPS.map((c, i) => c.n + (d.won[i] ? ': ' + S.name.toUpperCase() + (d.won[i] > 1 ? ' x' + d.won[i] : '') : ': ---')).join('|')}` : "THE CHAMPIONS' BOARD|No champions yet. Somebody has to be the first!");
}

/* ---------- the trophies on the shelf in your room ---------- */
{
  const M = MAPS.home, d0 = M.draw;
  M.draw = (c, cx, cy) => { if (d0) d0(c, cx, cy); if (S.cup && S.cup.won.some(n => n)) drawShelf(c, 5 * 16 - cx, 1 * 16 - cy); };
  const shelf = async () => {
    const d = cupData(), got = CUPS.filter((c, i) => d.won[i]).map(c => c.n.replace(' CUP', ''));
    if (!got.length) return say('A bare patch of wall. It would be a good spot for a shelf.');
    await say(`A shelf of trophies from the Lantern Cup: ${got.join(', ')}.|${got.length === 4 ? 'Every one of them. Mom polishes them every morning.' : 'There is room for more.'}`);
  };
  M.use = Object.assign(M.use || {}, { '5,1': shelf, '6,1': shelf });
}
const TROPHY = ['kkkkkk', 'kwccdk', 'kwccdk', '.kwdk.', '..kk..', '.kcdk.', 'kkkkkk'];
function drawShelf(c, X, Y) {
  const k = '#2a1f2a', d = cupData();
  R(c, X, Y + 11, 32, 4, k); R(c, X + 1, Y + 12, 30, 2, '#9a6a46'); R(c, X + 1, Y + 12, 30, 1, '#b8885e');
  R(c, X + 3, Y + 15, 2, 2, k); R(c, X + 27, Y + 15, 2, 2, k);
  CUPS.forEach((cu, i) => { if (!d.won[i]) return; const x = X + 1 + i * 8, y = Y + 4, pal = { k, w: '#ffffff', c: cu.col, d: cu.dk };
    TROPHY.forEach((r, j) => { for (let q = 0; q < 6; q++) if (r[q] !== '.') R(c, x + q, y + j, 1, 1, pal[r[q]]); });
    if (i === 3) { c.fillStyle = `rgba(255,214,120,${(0.35 + 0.25 * Math.sin(G.time * 4)).toFixed(2)})`; c.fillRect(x, y - 4, 6, 4); R(c, x + 2, y - 3, 2, 3, '#ff8a2a'); R(c, x + 2, y - 2, 1, 2, '#fff0a0'); } });
}

/* ---------- Ivy mentions it at her camp ---------- */
{
  const camp = ivyCamp;
  ivyCamp = async function () {
    if (fl('fs_warden') && !fl('cup_told')) {
      setf('cup_told');
      await say("IVY: Oh! I nearly forgot. Aldra and I have been building something just south of Hollowbrook, where the old cow fields were.|It's called WICKFIELD, and it's open now. Go and have a look, Warden. I think you'll like it.");
      return;
    }
    return camp();
  };
}

/* ---------- the desk: sign up for a Cup ---------- */
async function cupIntro() {
  if (fl('cup_intro')) return;
  setf('cup_intro');
  const v = npc('cupivy'), a = npc('cupald');
  await wait(300); if (v) faceTo(v, World.p); if (a) faceTo(a, World.p);
  await say("IVY: There's our Warden! Welcome to the LANTERN ARENA!|Aldra and I always said that one day, the valley would have a proper tournament.");
  await say("ALDRA: Four Cups: BRONZE, SILVER, GOLD, and the LANTERN CUP. Eight tamers in each, and every one of them is somebody you've beaten before.|They've all been training ever since. Win three battles in a row and the Cup is yours.");
  await say("IVY: Sign up at the desk whenever you're ready. And {P}... I'll be in the last final. So train hard!");
  if (v) v.dir = 'right'; if (a) a.dir = 'left';
}
async function cupDesk() {
  const d = cupData();
  if (!fl('cup_met')) {
    setf('cup_met');
    await say("ATTENDANT: Welcome to the LANTERN CUP! Each Cup is a knockout for eight tamers. Win three battles in a row to take it.|Your whole team battles at its own level. We heal everyone between rounds, but no items from your bag!");
    await say("ATTENDANT: Win a Cup and the next one opens. The BRONZE CUP is Lv 70, SILVER Lv 78, GOLD Lv 86, and the LANTERN CUP Lv 95.|Every final is against that Cup's top seed. Good luck!");
  }
  for (;;) {
    const list = CUPS.map((c, i) => ({ t: (d.won[i] ? '* ' : '') + c.n, r: cupOpen(i) ? 'Lv ' + c.lvl : 'LOCKED', v: i }));
    const v = await scene(PickList, 'THE LANTERN CUP', list);
    if (v === undefined || v === null || v < 0) return say('ATTENDANT: Come back any time. The arena never sleeps!');
    if (!cupOpen(v)) { await say(`ATTENDANT: The ${CUPS[v].n} opens once you've won the ${CUPS[v - 1].n}.`); continue; }
    if (!S.party.some(m => !m.egg && m.hp > 0)) return say("ATTENDANT: Your team needs a rest first! The nurse on the right can help.");
    const C = CUPS[v];
    if (await ask(`Enter the ${C.n}? Opponents are around Lv ${C.lvl}.`, ['ENTER', 'NO']) !== 0) continue;
    return cupRun(v);
  }
}

/* ---------- a Cup, from the draw to the trophy ---------- */
async function cupRun(ci) {
  const C = CUPS[ci], d = cupData(), L = C.lvl, pool = CUP_POOL.slice(), pick = [];
  while (pick.length < 6) pick.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  const coin = (a, b) => Math.random() < 0.5 ? a : b;
  // the other matches are played off-screen; the top seed always comes through its half
  const B = { ci, s: ['you', ...pick, C.head], w1: [null, coin(2, 3), coin(4, 5), 7], w2: [null, 7], f: null, ph: 0 };
  await say(`ATTENDANT: You're in! Here's the draw for the ${C.n}.`);
  await scene(Bracket, B);
  d.runs++; S.party.forEach(healMon);
  await warp('arena_hall', 5, 8, 'up'); World.cam = [0, 0];
  const mc = npc('cupmc'); if (mc) faceTo(mc, World.p);
  let won = false;
  for (let r = 0; r < 3; r++) {
    const slot = r === 0 ? 1 : r === 1 ? B.w1[1] : 7, id = B.s[slot], T = CUP_TAMERS[id], fin = r === 2;
    roar0(); await say(`ANNOUNCER: ${['Round one', 'The semi-final', 'THE FINAL'][r]} of the ${C.n}! ${fin ? 'Our top seed...' : 'In the far corner...'} ${T.n.toUpperCase()}!`);
    const f = spawn({ id: 'cupfoe', look: T.look, x: 5, y: 2, dir: 'down' });
    await walkTo(f, 5, 4); faceTo(f, World.p); faceTo(World.p, f);
    await say(fin ? T.hi : T.hi.split('|')[0]);
    const res = await fight({ trainer: { name: T.n, look: T.look, team: cupTeam(id, L, fin), ace: true, lose: T.lose, items: fin ? 1 : 0, swaps: fin ? 1 : 0 },
      bg: 'arena', music: fin ? 'cupfinal' : 'boss', reward: fin ? C.money : L * 60, canLose: true, noBag: true });
    World.p.dir = 'up';
    if (res !== 'win') {
      // the rest of the Cup plays out without you, and the top seed takes it
      if (r === 0) { B.w1[0] = 1; B.w2[0] = coin(1, B.w1[1]); } else if (r === 1) B.w2[0] = slot;
      B.f = 7; B.out = r + 1; B.ph = 3;
      await say(`ANNOUNCER: And ${T.n.toUpperCase()} goes through! What a battle!`);
      await walkTo(f, 5, 2); hide('cupfoe');
      break;
    }
    if (r === 0) B.w1[0] = 0; else if (r === 1) B.w2[0] = 0; else B.f = 0;
    B.ph = r + 1;
    await walkTo(f, 5, 2); hide('cupfoe');
    if (fin) { won = true; break; }
    S.party.forEach(healMon); Snd.jingle('heal');
    await say(`ANNOUNCER: ${S.name.toUpperCase()} is through to ${r === 0 ? 'the semi-final' : 'THE FINAL'}!|Your team was healed.`);
    await scene(Bracket, B);
  }
  if (won) await cupWin(ci, B);
  if (!won) { await scene(Bracket, B); S.party.forEach(healMon); }
  World.cam = null; await warp('arena', 2, 4, 'up');
  if (!won) await say(`ATTENDANT: Out in ${B.out === 1 ? 'the first round' : B.out === 2 ? 'the semi-final' : 'the final'}... That was still some battle! Your team's been healed.|Try again whenever you're ready.`);
}
const roar0 = () => tones([[220, 0, 0.5, 1.2], [330, 0.05, 0.5, 1.1], [262, 0.1, 0.6, 1.3]], 'sawtooth', 0.025);
async function cupWin(ci, B) {
  const C = CUPS[ci], d = cupData(), first = !d.won[ci];
  CUP_FX.confetti = G.time; Snd.jingle('item'); roar0();
  await say(`ANNOUNCER: AND THE WINNER OF THE ${C.n} IS... ${S.name.toUpperCase()}!`);
  await scene(Bracket, B);
  d.won[ci]++; setf('cup_' + C.id);
  if (first) {
    await say(`{P} received the ${C.n.replace(' CUP', '')} TROPHY!|It's been sent home to your room in Hollowbrook.`);
    if (ci === 0) await giveWear('jacket_cup', 'Cup Jacket');
    if (ci === 1) await give('everlantern', 3);
    if (ci === 2) await giveWear('cape_champ', "Champion's Cape");
    if (ci === 3) { await giveWear('crown_lantern', 'Lantern Crown'); await say('ANNOUNCER: The CHAMPION of the LANTERN CUP! Ladies, gentlemen and wildlings... what a day!'); }
    if (ci < 3) await say(`ANNOUNCER: The ${CUPS[ci + 1].n} is now open to ${S.name.toUpperCase()}!`);
  } else {
    await say(`ANNOUNCER: ${S.name.toUpperCase()} keeps the ${C.n}! That's ${d.won[ci]} wins!`);
    if (ci === 3) await give('wickcandy', 2);
  }
}
async function giveWear(id, n) {
  if (!owns(id)) S.closet.push(id);
  Snd.jingle('item'); await say(`{P} received the ${n}! You can wear it from the STYLE menu.`);
}

/* ---------- the bracket ---------- */
class Bracket {
  constructor(res, B) { this.res = res; this.B = B; this.t = 0; }
  get opaque() { return true; }
  update(dt) { this.t += dt; if (this.t > 0.5 && (P('a') || P('b') || I.tap)) { Snd.sfx('ok'); pop(this); this.res(); } }
  draw() {
    const B = this.B, C = CUPS[B.ci], s = B.s;
    for (let y = 0; y < H; y += 8) { ctx.fillStyle = lerpHex('#101830', '#2a2050', y / H); ctx.fillRect(0, y, W, 8); }
    box(4, 3, W - 8, 16, C.col); textC(C.n, 88, 7, INK);
    const line = (y, a, b, w, cur) => {
      // a match: two names, the winner bright, the loser dimmed; your match is boxed in gold
      if (cur) { ctx.fillStyle = 'rgba(255,214,120,.22)'; ctx.fillRect(6, y - 2, W - 12, 12); }
      const col = i => w == null ? (s[i] === 'you' ? '#ffe08a' : '#e6e0f2') : w === i ? '#ffe08a' : '#6a6080';
      text(cupShort(s[a]), 10, y, col(a)); textC('VS', 88, y, '#8a80a8'); textR(cupShort(s[b]), W - 10, y, col(b));
      if (w != null) { const wx = w === a ? 4 : W - 9; ctx.fillStyle = '#ffe08a'; ctx.fillRect(wx, y + 2, 4, 4); }
    };
    let y = 24; text('ROUND 1', 10, y, '#9a8ac8'); y += 11;
    for (let m = 0; m < 4; m++) { const a = m * 2, b = a + 1, done = B.ph >= 1 || (m === 0 && B.w1[0] != null); line(y, a, b, done ? B.w1[m] : null, m === 0 && B.ph === 0); y += 11; }
    y += 4; text('SEMI-FINAL', 10, y, '#9a8ac8'); y += 11;
    if (B.ph >= 1) for (let m = 0; m < 2; m++) { const a = B.w1[m * 2], b = B.w1[m * 2 + 1], done = B.ph >= 2 || (m === 0 && B.w2[0] != null); line(y, a, b, done ? B.w2[m] : null, m === 0 && B.ph === 1); y += 11; }
    else { text('...', 10, y, '#6a6080'); y += 22; }
    y += 4; text('FINAL', 10, y, '#9a8ac8'); y += 11;
    if (B.ph >= 2 && B.w2[0] != null) line(y, B.w2[0], B.w2[1], B.ph >= 3 && B.f != null ? B.f : null, B.ph === 2);
    else text('...', 10, y, '#6a6080');
    y += 16;
    if (B.f != null) { const champ = cupShort(s[B.f]), w = (10 + champ.length) * 8; text('CHAMPION:', 88 - w / 2, y, '#9a8ac8'); text(champ, 88 - w / 2 + 80, y, '#ffe08a'); }
    if (this.t > 0.5 && Math.floor(G.time * 2) % 2) textC('PRESS A', 88, 166, '#ffd58a');
  }
}
