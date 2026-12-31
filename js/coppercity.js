'use strict';
/* ================= Coppervale, the big city =================
   The old town gains a whole west side: the Heights (clock tower plaza, market, café, park), Foundry Row
   (warehouses and the Old Smelter) and the canal docks. Under the smelter the Gloam fill their jars with
   stolen lantern light for Veilmere. After the Dune Crest, Ocher sends you to raid it before the shrine. */
Object.assign(SONGS, {
  // the city's own tune: bright and busy, with a walking bass
  city: { bpm: 116, ch: [
    { v: 0.05, s: 'C5 . E5 G5 . E5 A5 G5 | F5 . D5 . G5 . . . | E5 . G5 C6 . B5 A5 G5 | A5 . F5 . D5 . . . | C5 . E5 G5 . E5 A5 G5 | F5 . A5 . C6 . A5 . | G5 F5 E5 D5 C5 . E5 . | D5 . . . C5 . . -' },
    { w: 'triangle', v: 0.16, s: 'C3 . G2 . C3 . G2 . | D3 . A2 . G2 . B2 . | C3 . G2 . E3 . G2 . | F2 . C3 . D3 . . . | C3 . G2 . C3 . G2 . | F2 . C3 . A2 . C3 . | G2 . D3 . G2 . B2 . | G2 . D3 . C3 . . .' }] }
});
Object.assign(LOOKS, { grist: { h: '#b8b0a0', H: '#7a7266', c: '#4a3a5e', C: '#30243e', p: '#2a2238', sk: 'b', fit: { glasses: 'shades_black' } } });

/* ---------- the old town opens up to the west ---------- */
{
  const C = MAPS.coppervale, set = (y, x, s) => { C.rows[y] = C.rows[y].slice(0, x) + s + C.rows[y].slice(x + s.length); };
  C.music = 'city'; C.paved = 1; // the city's lamp posts stand on stone
  set(6, 2, 'l'); set(7, 0, '==='); set(14, 0, '===');
  for (let y = 8; y <= 13; y++) set(y, 0, '..');
  for (let y = 7; y <= 14; y++) C.warps.push({ x: 0, y, to: 'cvwest', tx: 24, ty: y + 15, dir: 'left' });
}

/* ---------- the west side ---------- */
const CVW_B = [
  { x: 1, y: 1, w: 5, h: 4, kind: 'house', roof: '#8a6a9a', door: [3, 4], locked: "The Brasswell family's house. A wind chime made of old lantern parts tinkles by the door." },
  { x: 1, y: 6, w: 5, h: 4, kind: 'house', roof: '#c8783a', door: [3, 9], to: ['gearcafe', 4, 7] },
  { x: 19, y: 1, w: 5, h: 4, kind: 'house', roof: '#5a7aa8', door: [21, 4], locked: "A note on the door: 'Out walking the Thumphares. Back soon!'" },
  { x: 10, y: 14, w: 5, h: 4, kind: 'house', roof: '#6a6a78', door: [12, 17], locked: 'COPPERVALE FREIGHT CO.|Closed for inventory. (Again.)' },
  { x: 16, y: 14, w: 4, h: 4, kind: 'house', roof: '#7a5a4a', door: [17, 17], locked: 'GLASSWORKS STOREROOM.|Stacks of lantern glass glint through the window.' },
  { x: 1, y: 24, w: 5, h: 4, kind: 'house', roof: '#3f7fa8', door: [3, 27], locked: "OLD MARRA'S NET SHED.|Nets, floats and one very sleepy Shellsnap." }];
