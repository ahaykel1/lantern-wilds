/* ================= Hourwell, long ago ================= */
// Walk out of the Hourglass Ruins while you're in the past, and you step into Hourwell as it was when the ruins were new:
// a green oasis town where the Great Sundial is still being built. A few things you do here leave marks in the present.

IT.hourlantern = { n: 'Hour Lantern', price: 0, d: 'Made by the first dialmaker of Hourwell. Its flame grows brighter every turn a battle goes on.', use: 'catch', bonus: 1, hour: true };
ITEM_ORDER.splice(ITEM_ORDER.indexOf('cometlantern') + 1, 0, 'hourlantern');

/* ---------- art: the half-built hall, the market tents, and the unfinished sundial ---------- */
function paintSite(c) {
  const X = 32, Y = 48, k = '#2a1f2a';
  // a half-built wall of fresh sandstone blocks, with wooden scaffolding
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7 - (r > 1 ? r - 1 : 0); i++) { const bx = X + 4 + i * 14 + (r % 2) * 6, by = Y + 58 - r * 10; R(c, bx, by, 14, 10, k); R(c, bx + 1, by + 1, 12, 8, r % 2 ? '#e8c48a' : '#f0d09a'); R(c, bx + 1, by + 1, 12, 1, '#fff0c8'); }
  for (const sx of [X + 6, X + 50, X + 94]) { R(c, sx, Y + 10, 3, 60, k); R(c, sx + 1, Y + 11, 1, 58, '#a8743f'); }
  for (const sy of [Y + 14, Y + 34]) { R(c, X + 4, sy, 96, 4, k); R(c, X + 5, sy + 1, 94, 2, '#c9915a'); }
  // a pulley and a block waiting to be raised
  R(c, X + 70, Y + 4, 2, 10, k); R(c, X + 66, Y + 2, 10, 3, k); R(c, X + 70, Y + 14, 1, 14, '#e8dcc8'); R(c, X + 64, Y + 28, 14, 10, k); R(c, X + 65, Y + 29, 12, 8, '#e8c48a');
  // a blueprint table
  R(c, X + 12, Y + 66, 22, 10, k); R(c, X + 13, Y + 67, 20, 6, '#a8743f'); R(c, X + 15, Y + 66, 16, 5, '#e8f0ff'); R(c, X + 17, Y + 67, 6, 1, '#4a6ab0'); R(c, X + 17, Y + 69, 10, 1, '#4a6ab0');
}
function tent(c, X, Y, w, h, col) {
  const k = '#2a1f2a';
  R(c, X, Y + 6, w, h - 6, k); R(c, X + 1, Y + 7, w - 2, h - 8, '#f2e6cc');
  for (let i = 0; i < w - 2; i += 8) R(c, X + 1 + i, Y + 7, 4, h - 8, col);
  R(c, X - 2, Y, w + 4, 8, k); for (let i = 0; i < w + 2; i += 6) R(c, X - 1 + i, Y + 1, 3, 6, col); R(c, X - 1, Y + 1, w + 2, 1, '#fff6e2');
  R(c, X + w / 2 - 6, Y + h - 14, 12, 13, '#3a2a2a'); R(c, X + w / 2 - 5, Y + h - 13, 10, 12, '#5a3a2a');
}
function paintDialThen(c) {
  const [cx, cy] = DIAL, k = '#2a1f2a';
  disc(c, cx, cy + 2, 23, 'rgba(60,30,10,.22)');
  disc(c, cx, cy, 22, k); disc(c, cx, cy, 21, '#c8a06a'); disc(c, cx, cy, 19, '#e8cc98');
  // only noon is marked so far, in fresh paint
  R(c, cx - 1, cy - 16, 3, 3, '#5a3a6a'); R(c, cx - 4, cy - 19, 9, 1, '#5a3a6a');
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 - Math.PI / 2; R(c, Math.round(cx + Math.cos(a) * 14), Math.round(cy + Math.sin(a) * 14), 1, 1, '#b8946a'); }
  // a rope and pegs where the gnomon will stand, and a bucket of paint
  R(c, cx - 1, cy - 1, 3, 3, '#8a6438'); R(c, cx, cy - 12, 1, 12, '#e8dcc8');
  R(c, cx + 14, cy + 10, 6, 6, k); R(c, cx + 15, cy + 11, 4, 4, '#8a8a9a'); R(c, cx + 15, cy + 11, 4, 1, '#5a3a6a');
}

