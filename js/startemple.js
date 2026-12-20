/* ================= the Orrery Temple ================= */
// Once the Gloam fall, the Folded Sky closes for good. Orrerix makes a new home in a temple of starlight,
// at the top of the old Star Stair behind Starwatch's observatory. Three constellations of floor-stars guard it:
// light every star exactly once, with the crown star last, and a bridge of light carries you on.

SONGS.temple = { bpm: 64, ch: [
  { w: 'sine', v: 0.055, s: 'E5 . . B5 . . G#5 . | F#5 . . . . . - - | E5 . . B5 . . D#6 . | C#6 . . . . . - - | G#5 . . E6 . . D#6 . | B5 . . . A#5 . . . | G#5 . F#5 . E5 . D#5 . | E5 . . . . . - -' },
  { w: 'triangle', v: 0.12, s: 'E2 . . . . . . . | C#2 . . . . . . . | A1 . . . . . . . | B1 . . . . . . . | C#2 . . . . . . . | G#1 . . . . . . . | A1 . . . . . . . | B1 . . . . . . .' },
  { w: 'sine', v: 0.022, s: 'B6 - G#6 - E6 - G#6 - | A#6 - F#6 - C#6 - F#6 - | B6 - F#6 - D#6 - F#6 - | G#6 - E6 - C#6 - E6 - | B6 - G#6 - E6 - G#6 - | D#7 - B6 - G#6 - B6 - | C#7 - A#6 - F#6 - A#6 - | B6 - G#6 - E6 - B5 -' }] };

/* ---------- the observatory's back door ---------- */
{
  const O = MAPS.obs;
  O.rows = O.rows.slice(); O.rows[1] = O.rows[1].slice(0, 8) + 'D' + O.rows[1].slice(9);
  O.triggers = (O.triggers || []).concat([{ x: 8, y: 1, run: () => obsBackDoor() }]);
  O.npcs.push({ id: 'obsa', look: 'stargazer', x: 3, y: 3, dir: 'right', cond: () => fl('ch4'), talk: async () => say(fl('orrerix_caught') || fl('orrerix_gone')
    ? "The temple at the top of the Star Stair... I climbed up once. I had to sit down for an hour. It's the most beautiful place I've ever seen."
    : "The back door? Keeper Vega unlocked it after the sky healed. It opens onto the old Star Stair.|Ever since that night, something has been glittering at the top of the peak. Like a temple made of starlight.") });
}
async function obsBackDoor() {
  const p = World.p; p.moving = false;
  if (!fl('ch4')) {
    await say("A heavy door at the back of the observatory, bolted shut.|A plaque: 'THE STAR STAIR. Closed until the sky is safe again.'");
    return walk(p, 'down', 1, 0.16);
  }
  if (!fl('ss_open')) { setf('ss_open'); Snd.sfx('door'); await say("The bolt slides back easily. Cold mountain air spills through the doorway, along with a soft, silvery light."); }
  await warp('skystair', 10, 21, 'up');
}

