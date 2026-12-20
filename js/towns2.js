/* ================= more of the valley: new towns and roads between the old ones ================= */
// Mossmere Marsh and the farm village of Fallowmere sit between Duskhollow and the Dustway.
// Palmcrest Oasis breaks up the long desert walk to Hourwell. Lumen Ford, a river town at the foot of
// the mountains, stands between Coppervale and Starfall Ridge.

const bldOf = list => list.map(([kind, x, y, w, h, door, to, more]) => Object.assign({ kind, x, y, w, h, door, to }, more || {}));
const rectsOf = bs => bs.map(({ x, y, w, h }) => ({ x, y, w, h }));
// fireflies drifting over the marsh water
function fireflies(n = 16) {
  const t = G.time;
  for (let i = 0; i < n; i++) {
    const a = 0.5 + 0.5 * Math.sin(t * 2.6 + i * 1.7); if (a < 0.35) continue;
    const x = ((hash(i, 1, 500) * W + Math.sin(t * 0.6 + i) * 16 + t * 3) % W + W) % W, y = ((hash(i, 2, 500) * H + Math.cos(t * 0.8 + i * 2) * 10) % H + H) % H;
    ctx.fillStyle = `rgba(214,255,140,${a.toFixed(2)})`; ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
    if (a > 0.82) { ctx.fillStyle = 'rgba(214,255,140,.22)'; ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 3, 3); }
  }
}
const critter = (id, sp, x, y, cry) => ({ id, spr: sp, x, y, dir: 'down', wander: true, talk: async () => { Snd.cry && Snd.cry(sp); return say(cry); } });

/* ---------- Mossmere Marsh: boardwalks over still water, between Duskhollow and Fallowmere ---------- */
MAPS.marsh = {
  name: 'Mossmere Marsh', music: 'route', border: 'T', ground: 'm', bg: 'forest', rate: 0.12, dark: 0.28, darkCol: '#141430', lightR: 50,
  enc: [['gloop', 20, 27, 29], ['mossnail', 18, 27, 29], ['mistpup', 16, 27, 30], ['antlet', 14, 27, 29], ['glimmoth', 14, 28, 30], ['dimwick', 10, 28, 30], ['deluglop', 4, 30, 30], ['bloomshell', 4, 29, 30]],
  rows: paint(30, 18, '.', [
    ['T', 0, 0, 30, 1], ['T', 0, 17, 30, 1], ['T', 0, 0, 1, 17], ['T', 29, 0, 1, 17],
    ['"', 1, 1, 12, 4], ['"', 19, 1, 10, 4], ['~', 13, 1, 6, 4], ['T', 1, 1, 2, 1], ['T', 27, 1, 2, 2], ['T', 12, 1], ['T', 19, 1],
    ['u', 5, 2], ['u', 6, 3], ['u', 24, 2], ['u', 25, 3],
    ['~', 5, 6, 17, 10], ['"', 8, 9, 8, 3], ['u', 9, 10], ['u', 14, 9], ['.', 8, 9], ['.', 15, 11],
    ['"', 23, 7, 6, 5], ['~', 25, 8, 3, 2], ['u', 24, 11], ['u', 28, 7],
    ['"', 1, 14, 4, 3], ['"', 23, 14, 6, 3], ['u', 2, 16], ['u', 27, 16], ['T', 9, 16, 3, 1], ['T', 16, 16, 2, 1],
    ['u', 1, 7], ['u', 2, 9], ['u', 1, 11], [',', 4, 8], [',', 4, 11], [',', 23, 13],
    ['=', 0, 13, 4, 1], ['=', 3, 5, 1, 9], ['=', 3, 5, 20, 1], ['+', 13, 5, 6, 1], ['=', 22, 5, 1, 9], ['=', 22, 13, 8, 1], ['+', 11, 6, 1, 3],
    ['l', 2, 6], ['l', 23, 6], ['l', 23, 12], ['S', 2, 12]]),
  warps: [{ x: 0, y: 13, to: 'duskhollow', tx: 22, ty: 15, dir: 'left' }, { x: 29, y: 13, to: 'fallow', tx: 1, ty: 13, dir: 'right' }],
  lit: () => true,
  signs: { '2,12': 'MOSSMERE MARSH|Mind the boardwalks: the water is deeper than it looks.|West: Duskhollow   East: Fallowmere' },
  items: [{ x: 14, y: 10, item: 'bigtonic', n: 2, flag: 'i_mm1' }, { x: 27, y: 15, item: 'dusklantern', n: 3, flag: 'i_mm2' }, { x: 26, y: 2, item: 'spring', n: 1, flag: 'i_mm3' }],
  hud: () => fireflies(),
  paint: c => paintMarsh(c),
  npcs: [
    { id: 'mw1', look: 'bug', x: 24, y: 9, dir: 'left', tamer: { name: 'Bug Catcher Nell', team: [['antlet', 28], ['glimmoth', 29], ['mossnail', 28]], sight: 2, flag: 't_mw1', intro: "NELL: Shh! The fireflies only come out when it's quiet. Let's battle quietly!", lose: "NELL: That was NOT quiet.", after: "NELL: The fireflies here aren't wildlings. Probably. I've been trying to catch one for three summers." } },
    { id: 'mw2', look: 'fisher', x: 9, y: 4, dir: 'down', tamer: { name: 'Angler Brin', team: [['gloop', 29], ['glimfin', 29], ['shellsnap', 29]], sight: 1, flag: 't_mw2', intro: "BRIN: Nothing's biting. You'll have to do!", lose: "BRIN: Hooked, landed, and thrown back.", after: "BRIN: The marsh water is fresh, not salty. Different fish, different fights." } },
    { id: 'mfrog', look: 'elder', x: 4, y: 9, dir: 'right', talk: async () => say(fl('morrow') ? "I've walked these boardwalks every evening for sixty years. The marsh is the only place where Duskhollow's dusk and the canyon sun meet.|Some nights the whole water glows. Gloops, mostly. Bright little things." : "The marsh? Lovely this time of year. Damp, but lovely.") },
    critter('mgloop', 'gloop', 26, 12, 'The Gloop burbles happily and wobbles in place.')]
};

