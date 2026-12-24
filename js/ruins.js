/* ================= the Hourglass Ruins, rebuilt as a great temple ================= */
// One temple in two hours: NOW it's sand and ruin, THEN it's gold and paint. The way to Aeonyx runs through both.
// · dial-stones (D) carry you between the hours
// · hour-keeper statues slide on THEN's polished floors. Loose ones slide home whenever you leave THEN,
//   but a statue pushed onto a plate, or onto cracked floor, sinks in and stays put, in both hours
// · cracked floor THEN is a pit NOW, so a statue sunk into the crack THEN fills the pit NOW
// · the Sun Door opens once keepers stand on the plates of DAWN (east hall), NOON (atrium) and DUSK (west hall)
// · the Hour Gate between the west hall and the atrium only opens from the west hall's lever
// Turn the little hourglass in a loose statue's hands to send every loose statue home, if you get stuck.

const RU_W = 28, RU_H = 24;
// # wall · . floor · n gap (floor NOW, wall THEN) · r doorway (rubble NOW, floor THEN) · c crack (pit NOW)
// D dial-stone · X column · G Sun Door · g Dawn Gate (shut THEN, broken NOW) · h Hour Gate · L lever · P plate
const RU_PLAN = (() => {
  const g = Array.from({ length: RU_H }, () => Array(RU_W).fill('#'));
  const put = (ch, x, y, w = 1, h = 1) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) g[y + j][x + i] = ch; };
  put('.', 9, 1, 10, 5); put('G', 13, 6, 2, 1); put('.', 6, 7, 16, 7);                 // the heart, the Sun Door, the atrium
  put('.', 13, 14, 2, 2); put('c', 14, 14); put('c', 13, 15); put('g', 13, 16, 2, 1);   // the cracked passage and the Dawn Gate
  put('.', 9, 17, 10, 5); put('.', 13, 22, 2, 2);                                       // the entrance hall and the way out
  put('.', 1, 3, 4, 19); put('.', 23, 3, 4, 19);                                        // the halls of Dusk (west) and Dawn (east)
  put('n', 19, 20, 4, 1); put('D', 23, 20); put('n', 5, 8); put('D', 4, 8); put('r', 22, 10); put('h', 5, 12); put('D', 10, 18);
  for (const [x, y] of [[8, 8], [19, 8], [8, 12], [19, 12], [11, 7], [16, 7]]) put('X', x, y);
  put('#', 23, 14); put('#', 25, 14, 2, 1); put('X', 26, 6); put('X', 23, 6); put('#', 23, 11); put('#', 26, 11); put('P', 26, 3);
  put('#', 1, 10, 2, 1); put('#', 4, 10); put('#', 2, 14, 3, 1); put('L', 1, 18); put('X', 3, 17); put('X', 2, 19); put('P', 4, 21);
  put('P', 13, 7);
  return g.map(r => r.join(''));
})();
const RU_NOWC = { '#': 'W', '.': ':', n: ':', r: 'R', c: 'A', D: 'D', X: 'X', G: 'R', g: '5', h: 'R', L: 'R', P: '3' };
const RU_THENC = { '#': 'W', '.': 'z', n: 'W', r: 'z', c: '4', D: 'D', X: 'X', G: '1', g: '§', h: '2', L: '¶', P: '3' };
const ruinRows2 = era => RU_PLAN.map(r => [...r].map(ch => (era === 'then' ? RU_THENC : RU_NOWC)[ch]).join(''));
const RU_HOME = [[24, 14], [25, 8], [10, 10], [17, 10], [3, 10], [2, 16]];
const RU_PLATES = [[26, 3], [13, 7], [4, 21]], RU_PLATE_NAMES = ['DAWN', 'NOON', 'DUSK'];
const RU_DIALS = [[23, 20], [4, 8], [10, 18]];
['§', '¶'].forEach(c => SOLID_OUT.add(c));

