'use strict';
/* ================= clothes stores ================= */
// stock: what a store sells. only: items you can't buy anywhere else.
const CLOTHES_SHOPS = {
  fern: { name: 'Fernwick Threads', tag: 'FERN THREADS', bg: '#5a9a4a', aw: '#4fae46',
    stock: ['tee_white', 'tee_red', 'tee_green', 'long_grey', 'shorts_khaki', 'pants_denim', 'cap_red', 'beanie_grey', 'specs_black'],
    only: ['tee_leaf', 'hood_moss', 'cap_leaf'] },
  tide: { name: 'Tidewear', tag: 'TIDEWEAR', bg: '#3a7ab8', aw: '#3f8fe0',
    stock: ['tee_white', 'tee_blue', 'tee_yellow', 'shorts_denim', 'shorts_red', 'shorts_khaki', 'sunhat_straw', 'shades_black'],
    only: ['tee_sailor', 'shorts_wave', 'cap_sailor'] },
  summit: { name: 'Summit Gear', tag: 'SUMMIT GEAR', bg: '#5a7ad0', aw: '#e2603a',
    stock: ['hood_grey', 'hood_red', 'long_navy', 'long_plum', 'pants_black', 'pants_khaki', 'beanie_mustard', 'beanie_grey', 'specs_black'],
    only: ['hood_fleece', 'pants_cargo', 'beanie_pom', 'goggles_snow'] },
  dune: { name: 'Dune Bazaar', tag: 'DUNE BAZAAR', bg: '#c8883a', aw: '#d0703a',
    stock: ['tee_sand', 'tee_white', 'tee_yellow', 'shorts_khaki', 'shorts_black', 'sunhat_straw', 'shades_black', 'shades_pink'],
    only: ['tee_sunset', 'hood_dune', 'shorts_sand', 'sunhat_dune', 'shades_mirage'] },
  city: { name: 'Coppervale Outfitters', tag: 'OUTFITTERS', bg: '#8a5a3a', aw: '#c8783a', stock: null,
    only: ['jacket_copper', 'long_rugby', 'cap_lantern', 'specs_gold', 'goggles_works'] }
};
const ONLY_AT = {};
for (const k in CLOTHES_SHOPS) for (const id of CLOTHES_SHOPS[k].only) ONLY_AT[id] = k;
// the big city store carries every everyday item, plus its own exclusives
CLOTHES_SHOPS.city.stock = Object.keys(WEAR).filter(id => !ONLY_AT[id]);
const shopStock = k => CLOTHES_SHOPS[k].stock.concat(CLOTHES_SHOPS[k].only);
const SLOT_N = { top: 'TOPS', bottom: 'BOTTOMS', hat: 'HATS', glasses: 'GLASSES' };
const owns = id => S.closet.includes(id);
function wearIt(slot, id) { S.outfit = Object.assign({}, FIT0, S.outfit, { [slot]: id }); }

