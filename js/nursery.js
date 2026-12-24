'use strict';
/* ================= Smudgel, the Fallow Farm Nursery, and eggs ================= */

/* ---------- Smudgel: a lump of living putty that takes the shape of whatever it faces ---------- */
SPECIES.smudgel = {
  n: 'Smudgel', t: 'plain', b: [48, 48, 48, 48], cr: 35, xp: 61,
  learn: [[1, 'mimicry']],
  d: 'A lump of living putty. It presses itself against other wildlings to learn their shape, then forgets its own face for a while.',
  draw(p) {
    const B = '#c4a6e6', L = '#efe2fb', Dk = '#9a78c8';
    p.f(E(24, 41, 16, 4.6), B);                       // the puddle it sits in
    p.f(E(9.5, 33, 4.4, 3.2, -0.5), B); p.f(E(38.5, 33, 4.4, 3.2, 0.5), B); // pinched-out nubs
    p.f(E(24, 30, 13.5, 12), B);
    p.f(E(25.5, 16.5, 3.4, 4.6, 0.35), B);           // a tuft pulled up like soft clay
    p.f(E(24, 35, 7.5, 5), L, { line: false });
    // a fingerprint pressed into its forehead
    p.f(ringF(24, 22.5, 6.2, 3.6, 0, 1.1), Dk, { flat: true, line: false });
    p.f(ringF(24, 22.5, 3.6, 2, 0, 1), Dk, { flat: true, line: false });
    p.dot(24, 22.5, Dk);
    p.f(E(33, 39, 2.2, 1.3), L, { flat: true, line: false });
    p.eye(19, 29, { w: 3.4, h: 3.6 }); p.eye(29, 29, { w: 3.4, h: 3.6 });
    p.mouth(24, 33.5, 'w'); p.blush(14.5, 32.5); p.blush(33.5, 32.5);
  }
};
DEX.push('smudgel');
MV.mimicry = { n: 'Mimicry', t: 'plain', p: 0, pp: 10, mimic: true };
if (MAPS.marsh && MAPS.marsh.enc) MAPS.marsh.enc.push(['smudgel', 6, 27, 30]);

// a copy keeps its own health, but takes the shape, types, strength and moves of what it copied
function unform(m) {
  const o = m && m._orig; if (!o) return;
  m.sp = o.sp; m.moves = o.moves; delete m._orig; calc(m);
}
function unmimic(b) {
  for (const m of S.party.concat(S.box || [], (b && b.foeTeam) || [])) unform(m);
}
{
  const sfx0 = Battle.prototype.statusFx;
  Battle.prototype.statusFx = async function (side, mv) {
    if (!mv.mimic) return sfx0 ? sfx0.call(this, side, mv) : undefined;
    const ds = side === 'me' ? 'foe' : 'me', A = side === 'me' ? this.me : this.foe, D = side === 'me' ? this.foe : this.me, v = side === 'me' ? this.mv : this.fv;
    if (A._orig || !D || D.hp <= 0) { await this.say('But it failed!'); return; }
    Snd.sfx('xp');
    v.white = true;
    await tween(260, t => v.scale = 1 - 0.35 * Math.sin(t * Math.PI));
    A._orig = { sp: A.sp, moves: A.moves };
    A.sp = D.sp; A.atk = D.atk; A.def = D.def; A.spd = D.spd;
    A.moves = D.moves.map(s => ({ id: s.id, pp: Math.min(5, MV[s.id].pp) }));
    this.st[side] = Object.assign({}, this.st[ds]);
    await tween(260, t => v.scale = 1 - 0.35 * Math.sin(t * Math.PI));
    v.white = false; v.scale = 1; Snd.sfx('pop');
    await this.say(`${this.label(side)} squished itself into the shape of ${SPECIES[D.sp].n}!`);
  };
  // the battle keeps calling a copy by its real name
  const lab0 = Battle.prototype.label;
  Battle.prototype.label = function (side) {
    const m = side === 'me' ? this.me : this.foe;
    if (!m || !m._orig || m.nick) return lab0.call(this, side);
    const n = SPECIES[m._orig.sp].n;
    return side === 'me' ? n : (this.wild ? 'Wild ' : 'Foe ') + n;
  };
  // levelling up happens to the real wildling, not the shape it's wearing
  const gx0 = Battle.prototype.giveXp;
  Battle.prototype.giveXp = async function (m, amt) {
    const o = m._orig; if (!o) return gx0.call(this, m, amt);
    const form = { sp: m.sp, moves: m.moves, atk: m.atk, def: m.def, spd: m.spd };
    m.sp = o.sp; m.moves = o.moves;
    try { await gx0.call(this, m, amt); } finally { o.moves = m.moves; Object.assign(m, form); }
  };
  const ax0 = Battle.prototype.awardXp;
  Battle.prototype.awardXp = async function () {
    const f = this.foe, o = f && f._orig; if (!o) return ax0.call(this);
    const sp = f.sp; f.sp = o.sp;
    try { return await ax0.call(this); } finally { f.sp = sp; }
  };
  // coming back to its lantern, a copy slumps back into putty
  const sw0 = Battle.prototype.switchTo;
  Battle.prototype.switchTo = async function (idx, forced) { if (this.me && this.me._orig) unform(this.me); return sw0.call(this, idx, forced); };
  // a lantern's light shows what it really is: you catch the Smudgel, not its disguise
  const tl0 = Battle.prototype.throwLantern;
  Battle.prototype.throwLantern = async function (it) {
    const f = this.foe, o = f && f._orig; if (!o) return tl0.call(this, it);
    const form = { sp: f.sp, moves: f.moves, atk: f.atk, def: f.def, spd: f.spd };
    unform(f);
    const r = await tl0.call(this, it);
    if (r !== 'caught') { f._orig = o; Object.assign(f, form); if (this.fv.vis) await this.say(`The light showed its true shape... then the Smudgel squished back into a ${SPECIES[f.sp].n}!`); }
    return r;
  };
}