MAPS.cvwest = {
  name: 'Coppervale', music: 'city', border: 'T', bg: 'field', paved: 1,
  rows: paint(26, 34, '.', [
    ['T', 0, 0, 1, 34], ['^', 0, 0, 26, 1], ['^', 24, 0, 2, 15], ['T', 24, 15, 2, 7], ['T', 24, 30, 2, 1],
    ['=', 7, 1, 2, 29], ['=', 1, 12, 23, 1], ['=', 1, 22, 25, 1], ['=', 1, 29, 25, 1], ['=', 21, 13, 2, 16],
    ['F', 9, 5, 10, 7], ['F', 1, 30, 21, 1],
    ['~', 0, 31, 22, 3], ['T', 22, 30, 4, 4], ['+', 4, 31, 2, 2],
    // painted set pieces stand on these: clock tower, fountain, market stalls, smelter, station, crates, the hatch
    ['Q', 12, 1, 4, 4], ['Q', 13, 8, 2, 2], ['Q', 10, 7, 2, 1], ['Q', 16, 7, 2, 1], ['Q', 10, 10, 2, 1], ['Q', 16, 10, 2, 1],
    ['Q', 1, 13, 6, 7], ['Q', 10, 23, 8, 5], ['Q', 11, 19, 2, 1], ['Q', 14, 20, 1, 1], ['Q', 16, 30, 1, 1],
    ['l', 9, 4], ['l', 18, 4], ['l', 6, 11], ['l', 9, 13], ['l', 20, 13], ['l', 6, 21], ['l', 10, 21], ['l', 20, 21], ['l', 6, 28], ['l', 8, 30], ['l', 13, 30], ['l', 19, 30],
    ['T', 20, 7], ['T', 23, 7], ['T', 19, 10], ['T', 23, 11],
    ['*', 10, 2], ['*', 11, 3], ['*', 16, 2], ['*', 17, 3], ['*', 19, 6], ['*', 22, 6], ['*', 20, 9], ['*', 22, 10], ['*', 2, 11], ['*', 19, 24], ['*', 20, 26], ['*', 2, 21],
    [',', 4, 5], [',', 9, 15], [',', 23, 5], [',', 15, 21], [',', 23, 27], [',', 18, 26],
    ['S', 6, 4], ['S', 6, 8], ['S', 9, 21], ['S', 18, 27], ['S', 2, 30]], CVW_B),
  buildings: CVW_B,
  lit: () => fl('works'), dim: () => !fl('works'),
  warps: range(22, 29).map(y => ({ x: 25, y, to: 'coppervale', tx: 1, ty: y - 15, dir: 'right' })),
  paint: c => paintCopperWest(c),
  draw: (c, cx, cy) => drawCopperWest(c, cx, cy),
  signs: {
    '6,4': 'COPPERVALE: THE HEIGHTS|Clock Tower Plaza, the Gearbox Café and Gearwheel Park.',
    '6,8': "THE GEARBOX CAFÉ|Cocoa for tamers, cream for wildlings. Everybody leaves warm!",
    '9,21': 'FOUNDRY ROW|Where Coppervale was forged. Mind the carts!',
    '18,27': 'COPPERVALE STATION|Coast Line: SERVICE SUSPENDED while the tracks are repaired.',
    '2,30': 'COPPER CANAL|Runs from the spring all the way out to the open sea.'
  },
  use: {
    '3,19': () => smelterDoor(), '4,19': () => smelterDoor(),
    '13,27': () => say('The station doors are locked.|Through the glass you can see a ticket board. Every line reads: DELAYED.'), '14,27': () => say('The station doors are locked.|Through the glass you can see a ticket board. Every line reads: DELAYED.'),
    '16,30': () => say(fl('den') ? 'A heavy iron hatch in the dock. It leads back down into the old smelter vault.' : 'A heavy iron hatch in the dock. It is bolted tight from below.'),
    '12,4': () => clockTower(), '13,4': () => clockTower(), '14,4': () => clockTower(), '15,4': () => clockTower()
  },
  items: [{ x: 23, y: 9, item: 'bigtonic', n: 2, flag: 'i_cw1' }, { x: 5, y: 32, item: 'starlantern', n: 2, flag: 'i_cw2' }, { x: 23, y: 28, item: 'leaf', n: 1, flag: 'i_cw3' }],
  npcs: [
    { id: 'cw_clock', look: 'man', x: 11, y: 6, dir: 'down', wander: true, talk: async () => say("The clock tower was built before the Lantern Works!|Keeper Tessa's grandpa used to climb up and wind it every single morning.") },
    { id: 'cw_fruit', look: 'bazaar', x: 9, y: 7, dir: 'right', talk: async () => say("Sunbuns! Copper pears! Fresh from the hill farms!|...What, a tamer with no appetite? Your wildlings will want a snack, trust me.") },
    { id: 'cw_gear', look: 'shop2', x: 18, y: 7, dir: 'left', talk: async () => say("Gears, springs, lantern glass! Everything a tinkerer needs!|For actual Lanterns, though, the shop's on the east side of town.") },
    { id: 'cw_girl', look: 'girl', x: 14, y: 10, dir: 'up', wander: true, talk: async () => say("Everyone tosses a coin in the fountain for luck.|I tossed in a button. Do you think buttons count?") },
    { id: 'cw_kid', look: 'kid2', x: 21, y: 9, dir: 'down', wander: true, talk: async () => say(fl('den') ? "Last night a hundred little lights flew right out of the ground by the canal!|Mom says I was dreaming. I WASN'T." : "Gearwheel Park is the best. You can see the whole Skyreach from here!") },
    { id: 'cw_old', look: 'elder', x: 9, y: 19, dir: 'left', talk: async () => say(fl('den') ? "The old smelter's quiet now. Quieter than it's been in years.|Whatever you did down there, kid, the whole Row thanks you." : fl('ocher') ? "That smelter poured the copper for every lantern in the valley, once.|Funny thing... lately I swear I hear humming in there at night. And carts. Lots of carts." : "That smelter poured the copper for every lantern in the valley, once.|It's been shut for twenty years. Shame. It was a beautiful racket.") },
    { id: 'cw_hood', look: 'grunt', x: 7, y: 18, dir: 'right', cond: () => fl('ocher') && !fl('den_open'), talk: async () => say("HOODED MAN: Move along, kid. Nothing to see at the old smelter.|...And definitely nobody knocking. Nope.") },
    { id: 'cw_crane', look: 'worker', x: 15, y: 18, dir: 'down', wander: true, talk: async () => say(fl('ocher') && !fl('den') ? "Somebody's been renting carts every night and bringing 'em back empty.|They pay in old lantern glass. Weird, right?" : "Freight's slow these days. Half the valley ships by boat now.") },
    { id: 'cw_fish', look: 'fisher', x: 4, y: 32, dir: 'down', talk: async () => say("The canal runs out to the sea past Rillmouth.|Shellsnaps love the warm water by the smelter pipes. Or they used to, when it was running.") },
    { id: 'cw_cond', look: 'sailor', x: 15, y: 28, dir: 'down', talk: async () => say(fl('ocher') && !fl('den') ? "CONDUCTOR: No trains till the tracks are fixed.|Funny, though. I keep seeing hooded folks pushing carts down to the canal at night." : "CONDUCTOR: No trains till the tracks are fixed.|Someday the Coast Line will run all the way to Rillmouth again. Someday!") },
    { id: 'cw_t1', look: 'worker', x: 19, y: 20, dir: 'left', tamer: { name: 'Engineer Rolf', team: [['fizzlet', 21], ['rivetoad', 22], ['glimmoth', 22]], sight: 4, flag: 't_cw1', reward: 900, intro: "ROLF: Hold it! Safety inspection! ...By which I mean a battle.", lose: "ROLF: Inspection failed. Me. I failed.", after: "ROLF: Iron wildlings shrug off LEAF and STONE hits. Rivetoads are tougher than they look!" } },
    { id: 'cw_t2', look: 'hiker', x: 23, y: 25, dir: 'left', tamer: { name: 'Courier Fen', team: [['kitefin', 21], ['antlet', 22], ['thumphare', 22]], sight: 4, flag: 't_cw2', reward: 880, intro: "FEN: Special delivery! One battle, signed for by you!", lose: "FEN: Return to sender...", after: "FEN: I've run every street in Coppervale. The west side's got the best views. And the worst hills." } }]
};
MAPS.gearcafe = {
  name: 'Gearbox Café', indoor: true, wall: 'paper', music: 'city',
  rows: ['WWWWWWWWWW', 'VkkVwVVhVV', '..........', '.CCC...tt.', '.......tt.', '.tt.......', '.tt....p..', '...m......'],
  exit: { to: 'cvwest', x: 3, y: 10, dir: 'down' },
  signs: { '1,1': "A chalkboard menu: COCOA, CREAM, COPPER PEAR TART. 'Wildlings eat free!'", '2,1': "A chalkboard menu: COCOA, CREAM, COPPER PEAR TART. 'Wildlings eat free!'", '7,1': 'A cozy stove with a kettle whistling on top.' },
  npcs: [
    { id: 'cook', look: 'inn', x: 2, y: 2, dir: 'down', talk: async () => { await say("COOK: You look like you've walked halfway across the valley!|Sit, sit. Cocoa's on the house, and cream for your wildlings."); await healAll(); await say('Your wildlings lap up the cream and perk right up!'); } },
    { id: 'cafe1', look: 'styl2', x: 8, y: 5, dir: 'left', talk: async () => say("I come here every morning to watch the clock tower through the window.|It's two minutes slow. Don't tell anyone, they'll want to fix it.") },
    { id: 'cafe2', look: 'tailor', x: 4, y: 5, dir: 'left', talk: async () => say("Did you know the Outfitters across town stocks Works Goggles?|Every kid in Coppervale wants a pair.") }]
};
async function clockTower() {
  const h = new Date().getHours(), m = new Date().getMinutes();
  await say(`THE COPPERVALE CLOCK TOWER|The big hands point to ${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')}. Somewhere inside, gears tick-tock in time.`);
}