/* ---------- the map ---------- */
MAPS.hour_then = {
  name: 'Hourwell: Long Ago', music: 'ruins', border: 'T', bg: 'ruins', tint: 'rgba(255,200,90,.10)',
  rows: paint(24, 20, '.', [
    ['T', 0, 0, 2, 20], ['T', 22, 0, 2, 20], ['T', 0, 18, 24, 2],
    ['^', 2, 0, 20, 2], ['W', 8, 0, 8, 3], ['I', 11, 2, 2, 1],
    ['=', 11, 3, 2, 5], ['F', 10, 3, 4, 2], ['X', 9, 3], ['X', 14, 3],
    ['F', 8, 8, 8, 5], ['l', 8, 8], ['l', 15, 8], ['l', 8, 12], ['l', 15, 12],
    ['=', 2, 10, 6, 1], ['S', 2, 9],
    ['~', 12, 14, 4, 4], ['"', 11, 17, 6, 1],
    ['J', 20, 11], ['J', 3, 2], ['J', 20, 2], ['J', 19, 17], ['J', 2, 12],
    ['*', 5, 9, 2, 1], ['*', 17, 9, 3, 1], ['*', 9, 15, 2, 2], ['*', 18, 11], ['*', 4, 17, 3, 1], ['o', 9, 6], ['o', 15, 6]
  ], [{ x: 2, y: 3, w: 7, h: 5 }, { x: 16, y: 3, w: 5, h: 4 }, { x: 2, y: 13, w: 6, h: 4 }, { x: 16, y: 13, w: 5, h: 4 }, { x: 11, y: 10, w: 2, h: 2 }]),
  buildings: [{ x: 16, y: 13, w: 5, h: 4, kind: 'house', roof: '#c8945a', door: [18, 16], to: ['hour_then_shop', 4, 7] }],
  warps: [{ x: 11, y: 2, to: 'ruins_then', tx: 7, ty: 14, dir: 'up' }, { x: 12, y: 2, to: 'ruins_then', tx: 8, ty: 14, dir: 'up' }],
  signs: { '2,9': 'The road west fades into a shimmer of golden light.|You can\'t stray far from the hour you came through.' },
  use: { '11,10': () => dialThen(), '12,10': () => dialThen(), '11,11': () => dialThen(), '12,11': () => dialThen(), '9,3': () => carveName(), '20,11': () => youngPalm() },
  paint: c => { paintTemple(c); paintDialThen(c); paintSite(c); tent(c, 16 * 16 + 4, 3 * 16 + 4, 72, 56, '#4a86d0'); tent(c, 2 * 16 + 4, 13 * 16 + 4, 88, 56, '#d0703a'); },
  enter: () => thenIntro(),
  npcs: [
    { id: 'tfore', look: 'miner', x: 5, y: 8, dir: 'down', talk: async () => say("FOREMAN: Mind the blocks! We're raising a hall here. The elders say tamers from all over the valley will come to test their bond in it.|A thousand years from now? Ha! Stone like this will easily last that long.") },
    { id: 'tsunna', look: 'little', x: 7, y: 11, dir: 'left', wander: true, talk: () => talkSunna() },
    { id: 'tscribe', look: 'stargazer', x: 13, y: 5, dir: 'left', talk: async () => say("SCRIBE: Shh, I'm copying the carvings from the dial-stones. Every line, every mark.|Someday the old ways might be forgotten. If I write it all down, maybe someone can learn to walk the hours again.|...I do hope they're a polite sort of someone.") },
    { id: 'ttrade', look: 'nomad', x: 18, y: 8, dir: 'down', talk: async () => say("TRADER: Fresh dates! Spun glass! Lantern oil! Today's the market, so everything's half the price it'll be tomorrow.|What's that? Your coins look funny. Where did you say you were from?") },
    { id: 'tcarav', look: 'elder', x: 5, y: 15, dir: 'right', talk: async () => say("CARAVAN ELDER: We crossed three deserts to reach this oasis. Grass, water, shade... and the strange, kind wildling in the temple.|My grandchildren will grow up here. And theirs, and theirs.") },
    { id: 'ttamsin', look: 'girl', x: 19, y: 11, dir: 'left', talk: () => talkTamsin() },
    { id: 'tdial', spr: 'dialtle', x: 17, y: 17, dir: 'left', talk: async () => { Snd.sfx('tick'); await say('A Dialtle is dozing in the reeds by the water. Its shell ticks softly, like a little clock.|It peeks at you, yawns, and goes back to sleep.'); } }]
};
MAPS.hour_then_shop = houseOf("Oren's Workshop", 'hour_then', 18, 16, [{ id: 'oren', look: 'man', x: 7, y: 3, dir: 'left', talk: () => talkOren() }], { '1,1': 'Shelves of chisels, plumb lines and half-carved dial faces.', '2,1': 'Shelves of chisels, plumb lines and half-carved dial faces.' });
// walking out of the ruins in the past leads here
for (const w of MAPS.ruins_then.warps) if (w.to === 'hourwell') { w.to = 'hour_then'; w.ty = 3; }

async function thenIntro() {
  if (fl('ht_in')) return; setf('ht_in');
  await say("You step out of the temple into warm, green air.|Grass. Palm trees. A pond full of reeds... and people everywhere, building something.|This is Hourwell... long, long ago!");
}
async function dialThen() {
  await say("A great stone disc lies in the middle of the square. Only one mark has been painted so far: a tiny line at the very top.|There's no shadow-stick yet. Just a rope, a few pegs, and a bucket of purple paint.");
}