class ClothesShop {
  // o: { shop: key } to buy, or { mode: 'closet' } to change what you're wearing. o.cats limits the departments.
  constructor(res, o = {}) {
    this.res = res; this.o = o; this.closet = o.mode === 'closet'; this.t = 0; this.busy = false; this.top = 0;
    this.shop = this.closet ? null : CLOTHES_SHOPS[o.shop];
    this.cats = (o.cats || SLOTS).filter(k => this.items(k).length);
    this.ci = 0; this.pick();
  }
  get opaque() { return true; }
  items(slot) {
    if (this.closet) { const own = S.closet.filter(id => WEAR[id] && WEAR[id].slot === slot); return slot === 'hat' || slot === 'glasses' ? [null].concat(own) : own; }
    return shopStock(this.o.shop).filter(id => WEAR[id].slot === slot).sort((a, b) => (ONLY_AT[a] ? 1 : 0) - (ONLY_AT[b] ? 1 : 0));
  }
  get slot() { return this.cats[this.ci]; }
  get list() { return this.items(this.slot); }
  get cur() { return this.list[this.sel]; }
  pick() { // land on what you're wearing in the wardrobe, the top of the list in a shop
    const L = this.list, w = myFitReal()[this.slot]; this.sel = this.closet ? Math.max(0, L.indexOf(w || null)) : 0; this.top = 0; this.sync();
  }
  sync() { TRYON = this.cats.length ? { [this.slot]: this.cur } : null; }
  close() { TRYON = null; pop(this); this.res(); }
  cat(d) { if (this.cats.length < 2) return; this.ci = (this.ci + d + this.cats.length) % this.cats.length; Snd.sfx('sel'); this.pick(); }
  move(d) { const n = this.list.length; if (!n) return; this.sel = (this.sel + d + n) % n; Snd.sfx('sel'); this.sync(); }
  update(dt) {
    this.t += dt; if (this.busy) return;
    const tp = tapped(this);
    if (tp === 'back' || P('b')) { Snd.sfx('back'); return this.close(); }
    if (!this.cats.length) { if (P('a') || tp !== undefined) this.close(); return; }
    if (N('left') || tp === 'catL') return this.cat(-1);
    if (N('right') || tp === 'catR') return this.cat(1);
    if (N('up')) return this.move(-1);
    if (N('down')) return this.move(1);
    if (tp && tp.row != null) { if (tp.row === this.sel) return this.choose(); this.sel = tp.row; Snd.sfx('sel'); return this.sync(); }
    if (P('a') || tp === 'go') this.choose();
  }
  async choose() {
    const id = this.cur, it = id && WEAR[id], slot = this.slot;
    this.busy = true;
    try {
      if (this.closet) {
        if ((myFitReal()[slot] || null) === (id || null)) { Snd.sfx('back'); return; }
        wearIt(slot, id); Snd.sfx('ok'); return;
      }
      if (owns(id)) {
        if (myFitReal()[slot] === id) { await say(`You're already wearing the ${it.n}!`); return; }
        if ((await ask(`You already own the ${it.n}. Put it on?`, ['WEAR', 'NO'])) === 0) { wearIt(slot, id); Snd.sfx('ok'); }
        return;
      }
      if ((await ask(`${it.d}|Buy the ${it.n} for ¢${it.price}?`, ['YES', 'NO'])) !== 0) return;
      if (S.coins < it.price) { await say("CLERK: Oh dear, you don't have enough coins for that one."); return; }
      S.coins -= it.price; S.closet.push(id); Snd.sfx('buy');
      await say(`You bought the ${it.n}!`);
      if ((await ask('Wear it now?', ['YES', 'NO'])) === 0) { wearIt(slot, id); Snd.jingle('heal'); await say(`Looking sharp, {P}!`); }
    } finally { this.busy = false; this.sync(); }
  }
  draw() {
    const bg = this.shop ? this.shop.bg : '#6a5a8a';
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 16) { ctx.fillStyle = shadeHex(bg, 0.12); ctx.fillRect(x, 0, 8, H); }
    // header
    card(4, 4, this.closet ? W - 8 : 108, 14, '#fffaf0'); text(this.closet ? 'WARDROBE' : this.shop.tag, 10, 7);
    if (!this.closet) { card(116, 4, 56, 14, '#fffaf0'); textR('¢' + S.coins, 168, 7); }
    // try-on preview: walks in place and turns
    box(4, 22, 62, 64, '#cfe8f2');
    ctx.fillStyle = '#e8d8b8'; ctx.fillRect(7, 66, 56, 17); ctx.fillStyle = '#d4c09a'; ctx.fillRect(7, 66, 56, 2);
    const dir = ['down', 'left', 'up', 'right'][Math.floor(this.t / 1.6) % 4], fr = [0, 1, 0, 2][Math.floor(this.t * 4) % 4];
    ctx.fillStyle = 'rgba(40,30,20,.22)'; ctx.fillRect(21, 75, 28, 4);
    ctx.drawImage(charImg('player', dir, fr), 19, 77 - CH_H * 2 + (fr ? 1 : 0), 32, CH_H * 2);
    // info
    box(70, 22, 102, 64);
    if (!this.cats.length) { wrap(this.closet ? 'Nothing here yet.' : 'Sold out!', 11).forEach((l, i) => text(l, 78, 30 + i * 11)); }
    else {
      const id = this.cur, it = id && WEAR[id];
      wrap(it ? it.n : 'NO ' + (this.slot === 'hat' ? 'HAT' : 'GLASSES'), 11).slice(0, 2).forEach((l, i) => text(l, 78, 29 + i * 11));
      const wearing = (myFitReal()[this.slot] || null) === (id || null);
      let st = '', sc = INK;
      if (this.closet) { st = wearing ? 'WEARING' : 'A: WEAR'; sc = wearing ? '#2f8a5a' : '#7a6f8a'; }
      else if (owns(id)) { st = wearing ? 'WEARING' : 'OWNED'; sc = '#2f8a5a'; }
      else { st = '¢' + it.price; sc = S.coins >= it.price ? INK : '#c8343a'; }
      text(st, 78, 55, sc);
      if (it && ONLY_AT[id]) { text('★', 78, 69, '#d8962a'); text(this.closet ? 'RARE' : 'ONLY HERE', 88, 69, '#b0602a'); }
    }
    // departments
    box(4, 89, 168, 18);
    if (this.cats.length) {
      textC(SLOT_N[this.slot], 88, 94);
      if (this.cats.length > 1) { arrowT(12, 94, -1); arrowT(158, 94, 1); hit(4, 89, 34, 18, 'catL'); hit(138, 89, 34, 18, 'catR'); }
    }
    // the list
    box(4, 110, 168, 62);
    const L = this.list, vis = 4;
    if (this.sel < this.top) this.top = this.sel; if (this.sel >= this.top + vis) this.top = this.sel - vis + 1;
    for (let k = 0; k < vis; k++) {
      const i = this.top + k; if (i >= L.length) break;
      const id = L[i], it = id && WEAR[id], y = 116 + k * 13, on = i === this.sel;
      if (on) cursor(9, y);
      text(it ? it.n : 'NONE', 19, y, it && ONLY_AT[id] ? '#b0602a' : INK);
      const worn = (myFitReal()[this.slot] || null) === (id || null);
      if (this.closet) { if (worn) textR('ON', 166, y, '#2f8a5a'); }
      else if (owns(id)) textR(worn ? 'ON' : 'OWN', 166, y, '#2f8a5a');
      else textR('¢' + it.price, 166, y, S.coins >= it.price ? '#5a4f6a' : '#c8343a');
      hit(4, y - 3, 168, 13, { row: i });
    }
    if (this.top > 0) text('↑', 156, 111, '#8f86a8');
    if (this.top + vis < L.length) text('↓', 156, 163, '#8f86a8');
  }
}
// the outfit you actually own (without the shop's try-on)
function myFitReal() { const t = TRYON; TRYON = null; const f = myFit(); TRYON = t; return f; }