// lily pads drift on the still water, and cattails crowd its banks
function paintMarsh(c) {
  const M = MAPS.marsh, at = (x, y) => (M.rows[y] || '')[x];
  for (let y = 0; y < M.h; y++) for (let x = 0; x < M.w; x++) {
    if (at(x, y) !== '~') continue; const X = x * 16, Y = y * 16, h = hash(x, y, 610);
    if (at(x, y - 1) && at(x, y - 1) !== '~' && at(x, y - 1) !== '+') for (let i = 0; i < 3; i++) {
      const sx = X + 2 + Math.floor(hash(x, y, 620 + i) * 12), top = Y + 1 + Math.floor(hash(x, y, 630 + i) * 3);
      R(c, sx, top, 1, 9, '#4a7a3a'); R(c, sx - 1, top + 1, 3, 4, '#2a1f2a'); R(c, sx, top + 1, 1, 3, '#7a4a2a');
    }
    else if (h < 0.22) {
      const px = X + 3 + Math.floor(hash(x, y, 611) * 7), py = Y + 4 + Math.floor(hash(x, y, 612) * 7);
      R(c, px, py + 1, 7, 3, '#2a5a3a'); R(c, px + 1, py, 5, 5, '#2a5a3a'); R(c, px + 1, py + 1, 5, 3, '#5fae46'); R(c, px + 3, py, 1, 2, '#2a5a3a');
      if (h < 0.06) { R(c, px + 2, py + 1, 2, 2, '#ff9ac8'); R(c, px + 2, py + 1, 1, 1, '#ffffff'); }
    }
  }
}

/* ---------- Fallowmere: windmill, fields and a little farm ---------- */
const FALLOW_B = bldOf([['inn', 2, 2, 6, 5, [4, 6], ['fallow_inn', 5, 7], { roof: '#b0603a' }], ['shop', 18, 3, 5, 4, [20, 6], ['fallow_shop', 4, 7], { roof: '#4a86d0' }],
  ['house', 7, 14, 5, 4, [9, 17], ['fallow_farm', 4, 7], { roof: '#a8503a' }], ['house', 18, 14, 5, 4, [20, 17], ['fallow_mill', 4, 7], { roof: '#7a6a4a' }]]);