/* ---------- breeding rules ---------- */
const NO_BREED = new Set(['veilux', 'aeonyx', 'orrerix', 'aspyre']);
const PRE_EVO = {};
for (const k in SPECIES) { const e = SPECIES[k].evo; if (e && e[1]) PRE_EVO[e[1]] = k; }
function baseOf(sp) { let s = sp, n = 0; while (PRE_EVO[s] && n++ < 5) s = PRE_EVO[s]; return s; }
// 0 = they won't, 0.3 = maybe, 0.5 = they get along, 0.7 = very well
function dcCompat(a, b) {
  if (!a || !b) return 0;
  const A = a.sp, B = b.sp;
  if (NO_BREED.has(A) || NO_BREED.has(B)) return 0;
  const sa = A === 'smudgel', sb = B === 'smudgel';
  if (sa && sb) return 0;
  if (sa || sb) return 0.3;
  if (baseOf(A) === baseOf(B)) return 0.7;
  return typesOf(A).some(t => typesOf(B).includes(t)) ? 0.5 : 0;
}
function dcEggOf(a, b) {
  const sp = a.sp === 'smudgel' ? baseOf(b.sp) : b.sp === 'smudgel' ? baseOf(a.sp) : baseOf(pick([a, b]).sp);
  // each strength is the better of a coin flip and one parent's
  const iv = [0, 1, 2, 3].map(i => Math.max(irnd(0, 7), pick([a, b]).iv[i] || 0));
  return { sp, iv, left: 420 };
}
const EGG_MAX = 3;
const eggs = () => S.eggs || (S.eggs = []);

/* ---------- wildlings at the nursery grow a little with every step you take ---------- */
function dcTick() {
  const dc = S.dc;
  if (dc && dc.length) {
    for (const m of dc) if (m.lvl < LVL_MAX) m.xp = Math.min(m.xp + 1, xpAt(LVL_MAX));
    if (dc.length === 2 && !S.dcEgg) {
      S.dcSteps = (S.dcSteps || 0) + 1;
      if (S.dcSteps >= 180) { S.dcSteps = 0; if (Math.random() < dcCompat(dc[0], dc[1])) S.dcEgg = dcEggOf(dc[0], dc[1]); }
    }
  }
  for (const e of S.eggs || []) if (e.left > 0) e.left--;
}
// what a stay did: levels gained (moves learned on the way, the oldest forgotten to make room)
function dcGrow(m) {
  const learned = [], l0 = m.lvl;
  while (m.lvl < LVL_MAX && m.xp >= xpAt(m.lvl + 1)) {
    m.lvl++;
    for (const [l, id] of SPECIES[m.sp].learn) if (l === m.lvl && !m.moves.some(x => x.id === id)) {
      if (m.moves.length >= 4) m.moves.shift();
      m.moves.push({ id, pp: MV[id].pp }); learned.push(MV[id].n);
    }
  }
  calc(m);
  return { n: m.lvl - l0, learned };
}
{
  const os0 = World.onStep;
  World.onStep = function () {
    const b0 = World.busy;
    os0.call(this);
    if (!S) return;
    dcTick();
    if (World.busy > b0 || this.p.mv) return;
    const e = (S.eggs || []).find(e => e.left <= 0);
    if (e) { this.p.moving = false; run(() => hatchEgg(e)); }
  };
}