/* ---------- the statues: where they are, and what's sunk ---------- */
const hsAt = i => (S.hs && S.hs[i]) || [RU_HOME[i][0], RU_HOME[i][1], 0];
const hsSunkAt = (x, y) => !!S.hs && Object.values(S.hs).some(s => s[2] && s[0] === x && s[1] === y);
const plateSet = i => hsSunkAt(RU_PLATES[i][0], RU_PLATES[i][1]);
const sunOpen = () => fl('aeonyx_taken') || RU_PLATES.every((_, i) => plateSet(i)); // once you've been through the heart, the door stays open
const hsMoved = () => !!S.hs && Object.values(S.hs).some(s => !s[2]);
let RU_PEND = 0;
// send every loose statue home (unless you're standing on its home)
function ruReset() {
  const p = World.p, inThen = World.mid === 'ruins_then';
  if (S.hs) for (const k of Object.keys(S.hs)) { const v = S.hs[k], h = RU_HOME[k]; if (v[2] || (inThen && p.x === h[0] && p.y === h[1])) continue; delete S.hs[k]; }
  for (const e of World.npcs) if (e.statue != null) { const s = hsAt(e.statue); e.x = s[0]; e.y = s[1]; e.mv = null; }
}
function statueDefs(era) {
  return RU_HOME.map((_, i) => ({
    id: 'hs' + i, statue: i, dir: 'down',
    get x() { return hsAt(i)[0]; }, get y() { return hsAt(i)[1]; },
    // a statue sunk into a crack is under the sand NOW: the pit it fills is drawn with the floor
    cond: () => era === 'then' || !(hsAt(i)[2] && RU_PLAN[hsAt(i)[1]][hsAt(i)[0]] === 'c'),
    paintE: (c, X, Y) => drawKeeper(c, X, Y, era, hsAt(i)[2]),
    talk: () => statueTalk(i, era)
  }));
}
const RU_TOLD = {};
function ruPush(n, dx, dy) {
  const M = World.map, i = n.statue, s = hsAt(i), p = World.p;
  if (M.era !== 'then') {
    if (!RU_TOLD.now) { RU_TOLD.now = 1; run(() => say("The statue is buried up to its knees in drifted sand. It won't budge in this hour.")); } else Snd.sfx('bump');
    return;
  }
  if (s[2]) { Snd.sfx('bump'); return; }
  const bx = n.x + dx, by = n.y + dy, ch = tileOf(M, bx, by);
  const blocked = !(ch === 'z' || ch === '3' || ch === '4') || World.npcs.some(e => e !== n && e.x === bx && e.y === by) || World.items.some(t => t.x === bx && t.y === by);
  if (blocked) { Snd.sfx('bump'); return; }
  const sink = ch === '3' || ch === '4';
  S.hs = S.hs || {}; S.hs[i] = [bx, by, sink ? 1 : 0];
  tones([[98, 0, 0.24, 0.8], [73, 0.04, 0.24, 0.8]], 'triangle', 0.05);
  p.turn = 0.3; // a beat before you can step into the space it left
  n.mv = { fx: n.x, fy: n.y, t: 0, d: 0.26, cb: () => { if (sink) run(() => ruSink(bx, by)); else if (!RU_TOLD.slide) { RU_TOLD.slide = 1; run(() => say('The statue slides across the polished floor with a long, low grind.')); } } };
  n.x = bx; n.y = by;
}
async function ruSink(x, y) {
  const plate = tileOf(World.map, x, y) === '3'; World.p.moving = false;
  tones([[65, 0, 0.5, 0.6], [49, 0.08, 0.6, 0.6]], 'triangle', 0.09);
  await tween(320, t => World.wave = Math.sin(t * Math.PI) * 1.5); World.wave = null;
  if (plate) {
    const k = RU_PLATES.filter((_, i) => plateSet(i)).length, nm = RU_PLATE_NAMES[RU_PLATES.findIndex(([a, b]) => a === x && b === y)];
    await say(`The statue sinks into the plate of ${nm} with a deep CLUNK! The plate begins to glow.|(${k} of 3 keepers set.)`);
    if (k === 3) {
      Snd.sfx('era'); await tween(700, t => World.wave = Math.sin(t * Math.PI) * 3); World.wave = null;
      await say('Somewhere far off, something huge groans and shifts...|The SUN DOOR is opening!');
    }
  } else if (!fl('ru_crack')) {
    setf('ru_crack');
    await say("CRACK! The worn floor gives way under the statue's weight, and it sinks in up to its waist.|It won't be moving again. Not in this hour, and not in any other.");
  } else await say('CRACK! The statue sinks into the cracked floor and sticks fast.');
}
async function statueTalk(i, era) {
  const s = hsAt(i);
  if (era !== 'then') return say(s[2] ? 'A statue, sunk deep into the floor. Sand has drifted up around its shoulders.' : "A weathered statue of a robed hour-keeper, half-buried in drifted sand. It cradles an hourglass.|It won't budge in this hour.");
  if (s[2]) return say("The statue has sunk into the floor. It won't move again.");
  await say('An hour-keeper statue on a polished plinth, freshly carved. It looks like it would slide if you pushed it.');
  if (!hsMoved()) return;
  const r = await ask('A little hourglass sits in its hands. Turn it over? Every loose statue will slide back to where it began.', ['YES', 'NO']);
  if (r !== 0) return;
  Snd.sfx('era'); await fade(1, 160, '#fff4c0'); ruReset(); await wait(80); await fade(0, 260); G.fade.c = '#000';
}
// walk into a statue to push it
{
  const st0 = World.step;
  World.step = function (d, runF) {
    const M = this.map;
    if (M.ruin2) {
      const p = this.p, [dx, dy] = DIRS[d], n = this.npcs.find(e => e.statue != null && e.x === p.x + dx && e.y === p.y + dy);
      if (n) { p.dir = d; if (!n.mv) ruPush(n, dx, dy); return false; }
    }
    return st0.call(this, d, runF);
  };
  // leaving THEN sends loose statues home; and a save from the old ruins can't leave you inside a wall
  const ld = World.load;
  World.load = function (id, x, y, dir, seamless) {
    if (this.mid === 'ruins_then' && id !== 'ruins_then') { if (hsMoved()) RU_PEND = 1; const keep = World.mid; World.mid = null; ruReset(); World.mid = keep; }
    ld.call(this, id, x, y, dir, seamless);
    const M = this.map, p = this.p;
    if (M.ruin2 && (p.x >= M.w || p.y >= M.h || (M.solid[p.y * M.w + p.x] && !(M.pass && M.pass(p.x, p.y))) || (M.blockAt && M.blockAt(p.x, p.y)))) { p.x = 13; p.y = 21; S.x = 13; S.y = 21; this.cam = null; }
  };
}