/* ---------- the Easter eggs ---------- */
// 1) carve your name into the wet mortar of a brand new pillar
async function carveName() {
  if (fl('ht_carved')) return say('Your name is scratched into the mortar at the base of the pillar.|It\'s drying fast in the desert sun.');
  if ((await ask('The mortar at the base of this new pillar is still soft. Carve your name into it?', ['YES', 'NO'])) !== 0) return;
  setf('ht_carved'); Snd.sfx('stone');
  await say('You scratch "{P} WAS HERE" into the soft mortar.|...Somewhere far up the hours, a pillar will remember.');
}
// 2) Tamsin buries a time capsule under her new palm tree
async function talkTamsin() {
  if (fl('ht_capsule')) return say("TAMSIN: The capsule's buried! Under the palm, nice and deep.|I wonder who'll find it. I hope they're having a good adventure.");
  await say("TAMSIN: I planted this palm today! And I'm burying a time capsule under it, for someone in the future to find.|I put in my best drawing and my lucky coins. Do you want to add something too?");
  const r = await ask('Add something to the time capsule?', ['A NOTE', 'NO']);
  if (r !== 0) return say("TAMSIN: Aww, okay. I'll bury it anyway!");
  setf('ht_capsule'); Snd.jingle('item');
  await say("You write a short note: \"Hello from the future! The palm grew really big.\"|TAMSIN: Hee hee! That's so silly. Okay, in it goes!");
}
async function youngPalm() {
  return say(fl('ht_capsule') ? 'A young palm tree. The sand at its roots has been freshly patted down.' : 'A young palm tree, barely taller than you. Someone just planted it.');
}
// 3) the very first dialmaker asks where the hours should start
async function talkOren() {
  if (fl('ht_oren')) return say("OREN: Noon at the top, and every hour after it, round and round. It works beautifully!|I've written your name in my journal, traveler. My children should know who helped.");
  await say("OREN: Ah, a visitor! I'm Oren. The elders asked me to lay out the hours on the Great Sundial.|But I can't decide where the first mark should go. Where would YOU start?");
  const r = await ask('Where should the first mark go?', ['SUNRISE', 'NOON', 'SUNSET']);
  setf('ht_oren'); setf('ht_oren' + r);
  if (r === 1) await say("OREN: Noon! Of course! When the sun stands tallest, the shadow is shortest. Everything can be counted from there!");
  else await say(`OREN: ${r === 0 ? 'Sunrise' : 'Sunset'}? Hmm... but the sun moves around through the year. Oh! But noon doesn't! Noon, then. Noon at the top!|Thank you, traveler. You've solved it without even meaning to.`);
  await say("OREN: What's your name? I want to write it down.|...{P}. What an unusual name. There!");
}
// 4) a little girl with big plans
async function talkSunna() {
  if (!S.party.length) return;
  const m = S.party[0];
  await say(`SUNNA: Whoa, is that your wildling? It's so cool! What's its name?|${mname(m)}? I'm gonna remember that forever.`);
  await say("SUNNA: When I grow up, I'm going to run the big hall they're building. Tamers will come from all over to battle me, and I'll win every time!|My family will keep it going forever and ever. You'll see!");
}

/* ---------- what's waiting in the present ---------- */
{
  // the young palm, all grown up
  const M = MAPS.hourwell, r = M.rows[11];
  M.rows[11] = r.slice(0, 20) + 'J' + r.slice(21);
  M.use = Object.assign(M.use || {}, {
    '20,11': async () => {
      if (!fl('ht_capsule')) return say('A huge, ancient palm tree. Its trunk is wider than a door.|The old folks say it was planted the day Hourwell was founded.');
      if (fl('ht_dug')) return say('The ancient palm. You found Tamsin\'s time capsule here.');
      await say("A huge, ancient palm tree. Something is sticking out of the sand at its roots...|A clay box! It's a time capsule!");
      setf('ht_dug'); Snd.jingle('item');
      await say("Inside are a child's drawing of a palm tree, a handful of ancient coins, and a note in your own handwriting:|\"Hello from the future! The palm grew really big.\"|...It sure did.");
      S.coins += 2000; await say('{P} found ¢2000 worth of ancient coins!');
      await give('leaf', 3);
    },
    '9,3': async () => say(fl('ht_carved') ? "Scratched into the base of the old pillar, almost worn smooth: \"{P} WAS HERE\".|The letters look thousands of years old." : 'An ancient sandstone pillar, worn smooth by wind and time.')
  });
  // the dialmaker remembers his ancestor's journal
  const H = MAPS.hour_house, d = H.npcs.find(n => n.id === 'dmk'), t0 = d.talk;
  d.talk = async () => {
    if (!fl('ht_oren') || fl('ht_gift')) return t0();
    await say("My family has built sundials for nine generations. The first was Oren, who laid out the Great Sundial.|...Wait. What did you say your name was?");
    await say("{P}? But that's... Hold on.|Oren's journal. The very first page: \"A strange traveler from a later hour told me where the hours should begin. Their name was {P}.\"|...It's been in our family for a thousand years. It can't be you. Can it?");
    setf('ht_gift');
    await say('Either way, Oren would want you to have this. He made it himself, and nobody has ever been able to light it. Maybe you can.');
    await give('hourlantern', 1);
    await say("It's an Hour Lantern. They say its flame grows brighter the longer a battle goes on.");
  };
}