/* ---------- the pen: what you left shows up playing with the farm's wildlings ---------- */
const DC_SPOTS = [[19, 9], [23, 11]];
function dcRefresh() {
  if (World.mid !== 'fallow') return;
  World.npcs = World.npcs.filter(n => n.id !== 'dc0' && n.id !== 'dc1');
  for (const d of MAPS.fallow.npcs) if ((d.id === 'dc0' || d.id === 'dc1') && d.cond()) World.npcs.push(ent(Object.assign({}, d, { spr: d.spr, def: d, ox: d.x, oy: d.y })));
}
if (MAPS.fallow) {
  const N = MAPS.fallow.npcs;
  DC_SPOTS.forEach(([x, y], i) => N.push({
    id: 'dc' + i, x, y, dir: 'down', wander: true,
    cond: () => !!(S.dc && S.dc[i]),
    get spr() { return S.dc && S.dc[i] ? S.dc[i].sp : 'nibbit'; },
    talk: async () => { const m = S.dc && S.dc[i]; if (m) { Snd.cry && Snd.cry(m.sp); await say(`${mname(m)} is having a lovely time in the pen.`); } }
  }));
  const k = N.find(n => n.id === 'fpen');
  if (k) k.talk = () => nurseryTalk();
  { const R = MAPS.fallow.rows; if (R[8][17] === '.') R[8] = R[8].slice(0, 17) + 'S' + R[8].slice(18); }
  MAPS.fallow.signs['17,8'] = 'FALLOW FARM NURSERY|We look after your wildlings while you travel.|Leave two friends together and you may find an egg!';
}

