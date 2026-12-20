'use strict';
/* Outdoor rows use run-length tokens: char + count ("T9 =2 T9").
   Outdoor legend: . grass , grass tufts " tall grass = path T tree * flowers ~ water # fence o rock _ ledge S sign B building G gate : sand
   Indoor legend:  W wall top V wall k shelf w window h hearth n banner L lantern shelf g goods . floor x stone r rug t table C counter b/d bed p plant m exit mat 1/2/3 starter lanterns X pillar q boulder */
const rle = rows => rows.map(r => r.split(' ').map(t => t[0].repeat(+(t.slice(1) || 1))).join(''));
const RIVAL_OF = { emberkit: 'puddlop', puddlop: 'sprigling', sprigling: 'emberkit' };

const MAPS = {
  hollow: {
    name: 'Hollowbrook', music: 'town', border: 'T', bg: 'field',
    rows: rle(['T9 =2 T9', 'T9 =2 T9', 'T2 *1 .1 ,1 .4 =2 .2 ,1 .2 *1 .1 T2', 'T2 .6 S1 =2 .7 T2', 'T2 .1 B5 .1 =2 .1 B5 .1 T2', 'T2 .1 B5 .1 =2 .1 B5 .1 T2', 'T2 .1 B5 .1 =2 .1 B5 .1 T2', 'T2 .1 B5 .1 =2 .1 B5 .1 T2',
      'T2 *1 .2 =10 *1 .2 T2', 'T2 .1 ,1 .5 =2 .7 T2', 'T2 ~4 *1 .2 =2 B7 T2', 'T2 ~4 .3 =2 B7 T2', 'T2 ~4 .1 *1 .1 =2 B7 T2', 'T2 *1 ~2 *1 .3 =2 B7 T2', 'T2 .2 ,1 .4 =2 B7 T2', 'T2 .1 *1 .5 =7 S1 .1 T2', 'T2 ,1 .4 *1 .7 ,1 .2 T2', 'T20']),
    buildings: [
      { x: 3, y: 4, w: 5, h: 4, kind: 'house', roof: '#d4574a', door: [5, 7], to: ['home', 4, 7] },
      { x: 12, y: 4, w: 5, h: 4, kind: 'house', roof: '#4f7fc9', door: [14, 7], locked: "The door is locked. A note says: 'Out foraging for berries! Back by supper.'" },
      { x: 11, y: 10, w: 7, h: 5, kind: 'lodge', roof: '#4f9a5a', door: [14, 14], to: ['lodge', 5, 8] }],
    warps: [{ x: 9, y: 0, to: 'route1', tx: 9, ty: 28, dir: 'up' }, { x: 10, y: 0, to: 'route1', tx: 10, ty: 28, dir: 'up' }],
    signs: { '8,3': 'HOLLOWBROOK|A quiet village where every journey begins by lantern light.', '16,15': "WARDEN IVY'S LODGE|Wildling research and care. Visitors welcome!" },
    triggers: [{ x: 9, y: 2, run: () => blockNorth() }, { x: 10, y: 2, run: () => blockNorth() }],
    npcs: [
      { id: 'tobin', look: 'kid', x: 11, y: 2, dir: 'left', talk: async () => { if (!fl('starter')) await say("TOBIN: The Mossy Trail is just north. It's full of tall grass and wild wildlings!"); else await say("TOBIN: Whoa, you got a partner! Show Keeper Bram in Fernwick what you two can do!"); } },
      { id: 'fisher', look: 'man', x: 7, y: 11, dir: 'left', talk: async () => say("The pond is so calm today. Sometimes a Puddlop pokes its head out to say hello.") },
      { id: 'rose', look: 'girl', x: 15, y: 2, dir: 'down', wander: true, talk: async () => say("Breezles nap in my garden every morning. They love the warm fence posts!") }]
  },
  home: {
    name: 'Home', indoor: true, wall: 'paper', music: 'town',
    rows: ['WWWWWWWWWW', 'VkkVwVVhVV', '..........', '.b...tt...', '.d...tt..p', '...rrrr...', '...rrrr...', '....m.....'],
    exit: { to: 'hollow', x: 5, y: 8, dir: 'down' },
    use: { '9,1': () => lookMirror() }, draw: (c, cx, cy) => drawMirror(c, cx, cy),
    signs: { '1,1': "A shelf of field guides. 'Caring for Your First Wildling' looks well read.", '2,1': "A shelf of field guides. 'Caring for Your First Wildling' looks well read.", '7,1': 'The hearth crackles warmly.', '4,1': 'Morning sun pours in. The Mossy Trail sparkles with dew.' },
    npcs: [{ id: 'mom', look: 'mom', x: 7, y: 3, dir: 'left', talk: async () => {
      if (!fl('starter')) return say("MOM: Morning, {P}! Warden Ivy stopped by. She's waiting at her lodge, south-east of here.|Don't keep her waiting!");
      await say("MOM: There's my tamer! You both look worn out. Sit down, I'll make you a snack."); await healAll(); S.heal = { map: 'home', x: 6, y: 3, dir: 'left' };
      await say("Your wildlings are bursting with energy again!|MOM: Remember to visit the inn in Fernwick when you're far from home.");
    } }]
  },
  lodge: {
    name: "Ivy's Lodge", indoor: true, wall: 'log', music: 'town', bg: 'hall',
    rows: ['WWWWWWWWWWWW', 'VkkkVwwVkkkV', 'p..........p', '.....123....', '............', '.tt......tt.', '.tt..rr..tt.', '.....rr.....', '.....mm.....'],
    exit: { to: 'hollow', x: 14, y: 15, dir: 'down' },
    signs: { '1,1': 'Field notes: EMBER beats LEAF, LEAF beats TIDE, and TIDE beats EMBER.', '2,1': 'Field notes: STONE shrugs off EMBER and SPARK, but cracks against TIDE and LEAF.', '3,1': 'Field notes: GUST wildlings dart over LEAF wildlings. SPARK shocks TIDE and GUST.', '8,1': 'A thick book: "Lantern Light and the Bond Between Tamers and Wildlings."', '9,1': 'A thick book: "Lantern Light and the Bond Between Tamers and Wildlings."', '10,1': 'A thick book: "Lantern Light and the Bond Between Tamers and Wildlings."' },
    use: { '5,3': () => pickStarter('emberkit'), '6,3': () => pickStarter('puddlop'), '7,3': () => pickStarter('sprigling') },
    triggers: [{ x: 5, y: 7, run: () => rivalOne() }, { x: 6, y: 7, run: () => rivalOne() }],
    npcs: [
      { id: 'ivy', look: 'ivy', x: 6, y: 2, dir: 'down', talk: () => talkIvy() },
      { id: 'juno', look: 'juno', x: 3, y: 4, dir: 'up', cond: () => !fl('rival1'), talk: async () => { if (!fl('starter')) await say("JUNO: Morning, {P}! I've been here since sunrise.|Go on, you pick first. I already know which one I want!"); else await say("JUNO: Heh. My partner and I are ready whenever you are!"); } },
      { id: 'aide', look: 'elder', x: 10, y: 7, dir: 'left', talk: async () => say("AIDE: Wildlings feel safe in lantern light. That's why every tamer carries a few.") }]
  },
  route1: {
    name: 'Mossy Trail', music: 'route', border: 'T', bg: 'field', rate: 0.12,
    enc: [['nibbit', 36, 2, 4], ['breezle', 30, 2, 4], ['pebblin', 20, 3, 5], ['mossnail', 14, 3, 5]],
    rows: rle(['T9 =2 T9', 'T9 =2 T9', 'T2 "3 .4 =2 .6 ,1 T2', 'T2 "4 .1 T1 .1 =2 .1 "6 T2', 'T2 "4 .1 T1 .1 =2 .1 "6 T2', 'T2 .5 T1 .1 =2 .1 "6 T2', 'T2 S1 .6 =2 .7 T2', 'T6 .3 =2 .3 T6', 'T6 .3 =2 .3 T6', 'T2 .2 *1 .4 =2 .4 *1 .2 T2',
      'T2 "6 .1 =2 .1 "6 T2', 'T2 "6 .1 =2 .1 "6 T2', 'T2 "6 .1 =2 .1 "6 T2', 'T2 .7 =2 .7 T2', 'T2 _6 .1 =2 .1 _6 T2', 'T2 .7 =2 .7 T2', 'T4 .1 o1 .3 =2 .3 o1 .1 T4', 'T2 "3 .4 =2 .4 T5', 'T2 "4 .1 T1 .1 =2 .1 T1 .1 "4 T2', 'T2 "4 .1 T1 .1 =2 .1 T1 .1 "4 T2',
      'T2 .5 T1 .1 =2 .1 T1 .5 T2', 'T2 .2 *1 .4 =2 .4 *1 .2 T2', 'T7 .2 =2 .2 T7', 'T2 "5 .2 =2 .2 ,1 "4 T2', 'T2 "5 .2 =2 .3 "4 T2', 'T2 "5 .2 =2 .3 "4 T2', 'T2 .7 =2 .7 T2', 'T2 .1 *1 .5 =2 .5 *1 .1 T2', 'T9 =2 T9', 'T9 =2 T9']),
    warps: [{ x: 9, y: 0, to: 'fernwick', tx: 11, ty: 18, dir: 'up' }, { x: 10, y: 0, to: 'fernwick', tx: 12, ty: 18, dir: 'up' }, { x: 9, y: 29, to: 'hollow', tx: 9, ty: 1, dir: 'down' }, { x: 10, y: 29, to: 'hollow', tx: 10, ty: 1, dir: 'down' }],
    signs: { '2,6': 'MOSSY TRAIL|North: Fernwick Town|South: Hollowbrook' },
    items: [{ x: 4, y: 16, item: 'tonic', n: 2, flag: 'i_r1a' }, { x: 17, y: 2, item: 'lantern', n: 3, flag: 'i_r1b' }],
    triggers: [{ x: 9, y: 8, run: () => rivalTwo() }, { x: 10, y: 8, run: () => rivalTwo() }],
    npcs: [
      { id: 'pip', look: 'kid', x: 8, y: 19, dir: 'right', tamer: { name: 'Youngster Pip', team: [['nibbit', 3], ['breezle', 4]], sight: 3, flag: 't_pip', intro: "PIP: Hey! You've got a wildling too? Let's battle!", lose: "PIP: Aww, my Nibbit tried its best...", after: "PIP: I'm gonna catch a whole team of Nibbits. Just you watch!" } },
      { id: 'rosa', look: 'lass', x: 11, y: 11, dir: 'left', tamer: { name: 'Lass Rosa', team: [['pebblin', 5]], sight: 3, flag: 't_rosa', intro: "ROSA: My Pebblin may be small, but it's tough as a cobblestone!", lose: "ROSA: Oh! You cracked its shell... figuratively!", after: "ROSA: Stone types hate TIDE and LEAF moves. Remember that for Fernwick's trial!" } },
      { id: 'dale', look: 'hiker', x: 8, y: 4, dir: 'right', tamer: { name: 'Hiker Dale', team: [['breezle', 5], ['nibbit', 6]], sight: 2, flag: 't_dale', intro: "DALE: Ho there! Nothing warms up the legs like a good battle!", lose: "DALE: Ha! You've got a strong stride, kid.", after: "DALE: Fernwick's just ahead. Rest at the inn before you try the trial." } },
      { id: 'juno', look: 'juno', x: 11, y: 6, dir: 'down', cond: () => fl('rival1') && !fl('rival2'), talk: () => rivalTwo(true) },
      { id: 'walker', look: 'man', x: 12, y: 26, dir: 'down', wander: true, talk: async () => say("Wild wildlings hide in tall grass. Weaken one, then toss a Lantern!") }]
  },
  fernwick: {
    name: 'Fernwick', music: 'town', border: 'T', bg: 'field',
    rows: rle(['T2 ^9 G2 ^9 T2', 'T9 .2 =2 .2 T9', 'T2 *1 ,1 .7 =2 .7 ,1 *1 T2', 'T2 .1 B6 .2 =2 .2 B5 .2 T2', 'T2 .1 B6 .2 =2 .2 B5 .2 T2', 'T2 .1 B6 .2 =2 .2 B5 .2 T2', 'T2 .1 B6 .2 =2 .2 B5 .2 T2', 'T2 .2 =16 .2 T2', 'T2 .1 *1 .5 ,1 .1 =2 .5 *1 .3 T2', 'T2 .9 =13',
      'T2 .1 B8 =13', 'T2 .1 B8 =2 .2 B5 .2 T2', 'T2 .1 B8 =2 .2 B5 .2 T2', 'T2 .1 B8 =2 .2 B5 .2 T2', 'T2 .1 B8 =2 .2 B5 .2 T2', 'T2 .3 S1 =12 .4 T2', 'T2 .1 *1 .2 ~4 .1 =2 .2 *1 .3 *1 .2 T2', 'T2 .4 ~4 .1 =2 S1 .6 ,1 .1 T2', 'T2 *1 .8 =2 .8 *1 T2', 'T11 =2 T11']),
    buildings: [
      { x: 3, y: 3, w: 6, h: 4, kind: 'inn', roof: '#e07a3a', door: [5, 6], to: ['inn', 5, 7] },
      { x: 15, y: 3, w: 5, h: 4, kind: 'shop', roof: '#4a86d0', door: [17, 6], to: ['shop', 4, 7] },
      { x: 3, y: 10, w: 8, h: 5, kind: 'hall', roof: '#6f5a92', door: [6, 14], to: ['hall', 5, 12] },
      { x: 15, y: 11, w: 5, h: 4, kind: 'boutique', roof: '#c95a7a', aw: '#4fae46', tees: ['#4fae46', '#e0483e', '#d8a02a'], door: [17, 14], to: ['fern_threads', 4, 7] }],
    warps: [{ x: 11, y: 19, to: 'route1', tx: 9, ty: 1, dir: 'down' }, { x: 12, y: 19, to: 'route1', tx: 10, ty: 1, dir: 'down' }, { x: 23, y: 9, to: 'whisper', tx: 1, ty: 9, dir: 'right' }, { x: 23, y: 10, to: 'whisper', tx: 1, ty: 10, dir: 'right' },
      { x: 11, y: 0, to: 'quarry', tx: 9, ty: 26, dir: 'up' }, { x: 12, y: 0, to: 'quarry', tx: 10, ty: 26, dir: 'up' }],
    pass: (x, y) => y === 0 && fl('bram'),
    signs: { '5,15': 'FERNWICK TRIAL HALL|Keeper: Bram|"Steady as the mountains."', '13,17': 'FERNWICK|The crossroads town. North: Quarry Pass. East: Whisperwood. South: Mossy Trail.' },
    use: { '11,0': () => gateTalk(), '12,0': () => gateTalk() },
    npcs: [
      { id: 'guard', look: 'guard', x: 13, y: 1, dir: 'down', talk: () => gateTalk() },
      { id: 'lily', look: 'girl', x: 19, y: 8, dir: 'left', wander: true, talk: async () => say("The shop sells Lanterns and Berry Tonics. Stock up before the trial!") },
      { id: 'kit', look: 'kid2', x: 14, y: 16, dir: 'left', talk: async () => say("Keeper Bram's wildlings are tough as rocks. Literally!|I heard TIDE and LEAF moves crack stone in no time.") },
      { id: 'elder', look: 'elder', x: 5, y: 17, dir: 'right', talk: async () => say("Whisperwood lies east of town. Glimmoths dance there at dusk, and Coalbugs warm the old stumps.") }]
  },
  inn: {
    name: 'Hearth Inn', indoor: true, wall: 'inn', music: 'town',
    rows: ['WWWWWWWWWWWW', 'VwVVhVVkkVLV', '............', '..CCCC....p.', '............', '.tt.....tt..', '.tt..rr.tt..', '.....mm.....'],
    exit: { to: 'fernwick', x: 5, y: 7, dir: 'down' },
    signs: { '4,1': 'A great stone hearth. Its warmth seeps right into your bones.', '7,1': 'Guest book: "Lost to Bram again. His Granitusk shrugged off my Cinder!"', '8,1': 'Guest book: "Lost to Bram again. His Granitusk shrugged off my Cinder!"' },
    use: { '10,1': () => storage() },
    npcs: [
      { id: 'keeper', look: 'inn', x: 4, y: 2, dir: 'down', talk: () => innHeal() },
      { id: 'patron', look: 'man', x: 3, y: 6, dir: 'left', talk: async () => say("Wildlings you catch past a full team go to the Lantern Shelf over there. You can swap them anytime!") },
      { id: 'traveler', look: 'lass', x: 7, y: 4, dir: 'down', wander: true, talk: async () => say("When a wildling gets strong enough, it can change form. They call it evolving!") }]
  },
  shop: {
    name: 'Fernwick Shop', indoor: true, wall: 'paper', music: 'town',
    rows: ['WWWWWWWWWW', 'VgggVwVggV', '..........', '.CCC......', '..........', '.....gg.p.', '..........', '....m.....'],
    exit: { to: 'fernwick', x: 17, y: 7, dir: 'down' },
    signs: { '1,1': 'Shelves of neatly stacked Lanterns.', '2,1': 'Jars of Berry Tonic glow pink.', '3,1': 'Bundles of dried Spirit Leaves.', '7,1': 'Lantern wicks, oil and spare glass.', '8,1': 'Lantern wicks, oil and spare glass.', '5,5': 'A display of colorful lantern shades.', '6,5': 'A display of colorful lantern shades.' },
    npcs: [
      { id: 'clerk', look: 'clerk', x: 2, y: 2, dir: 'down', talk: () => shop() },
      { id: 'cust', look: 'elder', x: 7, y: 3, dir: 'left', wander: true, talk: async () => say("Sun Lanterns burn so brightly! The clerk only sells them to crest holders, though.") }]
  },
  hall: {
    name: 'Trial Hall', indoor: true, wall: 'stone', music: 'town', bg: 'hall', floor: 'x',
    rows: ['WWWWWWWWWWWW', 'VnVVVVVVVVnV', 'xxxxxxxxxxxx', 'xXxxxxxxxxXx', 'xxxxxxxxxxxx', 'xxqxxxxxxqxx', 'xxxxxxxxxxxx', 'xXxxxxxxxxXx', 'xxxxxxxxxxxx', 'xxqxxxxxxqxx', 'xxxxxxxxxxxx', 'xXxxxxxxxxXx', 'xxxxxmmxxxxx'],
    exit: { to: 'fernwick', x: 6, y: 15, dir: 'down' },
    npcs: [
      { id: 'moss', look: 'moss', x: 4, y: 7, dir: 'right', tamer: { name: 'Apprentice Moss', team: [['nibbit', 8], ['pebblin', 9]], sight: 2, flag: 't_moss', intro: "MOSS: To face the Keeper, you'll have to get past me first!", lose: "MOSS: You crumbled my defenses...", after: "MOSS: Keeper Bram's Granitusk is the toughest wildling in Fernwick. Good luck!" } },
      { id: 'bram', look: 'bram', x: 5, y: 2, dir: 'down', talk: () => talkBram() }]
  },
  whisper: {
    name: 'Whisperwood', music: 'forest', border: 'T', bg: 'forest', rate: 0.12,
    enc: [['glimmoth', 24, 7, 10], ['coalbug', 24, 7, 10], ['gloop', 22, 7, 10], ['breezle', 15, 8, 10], ['mossnail', 15, 8, 10]],
    // the Ridgeway river comes down out of the woods and feeds the pond
    rows: rle(['T12 ~3 T11', 'T12 ~3 T11', 'T2 "6 T2 .2 ~3 .4 "5 T2', 'T2 "6 T2 .2 ~4 .3 "5 T2', 'T2 "4 .2 T2 .2 ~4 .3 "5 T2', 'T2 .6 T1 .2 *1 ~4 *1 .1 T1 "5 T2', 'T2 .2 T2 .2 T1 .3 ~4 .2 T2 .4 T2', 'T2 .2 T2 .4 "6 .2 T2 .4 T2', 'T2 .6 T2 "6 .8 T2', '=2 .6 T2 "6 .1 T4 .3 T2',
      '=2 .1 T1 "3 .4 "6 .2 T3 .2 T2', 'T2 .1 T1 "3 .4 T4 .7 S1 .1 T2', 'T4 "4 .1 T1 .1 T4 .1 "6 .1 T3', 'T4 "4 .3 T4 .1 "6 .1 T3', 'T2 .5 T2 .7 "6 T4', 'T2 .1 *1 .3 T2 .2 T3 .6 *1 .2 T3', 'T2 "5 .1 T1 .2 T3 .1 "7 .1 T3', 'T2 "5 .5 ,1 .2 "7 .1 T3', 'T26', 'T26']),
    warps: [{ x: 0, y: 9, to: 'fernwick', tx: 22, ty: 9, dir: 'left' }, { x: 0, y: 10, to: 'fernwick', tx: 22, ty: 10, dir: 'left' }],
    signs: { '22,11': 'DEEP WHISPERWOOD|The trail ahead is swallowed by thick, glowing vines. Not even lantern light gets through.' },
    items: [{ x: 23, y: 8, item: 'leaf', n: 1, flag: 'i_w1' }, { x: 7, y: 17, item: 'bigtonic', n: 1, flag: 'i_w2' }, { x: 2, y: 5, item: 'sunlantern', n: 2, flag: 'i_w3' }, { x: 11, y: 2, item: 'spring', n: 1, flag: 'i_w4' }],
    npcs: [
      { id: 'lena', look: 'lass', x: 9, y: 5, dir: 'down', tamer: { name: 'Lass Lena', team: [['glimmoth', 9], ['breezle', 10]], sight: 3, flag: 't_lena', intro: "LENA: The glimmoths and I were dancing! Want to join in?", lose: "LENA: You've got a lovely rhythm in battle!", after: "LENA: At night the whole forest glows. It's magical." } },
      { id: 'otto', look: 'bug', x: 15, y: 11, dir: 'right', tamer: { name: 'Bug Fan Otto', team: [['coalbug', 10], ['antlet', 10], ['glimmoth', 10]], sight: 4, flag: 't_otto', intro: "OTTO: Shh! You'll scare the Coalbugs! ...Fine, let's battle!", lose: "OTTO: My bugs are sizzled out.", after: "OTTO: Coalbugs love warm stumps. Look for them near the old trees." } },
      { id: 'gus', look: 'hiker', x: 14, y: 14, dir: 'left', tamer: { name: 'Hiker Gus', team: [['pebblin', 10], ['gloop', 11]], sight: 4, flag: 't_gus', intro: "GUS: These woods are a maze! Let's battle while I figure out where I am.", lose: "GUS: Lost the battle AND my way...", after: "GUS: The pond up north is full of Gloops. Bring LEAF or SPARK moves!" } }]
  }
};