async function clothesShop(key, greet, cats) {
  await say(greet || `CLERK: Welcome to ${CLOTHES_SHOPS[key].name}! Try anything on. It's free to look!`);
  await scene(ClothesShop, { shop: key, cats });
  await say('CLERK: Come back anytime!');
}
async function wardrobe() {
  await fade(1, 220); const p = scene(ClothesShop, { mode: 'closet' }); await fade(0, 220); await p;
  await fade(1, 220); await wait(60); await fade(0, 220);
}
async function storeMirror() {
  if ((await ask('A tall mirror. Change your outfit?', ['YES', 'NO'])) !== 0) return;
  await wardrobe(); saveGame();
}

/* ---------- store decor tiles ---------- */
const TEE_COLS = ['#e0483e', '#3f7fd0', '#f2c443', '#4fae46', '#f08ab4', '#9a96a8', '#34303e', '#f2efe8'];
function storeCols(M) { return M.tees || TEE_COLS; }
function foldShelf(c, X, Y, tx, cols) {
  R(c, X, Y + 1, 16, 15, '#4a3226'); R(c, X + 1, Y + 2, 14, 13, '#8a6444'); R(c, X + 1, Y + 2, 14, 1, '#6a4a32');
  for (let r = 0; r < 2; r++) {
    R(c, X + 1, Y + 8 + r * 6, 14, 1, '#4a3226');
    for (let i = 0; i < 3; i++) {
      const col = cols[(tx * 3 + i * 2 + r * 5) % cols.length], x = X + 2 + i * 4 + (i > 0 ? i : 0) - 1, y = Y + 4 + r * 6;
      R(c, x, y, 4, 4, '#231a2b'); R(c, x, y, 4, 4, col); R(c, x, y + 1, 4, 1, shadeHex(col, -0.25)); R(c, x, y + 3, 4, 1, shadeHex(col, -0.25)); R(c, x, y, 4, 1, shadeHex(col, 0.3));
    }
  }
}
function rackT(c, X, Y, tx, ty, cols) {
  R(c, X + 1, Y + 1, 1, 14, '#3a3448'); R(c, X + 14, Y + 1, 1, 14, '#3a3448'); R(c, X, Y + 1, 16, 2, '#231a2b'); R(c, X + 1, Y + 1, 14, 1, '#7a7488');
  for (let i = 0; i < 3; i++) {
    const col = cols[(tx * 2 + ty * 3 + i) % cols.length], x = X + 2 + i * 4;
    R(c, x + 1, Y + 3, 2, 1, '#9a96a8');
    R(c, x - 1, Y + 4, 6, 3, '#231a2b'); R(c, x, Y + 4, 4, 9, '#231a2b');
    R(c, x, Y + 5, 4, 7, col); R(c, x - 0, Y + 5, 1, 7, shadeHex(col, -0.2)); R(c, x + 1, Y + 5, 2, 1, shadeHex(col, 0.3));
  }
  R(c, X + 1, Y + 14, 14, 2, '#3a3448');
}
function mannequinT(c, X, Y, tx, cols) {
  const a = cols[(tx * 3 + 1) % cols.length], b = cols[(tx * 5 + 4) % cols.length] === a ? '#4a4458' : cols[(tx * 5 + 4) % cols.length];
  R(c, X + 3, Y + 15, 10, 1, '#3a3448'); R(c, X + 7, Y + 11, 2, 4, '#5a5468');
  R(c, X + 6, Y - 4, 4, 4, '#231a2b'); R(c, X + 6, Y - 3, 4, 3, '#e8dcc8');
  R(c, X + 3, Y, 10, 7, '#231a2b'); R(c, X + 4, Y + 1, 8, 5, a); R(c, X + 3, Y + 1, 1, 5, shadeHex(a, -0.2)); R(c, X + 12, Y + 1, 1, 5, shadeHex(a, -0.2)); R(c, X + 5, Y + 1, 6, 1, shadeHex(a, 0.25));
  R(c, X + 4, Y + 7, 8, 5, '#231a2b'); R(c, X + 5, Y + 7, 6, 4, b); R(c, X + 7, Y + 9, 2, 2, '#231a2b');
}
function mirrorT(c, X, Y, wall) {
  wallFace(c, X, Y, wall); R(c, X + 2, Y, 12, 16, '#231a2b'); R(c, X + 3, Y + 1, 10, 15, '#c48a52');
  R(c, X + 4, Y + 2, 8, 13, '#bfe6f5'); R(c, X + 5, Y + 3, 1, 5, '#e8f8ff'); R(c, X + 6, Y + 3, 1, 2, '#e8f8ff'); R(c, X + 4, Y + 11, 8, 4, '#a8d4e8');
}
function hatStand(c, X, Y, tx, cols) {
  R(c, X + 4, Y + 14, 8, 2, '#3a2618'); R(c, X + 7, Y + 2, 2, 13, '#7a5034'); R(c, X + 7, Y + 2, 1, 13, '#9a6a44');
  const h1 = cols[(tx * 3) % cols.length], h2 = cols[(tx * 3 + 3) % cols.length];
  R(c, X + 4, Y - 2, 8, 5, '#231a2b'); R(c, X + 5, Y - 1, 6, 3, h1); R(c, X + 3, Y + 2, 10, 1, '#231a2b'); R(c, X + 4, Y + 2, 8, 1, shadeHex(h1, -0.2));
  R(c, X + 1, Y + 6, 6, 5, '#231a2b'); R(c, X + 2, Y + 7, 4, 3, h2); R(c, X, Y + 9, 6, 2, '#231a2b'); R(c, X + 1, Y + 9, 4, 1, shadeHex(h2, -0.2));
  R(c, X + 9, Y + 7, 6, 3, '#231a2b'); R(c, X + 10, Y + 8, 2, 1, '#3a3448'); R(c, X + 13, Y + 8, 2, 1, '#3a3448');
}
function clothesTile(c, M, ch, x, y, X, Y) {
  const cols = storeCols(M);
  if (ch === 'J') { wallFace(c, X, Y, M.wall); foldShelf(c, X, Y, x, cols); return true; }
  if (ch === 'F') { mirrorT(c, X, Y, M.wall); return true; }
  if (ch === 'R' || ch === 'N' || ch === 'H') {
    floorT(c, X, Y, x, y);
    if (ch === 'R') rackT(c, X, Y, x, y, cols); else if (ch === 'N') mannequinT(c, X, Y, x, cols); else hatStand(c, X, Y, x, cols);
    return true;
  }
  return false;
}