/* ---------- the Star Stair: one last climb, above the clouds ---------- */
// a snowfield all the way up: anything set down on it stands in snow, not grass
{ const g0 = groundT; groundT = function (c, M, x, y, X, Y) { if (M.ground === 'w') return snowT(c, X, Y, x, y); return g0(c, M, x, y, X, Y); }; }
MAPS.skystair = {
  name: 'Star Stair', music: 'stars', border: '^', ground: 'w', bg: 'stars', alpine: true, rate: 0.1, encOn: 'h',
  tiers: [[18, 'Elev. 3,200 m'], [12, 'Elev. 3,500 m'], [7, 'Elev. 3,800 m'], [0, 'The Peak: 4,100 m']], dark: 0.3, darkCol: '#0a0a30', lightR: 60,
  enc: [['lumote', 22, 52, 55], ['glimmoth', 18, 52, 55], ['skyray', 14, 52, 55], ['stormoth', 14, 53, 55], ['galecrest', 12, 52, 55], ['astrelle', 10, 53, 56]],
  rows: [
    '^^^^^^^^^^^^^^^^^^^^',
    '^^^^^^^QQQQQQ^^^^^^^',
    '^^^^i^^QQQQQQ^^i^^^^',
    '^^^iwwwQQwwQQwwwi^^^',
    '^^kwwwwwwwwwwwwwwk^^',
    '^^wwhhhwwSwwwhhhww^^',
    '^^owhhhwwwwwwhhhwi^^',
    '^^^^^^^^^^^^^^^nn^^^',
    '^^^^^^^^^^^^^^^nn^^^',
    '^iwwwwhhhhwwwwwwwww^',
    '^wwkwwhhhhwwwwwkwww^',
    '^wwwwwwwwwwwwwwwwiw^',
    '^^nn^^^^^^^^^^^^^^^^',
    '^^nn^^^^^^^^^^^^^^^^',
    '^wwwwhhhhwwwwwwwwwi^',
    '^iwwwhhhhwwwkwwwwww^',
    '^wwwwwwwwwwwwwhhhww^',
    '^wwkwwwwwwwwwwhhhwi^',
    '^^^^^^^^^^nn^^^^^^^^',
    '^^^^^^^^^^nn^^^^^^^^',
    '^^^iwwwwwwwwwwwwi^^^',
    '^^^wwwwwwwwwwwwww^^^',
    '^^^^^^^QQwwQQ^^^^^^^',
    '^^^^^^^QQQQQQ^^^^^^^'],
  warps: [{ x: 9, y: 22, to: 'obs', tx: 8, ty: 2, dir: 'down' }, { x: 10, y: 22, to: 'obs', tx: 8, ty: 2, dir: 'down' },
    { x: 9, y: 3, to: 'stemple', tx: 10, ty: 44, dir: 'up' }, { x: 10, y: 3, to: 'stemple', tx: 11, ty: 44, dir: 'up' }],
  signs: { '9,5': 'THE PEAK|Carved by the first star-watchers, who wanted to stand as close to the sky as they could.|The arch was here long before them. Nobody knows who built it.' },
  items: [{ x: 1, y: 11, item: 'cometlantern', n: 3, flag: 'i_ss1' }, { x: 18, y: 16, item: 'grandtonic', n: 2, flag: 'i_ss2' }, { x: 17, y: 6, item: 'starlantern', n: 3, flag: 'i_ss3' }],
  paint: c => paintStair(c),
  draw: (c, cx, cy) => drawStair(c, cx, cy),
  hud: () => { shootingStars(); mountainAir(MAPS.skystair); },
  enter: () => stairEnter(),
  npcs: [
    { id: 'ss1', look: 'hiker', x: 6, y: 16, dir: 'right', tamer: { name: 'Skywalker Rho', team: [['granitusk', 54], ['galecrest', 54], ['skyray', 55]], sight: 3, flag: 't_ss1', reward: 2600, intro: "RHO: Nobody comes up here! You must be after the glitter at the top, too.", lose: "RHO: The air's too thin for losing. I feel dizzy.", after: "RHO: I've climbed this stair a hundred times. I've never dared walk through the arch." } },
    { id: 'ss2', look: 'stargazer', x: 14, y: 10, dir: 'left', tamer: { name: 'Stargazer Mae', team: [['lumote', 54], ['astrelle', 55], ['glimmoth', 55]], sight: 3, flag: 't_ss2', reward: 2600, intro: "MAE: Shh! Do you hear it? Something huge is singing up there. Battle me while we listen!", lose: "MAE: My Lumote wants to go home. It says the singing is for you.", after: "MAE: The singing gets louder the closer you get to the arch. I think something is waiting." } }]
};
async function stairEnter() {
  if (fl('ss_in')) return; setf('ss_in');
  await say("Behind the observatory, an old stair climbs the mountain, high above the clouds.|At the very top, a silver glow pulses softly against the stars.");
}
// the top of the observatory dome below you, and a stone arch at the peak with the sky showing through it
function paintStair(c) {
  const k = '#1a1630';
  { // the arch: two worn pillars and a lintel with a star carved in it
    const X = 7 * 16, Y = 16;
    for (const px of [X + 2, X + 66]) { R(c, px - 1, Y + 6, 30, 44, k); R(c, px, Y + 7, 28, 42, '#a8a4c0'); R(c, px, Y + 7, 6, 42, '#c8c4dc'); R(c, px + 22, Y + 7, 6, 42, '#86829e'); for (let r = 0; r < 4; r++) R(c, px, Y + 16 + r * 9, 28, 1, '#8e8aa8'); R(c, px - 2, Y + 44, 32, 5, '#7a7694'); R(c, px - 2, Y + 44, 32, 1, '#bcb8d4'); }
    R(c, X - 1, Y - 2, 98, 14, k); R(c, X, Y - 1, 96, 12, '#b8b4d0'); R(c, X, Y - 1, 96, 2, '#dcd8ee'); R(c, X, Y + 9, 96, 2, '#8a86a4');
    const sx = X + 48, sy = Y + 5; R(c, sx - 1, sy - 4, 2, 8, '#ffe8a0'); R(c, sx - 4, sy - 1, 8, 2, '#ffe8a0'); R(c, sx - 1, sy - 1, 2, 2, '#ffffff');
    R(c, X + 30, Y + 11, 36, 2, '#4a4670');
  }
  { // the dome of the observatory below you, seen from above, with the hatch the stair-house opens onto
    const X = 7 * 16, Y = 22 * 16, ox = X + 48, oy = Y + 52, rx = 56, ry = 48;
    for (let dy = -ry; dy <= 0; dy++) {
      const y = oy + dy; if (y >= Y + 40) continue; const w = Math.round(rx * Math.sqrt(1 - (dy / ry) ** 2));
      R(c, ox - w - 1, y, w * 2 + 3, 1, k); R(c, ox - w, y, w * 2 + 1, 1, dy < -ry + 4 ? '#8a8ab8' : '#5a5a8a');
      for (let i = -3; i <= 3; i++) R(c, Math.round(ox + i * w / 3.6), y, 1, 1, '#4a4a78');
      if (dy > -ry + 2) R(c, ox - w + 3, y, 3, 1, '#7a7aac');
    }
    R(c, X + 29, Y - 3, 38, 20, k); R(c, X + 30, Y - 2, 36, 18, '#a49c92'); R(c, X + 30, Y - 2, 36, 2, '#c8c0b4'); R(c, X + 30, Y + 14, 36, 2, '#7a7268');
    R(c, X + 34, Y + 1, 28, 12, '#1a1424');
    for (let i = 0; i < 3; i++) { R(c, X + 35 + i * 2, Y + 2 + i * 3, 26 - i * 4, 2, ['#c8a46a', '#a8844a', '#86663a'][i]); }
    R(c, X + 41, Y + 11, 14, 2, 'rgba(255,216,138,.8)');
  }
}
function drawStair(c, cx, cy) {
  // a swirl of starlight fills the arch
  const X = 9 * 16 - cx, Y = 2 * 16 - cy; if (X < -40 || Y < -40 || X > W + 8 || Y > H + 8) return;
  const t = G.time;
  R(c, X, Y + 2, 32, 30, '#1a1250');
  for (let i = 0; i < 26; i++) {
    const a = t * 0.9 + i * 0.73, r = (i * 7 % 13) + 1 + Math.sin(t * 2 + i) * 1.5;
    const px = Math.round(X + 16 + Math.cos(a) * r * 1.1), py = Math.round(Y + 17 + Math.sin(a) * r);
    R(c, px, py, 1, 1, i % 3 ? '#b8a8ff' : '#ffffff');
  }
  c.fillStyle = `rgba(200,190,255,${(0.18 + 0.08 * Math.sin(t * 1.7)).toFixed(2)})`; c.fillRect(X, Y + 2, 32, 30);
}