/* ---------- the smelter door ---------- */
async function smelterDoor() {
  if (fl('den_open') || fl('den')) { Snd.sfx('door'); return warp('den1', 7, 12, 'up'); }
  if (!fl('ocher')) return say("THE OLD SMELTER|It poured the copper for every lantern in the valley, once.|Its iron doors are chained shut. A sign: CLOSED.");
  if (!fl('den_sl')) { await slDen(); if (!fl('den_sl')) return; }
  Snd.sfx('bump'); await say("{P} knocks on the iron door. Knock. Knock. Knock.|...A slot slides open. A pair of eyes glares out of the dark.");
  await say("VOICE: ...Password.");
  const pw = fl('den_pw'), r = await ask('What do you say?', pw ? ['"The dark remembers."', '"Please?"'] : ['"Please?"', '"I\'m new here!"']);
  if (pw && r === 0) {
    await say("VOICE: ...Right. Hey, who's that with you?|SLOANE: New hire. Open up, it's cold out here.");
    await say("VOICE: ...Fine. Get in, quick. And keep your hoods up.|The bolts slide back with a heavy CLUNK.");
  } else {
    await say("VOICE: Nice try. Hey... wait. You're that lantern kid! HOBB! Get out here!");
    const g = spawn({ id: 'doorg', look: 'grunt', x: 3, y: 19, dir: 'down' }), g2 = spawn({ id: 'doorg2', look: 'grunt', x: 4, y: 19, dir: 'down' });
    Snd.sfx('door'); await emote(g, '!'); await emote(g2, '!');
    await say("SLOANE: Two of them. Good. One each.");
    const res = await fight({ trainer: { name: 'Doormen Hobb & Tull', look: 'grunt', look2: 'grunt', team: [['stormoth', 34], ['kilnhorn', 34], ['shadewick', 33], ['excavole', 33]], lose: "HOBB: Okay, okay! You can come in! Just stop!|TULL: Stop hitting us with your wildlings!" }, double: true, ally: slAlly(), music: 'gloam', bg: 'works', reward: 1400 });
    if (res !== 'win') { hide('doorg'); hide('doorg2'); return; }
    await say("HOBB: The Foreman's gonna have our hoods for this...|TULL: We're out! Good luck with the belts!");
    await vanish('doorg', 'doorg2');
  }
  setf('den_open'); Snd.sfx('door'); await warp('den1', 7, 12, 'up');
}

/* ---------- Sloane, waiting at the smelter ---------- */
// She's been waiting for you on Foundry Row. From here to the vault she walks with you, and every fight inside is a
// tag battle: you and Sloane against two of the Gloam.
const slAlly = () => ({ name: 'Sloane', look: 'sloane', team: [[slLine()[2], 36], ['skyray', 35], ['shadewick', 35]],
  win: pick(["SLOANE: Not bad, errand kid. Keep up.", "SLOANE: That's two less. Come on.", "SLOANE: ...Okay. We make a decent team. Don't tell anyone.", "SLOANE: You saw that, right? That was mostly me."]) });
async function slDen() {
  const s = npc('sloane'); if (!s) return;
  World.p.moving = false;
  if (fl('den_sl')) { faceTo(s, World.p); return say(pick(["SLOANE: Back already? Come on. The jars aren't going to open themselves.", "SLOANE: Rest up if you need to. Then we go back in. Together."])); }
  Snd.play('sloane'); await emote(s, '!'); await approach(s);
  await slMeet();
  await say(fl('sl3') ? "SLOANE: There you are. I've been waiting for you, errand kid.|What took you so long? Did you stop for cocoa?" : "SLOANE: Finally. I've been waiting for you, errand kid.|Yeah, I know what's under this smelter. Jars. Full of stolen light.");
  await say("SLOANE: I checked the back hatch already. There's more Gloam down there than I can take on my own.|...So we go in together. Through the front door. Two of us, against two of them, every single fight.");
  await say("SLOANE: Don't make it weird. You knock. I've got your back.");
  setf('den_sl'); saveGame();
  Snd.play(World.map.music);
}
MAPS.cvwest.npcs.push({ id: 'sloane', look: 'sloane', x: 2, y: 20, dir: 'right', cond: () => fl('ocher') && !fl('den'), talk: () => slDen() });
MAPS.cvwest.triggers = (MAPS.cvwest.triggers || []).concat([[3, 20], [4, 20], [5, 20], [6, 20], [1, 21], [3, 21], [4, 21], [5, 21]].map(([x, y]) => ({ x, y, run: () => fl('ocher') && !fl('den_sl') && !fl('den') ? slDen() : null })));
PARTNERS.push({
  id: 'sloane', look: 'sloane', ally: slAlly,
  where: id => (id === 'den1' || id === 'den2') && fl('den_sl') && !fl('den'),
  talk: () => say(pick(["SLOANE: What? Keep moving. I'm right behind you.", "SLOANE: These belts give me a headache. Let's find the jars and get out.", "SLOANE: If you need a rest, the café on Foundry Row does cocoa. I'll wait. Grumpily."]))
});

/* ---------- the den, floor one: the belt hall ----------
   Three conveyor lines run across the hall. Line 2 runs east until the red lever turns it west, and its middle
   belt drops riders into the maintenance pit until the blue lever there lets them ride straight on through. */