/* ---------- the two maps ---------- */
{
  const oldN = MAPS.ruins_now, oldT = MAPS.ruins_then, rg = id => oldN.npcs.find(n => n.id === id);
  const echo = (id, x, y, dir, text) => ({ id, look: 'echo', alpha: 0.55, x, y, dir, talk: async () => say(text) });
  const base = era => ({
    border: 'W', ground: ':', bg: 'ruins', music: 'ruins', era, ruin2: true, rows: ruinRows2(era),
    triggers: RU_DIALS.map(([x, y]) => ({ x, y, run: () => eraShift() })).concat([{ x: 13, y: 5, run: () => heartScene() }, { x: 14, y: 5, run: () => heartScene() }]),
    paint: c => paintRuin2(c, era), draw: (c, cx, cy) => ruDraw(c, cx, cy, era),
    over: (c, cx, cy) => { chainOver(c, cx, cy); if (era === 'then') ruShafts(c, cx, cy); }
  });
  MAPS.ruins_now = Object.assign(base('now'), {
    name: 'Hourglass Ruins', dark: 0.42, darkCol: '#1a0e10', lightR: 60, rate: 0.035, encOn: ':', enc: oldN.enc,
    warps: [{ x: 13, y: 23, to: 'hourwell', tx: 11, ty: 3, dir: 'down' }, { x: 14, y: 23, to: 'hourwell', tx: 12, ty: 3, dir: 'down' }],
    pass: (x, y) => RU_PLAN[y] && RU_PLAN[y][x] === 'c' && hsSunkAt(x, y), // a sunk statue fills its pit
    signs: {
      '12,16': 'A worn plaque: "STAND UPON THE HOUR, AND THE HOUR WILL CARRY YOU."',
      '15,16': 'Faded carvings: three robed figures carry statues toward a great door. A sun rises over the first, stands high over the second, and sets over the third.'
    },
    items: [{ x: 1, y: 3, item: 'grandtonic', n: 1, flag: 'i_rn1' }, { x: 26, y: 21, item: 'starlantern', n: 2, flag: 'i_rn2' }],
    enter: () => ruinsEnter(),
    npcs: [Object.assign({}, rg('rg1'), { x: 16, y: 18, dir: 'left' }), Object.assign({}, rg('rg2'), { x: 20, y: 9, dir: 'left' })].concat(statueDefs('now'))
  });
  MAPS.ruins_then = Object.assign(base('then'), {
    name: 'Ruins: Long Ago', floorT: 'z', tint: 'rgba(255,200,90,.10)',
    warps: [{ x: 13, y: 23, to: 'hour_then', tx: 11, ty: 3, dir: 'down' }, { x: 14, y: 23, to: 'hour_then', tx: 12, ty: 3, dir: 'down' }],
    blockAt: (x, y) => (y === 6 && (x === 13 || x === 14) && !sunOpen()) || (x === 5 && y === 12 && !fl('ru_lever')),
    use: { '1,18': () => ruLever() },
    signs: {
      '12,16': 'A freshly carved plaque: "STAND UPON THE HOUR, AND THE HOUR WILL CARRY YOU."',
      '15,16': 'A freshly carved plaque: "THE DAWN GATE. It opens on the morning the temple is given to Aeonyx."',
      '12,6': 'Golden letters, taller than you are: "THE SUN DOOR. Set a keeper upon the plates of DAWN, of NOON and of DUSK, and the door shall open to the heart."',
      '15,6': 'Golden letters: "THE HOUR TURNS, AND ALL THINGS RETURN. ONLY WHAT IS SET IN STONE REMAINS."'
    },
    items: [{ x: 9, y: 1, item: 'grandtonic', n: 1, flag: 'i_rt1' }],
    npcs: [
      echo('ec1', 16, 19, 'left', "ECHO: Oh! A visitor from a later hour. Don't be frightened.|We built these halls for Aeonyx. The dial-stones let its friends walk between the hours.|I'm afraid the Dawn Gate stays barred until the dedication, and the east and west halls are sealed in my hour. You'll have to come in some other way. Some other WHEN, perhaps?"),
      echo('ec2', 20, 13, 'left', "ECHO: The Sun Door opens when a keeper statue stands on each of its three plates: DAWN in the east hall, NOON here, and DUSK in the west hall.|The masons push the statues about all day. But whenever the hour turns, every statue that isn't sunk into the stone slides right back home."),
      echo('ec3', 26, 19, 'up', "ECHO: Have you seen the floor in front of the Dawn Gate? Cracked right through. The masons say it won't last a hundred years.|Put anything heavy on it and it'll sink straight in. Then again... maybe that's useful to someone who walks the hours."),
      echo('ec4', 1, 5, 'down', "ECHO: The lever down the hall opens the Hour Gate to the atrium. It only works from this side, so nobody can sneak in from the great hall.|So how did YOU get in here? Through a wall that isn't there yet?"),
      { id: 'aeonyx', spr: 'aeonyx', x: 13, y: 2, px: 8, dir: 'down', glow: 34, cond: () => (!fl('aeonyx_taken') || fl('ch4')) && !fl('aeonyx_gone') && !fl('aeonyx_caught'), talk: () => talkAeonyx() }
    ].concat(statueDefs('then'))
  });
  for (const w of MAPS.hourwell.warps) if (w.to === 'ruins_now') { w.tx = w.x === 11 ? 13 : 14; w.ty = 22; }
  for (const w of MAPS.hour_then.warps) if (w.to === 'ruins_then') { w.tx = w.x === 11 ? 13 : 14; w.ty = 22; }
  // the reset message, once you know what to look for
  const es = eraShift;
  eraShift = async function () {
    await es();
    if (!RU_PEND) return; RU_PEND = 0;
    if (!fl('ru_reset')) { setf('ru_reset'); await say('As the hour turns, you hear stone grinding on stone, far away...|Every statue you moved has slid back to where its makers left it. Only the ones sunk into the floor stayed put.'); }
  };
}
async function ruLever() {
  if (fl('ru_lever')) return say('The lever is pulled all the way down. The Hour Gate stands open.');
  const r = await ask('A bronze lever is set into the wall, as tall as you are. Pull it?', ['YES', 'NO']);
  if (r !== 0) return;
  setf('ru_lever'); tones([[196, 0, 0.2], [147, 0.18, 0.4, 0.7]], 'square', 0.04);
  await tween(500, t => World.wave = Math.sin(t * Math.PI) * 1.2); World.wave = null;
  await say('CLANK! Chains rattle inside the walls, and somewhere up the hall, the HOUR GATE rumbles open.');
}

