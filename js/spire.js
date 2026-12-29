'use strict';
/* ================= the Lantern Spire, and the Keepers' rematches =================
   Pick three wildlings; for the climb they are all set to Lv 60. Seven battles a round, healed
   between each, no items. The seventh is old Halden, the Spire Master. Every win earns SPIRE
   TOKENS for the prize desk. After the credits, every Keeper also offers a full-strength rematch. */

const SPIRE_POOL = ['granitusk', 'thumphare', 'galecrest', 'bloomshell', 'stormoth', 'deluglop', 'kilnhorn', 'stormstoat', 'reefclaw', 'skyray', 'wraithound', 'shadewick',
  'excavole', 'armadune', 'astrelle', 'solistoise', 'solarisk', 'lumangler', 'nacrelle', 'colonarch', 'anvilord', 'bellwether', 'conifur', 'lampyra', 'thornowl', 'beaconcrab', 'geoghast'];
const SPIRE_FOES = [['Ace Tamer Bryn', 'ace'], ['Veteran Odo', 'hiker'], ['Ace Tamer Mira', 'acef'], ['Ranger Tam', 'ranger'], ['Veteran Sage', 'elder'], ['Explorer Pip', 'explorer'],
  ['Sailor Holt', 'sailor'], ['Lass Lumi', 'lass'], ['Medium Vey', 'medium'], ['Miner Dirk', 'miner'], ['Stargazer Io', 'stargazer'], ['Fisher Marlo', 'fisher']];
const SPIRE_MASTER = [
  [['beaconcrab', 60], ['lampyra', 60], ['thornowl', 60]],
  [['geoghast', 60], ['skyray', 60], ['bellwether', 60]],
  [['solistoise', 60], ['wraithound', 60], ['beaconcrab', 60]]];
const PRIZES = [
  { v: 'wickcandy', n: 'Wick Candy', cost: 4, item: 'wickcandy' },
  { v: 'fulltonic', n: 'Full Tonic', cost: 2, item: 'fulltonic' },
  { v: 'dawnleaf', n: 'Dawn Leaf', cost: 3, item: 'dawnleaf' },
  { v: 'everlantern', n: 'Ever Lantern', cost: 30, item: 'everlantern' },
  { v: 'cap_spire', n: 'Spire Cap', cost: 8, wear: 'cap_spire' },
  { v: 'jacket_spire', n: 'Spire Coat', cost: 12, wear: 'jacket_spire' }];
const spireData = () => (S.spire = S.spire || { tok: 0, best: 0, rounds: 0 });

MAPS.spire_lobby = {
  name: 'Lantern Spire', indoor: true, wall: 'stone', floor: 'x', music: 'town', banner: '#c8483a',
  rows: ['WWWWWWWWWWWW', 'VnVVVVVVVVnV', 'xxxxxrrxxxxx', 'xjxxxrrxxxjx', 'xxxxxrrxxxxx', 'xCCCxrrxCCCx', 'xxxxxrrxxxxx', 'xjxxxrrxxxjx', 'xxxxxrrxxxxx', 'xxxxxmmxxxxx'],
  exit: { to: 'lastlight', x: 8, y: 10, dir: 'down' },
  draw: (c, cx, cy) => drawSpireDoor(c, 5 * 16 - cx, 1 * 16 - cy),
  signs: { '1,1': 'A red banner: a lighthouse, its lamp shining over seven stripes.', '10,1': 'A red banner: a lighthouse, its lamp shining over seven stripes.' },
  npcs: [
    { id: 'spatt', look: 'spirea', x: 2, y: 4, dir: 'down', talk: () => spireDesk() },
    { id: 'spprz', look: 'spirea', x: 9, y: 4, dir: 'down', talk: () => prizeDesk() },
    { id: 'spfan', look: 'kid2', x: 4, y: 7, dir: 'right', talk: async () => say(`KID: My big sister got to floor five once! The best anyone's ever done here is ${Math.max(5, spireData().best)} wins in a row.`) }]
};
MAPS.spire_top = {
  name: 'Lantern Spire', indoor: true, wall: 'stone', floor: 'x', music: 'boss', banner: '#c8483a',
  rows: ['WWWWWWWWWWWW', 'VnVVVVVVVVnV', 'xxXxxrrxxXxx', 'xjxxxrrxxxjx', 'xxxxxrrxxxxx', 'xxXxxrrxxXxx', 'xjxxxrrxxxjx', 'xxxxxrrxxxxx', 'xxxxxrrxxxxx'],
  exit: { to: 'spire_lobby', x: 5, y: 8, dir: 'down' },
  draw: (c, cx, cy) => drawSpireDoor(c, 5 * 16 - cx, 1 * 16 - cy),
  npcs: []
};
// a tall arched door in the back wall, lit from beyond
function drawSpireDoor(c, X, Y) {
  const k = '#2a1f2a';
  R(c, X + 1, Y - 6, 30, 22, k); R(c, X + 3, Y - 4, 26, 20, '#5a3a28'); R(c, X + 15, Y - 4, 2, 20, '#3a2418');
  R(c, X + 5, Y - 2, 22, 3, '#ffd66a'); R(c, X + 9, Y - 5, 14, 2, k); R(c, X + 12, Y + 7, 2, 2, '#f2c443'); R(c, X + 18, Y + 7, 2, 2, '#f2c443');
}