const DEN1 = ['WWWWWWWWWWWWWWWW', 'VVkVVVVDVVVVkVVV', 'MMMMMMxxxMMMMMMM', 'xxxxxxxxxxxxxxxx', 'xMMMMMMMMMMMMMMx', 'xMMMMMMMMMMMMMMx', 'xxxxxxxxxxxxxxxx',
  'MMMMMMMMxMMMMMMx', 'MMMMMMMMxMMMMMMx', 'xxxxxxxxxxxxxxxx', 'xxxxxxxxxxxxxxxx', 'xxxMxxxxxxxxMxxx', 'xxxxxxxmmxxxxxxx'];
function beltAt(x, y) {
  if (y === 3 && x >= 1 && x <= 14 && x !== 7) return 'right';
  if (y === 6 && x >= 1 && x <= 14) { const lane = fl('dl_a') ? 'left' : 'right'; return x === 8 && !fl('dl_b') ? 'down' : lane; }
  if (y === 9 && x >= 1 && x <= 14) return 'left';
  return null;
}
const BELTS = []; for (let y = 0; y < DEN1.length; y++) for (let x = 0; x < 16; x++) if (beltAt(x, y) || (y === 6 && x >= 1 && x <= 14)) BELTS.push([x, y]);
async function ride() {
  const p = World.p, seen = new Set(); p.moving = false;
  for (let g = 0; g < 40; g++) {
    const d = World.mid === 'den1' && beltAt(p.x, p.y); if (!d) break;
    const k = p.x + ',' + p.y + d; if (seen.has(k)) break; seen.add(k);
    const [dx, dy] = DIRS[d]; if (!canWalk(p.x + dx, p.y + dy, p)) break;
    tones([[150 + (g % 2) * 30, 0, 0.05]], 'square', 0.025);
    await walk(p, d, 1, 0.1);
  }
  S.x = p.x; S.y = p.y; S.dir = p.dir;
}
async function denLever(k) {
  const f = 'dl_' + k, on = !fl(f);
  if (on) setf(f); else delete S.flags[f];
  Snd.sfx('crack'); tones([[220, 0, 0.08, 1.5], [330, 0.08, 0.1]], 'square', 0.04);
  await say(k === 'a' ? (on ? 'CLUNK! {P} pulls the red lever down. Line 2 grinds to a stop... then starts rolling WEST.' : 'CLUNK! {P} pushes the red lever up. Line 2 rolls EAST again.')
    : (on ? 'CLUNK! {P} pulls the blue lever. Up on Line 2, the diverter belt swings straight. Riders will carry right on through!' : 'CLUNK! {P} pushes the blue lever back. The diverter belt swings down toward the pit again.'));
}
async function denEnter() {
  if (fl('den1_in')) return; setf('den1_in');
  await say("The air hums with machinery. Conveyor belts rattle across the hall, carrying crates of empty jars.|Someone has built a whole factory down here.");
}
MAPS.den1 = {
  name: 'Gloam Den', indoor: true, wall: 'stone', floor: 'x', music: 'gloam', bg: 'works', tint: 'rgba(50,10,90,.12)',
  rows: DEN1,
  exit: { to: 'cvwest', x: 3, y: 20, dir: 'down' },
  warps: [{ x: 7, y: 1, to: 'den2', tx: 2, ty: 10, dir: 'right' }],
  draw: (c, cx, cy) => drawDen1(c, cx, cy),
  use: { '3,11': () => denLever('a'), '9,7': () => denLever('b') },
  triggers: BELTS.map(([x, y]) => ({ x, y, run: () => ride() })),
  enter: () => denEnter(),
  signs: { '2,1': "A shift log: 'Line 2 reversed AGAIN. Whoever keeps playing with the red lever, I WILL find you.'", '12,1': "A notice: 'Diverter jammed? Blue lever. Maintenance pit, under Line 2. Do NOT ride the belts for fun.'" },
  items: [{ x: 8, y: 8, item: 'dusklantern', n: 2, flag: 'i_den1' }],
  npcs: []
};
tamerPair('den1', { id: 'dg3', look: 'grunt', x: 8, y: 2, dir: 'left' }, { id: 'dg4', look: 'grunt', x: 6, y: 2, dir: 'right' }, {
  name: 'Snuffers Pell & Brack', team: [['anvilord', 35], ['shadewick', 35], ['kilnhorn', 34], ['stormoth', 34]], sight: 1, flag: 't_dg3', music: 'gloam', reward: 1500,
  intro: "PELL: How'd you get past the belts?! NOBODY gets past the belts!|BRACK: There's TWO of them, Pell!", intro2: "BRACK: Hey! Sloane?! You're supposed to be banned from this whole city!|SLOANE: Funny. I banned YOU from my town.",
  lose: "PELL: Snuffed out...|BRACK: ...Both of us.", after: "PELL: The Foreman's through that door. He's gonna flatten you.", after2: "BRACK: Grist hates surprises. You two are a really big surprise."
});
tamerPair('den1', { id: 'dg1', look: 'grunt', x: 14, y: 11, dir: 'left' }, { id: 'dg2', look: 'grunt', x: 14, y: 12, dir: 'left' }, {
  name: 'Snuffers Dax & Rook', team: [['colonarch', 34], ['wraithound', 34], ['anvilord', 34], ['excavole', 34]], sight: 4, flag: 't_dg12', music: 'gloam', reward: 1500,
  intro: "DAX: Intruders on the floor!|ROOK: Two of them, two of us. Fair's fair!", intro2: "ROOK: Hey! You're not on the shift list! Neither of you!|DAX: Get 'em, Rook!",
  lose: "DAX: We got juggled.|ROOK: ...Badly.", after: "DAX: The belts only go one way. Unless somebody pulls a lever. Which you won't.", after2: "ROOK: Don't ride the belts for fun. It's in the rules. We ride them for fun."
});
MAPS.den1.npcs.forEach(n => { if (/^dg\d$/.test(n.id)) n.cond = () => !fl('den'); });