/* ---------- art: hour-keeper statues ---------- */
function drawKeeper(c, X, Y, era, sunk) {
  const k = '#2a1f2a', old = era !== 'then', b = Y + 15, s = sunk ? 6 : 0;
  const robe = old ? ['#a89878', '#948464', '#bcac8a'] : ['#f2ead8', '#d8ccb0', '#fffaf0'];
  c.fillStyle = 'rgba(30,15,10,.3)'; c.fillRect(X + 1, b - 1, 14, 2);
  if (!sunk) { R(c, X + 1, b - 5, 14, 5, k); R(c, X + 2, b - 4, 12, 3, old ? '#8a7656' : '#e0cfa6'); R(c, X + 2, b - 4, 12, 1, old ? '#a8926e' : '#f6e8c4'); }
  const top = b - 5 + s;
  // the robe
  for (let j = 0; j < 13; j++) {
    const y = top - 13 + j; if (y >= b - (sunk ? 2 : 5)) break;
    const w = 3 + Math.floor(j / 2.6);
    R(c, X + 7 - w, y, w * 2 + 2, 1, k); R(c, X + 8 - w, y, w * 2, 1, j % 4 === 3 ? robe[1] : robe[0]); R(c, X + 8 - w, y, 1, 1, robe[2]);
  }
  // the head, in a hood
  const hy = top - 19;
  R(c, X + 5, hy, 6, 7, k); R(c, X + 4, hy + 1, 8, 5, k); R(c, X + 5, hy + 1, 6, 5, robe[1]); R(c, X + 6, hy + 2, 4, 4, old ? '#8a7a5e' : '#e8d8b8');
  R(c, X + 6, hy + 4, 1, 1, old ? '#5a4a36' : '#8a7458'); R(c, X + 9, hy + 4, 1, 1, old ? '#5a4a36' : '#8a7458');
  // the hourglass it holds
  const gx = X + 6, gy = top - 10, gold = old ? '#9a7a48' : '#e8b84a', sand = old ? '#b8a07a' : '#f4d48a';
  R(c, gx - 1, gy - 1, 6, 8, k); R(c, gx, gy, 4, 1, gold); R(c, gx, gy + 5, 4, 1, gold);
  R(c, gx, gy + 1, 4, 1, old ? '#c8c0b0' : '#d8f0ff'); R(c, gx + 1, gy + 2, 2, 2, old ? '#c8c0b0' : '#d8f0ff'); R(c, gx, gy + 4, 4, 1, sand); R(c, gx + 1, gy + 3, 2, 1, sand);
  if (old) { R(c, X + 10, top - 8, 1, 4, '#6a5a44'); R(c, X + 3, b - 8, 10, 3, '#d8b478'); R(c, X + 1, b - 6, 14, 3, '#e2c48a'); }
  if (sunk) { // the floor it sank into
    R(c, X, b - 3, 16, 3, old ? '#d8b478' : '#c8a46a'); R(c, X + 1, b - 4, 3, 1, k); R(c, X + 12, b - 4, 3, 1, k);
    R(c, X + 3, b - 2, 1, 2, k); R(c, X + 11, b - 2, 2, 1, k);
  }
}
// a sunk statue's head, poking up out of the sand where a pit used to be
function keeperInSand(c, X, Y) {
  const k = '#2a1f2a';
  R(c, X, Y, 16, 16, '#d8b478'); R(c, X + 2, Y + 3, 12, 10, '#e2c48a');
  R(c, X + 4, Y + 4, 8, 8, k); R(c, X + 5, Y + 5, 6, 6, '#a89878'); R(c, X + 6, Y + 6, 4, 4, '#8a7a5e');
  R(c, X + 3, Y + 11, 10, 3, '#e2c48a'); R(c, X + 1, Y + 13, 14, 2, '#c8a46a');
}