/* ---------- clerks and shoppers dressed from their own racks ---------- */
const npcLook = (h, H, sk, fit) => ({ h, H, c: '#888888', C: '#666666', p: '#444444', sk, fit: Object.assign({ hat: null, glasses: null }, fit) });
Object.assign(LOOKS, {
  tailor: npcLook('#5a4a3a', '#3a2e24', 'b', { top: 'long_grey', bottom: 'pants_black', glasses: 'specs_black' }),
  tideclerk: npcLook('#d0603a', '#9a3f24', 'a', { top: 'tee_sailor', bottom: 'shorts_denim', hat: 'cap_sailor' }),
  mountie: npcLook('#2b2430', '#17121b', 'c', { top: 'hood_fleece', bottom: 'pants_cargo', hat: 'beanie_pom' }),
  bazaar: npcLook('#3a2a4a', '#241a30', 'c', { top: 'tee_sunset', bottom: 'shorts_sand', hat: 'sunhat_dune', glasses: 'shades_mirage' }),
  styl1: npcLook('#34303e', '#1c1924', 'b', { top: 'jacket_night', bottom: 'pants_black', glasses: 'shades_black' }),
  styl2: npcLook('#f0c85a', '#c0962e', 'a', { top: 'long_rugby', bottom: 'pants_khaki', hat: 'cap_lantern' }),
  styl3: npcLook('#f08ab4', '#c05a88', 'a', { top: 'hood_teal', bottom: 'shorts_black', hat: 'beanie_black' }),
  styl4: npcLook('#e9e7ef', '#b2b0c6', 'c', { top: 'jacket_copper', bottom: 'pants_white', glasses: 'goggles_works' }),
  shop1: npcLook('#7a4a2c', '#52301c', 'b', { top: 'tee_pink', bottom: 'shorts_denim', hat: 'sunhat_straw' }),
  shop2: npcLook('#2fa08f', '#1d6b66', 'a', { top: 'hood_black', bottom: 'pants_denim', glasses: 'specs_red' }),
  shop3: npcLook('#d0503a', '#9a3424', 'a', { top: 'long_mint', bottom: 'pants_white', hat: 'cap_blue' })
});