async function spireDesk() {
  const d = spireData();
  if (!fl('sp_met')) {
    setf('sp_met');
    await say("ATTENDANT: Welcome to the LANTERN SPIRE! Once Lastlight's lighthouse, now the toughest climb on the coast.|Bring three wildlings. For the climb, every one of them will be set to Lv 60, so it's skill that counts, not levels.");
    await say("ATTENDANT: There are seven battles in a round. We heal your team between each one, but no items are allowed.|The seventh battle is against the SPIRE MASTER himself. Every win earns you SPIRE TOKENS for the prize desk.");
  }
  const r = await ask(`ATTENDANT: Shall I sign you up for a climb?${d.best ? ` Your best: ${d.best} wins in a row.` : ''}`, ['CLIMB', 'RULES', 'NOT NOW']);
  if (r === 1) return say("ATTENDANT: Choose three wildlings. They'll all fight at Lv 60. Seven battles, healed in between, no items.|Win all seven and you've cleared a round. Lose one, and the round is over, but you keep every token you won.");
  if (r !== 0) return say('ATTENDANT: Come back any time. The lamp never goes out!');
  const ok = S.party.filter(m => !m.egg);
  if (ok.length < 3) return say("ATTENDANT: I'm sorry, you'll need at least three wildlings for the climb.");
  const pick = [];
  while (pick.length < 3) {
    const t = await scene(Team, { mode: 'pick', msg: `Choose wildling ${pick.length + 1} of 3.` });
    if (t < 0) { if (!pick.length) return say('ATTENDANT: Come back when you\'re ready!'); pick.pop(); continue; }
    if (pick.includes(t)) { await say(`${mname(S.party[t])} is already coming along!`); continue; }
    if (S.party[t].egg) { await say("An egg can't battle!"); continue; }
    pick.push(t);
  }
  const names = pick.map(i => mname(S.party[i]));
  if (await ask(`Climb with ${names[0]}, ${names[1]} and ${names[2]}?`, ['YES', 'NO']) !== 0) return say('ATTENDANT: Take your time.');
  await say('ATTENDANT: Splendid! Your three will be set to Lv 60 for the climb. Right this way!');
  await spireRun(pick);
}
const spireCopy = m => { const c = JSON.parse(JSON.stringify(m)); c.lvl = 60; c.xp = xpAt(60); c.mhp = 0; calc(c); healMon(c); return c; };
function spireTeam(n) {
  const out = [], pool = SPIRE_POOL.slice();
  while (out.length < 3) { const i = Math.floor(Math.random() * pool.length); out.push([pool[i], 60]); pool.splice(i, 1); }
  return out;
}
async function spireRun(pick) {
  const d = spireData(), bak = S.party, copies = pick.map(i => spireCopy(bak[i]));
  let wins = 0, won = 0, done = false;
  S.party = copies;
  try {
    await warp('spire_top', 5, 7, 'up');
    for (let n = 1; n <= 7; n++) {
      const master = n === 7, [name, look] = master ? ['Spire Master Halden', 'spirem'] : SPIRE_FOES[Math.floor(Math.random() * SPIRE_FOES.length)];
      const id = 'spf' + n, f = spawn({ id, look, x: 5, y: 2, dir: 'down' });
      await walkTo(f, 5, 4); faceTo(World.p, f);
      if (master) {
        await say(d.rounds ? "HALDEN: Back again! Forty years I kept that lamp lit. Now I keep my team lit instead. Let's go!" : "HALDEN: Six in a row! So you're the Lightbearer everyone talks about. I'm Halden, the Spire Master.|Forty years I kept the lamp in this tower burning. Let's see how bright yours burns!");
      } else await say(`${name.split(' ').pop().toUpperCase()}: Battle ${n} of 7! Let's go!`);
      const team = master ? SPIRE_MASTER[d.rounds % SPIRE_MASTER.length] : spireTeam(n);
      const res = await fight({ trainer: { name, look, team, ace: master || n >= 4, lose: master ? 'HALDEN: Ha! The lamp burns bright in you, Lightbearer.' : 'Well fought!' }, bg: 'spire', music: master ? 'warden' : 'boss', reward: master ? 3000 : 600, canLose: true, noXp: true, noBag: true });
      if (res !== 'win') { await say(`You lost battle ${n}. The round is over!`); break; }
      wins++; const tok = master ? (d.rounds ? 6 : 10) : 1 + (n >= 4 ? 1 : 0); won += tok; d.tok += tok;
      Snd.sfx('ok'); await say(`{P} earned ${tok} SPIRE TOKEN${tok > 1 ? 'S' : ''}! (${d.tok} in all)`);
      await walkTo(f, 5, 2); hide(id);
      if (master) { done = true; break; }
      S.party.forEach(healMon);
      if (await ask(`Your team is healed. On to battle ${n + 1} of 7?`, ['CONTINUE', 'STOP']) !== 0) break;
    }
  } finally { S.party = bak; }
  d.best = Math.max(d.best, wins);
  await warp('spire_lobby', 2, 6, 'up');
  if (done) {
    d.rounds++;
    await say(`ATTENDANT: You cleared the Spire! Seven wins in a row, and ${won} tokens.|${d.rounds === 1 ? "Halden hasn't been beaten in years. He's up there laughing his head off." : `That's ${d.rounds} rounds cleared! Halden will be ready for you next time.`}`);
    if (d.rounds === 1) { await say("ATTENDANT: Halden asked me to give you this. It was his first ever Spire prize."); await give('wickcandy', 3); }
  } else await say(`ATTENDANT: ${wins} win${wins === 1 ? '' : 's'}, and ${won} token${won === 1 ? '' : 's'}. Well climbed! Rest up and try again.`);
}
async function prizeDesk() {
  const d = spireData();
  await say(`PRIZE DESK: Welcome! Trade your SPIRE TOKENS for prizes. You have ${d.tok} token${d.tok === 1 ? '' : 's'}.`);
  for (;;) {
    const list = PRIZES.filter(p => !p.wear || !owns(p.wear)).map(p => ({ t: p.n, r: p.cost + ' TK', v: p.v }));
    const v = await scene(PickList, `PRIZES  ${d.tok} TK`, list);
    const p = PRIZES.find(p => p.v === v); if (!p) return say('PRIZE DESK: Come back when you have more tokens!');
    if (d.tok < p.cost) { await say(`PRIZE DESK: The ${p.n} costs ${p.cost} tokens. You have ${d.tok}.`); continue; }
    if (await ask(`Trade ${p.cost} tokens for the ${p.n}?`, ['YES', 'NO']) !== 0) continue;
    d.tok -= p.cost;
    if (p.wear) { S.closet.push(p.wear); Snd.jingle('item'); await say(`{P} received the ${p.n}! You can wear it from the STYLE menu.`); }
    else await give(p.item, 1);
  }
}

/* ---------- the Keepers' rematches, after the credits ---------- */
const KEEPER_RE = {
  bram: { n: 'Bram', bg: 'hall', team: [['bloomshell', 60], ['kilnhorn', 60], ['anvilord', 61], ['solistoise', 61], ['geoghast', 62], ['granitusk', 63]],
    hi: "BRAM: The Lightbearer, back in my little hall! I've been training every day since you left Fernwick.|My wildlings are as steady as the mountains, and twice as tall now. Want to see?", lose: 'BRAM: Ha! Still solid as bedrock, you are.' },
  nerys: { n: 'Nerys', bg: 'shore', team: [['deluglop', 61], ['lumangler', 61], ['nacrelle', 62], ['beaconcrab', 62], ['skyray', 63], ['reefclaw', 64]],
    hi: "NERYS: I told you the tide always comes back stronger! Let's see who goes with the flow this time.", lose: 'NERYS: Swept away all over again. What a wave you are!' },
  tessa: { n: 'Tessa', bg: 'works', team: [['lumangler', 62], ['lampyra', 62], ['anvilord', 63], ['stormoth', 63], ['bellwether', 63], ['stormstoat', 65]],
    hi: "TESSA: There's my hero! I rebuilt my whole team from the gears up. Faster, stronger, sparkier!|Ready to see what they can do?", lose: 'TESSA: Ha! You out-sparked me again!' },
  soren: { n: 'Soren', bg: 'peak', team: [['galecrest', 63], ['thornowl', 63], ['astrelle', 64], ['wraithound', 64], ['stormoth', 64], ['skyray', 66]],
    hi: "SOREN: The wind told me you'd come back. It also told me I'd lose. Let us find out if the wind is right.", lose: 'SOREN: The wind was right. It usually is.' },
  morrow: { n: 'Morrow', bg: 'dusk', team: [['geoghast', 64], ['colonarch', 64], ['astrelle', 65], ['solistoise', 65], ['wraithound', 66], ['shadewick', 67]],
    hi: "MORROW: ...Lightbearer. The dark has been quiet since you saved the valley. Too quiet.|Let us make some noise.", lose: 'MORROW: Your light still does not waver. Good.' },
  ocher: { n: 'Ocher', bg: 'canyon', team: [['colonarch', 65], ['granitusk', 65], ['solarisk', 66], ['excavole', 66], ['kilnhorn', 66], ['armadune', 68]],
    hi: "OCHER: Kid! Er, Lightbearer! Ha ha! I've been digging up some real tough customers in the canyon. Let's see 'em battle!", lose: 'OCHER: Ha ha! Sand right out of my boots, same as last time!' },
  sunniva: { n: 'Sunniva', bg: 'ruins', team: [['kilnhorn', 66], ['lampyra', 66], ['solistoise', 67], ['shadewick', 67], ['basalisk', 67], ['solarisk', 69]],
    hi: "SUNNIVA: Welcome back to the hottest hall in the valley! My team's been soaking up the noon sun for months.|Can you still take the heat?", lose: 'SUNNIVA: You cooled us right down. Again!' },
  vega: { n: 'Vega', bg: 'stars', team: [['stormoth', 68], ['lampyra', 68], ['solistoise', 69], ['wraithound', 69], ['lumidrake', 70], ['astrelle', 71]],
    hi: "VEGA: Four thousand and thirteen. Oh! Lightbearer! I added a star to my count just for you.|Shall we see whether it's the brightest one?", lose: 'VEGA: Yes. Definitely the brightest one.' }
};
async function keeperRematch(id) {
  const k = KEEPER_RE[id];
  await say(fl('re_' + id) ? `${k.n.toUpperCase()}: Back for more, Lightbearer? I'm always ready!` : k.hi);
  if (await ask(`Battle Keeper ${k.n} at full strength?`, ['BATTLE', 'NOT NOW']) !== 0) return say(`${k.n.toUpperCase()}: Any time you like!`);
  const r = await fight({ trainer: { name: 'Keeper ' + k.n, look: id, team: k.team, lose: k.lose, ace: true }, bg: k.bg, music: 'boss', reward: 6000 });
  if (r !== 'win') return;
  if (!fl('re_' + id)) {
    setf('re_' + id); await give('wickcandy', 2);
    const n = Object.keys(KEEPER_RE).filter(x => fl('re_' + x)).length;
    if (n === 8 && !fl('re_all')) { setf('re_all'); await say(`${k.n.toUpperCase()}: Wait... that makes all eight of us! Every Keeper in the valley, beaten twice.|Here. We all chipped in for this.`); await give('everlantern', 1); }
    else await say(`${k.n.toUpperCase()}: That's ${n} of the eight Keepers you've beaten at full strength. Keep going!`);
  }
}
// each Keeper's hall gets the rematch once the credits have rolled
for (const id in MAPS) for (const n of MAPS[id].npcs || []) {
  if (!KEEPER_RE[n.id] || n.look !== n.id || n.x !== 5 || n.y !== 2) continue;
  const t0 = n.talk; n.talk = () => fl('ch5') ? keeperRematch(n.id) : t0();
}