/* ---------- art: tiles ---------- */
function ruColumn(c, M, x, y, X, Y) {
  const k = '#2a1f2a', old = M.era !== 'then';
  if (x === 11 && y === 7 || x === 16 && y === 7) return ruMonument(c, X, Y, old);
  if (old) { // a broken stump in a heap of drum-stones
    R(c, X + 3, Y + 1, 10, 15, k); R(c, X + 4, Y + 2, 8, 13, '#b89a6a'); R(c, X + 4, Y + 2, 3, 13, '#cfb282'); R(c, X + 4, Y + 2, 8, 1, '#a08050');
    R(c, X + 6, Y + 1, 2, 2, k); R(c, X + 9, Y + 3, 3, 2, k);
    R(c, X + 1, Y + 12, 6, 4, k); R(c, X + 2, Y + 13, 4, 2, '#c89a62'); R(c, X + 10, Y + 13, 5, 3, k); R(c, X + 11, Y + 13, 3, 2, '#c89a62');
    return;
  }
  // a tall column: lapis band, gold rings, a capital that reaches up past its tile
  R(c, X + 1, Y + 12, 14, 4, k); R(c, X + 2, Y + 13, 12, 2, '#d2a66a');
  R(c, X + 3, Y - 10, 10, 23, k); R(c, X + 4, Y - 9, 8, 22, '#f0e2c0'); R(c, X + 4, Y - 9, 2, 22, '#fff6e0'); R(c, X + 10, Y - 9, 2, 22, '#d8c49c');
  for (let i = 0; i < 3; i++) R(c, X + 7 + (i % 2), Y - 6 + i * 6, 1, 4, '#d8c49c');
  R(c, X + 4, Y + 1, 8, 3, '#3a5aa8'); R(c, X + 4, Y + 1, 8, 1, '#e8b84a'); R(c, X + 4, Y + 3, 8, 1, '#e8b84a');
  R(c, X + 1, Y - 13, 14, 4, k); R(c, X + 2, Y - 12, 12, 2, '#e8b84a'); R(c, X + 2, Y - 12, 12, 1, '#fff0b0');
}
function ruMonument(c, X, Y, old) {
  // a great hourglass on a plinth, flanking the Sun Door
  const k = '#2a1f2a', gold = old ? '#9a7a48' : '#e8b84a', hi = old ? '#b89a62' : '#fff0b0', glass = old ? '#9aa0a0' : '#cfeaff';
  R(c, X, Y + 11, 16, 5, k); R(c, X + 1, Y + 12, 14, 3, old ? '#a8865a' : '#d2a66a');
  R(c, X + 1, Y - 14, 14, 3, k); R(c, X + 2, Y - 13, 12, 1, gold);
  R(c, X + 1, Y + 9, 14, 3, k); R(c, X + 2, Y + 10, 12, 1, gold);
  R(c, X + 1, Y - 12, 2, 22, k); R(c, X + 13, Y - 12, 2, 22, k); R(c, X + 2, Y - 12, 1, 21, hi);
  if (old) { // the glass is long gone; only a sand cone in the frame
    R(c, X + 5, Y + 4, 6, 5, '#d8b478'); R(c, X + 6, Y + 3, 4, 1, '#e2c48a'); R(c, X + 4, Y - 6, 2, 2, glass); R(c, X + 9, Y + 1, 2, 1, glass);
    R(c, X + 12, Y - 4, 3, 1, k); return;
  }
  for (let j = 0; j < 10; j++) { const w = Math.max(1, 5 - Math.floor(j / 2)); R(c, X + 8 - w, Y - 11 + j, w * 2, 1, glass); R(c, X + 8 - w, Y + 8 - j, w * 2, 1, glass); }
  for (let j = 0; j < 4; j++) { const w = Math.max(1, 3 - Math.floor(j / 2)); R(c, X + 8 - w, Y - 6 + j, w * 2, 1, '#f4d48a'); }
  for (let j = 0; j < 5; j++) { const w = 1 + Math.floor(j / 1.3); R(c, X + 8 - w, Y + 4 + j, w * 2, 1, '#f4d48a'); }
  R(c, X + 7, Y - 2, 2, 6, '#f4d48a');
}
function ruPlate(c, M, x, y, X, Y) {
  const k = '#2a1f2a', old = M.era !== 'then', i = RU_PLATES.findIndex(([a, b]) => a === x && b === y);
  ruinFloor(c, M, x, y, X, Y);
  disc(c, X + 8, Y + 8, 7, k); disc(c, X + 8, Y + 8, 6, old ? '#9a8466' : '#b8843a'); disc(c, X + 8, Y + 8, 5, old ? '#b8a27e' : '#efc870');
  const g = old ? '#8a7458' : '#7a3a1a';
  if (i === 0) { R(c, X + 3, Y + 9, 10, 1, g); R(c, X + 5, Y + 7, 6, 2, g); R(c, X + 7, Y + 4, 2, 2, g); }
  else if (i === 1) { disc(c, X + 8, Y + 8, 2, g); for (const [a, b] of [[0, -4], [0, 4], [-4, 0], [4, 0]]) R(c, X + 8 + a, Y + 8 + b, 1, 1, g); }
  else { R(c, X + 3, Y + 7, 10, 1, g); R(c, X + 5, Y + 8, 6, 2, g); R(c, X + 7, Y + 11, 2, 1, g); }
}
function ruCrack(c, X, Y, tx, ty) {
  sandstone(c, X, Y, tx, ty);
  const k = '#5a3a22';
  for (const [x, y, w, h] of [[2, 3, 3, 1], [4, 4, 1, 3], [5, 7, 4, 1], [8, 8, 1, 3], [9, 11, 4, 1], [12, 5, 1, 3], [11, 4, 3, 1], [3, 11, 1, 3], [2, 13, 3, 1]]) R(c, X + x, Y + y, w, h, k);
  R(c, X + 6, Y + 6, 2, 1, '#3a2416'); R(c, X + 10, Y + 10, 2, 1, '#3a2416');
}
function ruGate(c, X, Y, left, broken) {
  const k = '#2a1f2a';
  if (broken) { // the Dawn Gate, NOW: its bars bent and torn away
    R(c, left ? X : X + 13, Y, 3, 16, k); R(c, left ? X + 1 : X + 14, Y, 1, 16, '#6a5a3a');
    for (let i = 0; i < 3; i++) R(c, left ? X + 3 + i * 2 : X + 11 - i * 2, Y + 1 + i * 3, 1, 5 - i, '#7a6438');
    R(c, X + 4, Y + 12, 7, 2, '#7a6438'); return;
  }
  R(c, X, Y, 16, 16, '#3a2a1a');
  for (let i = 0; i < 4; i++) { const x = X + 1 + i * 4; R(c, x, Y, 2, 16, k); R(c, x, Y, 1, 16, '#c8943a'); }
  R(c, X, Y + 3, 16, 2, k); R(c, X, Y + 3, 16, 1, '#e8b84a'); R(c, X, Y + 11, 16, 2, k); R(c, X, Y + 11, 16, 1, '#e8b84a');
  const sx = left ? X + 15 : X + 1; disc(c, sx, Y + 7, 4, k); disc(c, sx, Y + 7, 3, '#e8b84a'); disc(c, sx, Y + 7, 1, '#fff0b0');
}
function ruLeverBase(c, X, Y) {
  const k = '#2a1f2a';
  sandstone(c, X, Y, 1, 18); R(c, X, Y, 4, 16, k); R(c, X, Y, 3, 16, '#a87a48');
  R(c, X + 2, Y + 4, 6, 8, k); R(c, X + 3, Y + 5, 4, 6, '#8a6438');
}
{
  const dt1 = drawTile;
  drawTile = function (c, M, ch, x, y, X, Y, f = 0) {
    if (M.ruin2) switch (ch) {
      case 'X': ruinFloor(c, M, x, y, X, Y); return ruColumn(c, M, x, y, X, Y);
      case '1': case '2': return sandstone(c, X, Y, x, y);
      case '3': return ruPlate(c, M, x, y, X, Y);
      case '4': return ruCrack(c, X, Y, x, y);
      case '5': groundT(c, M, x, y, X, Y); return ruGate(c, X, Y, x === 13, true);
      case '§': return ruGate(c, X, Y, x === 13, false);
      case '¶': return ruLeverBase(c, X, Y);
    }
    return dt1(c, M, ch, x, y, X, Y, f);
  };
}