/* ---------- the den, floor two: the jar vault ---------- */
const DEN2 = ['WWWWWWWWWWWWWW', 'VVkVVVVVVVVkVV', 'xxxxxxxxxxxxxx', 'xqqqxxxxxxqqqx', 'xxxxxxxxxxxxxx', 'xqqqxxxxxxqqqx', 'xxxxxxxxxxxxxx', 'xqqqxxxxxxqqqx', 'xxxxxxxxxxxxxx', 'xxxxxxxxxxxxxx', 'xxxxxxxxxxxxxx', 'xxxxxxxxxxmmxx'];
const JARFX = { t0: -1 };
MAPS.den2 = {
  name: 'Gloam Den', indoor: true, wall: 'stone', floor: 'x', music: 'gloam', bg: 'works', get tint() { return fl('den') ? null : 'rgba(50,10,90,.14)'; },
  rows: DEN2,
  exit: { to: 'cvwest', x: 16, y: 29, dir: 'up' },
  blockAt: (x, y) => y === 11 && (x === 10 || x === 11) && !fl('den'),
  warps: [{ x: 1, y: 10, to: 'den1', tx: 7, ty: 2, dir: 'down' }],
  draw: (c, cx, cy) => drawDen2(c, cx, cy),
  over: (c, cx, cy) => drawJarMotes(c, cx, cy),
  triggers: rowTriggers(range(4, 9), 5, () => gristScene()),
  signs: { '2,1': "A chalkboard: 'VEILMERE ORDER: 40 more jars by the new moon. Label EVERY jar with its town!'", '11,1': "A chalkboard: 'VEILMERE ORDER: 40 more jars by the new moon. Label EVERY jar with its town!'" },
  npcs: [
    { id: 'grist', look: 'grist', x: 6, y: 2, dir: 'down', cond: () => !fl('den'), talk: () => gristScene() },
    { id: 'gru', look: 'grunt', x: 7, y: 2, dir: 'down', cond: () => !fl('den'), talk: () => gristScene() }]
};
async function gristScene() {
  if (fl('den')) return;
  const g = npc('grist'); if (!g) return;
  World.p.moving = false; Snd.stop();
  await emote(g, '!'); await approach(g);
  const s = npc('sloane');
  await say("FOREMAN GRIST: Well, well. The lantern kid.|The one who wrecked the Works, and Beacon Peak. You're a long way from home.");
  if (s) { faceTo(g, s); await say("FOREMAN GRIST: And the Cinderwick girl. You've been sniffing round my back hatch for a week.|SLOANE: Ten days. You keep the key under a brick."); faceTo(g, World.p); }
  await say(fl('den_pw') ? "GRUNT: Boss! They knew the password!|FOREMAN GRIST: Then somebody's been talking. I'll deal with them later." : "GRUNT: Boss! They flattened the doormen!|FOREMAN GRIST: Then I'll flatten them myself.");
  await say("FOREMAN GRIST: Every jar on these racks holds a whole town's worth of lantern light.|And every one of them goes up the road to Veilmere. You want them? Come and take them!");
  if (s) await say("SLOANE: Gladly.");
  const r = await fight({ trainer: { name: 'Foreman Grist', look: 'grist', look2: 'grunt', team: [['anvilord', 37], ['shadewick', 36], ['kilnhorn', 37], ['stormoth', 36]], lose: 'FOREMAN GRIST: Bah! Clumsy, CLUMSY!' }, double: true, music: 'boss', bg: 'works', reward: 3600 });
  if (r !== 'win') return;
  await say("FOREMAN GRIST: Hah... hah... Fine. Keep the vault.|It's too late anyway. Two hundred jars are already up at the shrine. The Veil drinks, and it's nearly awake.");
  await say('FOREMAN GRIST: Come on, you. Out the back!');
  await vanish('grist', 'gru');
  Snd.sfx('pop'); await say("Something flutters to the floor where the Foreman stood.|{P} picked up the FOREMAN'S LEDGER.");
  await say("LEDGER: 'VEILMERE. 212 jars delivered. Feed the Veil until the sleeper wakes. Once it is bound, it will fold the whole valley into one long night.'|'Keep the jars coming. -V.'");
  // Sloane reads it over your shoulder
  const sl = s || spawn({ id: 'sloane', look: 'sloane', x: World.p.x + 1, y: World.p.y, dir: 'left' });
  Snd.play('sloane'); faceTo(sl, World.p); faceTo(World.p, sl);
  await say("SLOANE: We got the Foreman. Huh.|...We actually make a pretty good team, errand kid.");
  await say("SLOANE: 'V.' That's Vesper.|...These jars aren't just light, are they. They're towns. Every one of them is somebody's town.");
  await walkTo(sl, 4, sl.y); await walkTo(sl, 4, 6); sl.dir = 'left'; await wait(600);
  await say("SLOANE: ...'CINDERWICK. LOT ONE.'|They labeled it. Like a souvenir.");
  await wait(400); faceTo(sl, World.p);
  await say('SLOANE: Help me open them, {P}. Light knows its way home.');
  await releaseJars();
  await say("One by one, the jars crack open. Ribbons of light spill out and swirl around the vault...|...then stream up through the cracks in the ceiling, scattering out over Coppervale and far beyond.");
  faceTo(sl, World.p);
  await say("SLOANE: ...Not this one, though. I'm carrying Cinderwick's home myself.");
  await say("SLOANE: Go tell your sand Keeper what they're doing at Veilmere.|I'm going out the back. Somebody has to make sure these lights get home.");
  await say("SLOANE: ...And thanks, errand kid. For having my back in there. I mean it.|Don't make it weird.");
  setf('den');
  await walkTo(sl, 10, sl.y); await walkTo(sl, 10, 11); Snd.sfx('door'); hide('sloane');
  Snd.play(World.map.music);
  await say("The back hatch is open now. It leads up to the canal docks.|Keeper Ocher will want to hear about this. Back to Sandmere!");
  saveGame();
}
async function releaseJars() {
  JARFX.t0 = G.time; Snd.stop();
  tones([[523, 0, 0.5], [659, 0.25, 0.5], [784, 0.5, 0.5], [1047, 0.8, 0.9], [784, 1.4, 0.4], [1047, 1.7, 1.2]], 'sine', 0.06);
  for (let i = 0; i < 8; i++) { Snd.sfx('shatter'); await wait(260); }
  await wait(1800);
}

/* ---------- Ocher's lead and the shrine road ---------- */
{
  const sg = MAPS.sandmere.npcs.filter(n => n.id === 'sg1' || n.id === 'sg2');
  sg.forEach(n => {
    const t0 = n.talk;
    n.cond = () => !fl('ocher') || (!fl('den') && !fl('sh_in'));
    n.talk = async () => fl('ocher') ? say("GUARD: Keeper Ocher's orders. Nobody goes up to the shrine until we know what's in those jars.|She said something about Coppervale. The old smelter?") : t0();
  });
}