MAPS.fallow = {
  name: 'Fallowmere', music: 'town', border: 'T', bg: 'field',
  rows: paint(26, 20, '.', [
    ['T', 0, 0, 26, 1], ['T', 0, 19, 26, 1], ['T', 0, 0, 1, 19], ['T', 25, 0, 1, 19], ['T', 9, 1, 2, 1], ['T', 23, 1, 2, 1], ['T', 1, 18], ['T', 24, 17, 1, 2],
    ['Q', 11, 2, 4, 4], ['=', 1, 7, 24, 1], ['=', 2, 8, 1, 5], ['=', 16, 8, 1, 5], ['=', 0, 13, 26, 1], ['=', 9, 18, 1, 1], ['=', 20, 18, 1, 1],
    ['#', 4, 8, 11, 1], ['#', 4, 12, 11, 1], ['#', 4, 9, 1, 3], ['#', 14, 9, 1, 3], ['Q', 5, 9, 9, 3],
    ['#', 18, 8, 7, 1], ['#', 18, 12, 7, 1], ['#', 18, 9, 1, 3], ['#', 24, 9, 1, 3],
    ['~', 2, 15, 4, 3], ['*', 9, 3], ['*', 16, 2], ['*', 23, 16], ['*', 14, 17], ['*', 1, 9], [',', 15, 15], [',', 6, 18], [',', 13, 1],
    ['l', 8, 6], ['l', 17, 6], ['l', 13, 14], ['S', 1, 12]], rectsOf(FALLOW_B)),
  buildings: FALLOW_B,
  warps: [{ x: 0, y: 13, to: 'marsh', tx: 28, ty: 13, dir: 'left' }, { x: 25, y: 13, to: 'dustway', tx: 1, ty: 13, dir: 'right' }],
  lit: () => true,
  signs: { '1,12': 'FALLOWMERE|Sweet berries, slow days, and a windmill that never stops.|West: Mossmere Marsh   East: Dustway Canyon' },
  paint: c => paintFallow(c), draw: (c, cx, cy) => drawFallow(c, cx, cy),
  npcs: [
    { id: 'farmer', look: 'hiker', x: 3, y: 10, dir: 'right', talk: () => farmerQuest() },
    { id: 'fkid', look: 'kid', x: 12, y: 16, dir: 'down', wander: true, talk: async () => say("The windmill goes squeak, squeak... squeak. I think it's saying hello.|I say hello back. Every single day.") },
    { id: 'fgran', look: 'elder', x: 21, y: 7, dir: 'down', wander: true, talk: async () => say("The Berry Tonic in every shop in the valley? Those berries grew right here.|We send a cart to Coppervale every week. Mind you don't step on the vines!") },
    { id: 'fpen', look: 'lass', x: 17, y: 10, dir: 'right', talk: async () => say("These are the farm's wildlings. Nibbit keeps the weeds down, Thumphare keeps the Nibbit in line, and Mossnail...|...Mossnail mostly just sits there. We love it anyway.") },
    critter('fnib', 'nibbit', 20, 10, 'Nibbit: Nib nib! It sniffs your shoes, then hops away.'),
    critter('fthump', 'thumphare', 22, 9, 'Thumphare thumps its big foot twice. That seems to mean hello.'),
    critter('fsnail', 'mossnail', 21, 11, 'The Mossnail is very, very slowly going somewhere.')]
};
async function farmerQuest() {
  if (fl('fq_done')) return say("FARMER: Look at that field! Ploughed straight as an arrow. You come back any time, hear?");
  if (!fl('fq_ask')) { setf('fq_ask'); await say("FARMER: Hoo, this soil's hard as rock this year. My old Fernhart used to plough it, rest her.|I don't suppose you've got a GROUND wildling with you? Just one row's all I need."); }
  const m = S.party.find(w => w.hp > 0 && (SPECIES[w.sp].t === 'ground' || SPECIES[w.sp].t2 === 'ground'));
  if (!m) return say("FARMER: A GROUND wildling, that's what I need. Diggers. Burrowers. Come back if you find one!");
  await say(`FARMER: Is that a ${SPECIES[m.sp].n}? Perfect! Would it mind...?`);
  await say(`${m.nick || SPECIES[m.sp].n} digs one long, straight furrow across the field! The farmer nearly cries.`);
  setf('fq_done'); await say("FARMER: Straight as an arrow! Here. You've earned the good stuff.");
  await give('grandtonic', 3); await give('sunlantern', 3);
}
function paintFallow(c) {
  const k = '#2a1f2a';
  { // the windmill: stone tower, wooden cap, a little door
    const X = 11 * 16, Y = 2 * 16;
    R(c, X + 9, Y - 2, 46, 66, k); R(c, X + 10, Y - 1, 44, 64, '#d8ccb0'); R(c, X + 10, Y - 1, 6, 64, '#ece2ca'); R(c, X + 46, Y - 1, 8, 64, '#b8aa8c');
    for (let r = 0; r < 6; r++) R(c, X + 10, Y + 10 + r * 9, 44, 1, '#c4b698');
    R(c, X + 6, Y - 8, 52, 12, k); R(c, X + 7, Y - 7, 50, 10, '#8a4a2a'); R(c, X + 7, Y - 7, 50, 2, '#b0603a');
    R(c, X + 26, Y + 46, 12, 17, k); R(c, X + 27, Y + 47, 10, 16, '#6a4028'); R(c, X + 22, Y + 20, 8, 8, k); R(c, X + 23, Y + 21, 6, 6, '#9fd8f2');
  }
  // rows of berry bushes and wheat in the field
  for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) {
    const X = (5 + i) * 16, Y = (9 + j) * 16;
    R(c, X, Y, 16, 16, '#7a5a3a'); R(c, X, Y + 13, 16, 3, '#5a4028');
    if (j === 1) { for (let s = 0; s < 4; s++) { R(c, X + 1 + s * 4, Y + 2, 2, 11, '#c8a83a'); R(c, X + 1 + s * 4, Y + 1, 2, 3, '#f0d870'); } }
    else { R(c, X + 2, Y + 3, 12, 10, k); R(c, X + 3, Y + 4, 10, 8, '#3f8a3a'); R(c, X + 4, Y + 4, 6, 3, '#5fae46'); R(c, X + 5, Y + 8, 2, 2, '#e8366a'); R(c, X + 10, Y + 6, 2, 2, '#e8366a'); R(c, X + 8, Y + 10, 2, 2, '#9a3ae8'); }
  }
}
function drawFallow(c, cx, cy) {
  // the windmill sails turn slowly
  const ox = 13 * 16 - cx, oy = 2 * 16 + 6 - cy; if (ox < -60 || oy < -60 || ox > W + 60 || oy > H + 60) return;
  const a0 = G.time * 0.8;
  for (let s = 0; s < 4; s++) {
    const a = a0 + s * Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a);
    for (let r = 4; r < 28; r++) { const x = Math.round(ox + ca * r), y = Math.round(oy + sa * r); R(c, x, y, 2, 2, '#5a3a22'); if (r > 8) { const px = Math.round(ox + ca * r - sa * 4), py = Math.round(oy + sa * r + ca * 4); R(c, px, py, 2, 2, r % 4 < 2 ? '#f2ead6' : '#dcd0b4'); } }
  }
  R(c, ox - 2, oy - 2, 5, 5, '#2a1f2a'); R(c, ox - 1, oy - 1, 3, 3, '#c8a86a');
}
Object.assign(MAPS, {
  fallow_inn: innOf('Fallowmere', 'fallow', 4, 6, [{ id: 'trav', look: 'man', x: 8, y: 4, dir: 'down', wander: true, talk: async () => say("I came for one night. That was three weeks ago. The pie here is dangerous.") }], 'Guest book: "Woke up to a Nibbit eating my hat. 10/10, would stay again."'),
  fallow_shop: shopOf('Fallowmere', 'fallow', 20, 6, [{ id: 'cust', look: 'lass', x: 7, y: 3, dir: 'left', wander: true, talk: async () => say("Every Berry Tonic on these shelves was picked a mile from here. That's why they taste so good!") }]),
  fallow_farm: houseOf("Farmhouse", 'fallow', 9, 17, [{ id: 'fwife', look: 'mom', x: 6, y: 3, dir: 'down', talk: async () => { await say("Come in, come in! You look like you've walked a long way. Sit, have some stew."); await healAll(); await say('A bowl of warm stew later, your whole team feels great!'); } }]),
  fallow_mill: houseOf("Miller's House", 'fallow', 20, 17, [{ id: 'miller', look: 'man', x: 7, y: 3, dir: 'left', talk: async () => say("Fifty years that mill's been turning. My grandfather built it, and a Galecrest kept the sails spinning when the wind died down.|These days the wind does it alone. But I still leave a seed cake out, just in case.") }])
});
TOWNS.push({ id: 'fallow', n: 'Fallowmere', at: ['fallow', 4, 7], ok: () => fl('v_fallow') });