async function nurseryTalk() {
  if (!S.dc) S.dc = [];
  if (!fl('dc_met')) {
    setf('dc_met');
    await say("PIA: Hi there! I'm Pia. Welcome to the Fallow Farm Nursery!|I look after wildlings while their friends travel. They grow a little stronger just playing in the pen.|Leave two together, and if they get along... sometimes I come back to find an egg!");
  }
  // eggs from Juno and Sloane that never reached you: a full basket, or they left before this nursery opened
  const held = S.piaEggs || (S.piaEggs = []);
  for (const [who, f, nm, sp] of [['juno', 'j4done', 'Juno', RIVAL_OF[S.starter]], ['sloane', 'sl5', 'Sloane', THIRD_OF[S.starter]]])
    if (fl(f) && !fl('egg_' + who) && sp) { setf('egg_' + who); held.push(rivalEggOf(nm, sp)); }
  while (held.length && eggs().length < EGG_MAX) {
    const e = held.shift();
    await say(`PIA: Oh! Before I forget: ${e.from.slice(5)} came by looking for you, and left this in my care.|It's an EGG! ${e.from.slice(5)} said you'd know what it means.`);
    eggs().push(e); Snd.jingle('item'); await say('{P} received the Egg!');
  }
  if (held.length) await say(`PIA: I'm still keeping ${held.length > 1 ? held.length + ' eggs' : 'an egg'} warm for you. Come back when your basket has room!`);
  if (S.dcEgg) {
    await say("PIA: Oh! You're back! I have news...|While you were away, your wildlings were found sitting on an EGG!|We don't know exactly how it happens. Nobody does! But it's yours.");
    if (eggs().length >= EGG_MAX) await say("PIA: ...Oh, but your egg basket is already full. I'll keep this one warm until you have room.");
    else {
      eggs().push(S.dcEgg); S.dcEgg = null; Snd.jingle('item');
      await say('{P} received the Egg!|PIA: Keep it with you as you walk. Eggs hatch when they feel the road.|You can check on it any time from the menu.');
    }
  }
  while (true) {
    const r = await ask('PIA: What can I do for you?', ['LEAVE ONE', 'TAKE BACK', 'HOW ARE THEY?', 'BYE']);
    if (r === 0) await dcLeave();
    else if (r === 1) await dcTake();
    else if (r === 2) await dcChat();
    else { await say('PIA: Safe travels! We\'ll be right here.'); return; }
  }
}
async function dcLeave() {
  if (S.dc.length >= 2) return say('PIA: Our pen only has room for two of yours at a time.');
  const healthy = S.party.filter(m => m.hp > 0);
  if (S.party.length <= 1) return say("PIA: You'll want at least one wildling with you on the road!");
  const v = await scene(PickList, 'Leave which wildling?', S.party.map((m, i) => ({ t: `${mname(m)}  Lv${m.lvl}`, v: i })));
  if (v == null || v < 0) return;
  const m = S.party[v];
  if (m.hp > 0 && healthy.length <= 1) return say("PIA: That's your only wildling who can still battle! Keep it with you for now.");
  S.party.splice(v, 1); S.dc.push(m); m.dcLv = m.lvl; healMon(m);
  Snd.sfx('pop'); dcRefresh();
  await say(`PIA: I'll take good care of ${mname(m)}. It's already eyeing the Nibbit!`);
  if (S.dc.length === 2) await dcChat();
}
async function dcTake() {
  if (!S.dc.length) return say("PIA: We aren't looking after any of yours right now.");
  if (S.party.length >= 6) return say('PIA: Your team is full! Make some room first.');
  const v = await scene(PickList, 'Take back which?', S.dc.map((m, i) => { const g = dcLevelNow(m); return { t: `${mname(m)}  Lv${g}`, v: i }; }));
  if (v == null || v < 0) return;
  const m = S.dc[v], fee = 100 + 100 * Math.max(0, dcLevelNow(m) - (m.dcLv || m.lvl));
  if ((await ask(`PIA: That'll be ¢${fee} for the stay. All right?`, ['YES', 'NO'])) !== 0) return;
  if (S.coins < fee) return say("PIA: Oh dear, you don't have enough coins. I'll keep looking after it for now!");
  S.coins -= fee;
  const g = dcGrow(m); S.dc.splice(v, 1); delete m.dcLv; healMon(m); S.party.push(m);
  Snd.jingle('item'); dcRefresh();
  await say(`{P} took back ${mname(m)}!` + (g.n ? `|${mname(m)} grew ${g.n} level${g.n > 1 ? 's' : ''} while it played!` : '') + (g.learned.length ? `|It even picked up ${g.learned.join(' and ')}!` : ''));
}
function dcLevelNow(m) { let l = m.lvl; while (l < LVL_MAX && m.xp >= xpAt(l + 1)) l++; return l; }
async function dcChat() {
  const [a, b] = S.dc;
  if (!a) return say("PIA: The pen is all ours right now. Nibbit's been bored!|Tip: a squishy wildling called Smudgel lives in Mossmere Marsh. It'll get along with almost anyone.");
  if (!b) return say(`PIA: ${mname(a)} is playing with the farm's wildlings. I think it'd like a friend of its own, though.`);
  const c = dcCompat(a, b);
  const line = c >= 0.7 ? `${mname(a)} and ${mname(b)} get along wonderfully! They never leave each other's side.`
    : c >= 0.5 ? `${mname(a)} and ${mname(b)} get along nicely.`
    : c > 0 ? `${mname(a)} and ${mname(b)} seem to be getting along all right.`
    : `${mname(a)} and ${mname(b)} would rather play with the farm's wildlings than with each other.`;
  await say('PIA: ' + line);
  if (!c && (NO_BREED.has(a.sp) || NO_BREED.has(b.sp))) await say("PIA: Between you and me... I don't think a legend like that has ever been seen near an egg.");
}