/* ================= story scripts ================= */
async function blockNorth() {
  if (fl('starter')) return;
  const t = npc('tobin'); await emote(t, '!'); faceTo(t, World.p);
  await say("TOBIN: Hey, wait up! You can't go into the tall grass without a partner!|Wild wildlings will jump right out at you. Go see Warden Ivy first. Her lodge is south-east!");
  World.p.dir = 'down'; await walk(World.p, 'down', 1);
}
async function talkIvy() {
  if (!fl('ivy')) {
    await say("IVY: Ah, {P}! Right on time. Juno got here at sunrise, of course.");
    await say("IVY: Every young tamer in Hollowbrook starts the same way: with a partner.|On the table are three lanterns. Each one holds a young wildling hoping to find a friend.");
    await say("IVY: Look them over and choose the one that feels right. Go on!");
    setf('ivy'); return;
  }
  if (!fl('starter')) return say("IVY: Take your time. A partner is for life, after all.");
  if (!fl('rival1')) return say("IVY: Juno looks eager to test that new partner of yours.");
  if (fl('ch2') && !fl('ch3')) {
    await say("IVY: {P}! Juno told me everything. The Gloam, Vesper, the Great Lantern...|I'm so proud of you. Let me look after your team.");
    await healAll();
    return say("IVY: Here's something strange. When the Great Lantern blazed back to life, the glowing vines in Deep Whisperwood withered away.|No one has walked that trail in a hundred years. Beyond it lies Duskhollow, the town where the sun never fully rises.|If the Gloam needed somewhere to hide, that's where I'd look.");
  }
  await say(fl('nerys') ? "IVY: More crests already? Bram, Nerys... you're making Hollowbrook proud. Let me look after your team." : fl('bram') ? "IVY: The Moss Crest! I knew you two had it in you. Let me look after your team." : "IVY: How's the journey? Let me give your team a quick check-up.");
  await healAll();
  if (fl('bram')) await say("IVY: All better! I've heard lamps are going dark up north. Keep your lanterns close, {P}.");
  else await say("IVY: All better! Fernwick is north along the Mossy Trail. Keeper Bram awaits.");
}
async function pickStarter(sp) {
  if (!fl('ivy')) return say('Three lanterns glow softly on the table. Better talk to Warden Ivy first.');
  if (fl('starter')) return say(sp === S.starter || sp === RIVAL_OF[S.starter] ? 'This lantern is empty now, but it still feels warm.' : 'This lantern glows quietly. Ivy will find it a partner someday.');
  const s = SPECIES[sp], pv = push(new Preview(sp));
  const r = await ask(`It's ${s.n}, the ${typeLabel(sp)} type! Choose ${s.n}?`, ['YES', 'NO']);
  pop(pv);
  if (r !== 0) return;
  const m = mkMon(sp, 5); S.starter = sp; setf('starter'); seen(sp); caught(sp); S.party.push(m);
  Snd.jingle('item'); await say(`{P} received ${s.n}!|${s.n} hops out of the lantern and looks up at you happily.`);
  await nickname(m);
  const rv = RIVAL_OF[sp], j = npc('juno'), lx = { emberkit: 5, puddlop: 6, sprigling: 7 }[rv];
  await walkTo(j, lx, 4); j.dir = 'up'; await wait(250);
  await say(`JUNO: Then I'll take this one! Come on out, ${SPECIES[rv].n}!`);
  Snd.jingle('item'); await say(`Juno received ${SPECIES[rv].n}!`);
  faceTo(j, World.p); await say("JUNO: Heh, our partners look ready to go. This is gonna be fun!");
}
async function rivalOne() {
  if (!fl('starter') || fl('rival1')) return;
  const j = npc('juno'); await emote(j, '!');
  await say("JUNO: Wait up, {P}! We both have partners now... so let's battle!");
  await approach(j);
  const r = await fight({ trainer: { name: 'Juno', look: 'juno', team: [[RIVAL_OF[S.starter], 5]], lose: "JUNO: Whoa! Your partner's really something!", win: 'JUNO: Yes! I won! ...Don\'t worry, we\'ll have a rematch.' }, canLose: true, bg: 'hall', reward: 60 });
  if (r === 'lose') await say("JUNO: Ha! I knew we'd win! But that was close...");
  const iv = npc('ivy');
  faceTo(World.p, iv);
  await say("IVY: What a battle! You two are already bonding. Here, let me patch your partners up.");
  await healAll();
  await say("IVY: Before you head out, take these.");
  await give('lantern', 5); setf('journal'); Snd.jingle('item'); await say("{P} received the FIELD JOURNAL!");
  await say("IVY: The Field Journal records every wildling you meet.|When a wild wildling is weakened, toss a Lantern. If it feels safe in the light, it'll join you!");
  await say("IVY: Head north along the Mossy Trail to Fernwick. Keeper Bram runs the trial hall there.|Earn his crest and you'll be a true tamer!");
  faceTo(j, World.p); await say("JUNO: See you on the trail, {P}! Next time, I'm winning!");
  await walkTo(j, j.x, 7); await walkTo(j, 6, 7); await walkTo(j, 6, 8); hide('juno'); Snd.sfx('door');
  setf('rival1'); saveGame();
}
async function rivalTwo(talked) {
  if (!fl('rival1') || fl('rival2')) return;
  const j = npc('juno'); if (!j) return;
  if (!talked) { await emote(j, '!'); await approach(j); } else faceTo(j, World.p);
  await say("JUNO: {P}! I've been training nonstop on this trail. Let's see who's stronger now!");
  const r = await fight({ trainer: { name: 'Juno', look: 'juno', team: [['breezle', 6], [RIVAL_OF[S.starter], 8]], lose: "JUNO: Argh! You're getting really strong, {P}!" }, bg: 'field', reward: 300 });
  if (r !== 'win') return;
  await say("JUNO: I'm heading to Fernwick to train before the trial. Don't fall behind!");
  setf('rival2'); await walkTo(j, j.x, 3); hide('juno');
}
async function talkBram() {
  const b = npc('bram');
  if (fl('bram')) return say("BRAM: The rockslide on the north road is cleared. Head through the north gate to Quarry Pass.|Keeper Nerys runs the trial in Rillmouth, the harbor town past the quarry. Her TIDE wildlings won't go easy on you!");
  await say("BRAM: So you're Ivy's newest tamer. Welcome to the Fernwick Trial Hall!|My wildlings are as steady as the mountains. Show me your resolve!");
  const r = await fight({ trainer: { name: 'Keeper Bram', look: 'bram', team: [['pebblin', 10], ['granitusk', 12]], lose: 'BRAM: Ha! Solid as bedrock, you are.' }, bg: 'hall', music: 'boss', reward: 900 });
  if (r !== 'win') return;
  await say("BRAM: You earned this, tamer. Take it with pride.");
  setf('bram'); Snd.jingle('crest'); await say('{P} received the MOSS CREST!');
  await say("BRAM: With that crest, the Fernwick shop will sell you Sun Lanterns.|And good news: the crews just cleared the rockslide. The north road is open!|Head through the north gate to Quarry Pass. Your real journey starts now.");
  saveGame();
  await scene(Banner, { ch: 1, crest: 'bram', text: "You earned the Moss Crest! Fernwick's north gate is open. Chapter 2 awaits!" });
}
async function gateTalk() {
  const g = npc('guard'); if (g) faceTo(g, World.p);
  if (!fl('bram')) return say("GUARD: Sorry, the north road is closed. A rockslide buried the trail last week.|Crews are clearing it now. Come back later!");
  await say("GUARD: Is that the Moss Crest? Impressive!|The rockslide's cleared, so the road north through Quarry Pass is open. Rillmouth is on the other side.|Strange, though... the lamps up the pass went dark last night. Watch yourself.");
}
async function innHeal() {
  const r = await ask("KEEPER: Welcome to the Hearth Inn! Shall your wildlings rest by the fire?", ['YES', 'NO']);
  if (r !== 0) return say("KEEPER: Come back anytime!");
  await fade(1, 250); await healAll(true); await fade(0, 250);
  S.heal = { map: World.mid, x: 4, y: 4, dir: 'up' };
  await say("KEEPER: There you go! Your wildlings are well rested. Safe travels!");
}