/* ---------- art: painted once into the map ---------- */
function paintRuin2(c, era) {
  const then = era === 'then', k = '#2a1f2a';
  paintHeart(c, era);
  // the great sundial set into the atrium floor
  const cx = 14 * 16, cy = 10 * 16 + 8;
  disc(c, cx, cy, 38, k); disc(c, cx, cy, 37, then ? '#2a4a98' : '#7a7468'); disc(c, cx, cy, 33, k); disc(c, cx, cy, 32, then ? '#e8b84a' : '#a8946a');
  disc(c, cx, cy, 30, then ? '#f4e6c0' : '#c8b48a'); disc(c, cx, cy, 20, then ? '#ecd8a8' : '#bea67c');
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 - Math.PI / 2, l = i % 3 ? 4 : 7; for (let r = 30 - l; r < 30; r++) R(c, Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), 2, 2, then ? '#2a4a98' : '#6a5e4c'); }
  for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; R(c, Math.round(cx + Math.cos(a) * 35), Math.round(cy + Math.sin(a) * 35), 1, 1, then ? '#fff0b0' : '#9a8e76'); }
  disc(c, cx, cy, 7, k); disc(c, cx, cy, 6, then ? '#e8b84a' : '#a8946a'); disc(c, cx, cy, 3, then ? '#fff0b0' : '#c8b48a');
  for (let r = 8; r < 26; r++) R(c, cx - 1, cy - r, 2, 1, then ? 'rgba(42,74,152,.55)' : 'rgba(80,60,40,.35)'); // the gnomon's shadow points to noon
  if (!then) { // NOW: cracks and drifted sand across the dial
    for (let i = 0; i < 18; i++) R(c, cx - 20 + i * 2, cy + 6 + Math.round(Math.sin(i) * 3), 2, 1, '#5a4a36');
    for (const [x, y, w] of [[-34, 10, 18], [-30, 14, 22], [14, -24, 16], [18, -20, 14], [-6, 24, 20]]) { R(c, cx + x, cy + y, w, 3, '#d8b478'); R(c, cx + x + 2, cy + y - 1, w - 4, 1, '#e2c48a'); }
  }
  // a runner from the Dawn Gate to the way out
  if (then) for (let y = 17; y <= 21; y++) { R(c, 13 * 16 + 2, y * 16, 28, 16, '#a8342a'); R(c, 13 * 16 + 2, y * 16, 2, 16, '#e8b84a'); R(c, 15 * 16 - 4, y * 16, 2, 16, '#e8b84a'); if (y % 2) R(c, 14 * 16 - 2, y * 16 + 6, 4, 4, '#e8b84a'); }
  else for (const [y, w] of [[18, 10], [20, 16]]) { R(c, 13 * 16 + 4, y * 16 + 3, w, 9, '#7a4a38'); R(c, 13 * 16 + 4, y * 16 + 3, 2, 9, '#9a7a48'); }
  // friezes and banners on the wall faces
  const plan = RU_PLAN;
  for (let y = 0; y < RU_H - 1; y++) for (let x = 0; x < RU_W; x++) {
    const wall = plan[y][x] === '#' || (then && plan[y][x] === 'n'), below = plan[y + 1][x];
    if (!wall || below === '#' || (then && below === 'n')) continue;
    const X = x * 16, Y = y * 16, h = hash(x, y, 47);
    if (then) { R(c, X, Y + 6, 16, 4, '#2a4a98'); R(c, X, Y + 6, 16, 1, '#e8b84a'); R(c, X, Y + 9, 16, 1, '#e8b84a'); if ((x + y) % 2) { R(c, X + 6, Y + 7, 4, 1, '#fff0b0'); R(c, X + 7, Y + 8, 2, 1, '#fff0b0'); } }
    else if (h < 0.55) { R(c, X + Math.floor(h * 6), Y + 6, 10, 3, '#6a6a7a'); R(c, X + Math.floor(h * 6), Y + 6, 10, 1, '#9a8a5a'); }
  }
  for (const [x, y] of [[7, 6], [10, 6], [17, 6], [20, 6], [11, 0], [16, 0], [10, 16], [17, 16]]) {
    const X = x * 16 + 4, Y = y * 16 + 1;
    if (then) {
      R(c, X - 1, Y, 10, 1, k); R(c, X - 1, Y, 10, 1, '#e8b84a'); R(c, X, Y + 1, 8, 12, k); R(c, X + 1, Y + 1, 6, 11, '#b8342a'); R(c, X + 1, Y + 1, 1, 11, '#d85a44');
      disc(c, X + 4, Y + 6, 2, '#e8b84a'); R(c, X + 2, Y + 13, 1, 2, '#e8b84a'); R(c, X + 5, Y + 13, 1, 2, '#e8b84a');
    } else { R(c, X - 1, Y, 10, 1, '#5a4a36'); R(c, X + 1, Y + 1, 2, 6, '#6a3a2a'); R(c, X + 4, Y + 1, 3, 4, '#6a3a2a'); }
  }
  // drifts of sand NOW, along the foot of every wall
  if (!then) for (let y = 1; y < RU_H; y++) for (let x = 0; x < RU_W; x++) {
    if (plan[y][x] === '#' || plan[y - 1][x] !== '#' || hash(x, y, 53) > 0.6) continue;
    const X = x * 16, Y = y * 16; R(c, X + 1, Y, 14, 3, '#e2c48a'); R(c, X + 3, Y + 3, 9, 2, '#d8b478');
  }
}