/* ---------- the temple itself: platforms of star-glass, floating in the void ---------- */
// each board is a constellation; S is where you step on, C the crown star that must be lit last
const OT = [
  { id: 'ot1', name: 'THE LANTERN', x: 8, y: 37, rows: ['.C##.', '##.##', '#####', 'S####'], bridge: [[9, 35], [9, 34]],
    sol: [[0, 3], [0, 2], [0, 1], [1, 1], [1, 2], [1, 3], [2, 3], [2, 2], [3, 2], [3, 3], [4, 3], [4, 2], [4, 1], [3, 1], [3, 0], [2, 0], [1, 0]] },
  { id: 'ot2', name: 'THE WHALE', x: 7, y: 25, rows: ['####C##', '#######', '##..###', '.#####.', '.#S###.'], bridge: [[11, 23], [11, 22]],
    sol: [[2, 4], [1, 4], [1, 3], [2, 3], [3, 3], [3, 4], [4, 4], [5, 4], [5, 3], [4, 3], [4, 2], [5, 2], [6, 2], [6, 1], [6, 0], [5, 0], [5, 1], [4, 1], [3, 1], [2, 1], [1, 1], [1, 2], [0, 2], [0, 1], [0, 0], [1, 0], [2, 0], [3, 0], [4, 0]] },
  { id: 'ot3', name: 'THE GREAT RING', x: 7, y: 12, rows: ['.##C###.', '#######.', '##.##.##', '####.###', '########', '.####S#.'], bridge: [[10, 10], [10, 9]],
    sol: [[5, 5], [6, 5], [6, 4], [7, 4], [7, 3], [7, 2], [6, 2], [6, 3], [5, 3], [5, 4], [4, 4], [4, 5], [3, 5], [3, 4], [3, 3], [2, 3], [2, 4], [2, 5], [1, 5], [1, 4], [0, 4], [0, 3], [1, 3], [1, 2], [0, 2], [0, 1], [1, 1], [1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [4, 2], [4, 1], [5, 1], [6, 1], [6, 0], [5, 0], [4, 0], [3, 0]] }];
OT.forEach(b => {
  b.cells = []; b.at = {};
  b.rows.forEach((r, j) => [...r].forEach((ch, i) => {
    if (ch === '.') return; const x = b.x + i, y = b.y + j; b.cells.push([x, y]); b.at[x + ',' + y] = 1;
    if (ch === 'S') { b.start = [x, y]; b.pad = [x, y + 1]; }
    if (ch === 'C') { b.crown = [x, y]; b.exit = [x, y - 1]; }
  }));
  b.lit = new Set(); b.path = []; b.grow = 1;
});
const OT_BRIDGE = {}; OT.forEach(b => b.bridge.forEach(([x, y]) => OT_BRIDGE[x + ',' + y] = b));
const OT_PILLARS = [[6, 42], [15, 42], [5, 31], [16, 31], [6, 19], [15, 19], [4, 1], [7, 1], [14, 1], [17, 1], [3, 4], [18, 4], [3, 7], [18, 7]];
const OT_W = 22, OT_H = 47;
const otRows = (() => {
  const g = Array.from({ length: OT_H }, () => Array(OT_W).fill('N'));
  const rect = (x, y, w, h, ch = 'E') => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) g[y + j][x + i] = ch; };
  rect(4, 1, 14, 8);           // the sanctum
  rect(5, 42, 12, 3); rect(10, 45, 2, 1); // where you arrive, and the way home
  rect(4, 31, 14, 3); rect(5, 19, 12, 3); // two landings between the constellations
  for (const b of OT) { for (const [x, y] of b.cells) g[y][x] = 'E'; g[b.pad[1]][b.pad[0]] = 'E'; g[b.exit[1]][b.exit[0]] = 'E'; }
  for (const [x, y] of OT_PILLARS) g[y][x] = 'Q';
  for (const [x, y] of [[5, 44], [16, 44], [4, 33], [17, 33], [5, 21], [16, 21], [4, 8], [17, 8]]) g[y][x] = 'K';
  g[42][9] = 'S'; g[31][10] = 'S'; g[19][13] = 'S';
  return g.map(r => r.join(''));
})();
MAPS.stemple = {
  name: 'Orrery Temple', music: 'temple', border: 'N', ground: 'E', bg: 'stars', tint: 'rgba(60,30,140,.08)',
  rows: otRows,
  warps: [{ x: 10, y: 45, to: 'skystair', tx: 9, ty: 4, dir: 'down' }, { x: 11, y: 45, to: 'skystair', tx: 10, ty: 4, dir: 'down' }],
  pass: (x, y) => { const b = OT_BRIDGE[x + ',' + y]; return !!b && fl(b.id) && b.grow >= 1; },
  signs: {
    '9,42': "A plaque of star-glass, cold to the touch:|'THE LANTERN. Walk every star once, and only once. Tread on a lit star, and the sky forgets your path.'|'The CROWN STAR, brightest of all, must be the last star you light.'",
    '10,31': "A plaque of star-glass:|'THE WHALE, who swims between the stars. Every star once. The crown star last.'|Someone has scratched underneath: 'Don't rush the tail.'",
    '13,19': "A plaque of star-glass:|'THE GREAT RING, that holds every world in its place. Every star once. The crown star last.'|'Those who cannot find the way should look at where they cannot go.'" },
  items: [{ x: 15, y: 32, item: 'cometlantern', n: 3, flag: 'i_ot1' }, { x: 6, y: 20, item: 'grandtonic', n: 2, flag: 'i_ot2' }],
  triggers: OT.flatMap(b => b.cells.map(([x, y]) => ({ x, y, run: () => otStep(b, x, y) })).concat([{ x: b.pad[0], y: b.pad[1], run: () => otPad(b) }])),
  paint: c => paintTemple(c),
  draw: (c, cx, cy) => drawTemple(c, cx, cy),
  hud: () => shootingStars(),
  enter: () => templeEnter(),
  npcs: [
    { id: 'otm', look: 'elder', x: 7, y: 20, dir: 'down', talk: async () => { await say(fl('ot3') ? "MONK: The Keeper of Space waits above. Go gently." : "MONK: I came to tend the temple when the stars came back. Rest a while. The Keeper will not hurry you."); await healAll(); await say('Your wildlings are bathed in soft starlight. They feel rested!'); } },
    { id: 'ots', look: 'stargazer', x: 14, y: 43, dir: 'left', tamer: { name: 'Star Monk Aster', team: [['astrelle', 56], ['lumote', 56], ['stormoth', 57]], sight: 0, flag: 't_ots', reward: 3000, intro: "ASTER: A visitor! The constellations have not been walked in a thousand years. Show me your light first.", lose: "ASTER: Bright. Very bright.", after: "ASTER: Look before you leap. Every star you light is a star you can never step on again." } },
    { id: 'orrerix', spr: 'orrerix', x: 10, y: 4, dir: 'down', glow: 56, big: 64, cond: () => fl('ch4') && !fl('orrerix_gone') && !fl('orrerix_caught'), talk: () => talkOrrerix() }]
};
async function templeEnter() {
  // a board you were halfway across is cleared when you arrive, so you start it fresh from its first step
  for (const b of OT) { b.lit.clear(); b.path = []; const p = World.p; if (!fl(b.id) && b.at[p.x + ',' + p.y]) { Object.assign(p, { x: b.pad[0], y: b.pad[1], dir: 'up' }); S.x = p.x; S.y = p.y; World.cam = null; } }
  if (fl('ot_in')) return; setf('ot_in');
  await say("Beyond the arch, the mountain is gone. You're standing on a floor of starlight, in a temple that floats among the stars.|Far above, something vast and slow is singing.");
}
const OT_NOTES = [0, 2, 4, 7, 9];
function otStep(b, x, y) {
  if (fl(b.id)) return;
  const k = x + ',' + y;
  if (b.lit.has(k)) return otReset(b, 'lit');
  b.lit.add(k); b.path.push([x, y]);
  const n = b.lit.size - 1, f = 523 * Math.pow(2, (OT_NOTES[n % 5] + 12 * Math.floor(n / 5) % 24) / 12);
  tones([[f, 0, 0.18]], 'sine', 0.05);
  if (x === b.crown[0] && y === b.crown[1]) return b.lit.size < b.cells.length ? otReset(b, 'crown') : otSolve(b);
}
function otPad(b) {
  if (fl(b.id) || !b.lit.size) return;
  b.lit.clear(); b.path = []; tones([[392, 0, 0.12, 0.7]], 'sine', 0.04);
}
const OT_TOLD = {};
async function otReset(b, why) {
  const p = World.p; p.moving = false;
  tones([[330, 0, 0.25, 0.5], [247, 0.05, 0.3, 0.5]], 'triangle', 0.06);
  await tween(260, t => World.wave = t * 3); await fade(1, 140, '#c8c0ff');
  b.lit.clear(); b.path = [];
  Object.assign(p, { x: b.pad[0], y: b.pad[1], dir: 'up', mv: null }); World.cam = null; S.x = p.x; S.y = p.y; S.dir = 'up';
  World.wave = null; await wait(80); await fade(0, 260); G.fade.c = '#000';
  const key = b.id + why; if (OT_TOLD[key]) return; OT_TOLD[key] = 1;
  await say(why === 'crown' ? "The crown star flares... then every star goes dark. It wasn't the last one left.|The sky forgets your path, and you're back where you began." : "That star was already lit! The constellation flickers and fades.|The sky forgets your path, and you're back where you began.");
}
async function otSolve(b) {
  const p = World.p; p.moving = false; setf(b.id);
  tones([[523, 0, 0.4], [659, 0.1, 0.4], [784, 0.2, 0.4], [1047, 0.3, 0.7], [1319, 0.45, 0.8]], 'triangle', 0.06);
  b.grow = 0; await tween(1200, t => b.grow = t); b.grow = 1;
  await say(`Every star blazes at once! ${b.name} shines across the void.|A bridge of starlight unfurls to the north.`);
  if (OT.every(o => fl(o.id))) await say('Far above, the singing swells. The way to the Keeper of Space is open.');
}
// the temple's pillars, the dais and the inlaid orrery stay put, so they're painted once
function paintTemple(c) {
  const k = '#1a1238';
  for (const [x, y] of OT_PILLARS) {
    const X = x * 16, Y = y * 16;
    R(c, X + 1, Y - 14, 14, 30, k); R(c, X + 2, Y - 13, 12, 28, '#dcd6f4'); R(c, X + 2, Y - 13, 3, 28, '#f2eeff'); R(c, X + 11, Y - 13, 3, 28, '#a8a0d0');
    for (let i = 0; i < 3; i++) R(c, X + 5 + i * 3, Y - 10, 1, 22, '#b8b0e0');
    R(c, X, Y - 16, 16, 4, k); R(c, X + 1, Y - 15, 14, 2, '#e8c86a'); R(c, X, Y + 12, 16, 4, k); R(c, X + 1, Y + 12, 14, 3, '#c8a84a'); R(c, X + 1, Y + 12, 14, 1, '#f4dc8a');
    R(c, X + 7, Y - 15, 2, 1, '#ffffff');
  }
  // the dais under the Keeper, and the orrery rings inlaid in the sanctum floor
  const cx = 10.5 * 16, cy = 5 * 16;
  for (const [rx, ry, col] of [[74, 30, '#c8a84a'], [52, 21, '#a88a3a'], [30, 12, '#e8c86a']]) ring(c, cx, cy, rx, ry, col);
  disc(c, cx, cy, 13, '#2a2260'); disc(c, cx, cy, 11, '#5a4ab8'); disc(c, cx, cy, 9, '#8a7ae8'); disc(c, cx, cy, 4, '#ffe8a0');
}
function ring(c, cx, cy, rx, ry, col) {
  for (let a = 0; a < 360; a += 1.2) { const r = a * Math.PI / 180; R(c, Math.round(cx + Math.cos(r) * rx), Math.round(cy + Math.sin(r) * ry), 1, 1, col); }
}
function drawTemple(c, cx, cy) {
  const t = G.time;
  // the planets of the orrery go round
  { const ox = 10.5 * 16 - cx, oy = 5 * 16 - cy;
    if (oy > -60 && oy < H + 60) [[74, 30, 0.22, '#e8693a', 3], [52, 21, -0.35, '#62d8f0', 2], [30, 12, 0.6, '#ffe8a0', 2]].forEach(([rx, ry, sp, col, s], i) => {
      for (let j = 0; j < 2; j++) { const a = t * sp + i * 2 + j * Math.PI; const x = Math.round(ox + Math.cos(a) * rx), y = Math.round(oy + Math.sin(a) * ry); R(c, x - s, y - s, s * 2 + 1, s * 2 + 1, '#1a1238'); R(c, x - s + 1, y - s + 1, s * 2 - 1, s * 2 - 1, j ? '#c8c0ff' : col); }
    }); }
  for (const b of OT) {
    const done = fl(b.id), path = done ? b.sol.map(([i, j]) => [b.x + i, b.y + j]) : b.path, lit = done ? null : b.lit;
    const Y0 = b.y * 16 - cy; if (Y0 > H + 16 || Y0 + b.rows.length * 16 < -40) continue;
    // the thread of light along the way you walked
    const glow = done ? 0.55 + 0.25 * Math.sin(t * 2) : 0.8;
    c.fillStyle = `rgba(255,226,140,${glow.toFixed(2)})`;
    for (let i = 1; i < path.length; i++) {
      const [x1, y1] = path[i - 1], [x2, y2] = path[i];
      const ax = Math.min(x1, x2) * 16 + 8 - cx, ay = Math.min(y1, y2) * 16 + 8 - cy;
      if (x1 === x2) c.fillRect(ax, ay, 1, 17); else c.fillRect(ax, ay, 17, 1);
    }
    for (const [x, y] of b.cells) {
      const X = x * 16 - cx, Y = y * 16 - cy; if (X < -16 || Y < -16 || X > W || Y > H) continue;
      const on = done || lit.has(x + ',' + y), crown = x === b.crown[0] && y === b.crown[1], first = x === b.start[0] && y === b.start[1];
      const tw = 0.5 + 0.5 * Math.sin(t * 3 + x * 1.7 + y), mx = X + 8, my = Y + 8;
      if (on) { c.fillStyle = `rgba(255,220,120,${(0.25 + 0.15 * tw).toFixed(2)})`; c.fillRect(X + 2, Y + 2, 12, 12); }
      const col = on ? '#ffe8a0' : crown ? '#e0d8ff' : '#a898f0', s = crown ? 4 : 2;
      R(c, mx - s, my, s * 2 + 1, 1, col); R(c, mx, my - s, 1, s * 2 + 1, col);
      if (crown) { R(c, mx - 1, my - 1, 3, 3, col); if (!on && tw > 0.6) R(c, mx, my, 1, 1, '#ffffff'); }
      if (!on) { c.fillStyle = crown ? `rgba(200,190,255,${(0.2 + 0.2 * tw).toFixed(2)})` : 'rgba(150,135,240,.16)'; c.fillRect(X + 3, Y + 3, 10, 10); }
      R(c, mx, my, 1, 1, on || crown ? '#ffffff' : '#d8d0ff');
      if (first && !on) { R(c, X + 3, Y + 3, 10, 1, '#8a7ad8'); R(c, X + 3, Y + 12, 10, 1, '#8a7ad8'); }
    }
    // the bridge of starlight: it unrolls across the void once the constellation is complete
    if (done) b.bridge.forEach(([x, y], i) => {
      const k = Math.max(0, Math.min(1, b.grow * b.bridge.length - i)); if (!k) return;
      const X = x * 16 - cx, Y = y * 16 - cy, h = Math.round(16 * k);
      R(c, X + 1, Y + 16 - h, 14, h, 'rgba(190,170,255,.75)'); R(c, X + 1, Y + 16 - h, 1, h, '#ffffff'); R(c, X + 14, Y + 16 - h, 1, h, '#ffffff');
      for (let s = 0; s < 3; s++) { const sy = Y + 16 - h + ((t * 20 + s * 5) % Math.max(1, h)); R(c, X + 4 + s * 4, Math.round(sy), 1, 1, '#ffffff'); }
    });
  }
  // the way home: a small swirl of starlight
  { const X = 10 * 16 - cx, Y = 45 * 16 - cy;
    if (Y > -20 && Y < H + 4) for (let i = 0; i < 16; i++) { const a = t * 1.3 + i * 0.8, r = 2 + (i % 6); R(c, Math.round(X + 16 + Math.cos(a) * r * 1.8), Math.round(Y + 8 + Math.sin(a) * r * 0.8), 1, 1, i % 2 ? '#c8c0ff' : '#ffffff'); } }
}