/* ================= drawing ================= */
const brick = (c, X, Y, w, h, a, b, line) => { R(c, X, Y, w, h, a); for (let y = 0; y < h; y += 4) { R(c, X, Y + y, w, 1, line); for (let x = ((y / 4) % 2) * 4; x < w; x += 8) R(c, X + x, Y + y, 1, 4, line); } R(c, X, Y, w, 1, b); };
function paintCopperWest(c) {
  const k = '#2a1f2a';
  // the clock tower: stone body, copper spire, the big clock face
  { const X = 12 * 16, Y = 16;
    R(c, X + 6, Y + 18, 52, 46, k); brick(c, X + 7, Y + 19, 50, 44, '#c8b494', '#e2d0b0', '#a8946e');
    R(c, X + 3, Y + 60, 58, 4, k); R(c, X + 4, Y + 60, 56, 3, '#8a7a5e');
    R(c, X + 10, Y + 2, 44, 20, k); R(c, X + 11, Y + 3, 42, 18, '#d8c8a8');
    for (let i = 0; i < 9; i++) R(c, X + 14 + i * 2, Y - 10 + Math.round(i * 1.4), 36 - i * 4, 2, '#3f8a72');
    R(c, X + 14, Y - 1, 36, 3, '#4fa88a'); R(c, X + 14, Y - 1, 36, 1, '#7fd0b0'); R(c, X + 31, Y - 22, 2, 12, k); disc(c, X + 32, Y - 23, 3, '#ffd25a');
    disc(c, X + 32, Y + 12, 10, k); disc(c, X + 32, Y + 12, 9, '#f6efe0'); disc(c, X + 32, Y + 12, 7, '#fffaf0');
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; R(c, Math.round(X + 32 + Math.cos(a) * 7.5), Math.round(Y + 12 + Math.sin(a) * 7.5), 1, 1, '#5a4a3a'); }
    // an archway at the foot, and two tall windows
    R(c, X + 24, Y + 44, 16, 20, k); R(c, X + 25, Y + 46, 14, 18, '#5a4a6a'); R(c, X + 26, Y + 44, 12, 2, k);
    for (const wx of [X + 13, X + 45]) { R(c, wx, Y + 28, 6, 12, k); R(c, wx + 1, Y + 29, 4, 10, '#7fb6e0'); R(c, wx + 1, Y + 29, 4, 2, '#c8e6ff'); }
  }
  // the fountain in the plaza
  { const X = 13 * 16, Y = 8 * 16;
    disc(c, X + 16, Y + 17, 15, k); disc(c, X + 16, Y + 17, 14, '#b8b0a8'); disc(c, X + 16, Y + 17, 11, '#4f9ae0'); disc(c, X + 16, Y + 16, 8, '#6fb8f0');
    R(c, X + 13, Y + 4, 6, 14, k); R(c, X + 14, Y + 5, 4, 12, '#d6cfc5'); disc(c, X + 16, Y + 5, 4, k); disc(c, X + 16, Y + 5, 3, '#c8783a'); }
  // market stalls with striped awnings
  const stall = (tx, ty, a, goods) => { const X = tx * 16, Y = ty * 16;
    R(c, X + 1, Y + 2, 30, 13, k); R(c, X + 2, Y + 3, 28, 11, '#9a6a3a'); R(c, X + 2, Y + 3, 28, 2, '#c8905a');
    goods.forEach((g, i) => { R(c, X + 4 + i * 6, Y + 6, 4, 3, g); R(c, X + 4 + i * 6, Y + 6, 4, 1, tone(g, 0.15, 1)); });
    R(c, X, Y - 9, 32, 9, k); for (let i = 0; i < 8; i++) R(c, X + 1 + i * 4, Y - 8, 4, 7, i % 2 ? '#fff3da' : a);
    R(c, X + 1, Y - 1, 1, 4, k); R(c, X + 30, Y - 1, 1, 4, k); };
  stall(10, 7, '#e8503a', ['#ffc24a', '#e8693a', '#a6e07a', '#ffc24a']); stall(16, 7, '#4f9ae0', ['#b8b0a8', '#c8783a', '#86cdf3', '#b8b0a8']);
  stall(10, 10, '#3f9a5a', ['#f08ab4', '#fff3a1', '#f08ab4', '#e8693a']); stall(16, 10, '#c8783a', ['#7a5a4a', '#e8dcc8', '#7a5a4a', '#ffd25a']);
  // the old smelter: dark brick, a tall roof, two chimneys and a great iron door
  { const X = 16, Y = 13 * 16, w = 96;
    R(c, X, Y + 30, w, 82, k); brick(c, X + 1, Y + 31, w - 2, 80, '#7a3a2a', '#9a5a3a', '#5a2a20');
    R(c, X - 2, Y + 18, w + 4, 16, k); R(c, X - 1, Y + 19, w + 2, 13, '#4a4458'); R(c, X - 1, Y + 19, w + 2, 2, '#6a6478'); for (let x = 2; x < w; x += 6) R(c, X + x, Y + 22, 1, 10, '#3a3448');
    for (const ox of [10, 70]) { R(c, X + ox, Y - 8, 16, 30, k); brick(c, X + ox + 1, Y - 7, 14, 28, '#6a3024', '#8a4a32', '#4a2018'); R(c, X + ox - 1, Y - 10, 18, 4, k); R(c, X + ox, Y - 9, 16, 2, '#5a5468'); }
    for (const wx of [8, 26, 60, 78]) { R(c, X + wx, Y + 44, 10, 14, k); R(c, X + wx + 1, Y + 45, 8, 12, '#2a2238'); R(c, X + wx + 5, Y + 45, 1, 12, k); R(c, X + wx + 1, Y + 51, 8, 1, k); }
    R(c, X + 30, Y + 66, 36, 46, k); R(c, X + 31, Y + 68, 34, 44, '#4a4e5a'); R(c, X + 48, Y + 68, 1, 44, k);
    for (let y = Y + 72; y < Y + 110; y += 8) { R(c, X + 33, y, 13, 1, '#6a7080'); R(c, X + 50, y, 13, 1, '#6a7080'); }
    R(c, X + 44, Y + 88, 3, 3, '#c8a050'); R(c, X + 50, Y + 88, 3, 3, '#c8a050');
    R(c, X + 32, Y + 58, 32, 7, k); R(c, X + 33, Y + 59, 30, 5, '#c8a050'); for (let x = 36; x < 62; x += 4) R(c, X + x, Y + 61, 2, 1, '#5a3a20'); }
  // the station: cream stone, a copper roof and a clock
  { const X = 10 * 16, Y = 23 * 16, w = 128;
    R(c, X, Y + 14, w, 66, k); brick(c, X + 1, Y + 15, w - 2, 64, '#e8dcc0', '#f6ecd6', '#c8b896');
    R(c, X - 3, Y + 6, w + 6, 12, k); R(c, X - 2, Y + 7, w + 4, 9, '#3f8a72'); R(c, X - 2, Y + 7, w + 4, 2, '#7fd0b0');
    R(c, X + 48, Y - 6, 32, 16, k); R(c, X + 49, Y - 5, 30, 14, '#3f8a72'); disc(c, X + 64, Y + 4, 7, k); disc(c, X + 64, Y + 4, 6, '#fffaf0'); R(c, X + 64, Y, 1, 4, k); R(c, X + 64, Y + 4, 3, 1, k);
    for (const ax of [6, 26, 86, 106]) { R(c, X + ax, Y + 28, 16, 22, k); R(c, X + ax + 1, Y + 30, 14, 20, '#7fb6e0'); R(c, X + ax + 2, Y + 28, 12, 2, k); R(c, X + ax + 1, Y + 30, 14, 3, '#c8e6ff'); }
    R(c, X + 46, Y + 40, 36, 40, k); R(c, X + 47, Y + 42, 34, 38, '#7a4a2a'); R(c, X + 48, Y + 40, 32, 2, k); R(c, X + 63, Y + 42, 2, 38, k);
    R(c, X + 40, Y + 22, 48, 10, k); R(c, X + 41, Y + 23, 46, 8, '#c8783a'); for (let x = 45; x < 84; x += 5) R(c, X + x, Y + 26, 3, 2, '#fff3da'); }
  // rails along the front of the station, ending at a buffer
  { const Y = 28 * 16; for (let x = 16; x < 21 * 16; x += 5) R(c, x, Y + 4, 3, 9, '#7a5a3a'); R(c, 16, Y + 5, 21 * 16 - 16, 1, '#8a8296'); R(c, 16, Y + 11, 21 * 16 - 16, 1, '#8a8296'); R(c, 16, Y + 6, 21 * 16 - 16, 1, '#4a4458'); R(c, 16, Y + 12, 21 * 16 - 16, 1, '#4a4458');
    R(c, 14, Y + 2, 6, 13, k); R(c, 15, Y + 3, 4, 11, '#d8403a'); R(c, 15, Y + 6, 4, 2, '#fff3da'); }
  // crates by the warehouses
  for (const [tx, ty] of [[11, 19], [12, 19], [14, 20]]) { const X = tx * 16, Y = ty * 16; R(c, X + 1, Y + 1, 14, 14, k); R(c, X + 2, Y + 2, 12, 12, '#b8864e'); R(c, X + 2, Y + 2, 12, 2, '#d8a66a'); R(c, X + 2, Y + 7, 12, 1, '#7a5430'); R(c, X + 7, Y + 2, 1, 12, '#7a5430'); }
  // the hatch in the dock
  { const X = 16 * 16, Y = 30 * 16; R(c, X + 1, Y + 1, 14, 14, k); R(c, X + 2, Y + 2, 12, 12, '#5a5e6a'); for (let i = 4; i < 14; i += 3) R(c, X + 2, Y + i, 12, 1, '#3a3e4a'); R(c, X + 6, Y + 6, 4, 4, '#8a8e9a'); }
}
function drawCopperWest(c, cx, cy) {
  const t = G.time, k = '#2a1f2a';
  // boats bobbing on the canal
  const b = ph => Math.round(Math.sin(t * 1.6 + ph) * 1);
  boat(c, 8 * 16 - cx, 31 * 16 - cy + 4 + b(0), '#c8783a', '#f6f1e6');
  boat(c, 13 * 16 - cx, 32 * 16 - cy + 2 + b(1.7), '#3f7fd0', '#f6f1e6', '#f6efe0');
  // the clock's hands turn with the real time
  { const X = 12 * 16 + 32 - cx, Y = 16 + 12 - cy, d = new Date(), hA = ((d.getHours() % 12) + d.getMinutes() / 60) / 12 * Math.PI * 2 - Math.PI / 2, mA = d.getMinutes() / 60 * Math.PI * 2 - Math.PI / 2;
    for (let i = 1; i <= 4; i++) R(c, Math.round(X + Math.cos(hA) * i), Math.round(Y + Math.sin(hA) * i), 1, 1, k);
    for (let i = 1; i <= 6; i++) R(c, Math.round(X + Math.cos(mA) * i), Math.round(Y + Math.sin(mA) * i), 1, 1, '#8a3a2a'); }
  // the fountain sparkles
  for (let i = 0; i < 3; i++) { const u = (t * 0.9 + i / 3) % 1; R(c, Math.round(13 * 16 + 16 - cx + (i - 1) * 4 * u), Math.round(8 * 16 + 3 - cy - Math.sin(u * Math.PI) * 6), 1, 2, '#e8f6ff'); }
  // the smelter: a violet glow behind the windows, and smoke, while the Gloam are inside
  if (fl('ocher') && !fl('den')) {
    const X = 16 - cx, Y = 13 * 16 - cy, g = 0.45 + Math.sin(t * 3) * 0.15;
    c.fillStyle = `rgba(160,90,255,${g.toFixed(2)})`; for (const wx of [8, 26, 60, 78]) c.fillRect(X + wx + 1, Y + 45, 8, 12);
    for (let i = 0; i < 6; i++) { const u = (t * 0.25 + i / 6) % 1, ox = i % 2 ? 78 : 18; c.fillStyle = `rgba(120,100,140,${(0.5 * (1 - u)).toFixed(2)})`; c.fillRect(Math.round(X + ox + Math.sin(u * 6 + i) * 4 - u * 4), Math.round(Y - 12 - u * 26), 4 + Math.round(u * 4), 4 + Math.round(u * 3)); }
  }
}
function drawDen1(c, cx, cy) {
  const t = G.time, k = '#1a1424';
  for (const [x, y] of BELTS) {
    const d = beltAt(x, y), X = x * 16 - cx, Y = y * 16 - cy; if (X < -16 || Y < -16 || X > W || Y > H) continue;
    const div = y === 6 && x === 8;
    R(c, X, Y + 1, 16, 14, k); R(c, X, Y + 2, 16, 12, div ? '#6a4a2a' : '#3a3448');
    const horiz = d === 'left' || d === 'right', off = (t * 28) % 8; // left and up belts draw their chevrons mirrored, so one offset moves every belt its own way
    if (horiz) { R(c, X, Y + 2, 16, 1, '#8a8296'); R(c, X, Y + 13, 16, 1, '#8a8296'); } else { R(c, X + 1, Y, 1, 16, '#8a8296'); R(c, X + 14, Y, 1, 16, '#8a8296'); }
    // moving chevrons point the way the belt runs
    const col = div ? '#ffc24a' : '#c8783a';
    for (let i = -1; i < 2; i++) {
      const o = Math.round(i * 8 + off);
      if (o < -3 || o > 14) continue;
      if (d === 'right') { R(c, X + o, Y + 5, 2, 2, col); R(c, X + o + 2, Y + 7, 2, 2, col); R(c, X + o, Y + 9, 2, 2, col); }
      if (d === 'left') { R(c, X + 14 - o, Y + 5, 2, 2, col); R(c, X + 12 - o, Y + 7, 2, 2, col); R(c, X + 14 - o, Y + 9, 2, 2, col); }
      if (d === 'down') { R(c, X + 5, Y + o, 2, 2, col); R(c, X + 7, Y + o + 2, 2, 2, col); R(c, X + 9, Y + o, 2, 2, col); }
      if (d === 'up') { R(c, X + 5, Y + 14 - o, 2, 2, col); R(c, X + 7, Y + 12 - o, 2, 2, col); R(c, X + 9, Y + 14 - o, 2, 2, col); }
    }
  }
  // the two levers, red and blue
  for (const [x, y, f, col] of [[3, 11, 'dl_a', '#e8403a'], [9, 7, 'dl_b', '#4f9ae0']]) {
    const X = x * 16 - cx, Y = y * 16 - cy, on = fl(f);
    R(c, X + 3, Y + 1, 10, 10, k); R(c, X + 4, Y + 2, 8, 8, '#5a5e6a'); R(c, X + 7, Y + 4, 2, 2, k);
    if (on) { R(c, X + 7, Y + 5, 2, 7, k); R(c, X + 6, Y + 11, 4, 3, col); } else { R(c, X + 7, Y - 2, 2, 7, k); R(c, X + 6, Y - 4, 4, 3, col); }
    R(c, X + 11, Y + 3, 2, 2, on ? '#6aff8a' : '#7a2a2a');
  }
  // an iron door at the top of the hall
  { const X = 7 * 16 - cx, Y = 16 - cy; R(c, X + 1, Y - 6, 14, 22, k); R(c, X + 2, Y - 4, 12, 20, '#4a4e5a'); R(c, X + 2, Y - 4, 12, 2, '#6a7080'); R(c, X + 7, Y - 4, 1, 20, k); R(c, X + 3, Y + 4, 10, 1, '#6a7080'); }
}
function jarCol(i) { return ['#ffc24a', '#86cdf3', '#a6e07a', '#f08ab4', '#c8a0ff', '#ff8a5a', '#fff3a1'][i % 7]; }
function drawDen2(c, cx, cy) {
  const t = G.time, k = '#1a1424', rel = JARFX.t0 >= 0 ? Math.min(1, (G.time - JARFX.t0) / 3) : fl('den') ? 1 : 0;
  for (let y = 0; y < DEN2.length; y++) for (let x = 0; x < 14; x++) {
    if (DEN2[y][x] !== 'q') continue;
    const X = x * 16 - cx, Y = y * 16 - cy;
    R(c, X, Y - 6, 16, 22, k); R(c, X + 1, Y - 5, 14, 20, '#4a3a2a'); R(c, X + 1, Y + 3, 14, 2, '#7a5a3a'); R(c, X + 1, Y + 13, 14, 2, '#7a5a3a');
    for (let s = 0; s < 2; s++) for (let j = 0; j < 2; j++) {
      const jx = X + 2 + j * 7, jy = Y - 4 + s * 10, n = x * 7 + y * 3 + s * 2 + j, g = 0.7 + Math.sin(t * 2 + n) * 0.3;
      R(c, jx, jy, 6, 7, k); R(c, jx + 1, jy + 1, 4, 6, '#d8e6f0'); R(c, jx + 1, jy - 1, 4, 2, '#8a8296');
      if (rel < 1) { c.globalAlpha = (1 - rel) * g; R(c, jx + 1, jy + 2, 4, 5, jarCol(n)); R(c, jx + 2, jy + 2, 1, 2, '#ffffff'); c.globalAlpha = 1; }
    }
  }
  // stairs back up, and the back hatch in the floor
  { const X = 16 - cx, Y = 10 * 16 - cy; R(c, X, Y, 16, 16, k); for (let i = 0; i < 4; i++) R(c, X + 1, Y + 1 + i * 4, 14, 3, ['#6a6478', '#5a5468', '#4a4458', '#3a3448'][i]); }
  { const X = 10 * 16 - cx, Y = 11 * 16 - cy, open = fl('den'); R(c, X, Y, 32, 16, k); R(c, X + 1, Y + 1, 30, 14, open ? '#120c18' : '#5a5e6a'); if (!open) { for (let i = 3; i < 14; i += 3) R(c, X + 1, Y + i, 30, 1, '#3a3e4a'); R(c, X + 14, Y + 5, 4, 5, '#c8a050'); } else { R(c, X + 3, Y + 3, 26, 2, '#3a3448'); R(c, X + 13, Y + 6, 6, 8, '#2a2238'); } }
}
function drawJarMotes(c, cx, cy) {
  if (JARFX.t0 < 0) return;
  const a = G.time - JARFX.t0; if (a > 5) { JARFX.t0 = -1; return; }
  for (let i = 0; i < 70; i++) {
    const rx = [1, 2, 3, 10, 11, 12][i % 6], ry = [3, 5, 7][Math.floor(i / 6) % 3], st = (i % 9) * 0.22, u = (a - st) / 2.6;
    if (u < 0 || u > 1) continue;
    const x = rx * 16 + 8 + Math.sin(u * 7 + i) * (10 + u * 20) - cx, y = ry * 16 - u * (ry * 16 + 40) - cy;
    star4(c, x, y, u < 0.8 ? 1 : 0, jarCol(i));
  }
  if (a < 1.2) { c.fillStyle = `rgba(255,250,220,${(0.5 * (1 - a / 1.2)).toFixed(2)})`; c.fillRect(0, 0, W, H); }
}