/* ---------- art: drawn every frame ---------- */
function ruDraw(c, cx, cy, era) {
  const then = era === 'then', k = '#2a1f2a', T = G.time;
  const on = (x, y) => { const X = x * 16 - cx, Y = y * 16 - cy; return X > -48 && Y > -48 && X < W + 48 && Y < H + 48 ? [X, Y] : null; };
  // the Sun Door, and its three gems for DAWN, NOON and DUSK
  let q = on(13, 6);
  if (q) {
    const [X, Y] = q, open = sunOpen(), gem = ['#ff9a3a', '#ffe04a', '#b06ae8'];
    if (then) {
      R(c, X - 6, Y - 3, 44, 19, k); R(c, X - 5, Y - 2, 42, 3, '#e8b84a'); R(c, X - 5, Y - 2, 42, 1, '#fff0b0');
      R(c, X - 5, Y + 1, 4, 15, '#c8943a'); R(c, X + 33, Y + 1, 4, 15, '#c8943a');
      if (open) {
        R(c, X - 1, Y + 1, 34, 15, '#1a0e10');
        for (let i = 0; i < 6; i++) R(c, X + 2 + i * 5, Y + 1, 3, 15, `rgba(255,224,140,${(0.12 + 0.06 * Math.sin(T * 2 + i)).toFixed(2)})`);
        R(c, X - 1, Y + 1, 3, 15, '#c8943a'); R(c, X + 30, Y + 1, 3, 15, '#c8943a');
      } else {
        R(c, X - 1, Y + 1, 34, 15, '#c8943a'); R(c, X, Y + 2, 15, 13, '#e8b84a'); R(c, X + 17, Y + 2, 15, 13, '#e8b84a'); R(c, X + 15, Y + 1, 2, 15, k);
        disc(c, X + 16, Y + 9, 5, k); disc(c, X + 16, Y + 9, 4, '#fff0b0'); R(c, X + 15, Y + 4, 2, 11, k);
        for (const dx of [3, 9, 22, 28]) R(c, X + dx, Y + 5, 1, 8, '#c8943a');
      }
      for (let i = 0; i < 3; i++) { const gx = X + 8 + i * 8, set = plateSet(i); disc(c, gx, Y - 1, 2, k); R(c, gx - 1, Y - 2, 2, 2, set ? gem[i] : '#4a3a2a'); if (set && Math.floor(T * 3 + i) % 3 === 0) R(c, gx - 1, Y - 2, 1, 1, '#ffffff'); }
    } else {
      R(c, X - 4, Y + 1, 12, 4, k); R(c, X - 3, Y + 2, 10, 2, '#9a7a48'); R(c, X + 22, Y + 6, 14, 4, k); R(c, X + 23, Y + 7, 12, 2, '#9a7a48');
      for (let i = 0; i < 3; i++) { const gx = X + 8 + i * 8; disc(c, gx, Y + 1, 2, k); R(c, gx - 1, Y, 2, 2, plateSet(i) ? '#e8b84a' : '#3a2a1a'); }
    }
  }
  if (then) {
    // the Hour Gate (west wall of the atrium) and its lever
    if ((q = on(5, 12))) {
      const [X, Y] = q, up = fl('ru_lever') ? 13 : 0;
      R(c, X, Y, 16, 16, '#1a0e10');
      for (let i = 0; i < 4; i++) { R(c, X + 1 + i * 4, Y, 2, 16 - up, k); R(c, X + 1 + i * 4, Y, 1, 16 - up, '#c8943a'); }
      R(c, X, Y + 13 - up, 16, 2, k); R(c, X, Y + 13 - up, 16, 1, '#e8b84a');
      if (!up) { disc(c, X + 8, Y + 6, 3, k); R(c, X + 7, Y + 4, 3, 5, '#e8b84a'); R(c, X + 8, Y + 6, 1, 1, k); }
    }
    if ((q = on(1, 18))) { const [X, Y] = q, dn = fl('ru_lever'); R(c, X + 4, Y + 7, 2, 2, k); for (let r = 0; r < 7; r++) R(c, X + 5 + r, dn ? Y + 8 + r : Y + 8 - r, 2, 2, '#c8943a'); disc(c, dn ? X + 12 : X + 12, dn ? Y + 15 : Y + 1, 2, '#e8b84a'); }
    // plates glow when a keeper stands on them
    RU_PLATES.forEach(([x, y], i) => { if (!plateSet(i) || !(q = on(x, y))) return; const [X, Y] = q, a = 0.25 + 0.15 * Math.sin(T * 3 + i); c.fillStyle = `rgba(255,224,120,${a.toFixed(2)})`; c.fillRect(X - 1, Y + 2, 18, 13); });
    // braziers in sconces either side of the doors
    for (const [x, y] of [[9, 6], [18, 6], [12, 16], [15, 16], [9, 0], [18, 0]]) {
      if (!(q = on(x, y))) continue; const [X, Y] = q, fl1 = Math.floor(T * 8 + x) % 3;
      R(c, X + 5, Y + 9, 6, 3, k); R(c, X + 6, Y + 10, 4, 1, '#c8943a'); R(c, X + 7, Y + 12, 2, 3, '#8a6438');
      R(c, X + 6, Y + 5 - fl1, 4, 4 + fl1, '#ff9a3a'); R(c, X + 7, Y + 6 - fl1, 2, 3 + fl1, '#ffe04a'); R(c, X + 7, Y + 4 - fl1, 1, 1, '#fff0b0');
    }
  } else {
    // pits filled by statues sunk long ago
    for (let i = 0; i < RU_HOME.length; i++) { const s = hsAt(i); if (s[2] && RU_PLAN[s[1]][s[0]] === 'c' && (q = on(s[0], s[1]))) keeperInSand(c, q[0], q[1]); }
    // thin falls of sand pouring through cracks in the roof
    for (const [x, y, n] of [[7, 7, 3], [21, 13, 2], [24, 4, 4], [2, 6, 3], [16, 18, 2], [11, 2, 3]]) {
      if (!(q = on(x, y))) continue; const [X, Y] = q;
      for (let j = 0; j < n * 16; j += 2) { const v = (j + Math.floor(T * 40)) % 7; R(c, X + 7 + (v === 0 ? 1 : 0), Y - n * 16 + 12 + j, 1, 2, v < 3 ? '#e2c48a' : '#c8a46a'); }
      R(c, X + 4, Y + 11, 8, 3, '#e2c48a'); R(c, X + 6, Y + 10, 4, 1, '#ecd29c');
    }
  }
}
// shafts of sunlight slanting down into the atrium, THEN
function ruShafts(c, cx, cy) {
  const T = G.time;
  for (const [x0, w] of [[8, 20], [15, 14], [20, 18]]) {
    const X = x0 * 16 - cx, Y = 7 * 16 - cy; if (X < -120 || X > W + 40 || Y > H || Y < -140) continue;
    c.fillStyle = `rgba(255,236,170,${(0.06 + 0.02 * Math.sin(T * 0.7 + x0)).toFixed(3)})`;
    for (let j = 0; j < 112; j += 2) c.fillRect(Math.round(X - j * 0.45), Y + j, w, 2);
  }
}
// loose statues go home before the Gloam walk in behind you, so nothing is in their way
{ const hs0 = heartScene; heartScene = async function () { if (World.mid === 'ruins_then' && !fl('aeonyx_taken')) ruReset(); return hs0(); }; }