/* ---------- Palmcrest Oasis: a pool of fresh water halfway across the dunes ---------- */
const OASIS_B = bldOf([['inn', 1, 13, 6, 5, [3, 17], ['oasis_inn', 5, 7], { roof: '#c8784a' }], ['shop', 17, 13, 5, 4, [19, 16], ['oasis_shop', 4, 7], { roof: '#4a86d0' }],
  ['house', 9, 14, 5, 4, [11, 17], ['oasis_house', 4, 7], { roof: '#b8904a' }]]);
MAPS.oasis = {
  name: 'Palmcrest Oasis', music: 'canyon', border: 'd', ground: ':', bg: 'canyon',
  rows: paint(24, 20, ':', [
    ['d', 0, 0, 24, 1], ['d', 0, 19, 24, 1], ['d', 0, 0, 1, 19], ['d', 23, 0, 1, 19],
    ['Q', 6, 1, 3, 2], ['Q', 10, 1, 4, 2], ['Q', 15, 1, 3, 2],
    ['=', 0, 8, 5, 1], ['=', 4, 3, 1, 10], ['=', 19, 3, 1, 10], ['=', 4, 3, 16, 1], ['=', 4, 12, 16, 1], ['=', 19, 10, 5, 1],
    ['~', 8, 5, 8, 6], [':', 8, 5], [':', 15, 5], [':', 8, 10], [':', 15, 10], ['+', 11, 11, 2, 1],
    ['J', 7, 5], ['J', 16, 5], ['J', 7, 10], ['J', 16, 10], ['J', 6, 7], ['J', 17, 8], ['J', 21, 4], ['J', 2, 11],
    ['d', 1, 1, 3, 2], ['d', 20, 1, 3, 2], ['d', 21, 17, 2, 2], ['d', 7, 18, 2, 1], ['o', 2, 5], ['Y', 21, 7], ['Y', 15, 18], ['S', 2, 9]], rectsOf(OASIS_B)),
  buildings: OASIS_B,
  warps: [{ x: 0, y: 8, to: 'glassdune', tx: 44, ty: 6, dir: 'left' }, { x: 23, y: 10, to: 'hourwell', tx: 1, ty: 10, dir: 'right' }],
  signs: { '2,9': "PALMCREST OASIS|The only fresh water between Sandmere and Hourwell.|Drink, rest, trade. And please don't swim with the Sunkoi." },
  paint: c => paintOasis(c),
  npcs: [
    { id: 'otrade', look: 'nomad', x: 11, y: 3, dir: 'down', talk: async () => say("Welcome to the market! Glass from the dunes, spice from the south, and a cold drink from the pool.|Everyone passes through Palmcrest sooner or later. Even the Gloam stopped for water once. They didn't tip.") },
    { id: 'okid', look: 'kid2', x: 13, y: 12, dir: 'up', wander: true, talk: async () => say("There's a golden Sunkoi in the pool! My mom says if you see it, you get a wish.|I've seen it nine times. I'm saving the wishes.") },
    { id: 'oold', look: 'elder', x: 18, y: 6, dir: 'left', talk: async () => say("This pool never dries, not even in the worst summer. They say the Keeper of Hours stopped time here once, just to keep it cool.|Whether that's true or not, it's the best water in the valley.") },
    { id: 'ocamel', look: 'nomad', x: 5, y: 6, dir: 'right', talk: async () => say(fl('sunniva') ? "The caravans run again now that the sandstorms have settled. Hourwell's sundial is ticking, they say." : "My caravan's heading to Hourwell. The sandstorms there have been strange lately. Hot one minute, freezing the next.") },
    { id: 'ot1', look: 'explorer', x: 20, y: 6, dir: 'down', tamer: { name: 'Treasure Hunter Oz', team: [['sandillo', 38], ['basklet', 39], ['excavole', 38]], sight: 3, flag: 't_oz', intro: "OZ: Did you see something shiny on the road? No? Then battle me while I look!", lose: "OZ: I found something! ...It's defeat.", after: "OZ: There's old glass buried all over Glassdune Road. Some of it is older than Hourwell itself." } },
    critter('osand', 'sandillo', 9, 13, 'The Sandillo rolls into a ball, then rolls right back out again.')]
};
function paintOasis(c) {
  tent(c, 6 * 16 - 2, 16 - 8, 52, 40, '#c8503a'); tent(c, 10 * 16 - 2, 16 - 8, 68, 40, '#3a7ac8'); tent(c, 15 * 16 - 2, 16 - 8, 52, 40, '#d8a830');
  // fruit and jars on the market stalls
  for (const [x, cols] of [[7, ['#e8693a', '#ffd040']], [11, ['#9fd8f2', '#5fae46']], [16, ['#c8503a', '#f4dca0']]]) for (let i = 0; i < 4; i++) { R(c, x * 16 + i * 6, 2 * 16 + 14, 4, 4, '#2a1f2a'); R(c, x * 16 + i * 6 + 1, 2 * 16 + 15, 2, 2, cols[i % 2]); }
}
Object.assign(MAPS, {
  oasis_inn: innOf('Palmcrest', 'oasis', 3, 17, [{ id: 'trav', look: 'nomad', x: 8, y: 4, dir: 'down', wander: true, talk: async () => say("Sand in my boots, sand in my bag, sand in my sandwich. You get used to it.") }], 'Guest book: "Fell asleep by the pool. Woke up with a Sunkoi staring at me. It did not blink."'),
  oasis_shop: shopOf('Palmcrest', 'oasis', 19, 16, [{ id: 'cust', look: 'explorer', x: 7, y: 3, dir: 'left', wander: true, talk: async () => say("Stock up here! There isn't another shop until Hourwell, and the desert doesn't sell Tonics.") }]),
  oasis_house: houseOf("Water-Keeper's House", 'oasis', 11, 17, [{ id: 'wkeep', look: 'elder', x: 6, y: 3, dir: 'down', talk: async () => say("I keep the pool clean, and I count the Sunkoi. Forty-one at last count.|Forty-two if you count the golden one. Nobody ever believes me about the golden one.") }])
});
TOWNS.push({ id: 'oasis', n: 'Palmcrest Oasis', at: ['oasis', 3, 18], ok: () => fl('v_oasis') });