/* ---------- eggs: drawn in pixels, and hatched on the road ---------- */
function eggCol(sp) { return TYPES[SPECIES[sp].t][1]; }
// a pixel egg: wob shears it side to side, cr (0..4) cracks it from the top
function drawEgg(c, cx, cy, col, o = {}) {
  const rx = o.rx || 13, ry = o.ry || 17, wob = o.wob || 0, cr = o.cr || 0;
  const row = y => { const t = y / ry, w = rx * Math.sqrt(Math.max(0, 1 - t * t)) * (t < 0 ? 0.82 + 0.18 * (1 + t) : 1); return Math.round(w); };
  const sx = y => Math.round(wob * (y + ry) / (2 * ry) * 3);
  for (let y = -ry; y <= ry; y++) { const w = row(y); if (w <= 0) continue; c.fillStyle = '#2a1f33'; c.fillRect(cx - w - 1 + sx(y), cy + y, w * 2 + 2, 1); }
  for (let y = -ry + 1; y < ry; y++) {
    const w = row(y) - 1; if (w <= 0) continue;
    c.fillStyle = '#f6edd6'; c.fillRect(cx - w + sx(y), cy + y, w * 2, 1);
    c.fillStyle = '#ddd0b4'; c.fillRect(cx + w - Math.max(1, Math.round(w * 0.35)) + sx(y), cy + y, Math.max(1, Math.round(w * 0.35)), 1);
    if (y < -ry / 3) { c.fillStyle = '#ffffff'; c.fillRect(cx - w + 2 + sx(y), cy + y, Math.max(1, Math.round(w * 0.3)), 1); }
  }
  const sp = [[-0.45, -0.3, 0.22], [0.35, 0.05, 0.28], [-0.2, 0.45, 0.2], [0.15, -0.55, 0.15]];
  for (const [u, v, r] of sp) {
    const X = cx + Math.round(u * rx), Y = cy + Math.round(v * ry), R = Math.max(1, Math.round(r * rx));
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) if (i * i + j * j <= R * R) { c.fillStyle = col; c.fillRect(X + i + sx(Y - cy + j), Y + j, 1, 1); }
  }
  if (cr > 0) {
    c.fillStyle = '#2a1f33';
    const pts = [[0, -ry + 2], [-2, -ry + 5], [1, -ry + 8], [-3, -ry + 11], [2, -ry + 13], [-1, -ry + 16], [3, -ry + 18]].slice(0, 2 + cr);
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
      for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); c.fillRect(cx + x + sx(y), cy + y, 1, 1); }
    }
  }
}
class HatchScene {
  constructor(e) { this.e = e; this.wob = 0; this.cr = 0; this.glow = 0; this.mon = null; }
  get opaque() { return true; }
  draw() {
    const g = ctx.createRadialGradient(88, 70, 4, 88, 70, 110); g.addColorStop(0, '#4a5a3a'); g.addColorStop(1, '#16201a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 24; i++) { const a = (G.time * 0.35 + i / 24) % 1, x = (i * 53) % W; ctx.fillStyle = `rgba(255,240,180,${0.6 * (1 - a)})`; ctx.fillRect(x, 140 - a * 120, 1, 1); }
    ctx.fillStyle = 'rgba(20,10,30,.35)'; ctx.fillRect(74, 99, 28, 3); ctx.fillRect(70, 100, 36, 1);
    if (this.mon) ctx.drawImage(monSprite(this.mon.sp, 64), 56, 38);
    else drawEgg(ctx, 88, 82, eggCol(this.e.sp), { wob: this.wob, cr: this.cr });
    if (this.glow > 0) { ctx.fillStyle = `rgba(255,255,255,${this.glow})`; ctx.fillRect(0, 0, W, H); }
  }
}
async function hatchEgg(e) {
  const i = eggs().indexOf(e); if (i < 0) return;
  await say('Oh?');
  const sc = push(new HatchScene(e));
  Snd.stop(); await fade(0, 300);
  for (let k = 0; k < 4; k++) {
    await wait(380 - k * 60);
    Snd.sfx('wobble'); await tween(320, t => sc.wob = Math.sin(t * Math.PI * 2) * (1 + k * 0.4)); sc.wob = 0;
    if (k) { sc.cr = k; Snd.sfx('tock'); }
  }
  await wait(250);
  await tween(260, t => sc.glow = t);
  const m = mkMon(e.sp, 5); if (e.iv) { m.iv = e.iv.slice(); calc(m); m.hp = m.mhp; }
  if (e.from) m.from = e.from;
  sc.mon = m; eggs().splice(i, 1);
  seen(m.sp); caught(m.sp);
  await tween(500, t => sc.glow = 1 - t);
  Snd.cry && Snd.cry(m.sp); await wait(Snd.jingle('caught') * 0.4);
  await say(`${SPECIES[m.sp].n} hatched from the Egg!`);
  await nickname(m);
  if (S.party.length < 6) S.party.push(m);
  else { S.box.push(m); await say(`Your team is full, so ${mname(m)} was sent to the Lantern Shelf at Fernwick's inn.`); }
  await fade(1, 300); pop(sc);
  Snd.play(World.map.music);
  await fade(0, 300);
}

/* ---------- the egg basket, from the menu ---------- */
function eggHint(e) {
  return e.left > 280 ? 'It sits very still. It will be a long while yet.'
    : e.left > 140 ? 'Something moves inside it now and then.'
    : e.left > 40 ? 'Little sounds come from inside!'
    : "It's warm and wobbling. It's about to hatch!";
}
class EggBasket {
  constructor(res) { this.res = res; }
  get opaque() { return true; }
  update() { if (P('a') || P('b') || P('menu') || I.tap) { Snd.sfx('back'); pop(this); this.res(); } }
  draw() {
    ctx.fillStyle = '#5a7a4a'; ctx.fillRect(0, 0, W, H);
    card(4, 4, W - 8, 14, '#fffaf0'); text('EGG BASKET', 10, 7);
    const E = eggs();
    if (!E.length) { card(4, 22, W - 8, 40, '#fffaf0'); text('No eggs right now.', 10, 28); text('Visit the nursery in', 10, 40); text('Fallowmere!', 10, 50); return; }
    E.forEach((e, i) => {
      const y = 22 + i * 50;
      card(4, y, W - 8, 46, '#fffaf0');
      drawEgg(ctx, 22, y + 23, eggCol(e.sp), { rx: 9, ry: 12, wob: e.left <= 40 ? Math.sin(G.time * 9) : 0 });
      const L = wrap(eggHint(e), 16);
      L.slice(0, 3).forEach((s, j) => text(s, 40, y + 4 + j * 10));
      if (e.from) text(e.from, 40, y + 35, '#8a7a9a');
    });
  }
}
{
  const b0 = Pause.prototype.build;
  Pause.prototype.build = function () {
    b0.call(this);
    if (!(S.eggs && S.eggs.length)) return;
    const it = this.L.it, at = Math.max(0, it.findIndex(x => x.v === 'bag') + 1);
    it.splice(at, 0, { t: 'EGGS', v: 'eggs' });
    this.L = new List(it, { sel: this.L.sel });
  };
  const g0 = Pause.prototype.go;
  Pause.prototype.go = async function (v) {
    if (v !== 'eggs') return g0.call(this, v);
    this.busy = true;
    try { await scene(EggBasket); this.build(); } finally { this.busy = false; }
  };
}

/* ---------- the rivals' parting gifts: eggs from the lanterns they picked ---------- */
function rivalEggOf(name, sp) { return { sp, iv: [0, 1, 2, 3].map(() => irnd(3, 7)), left: 300, from: 'From ' + name }; }
async function giveRivalEgg(who, sp) {
  const e = rivalEggOf(who === 'juno' ? 'Juno' : 'Sloane', sp);
  setf('egg_' + who);
  if (eggs().length >= EGG_MAX) {
    (S.piaEggs || (S.piaEggs = [])).push(e);
    await say("{P}'s egg basket is full! The egg was sent to Pia at the Fallow Farm Nursery to be kept warm.");
    return;
  }
  eggs().push(e); Snd.jingle('item');
  await say('{P} received the Egg!' + (eggs().length === 1 ? '|Eggs hatch as you walk. You can check on it from the menu under EGGS.' : ''));
}
// Juno's last goodbye also hands over her egg, if the chapter-four one never happened
{
  const je0 = typeof junoEnd === 'function' ? junoEnd : null;
  if (je0) junoEnd = async function () {
    if (!fl('egg_juno') && S.starter) {
      const sp = RIVAL_OF[S.starter];
      await say(`JUNO: Oh! And this is for you. My partner's been keeping it warm since the Starwatch.|A ${SPECIES[sp].n} egg, from the same lantern as mine. You'll love it!`);
      await giveRivalEgg('juno', sp);
    }
    return je0();
  };
}