/* ---------- store interiors ---------- */
// a small boutique: counter + clerk, shelves of folded shirts, racks, a mannequin, a hat stand and a mirror
const boutiqueOf = (key, town, dx, dy, clerk, cols, extra = [], greet) => ({
  name: CLOTHES_SHOPS[key].name, indoor: true, wall: 'paper', music: 'town', tees: cols,
  rows: ['WWWWWWWWWW', 'VJJVwVFJJV', '..........', '.CCC....H.', '..........', '.RR..N.RR.', '..........', '....m.....'],
  exit: { to: town, x: dx, y: dy + 1, dir: 'down' },
  signs: { '1,1': 'Neat stacks of folded shirts.', '2,1': 'Neat stacks of folded shirts.', '7,1': 'Neat stacks of folded shirts.', '8,1': 'Neat stacks of folded shirts.',
    '1,5': 'A rack of clothes. Talk to the clerk to try things on!', '2,5': 'A rack of clothes. Talk to the clerk to try things on!', '7,5': 'A rack of clothes. Talk to the clerk to try things on!', '8,5': 'A rack of clothes. Talk to the clerk to try things on!',
    '5,5': `A mannequin shows off this season's look.`, '8,3': 'A stand full of hats and glasses.' },
  use: { '6,1': () => storeMirror() },
  npcs: [{ id: 'clerk', look: clerk, x: 2, y: 2, dir: 'down', talk: () => clothesShop(key, greet) }].concat(extra)
});
Object.assign(MAPS, {
  fern_threads: boutiqueOf('fern', 'fernwick', 17, 14, 'tailor', ['#4fae46', '#f2efe8', '#e0483e', '#9a96a8', '#6f8f3a', '#4a6aa8'], [
    { id: 'cust', look: 'girl', x: 7, y: 3, dir: 'left', wander: true, talk: async () => say("Fernwick Threads makes the Leafy Cap right here in town. You can't get it anywhere else!") }],
    "CLERK: Welcome to Fernwick Threads! Everything's stitched by hand. Try anything on!"),
  tidewear: boutiqueOf('tide', 'rillmouth', 14, 13, 'tideclerk', ['#3f8fe0', '#f6f3ec', '#2f4f8f', '#f2c443', '#d0483e', '#bfefff'], [
    { id: 'old', look: 'man', x: 7, y: 3, dir: 'left', talk: async () => say("Long ago, a Great Lantern on Beacon Peak lit the whole valley. They say every lantern's flame was first lit from it.|Some say the Great Lantern still burns up there, high above Galeholm.") }],
    "CLERK: Ahoy! Welcome to Tidewear! Sailor stripes, swim trunks, sun hats... everything for the seaside!"),
  summit_gear: boutiqueOf('summit', 'galeholm', 17, 5, 'mountie', ['#e2603a', '#9a96a8', '#3a4a7c', '#d8a02a', '#5ac8f0', '#6a7448'], [
    { id: 'gus2', look: 'man', x: 7, y: 3, dir: 'left', talk: async () => S.bag.lantern ? say("Lanterns feel warm because of the bond inside them. Without bonds, there's no light at all.") : say("Out of Lanterns? The shop down the road has plenty.") }],
    "CLERK: Welcome to Summit Gear! Warm hoodies, pom beanies and goggles for the windy peaks!"),
  dune_bazaar: boutiqueOf('dune', 'sandmere', 16, 7, 'bazaar', ['#f08a3a', '#e8c98a', '#d8b070', '#f2e6c8', '#3f8fe0', '#f08ab4'], [
    { id: 'oldie', look: 'man', x: 7, y: 3, dir: 'left', talk: async () => say("The old shrine at Veilmere was built to honor Veilux. It's said to fold the world like a sheet of paper.|If you ever meet it, they say you won't know if you're awake or dreaming. Brr.") }],
    "CLERK: Welcome, traveler, to the Dune Bazaar! Light clothes for hot days. Shades too!"),
  outfitters: {
    name: 'Coppervale Outfitters', indoor: true, wall: 'paper', music: 'town', tees: TEE_COLS.concat(['#c8783a', '#3f7f4a', '#7fd0b0', '#ffc24a']),
    rows: ['WWWWWWWWWWWWWWWW', 'VJJJVFVwwVFVJJJV', '................', '.CCC..R..R..CCC.', '................', '.N..RR....RR..N.', '................', '.CCC........CCC.', '................', '.HH..R....R..HH.', '................', '.......mm.......'],
    exit: { to: 'coppervale', x: 28, y: 7, dir: 'down' },
    signs: { '1,1': 'TOPS: tees, long tees, hoodies and jackets.', '2,1': 'TOPS: tees, long tees, hoodies and jackets.', '3,1': 'TOPS: tees, long tees, hoodies and jackets.',
      '12,1': 'BOTTOMS: pants and shorts in every color.', '13,1': 'BOTTOMS: pants and shorts in every color.', '14,1': 'BOTTOMS: pants and shorts in every color.',
      '7,1': 'Through the window you can see the Lantern Works chimneys.', '8,1': 'Through the window you can see the Lantern Works chimneys.',
      '1,5': 'A mannequin in a Copper Coat. Only sold here!', '14,5': 'A mannequin in Works Goggles. Only sold here!',
      '1,9': 'HATS: caps, beanies and sun hats.', '2,9': 'HATS: caps, beanies and sun hats.', '13,9': 'EYEWEAR: specs, shades and goggles.', '14,9': 'EYEWEAR: specs, shades and goggles.' },
    use: { '5,1': () => storeMirror(), '10,1': () => storeMirror() },
    npcs: [
      { id: 'ctop', look: 'styl1', x: 2, y: 2, dir: 'down', talk: () => clothesShop('city', "CLERK: Welcome to Coppervale Outfitters, the biggest store in the valley!|This is the TOPS counter. Tees, long tees, hoodies and jackets!", ['top']) },
      { id: 'cbot', look: 'styl3', x: 13, y: 2, dir: 'down', talk: () => clothesShop('city', 'CLERK: Hi there! This is the BOTTOMS counter. Pants and shorts in every color!', ['bottom']) },
      { id: 'chat', look: 'styl2', x: 2, y: 6, dir: 'down', talk: () => clothesShop('city', 'CLERK: Welcome to the HAT counter! Caps, beanies and sun hats!', ['hat']) },
      { id: 'cgls', look: 'styl4', x: 13, y: 6, dir: 'down', talk: () => clothesShop('city', 'CLERK: The EYEWEAR counter! Specs, shades and our famous Works Goggles!', ['glasses']) },
      { id: 'sh1', look: 'shop1', x: 6, y: 6, dir: 'left', wander: true, talk: async () => say("This place has everything! I still can't pick a hat.") },
      { id: 'sh2', look: 'shop2', x: 9, y: 8, dir: 'right', wander: true, talk: async () => say("The little boutiques in other towns sell clothes you can't find even here. Tidewear in Rillmouth has the best stripes!") },
      { id: 'sh3', look: 'shop3', x: 7, y: 4, dir: 'up', wander: true, talk: async () => say("Psst. Use the tall mirrors to change your outfit. Or open your menu and pick STYLE, then CLOTHES.") }]
  }
});