/* ---------- Lumen Ford: a river town at the foot of the mountains ---------- */
const FORD_B = bldOf([['inn', 3, 2, 6, 5, [5, 6], ['ford_inn', 5, 7], { roof: '#7a4a8a' }], ['shop', 17, 3, 5, 4, [19, 6], ['ford_shop', 4, 7], { roof: '#4a86d0' }],
  ['house', 4, 13, 5, 4, [6, 16], ['ford_house', 4, 7], { roof: '#5a7a4a' }], ['house', 19, 14, 5, 4, [21, 17], ['ford_lamp', 4, 7], { roof: '#b8603a' }]]);
MAPS.ford = {
  name: 'Lumen Ford', music: 'harbor', border: 'T', bg: 'field',
  rows: paint(26, 20, '.', [
    ['T', 0, 0, 26, 1], ['T', 0, 19, 26, 1], ['T', 0, 0, 1, 19], ['T', 25, 0, 1, 19], ['T', 1, 1, 2, 1], ['T', 23, 1, 2, 2], ['T', 9, 15, 2, 2], ['T', 1, 17, 1, 2], ['T', 16, 17, 2, 2],
    ['~', 12, 0, 3, 20], ['Q', 9, 3, 3, 3],
    ['=', 0, 10, 12, 1], ['+', 12, 10, 3, 1], ['=', 15, 10, 6, 1], ['=', 20, 10, 1, 3], ['=', 20, 12, 6, 1],
    ['=', 5, 7, 1, 3], ['=', 19, 7, 1, 3], ['=', 2, 11, 1, 7], ['=', 2, 17, 5, 1], ['=', 24, 13, 1, 6], ['=', 21, 18, 4, 1],
    ['l', 11, 9], ['l', 15, 9], ['l', 11, 11], ['l', 15, 11], ['S', 10, 9],
    ['*', 22, 6], ['*', 7, 8], ['*', 17, 15], [',', 3, 8], [',', 9, 12], [',', 22, 2]], rectsOf(FORD_B)),
  buildings: FORD_B,
  warps: [{ x: 0, y: 10, to: 'coppervale', tx: 34, ty: 7, dir: 'left' }, { x: 25, y: 12, to: 'starfall', tx: 1, ty: 26, dir: 'right' }],
  lit: () => true,
  signs: { '10,9': 'LUMEN FORD|Where every lantern in the valley comes to float home.|West: Coppervale   East: Starfall Ridge' },
  items: [{ x: 1, y: 15, item: 'starlantern', n: 2, flag: 'i_lf1' }],
  paint: c => paintFord(c), draw: (c, cx, cy) => drawFord(c, cx, cy),
  npcs: [
    { id: 'fkeep', look: 'man', x: 8, y: 11, dir: 'up', talk: async () => say("On Lantern Night, everyone in the valley sets a little paper lantern on the river.|They all float down to Lumen Ford, and we fish them out and light them again for next year. Hundreds of them!") },
    { id: 'fboy', look: 'kid', x: 16, y: 13, dir: 'left', wander: true, talk: async () => say("I'm not allowed on the bridge after dark. Not because it's dangerous. Because I keep dropping things off it.") },
    { id: 'fang', look: 'angler', x: 11, y: 14, dir: 'right', talk: async () => say("The river comes all the way down from the snow on Starfall Ridge. Cold as ice!|The Glimfin love it. Bring a rod and drop a line off the bank.") },
    { id: 'fhik', look: 'hiker', x: 22, y: 11, dir: 'left', talk: async () => say(fl('vega') ? "Starfall Ridge is clear all the way up now. The view from the summit pass... you'll never forget it." : "East of here the road climbs Starfall Ridge, all the way to Starwatch. Get some rest first. It's a long way up.") },
    critter('fduck', 'kitefin', 9, 8, 'The Kitefin flaps its fins and glides a few feet. It looks very proud of itself.')]
};
tamerPair('ford', { id: 'flu', look: 'lass', x: 17, y: 9, dir: 'down' }, { id: 'fmei', look: 'girl', x: 17, y: 11, dir: 'up' }, {
  name: 'Sisters Lu & Mei', team: [['glimfin', 42], ['kitefin', 41], ['skyray', 42], ['lumangler', 43]], sight: 1, flag: 't_ford2', reward: 2400,
  intro: "LU: Toll bridge! The toll is one battle!|MEI: ...A DOUBLE battle! Pay up!", intro2: "MEI: Hey! You have to pay the bridge toll!|LU: One double battle, please!",
  lose: "LU: You paid in full.|MEI: With interest!", after: "LU: There's no real toll. We just like battling people.", after2: "MEI: Don't tell Dad about the toll thing."
});
function paintFord(c) {
  const k = '#2a1f2a', X = 9 * 16, Y = 3 * 16;
  // the mill house, its wheel turning in the river beside it
  R(c, X - 1, Y - 6, 50, 54, k); R(c, X, Y + 8, 48, 39, '#c8b89a'); for (let r = 0; r < 5; r++) R(c, X, Y + 14 + r * 7, 48, 1, '#a8987a');
  R(c, X - 2, Y - 6, 52, 16, k); R(c, X - 1, Y - 5, 50, 14, '#6a5a8a'); for (let i = 0; i < 50; i += 6) R(c, X - 1 + i, Y - 5, 2, 14, '#5a4a7a');
  R(c, X + 8, Y + 30, 12, 17, k); R(c, X + 9, Y + 31, 10, 16, '#6a4028'); R(c, X + 28, Y + 20, 12, 10, k); R(c, X + 29, Y + 21, 10, 8, '#ffd88a');
}
function drawFord(c, cx, cy) {
  const t = G.time;
  { // the waterwheel
    const ox = 12 * 16 + 6 - cx, oy = 4 * 16 + 8 - cy;
    if (ox > -40 && oy > -40 && ox < W + 40 && oy < H + 40) {
      disc(c, ox, oy, 15, '#2a1f2a'); disc(c, ox, oy, 13, '#8a5a32'); disc(c, ox, oy, 10, '#3a6a9a');
      for (let s = 0; s < 8; s++) { const a = t * 1.4 + s * Math.PI / 4; for (let r = 2; r < 15; r++) R(c, Math.round(ox + Math.cos(a) * r), Math.round(oy + Math.sin(a) * r), 2, 2, r > 11 ? '#c8a86a' : '#6a4028'); }
      disc(c, ox, oy, 3, '#2a1f2a'); disc(c, ox, oy, 2, '#c8a86a');
      for (let i = 0; i < 5; i++) R(c, ox - 6 + i * 3, oy + 13 + ((t * 30 + i * 4) % 6), 1, 1, '#e8f6ff');
    }
  }
  // paper lanterns bobbing down the river
  for (let i = 0; i < 4; i++) {
    const y = ((t * 9 + i * 85) % 340) - 10, x = 12 * 16 + 8 + Math.round(Math.sin(t + i * 2) * 10 + (i % 3 - 1) * 6);
    const X = x - cx, Y = Math.round(y) - cy; if (Y < -10 || Y > H + 10 || Y + cy > 10 * 16 - 6 && Y + cy < 10 * 16 + 14) continue;
    R(c, X - 3, Y - 1, 7, 7, '#2a1f2a'); R(c, X - 2, Y, 5, 5, ['#ff8a4a', '#ffd040', '#ff6a8a', '#9fd8f2'][i]); R(c, X - 1, Y + 1, 3, 2, '#fff4c0');
    c.fillStyle = 'rgba(255,220,140,.18)'; c.fillRect(X - 6, Y - 4, 13, 13);
  }
  // strings of lanterns over the road
  for (const [x0, x1, y] of [[1, 11, 9], [15, 24, 11]]) {
    const Y0 = y * 16 + 2 - cy; if (Y0 < -12 || Y0 > H) continue;
    for (let x = x0 * 16; x < x1 * 16; x += 2) { const s = Math.sin((x - x0 * 16) / ((x1 - x0) * 16) * Math.PI); R(c, x - cx, Math.round(Y0 + s * 6), 2, 1, '#4a3a2a'); }
    for (let x = x0 * 16 + 8, i = 0; x < x1 * 16; x += 16, i++) { const s = Math.sin((x - x0 * 16) / ((x1 - x0) * 16) * Math.PI), Y = Math.round(Y0 + s * 6) + 1; R(c, x - cx - 1, Y, 4, 4, '#2a1f2a'); R(c, x - cx, Y + 1, 2, 2, ['#ff8a4a', '#ffd040', '#ff6a8a', '#9fd8f2'][i % 4]); }
  }
}
Object.assign(MAPS, {
  ford_inn: innOf('Lumen Ford', 'ford', 5, 6, [{ id: 'trav', look: 'stargazer', x: 8, y: 4, dir: 'down', wander: true, talk: async () => say("I'm on my way up to Starwatch. Everyone says to rest here first. Everyone is right. My legs already hurt.") }], 'Guest book: "Watched the river lanterns from the window all night. Didn\'t sleep a wink. Worth it."'),
  ford_shop: shopOf('Lumen Ford', 'ford', 19, 6, [{ id: 'cust', look: 'hiker', x: 7, y: 3, dir: 'left', wander: true, talk: async () => say("Climbing Starfall Ridge? Buy more Tonics than you think you need. Then buy a few more.") }]),
  ford_house: houseOf("Ferryman's House", 'ford', 6, 16, [{ id: 'ferry', look: 'sailor', x: 6, y: 3, dir: 'down', talk: async () => say("Before the bridge, I rowed folks across this river every day. Forty years!|Now I just row for fun. And for the river lanterns, every Lantern Night.") }]),
  ford_lamp: houseOf("Lantern Mender's House", 'ford', 21, 17, [{ id: 'mender', look: 'elder', x: 7, y: 3, dir: 'left', talk: async () => say(fl('ch4') ? "When the Gloam fell, every lantern in my workshop lit up at once. All by themselves!|Strangest night of my life. Happiest, too." : "Some of these lanterns floated here from Hollowbrook. Some from Kindle Summit. One even came down from Starwatch.|Every lantern finds its way home eventually. That's what I tell the ones I fix.") }])
});
TOWNS.push({ id: 'ford', n: 'Lumen Ford', at: ['ford', 5, 7], ok: () => fl('v_ford') });

/* ---------- stitch the new areas into the roads between the old ones ---------- */
{
  const re = (id, x, y, to, tx, ty) => { const w = MAPS[id].warps.find(w => w.x === x && w.y === y); Object.assign(w, { to, tx, ty }); };
  re('duskhollow', 23, 15, 'marsh', 1, 13);
  re('dustway', 0, 13, 'fallow', 24, 13);
  re('glassdune', 45, 6, 'oasis', 1, 8);
  re('hourwell', 0, 10, 'oasis', 22, 10);
  re('coppervale', 35, 7, 'ford', 1, 10);
  re('starfall', 0, 26, 'ford', 24, 12);
  MAPS.duskhollow.signs['13,14'] = 'DUSKHOLLOW|The town where the sun never rises.|East: Mossmere Marsh';
}
