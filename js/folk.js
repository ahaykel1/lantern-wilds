'use strict';
/* ================= folk =================
   More faces in the crowd. Looks can now carry a hairstyle (long hair or pigtails), a dress or skirt, a
   softer face (lashes and lips) or a beard, and a whole cast of new townsfolk shares out the everyday parts,
   so the same three villagers stop turning up in every town. Story characters keep their own looks. */

// overlays on the 16x22 character rows: '?' keeps the pixel underneath
const STYLE_ART = {
  long: {
    down: [11, ['khh??????????hhk', 'khH??????????Hhk', 'kHh??????????hHk', '?k????????????k?']],
    up: [10, ['kHhhHHhhhHHhhhHk', 'kHhhhhhhhhhhhhHk', 'khHhhhhhhhhhhHhk', '..kHhhhhhhhhHk..', '..kckHhhhhHkck..']],
    left: [11, ['??????????hhHhk.', '??????????hhHhk.', '??????????hHhk..', '???????????hk...']]
  },
  pig: {
    down: [11, ['kr????????????rk', 'khh??????????hhk', 'kHh??????????hHk', '?k????????????k?']],
    up: [11, ['krh??????????hrk', 'khh??????????hhk', 'kHh??????????hHk', '?k????????????k?']],
    left: [11, ['?????????????rk.', '????????????hhk.', '????????????hHk.', '?????????????k..']]
  },
  beard: {
    down: [11, ['.khhSHhmmhHShhk.', '..khhhhhhhhhhk..', '???????HH???????']],
    left: [11, ['.khmhhhhSShhHk..', '..khhhhhkkhhk...']]
  }
};
// a dress or skirt: rows 18-21 (and the waist, for a one-piece dress)
const SKIRT_ART = {
  down: [['..kqqqqqqqqqqk..', '.kqqqqqqqqqqqqk.', '.kQQQQQQQQQQQQk.', '....kbk..kbk....'],
    ['..kqqqqqqqqqqk..', '.kqqqqqqqqqqqqk.', 'kQQQQQQQQQQQQk..', '...kbbk...kk....']],
  left: [['....kqqqqqqk....', '...kqqqqqqqqk...', '...kQQQQQQQQk...', '...kbbbbbbk.....'],
    ['....kqqqqqqk....', '...kqqqqqqqqk...', '..kQQQQQQQQQk...', '..kbbk..kbbk....'],
    ['....kqqqqqqk....', '...kqqqqqqqqk...', '...kQQQQQQQQQk..', '...kbbk..kbbk...']]
};
SKIRT_ART.up = SKIRT_ART.down;
function styleRows(rows, d, fi, L, fit) {
  const R2 = rows.map(r => r.split(''));
  const put = (y0, art) => art.forEach((r, j) => { const y = y0 + j; if (y < 0 || y >= R2.length) return; for (let i = 0; i < 16; i++) if (r[i] !== '?') R2[y][i] = r[i]; });
  if (L.dress) {
    const S = SKIRT_ART[d]; put(18, S[Math.min(fi, S.length - 1)]);
    if (!(fit && fit.top) && !L.skirt) { // a one-piece dress: no belt at the waist
      const w = R2[17]; for (let i = 0; i < 16; i++) if (w[i] === 'g') w[i] = 'q';
    }
  }
  for (const k of [L.hair, L.beard ? 'beard' : null]) {
    const A = k && STYLE_ART[k] && STYLE_ART[k][d]; if (A) put(A[0], A[1]);
  }
  if (L.fem) { // lashes at the outer corners of the eyes
    if (d === 'down') { R2[8][4] = 'k'; R2[8][11] = 'k'; } else if (d === 'left') R2[8][3] = 'k';
  }
  return R2.map(r => r.join(''));
}
{
  // the character builder again, with the style step added after the clothes
  charFrame = function (look, dir, f) {
    const fit = lookFit(look), key = look + dir + f + lookKey(look) + '|' + fitKey(fit); if (CHC[key]) return CHC[key];
    const L = LOOKS[look], d = dir === 'right' ? 'left' : dir, set = CH_FR[d], fi = Math.min(f, set.length - 1);
    const pal = fit ? dressPal(lookPal(look), fit, L) : lookPal(look);
    let rows = fit ? dressRows(set[fi], d, fi, fit) : set[fi];
    if (L.hair || L.dress || L.fem || L.beard) {
      rows = styleRows(rows, d, fi, L, fit);
      pal.q = L.skirt || pal.c; pal.Q = shadeHex(pal.q, -0.3); pal.r = L.rib || '#e8506a';
      if (L.fem) pal.m = L.lip || '#c86a70';
    }
    let flip = dir === 'right';
    if (f === 2 && set.length === 2) {
      // the second step is the first one mirrored, but the light on the hair stays on the same side of the head
      const mir = rows.map(r => r.split('').reverse());
      rows.forEach((r, y) => { for (let i = 0; i < CH_W; i++) { if (mir[y][i] === 'L') mir[y][i] = 'h'; if (r[i] === 'L' && 'hHL'.includes(mir[y][i])) mir[y][i] = 'L'; } });
      rows = mir.map(r => r.join(''));
    }
    const c = mk(CH_W, CH_H), x = c.getContext('2d');
    rows.forEach((r, y) => { for (let i = 0; i < CH_W; i++) { const ch = r[i]; if (ch !== '.' && pal[ch]) { x.fillStyle = pal[ch]; x.fillRect(i, y, 1, 1); } } });
    let out = c;
    if (flip) { const m = mk(CH_W, CH_H), mx = m.getContext('2d'); mx.translate(CH_W, 0); mx.scale(-1, 1); mx.drawImage(c, 0, 0); out = m; }
    return (CHC[key] = out);
  };
  for (const k of Object.keys(CHC)) delete CHC[k];
}

/* ---------- the women of the valley, so you can tell at a glance ---------- */
const FEM = {
  mom: { hair: 'long', dress: 1 }, girl: { hair: 'pig', dress: 1 }, lass: { hair: 'long', dress: 1, skirt: '#f3efe6' }, inn: { hair: 'long', dress: 1 },
  ivy: { hair: 'long' }, tessa: { hair: 'pig', rib: '#f2c443' }, nerys: { hair: 'long' }, vesper: { hair: 'long' }, sunniva: { hair: 'long' }, vega: { hair: 'long' },
  aldra: { hair: 'long', dress: 1 }, kestra: { hair: 'long' }, willa: { hair: 'pig' }, ocher: { hair: 'long' }, sloane: { hair: 'long' }, acef: { hair: 'long' },
  spirea: { hair: 'long', dress: 1 }, cupa: { hair: 'long' }, little: { hair: 'pig', dress: 1 }, medium: { hair: 'long', dress: 1 }
};
for (const [k, v] of Object.entries(FEM)) if (LOOKS[k]) Object.assign(LOOKS[k], { fem: 1 }, v);

/* ---------- new townsfolk ---------- */
const folk = (h, H, c, C, p, sk, o = {}) => Object.assign({ h, H, c, C, p, sk }, o);
Object.assign(LOOKS, {
  // women
  wmn1: folk('#7a4a2c', '#52301c', '#3fa89a', '#2a7a70', '#4a3a5a', 'a', { fem: 1, hair: 'long', dress: 1 }),
  wmn2: folk('#34303e', '#1c1924', '#f2efe8', '#cdc7ba', '#4a6aa8', 'c', { fem: 1, hair: 'long', dress: 1, skirt: '#4a6aa8' }),
  wmn3: folk('#f0c85a', '#c0962e', '#e86a8a', '#b84a68', '#4a3a5a', 'a', { fem: 1, hair: 'long', dress: 1 }),
  wmn4: folk('#d0503a', '#9a3424', '#5a8a3a', '#3f6a28', '#6a5a3a', 'b', { fem: 1, hair: 'pig', rib: '#f2c443', dress: 1, skirt: '#8a6a3a' }),
  wmn5: folk('#2b2430', '#17121b', '#c8783a', '#8a4e22', '#3a3448', 'b', { fem: 1, hair: 'long', fit: { top: 'long_plum', bottom: 'pants_black', hat: null, glasses: 'specs_gold' } }),
  wmn6: folk('#9a3e3a', '#6b2826', '#f2c443', '#c0901f', '#5a4a6a', 'c', { fem: 1, hair: 'long', dress: 1, skirt: '#5a4a8a' }),
  gran: folk('#d8d4dc', '#a8a2b4', '#9a6ac0', '#6a4a90', '#4a3e52', 'a', { fem: 1, hair: 'long', dress: 1 }),
  gran2: folk('#c9c6cf', '#9894a4', '#5a8ab0', '#3f6a8a', '#4a3e52', 'b', { fem: 1, hair: 'long', dress: 1, skirt: '#4a5a7a', fit: { top: null, bottom: null, hat: 'sunhat_straw', glasses: null } }),
  girl2: folk('#34303e', '#1c1924', '#8fd0f0', '#5aa0c8', '#f08ab4', 'c', { fem: 1, hair: 'pig', rib: '#f08ab4', dress: 1 }),
  girl3: folk('#f0c85a', '#c0962e', '#a6e07a', '#6aa84a', '#3a6a8a', 'a', { fem: 1, hair: 'long', dress: 1, skirt: '#3a6a8a' }),
  hikerf: folk('#7a4a2c', '#52301c', '#4f9ae0', '#2f6aa8', '#4f5a3a', 'a', { fem: 1, hair: 'long', fit: { top: 'hood_teal', bottom: 'shorts_denim', hat: null, glasses: null } }),
  clerkf: folk('#d0603a', '#9a3f24', '#3f9fd8', '#2b72a8', '#3a3a4a', 'a', { fem: 1, hair: 'long', dress: 1, skirt: '#2b3a5a' }),
  // men
  man2: folk('#3a2a1a', '#24180e', '#c8483a', '#8a2a22', '#3a3448', 'b', { beard: 1 }),
  man3: folk('#7a7266', '#5a544a', '#4a6aa8', '#2f4a80', '#5a4a3a', 'a', { fit: { top: 'long_navy', bottom: 'pants_khaki', hat: null, glasses: 'specs_black' } }),
  man4: folk('#2b2430', '#17121b', '#f2efe8', '#cdc7ba', '#3a4a7c', 'c', { fit: { top: 'tee_white', bottom: 'pants_denim', hat: 'cap_red', glasses: null } }),
  man5: folk('#d0503a', '#9a3424', '#6f8f3a', '#4a6224', '#5a4a3a', 'a', { beard: 1, fit: { top: 'hood_moss', bottom: 'pants_cargo', hat: null, glasses: null } }),
  gramps: folk('#e9e7ef', '#b2b0c6', '#8a7a5a', '#5a4e38', '#4a3f38', 'b', { beard: 1, fit: { top: null, bottom: null, hat: 'beanie_grey', glasses: null } }),
  gramps2: folk('#c9c6cf', '#9894a4', '#4a7a5a', '#2f5a3a', '#3a3448', 'a', { fit: { top: 'long_grey', bottom: 'pants_black', hat: null, glasses: 'specs_gold' } }),
  kid3: folk('#7a4a2c', '#52301c', '#e0483e', '#a8302a', '#3b5a9a', 'b', { fit: { top: 'tee_red', bottom: 'shorts_denim', hat: 'cap_blue', glasses: null } }),
  kid4: folk('#f2c443', '#c0901f', '#4fae46', '#2f7a2a', '#3a3448', 'a', { fit: { top: 'tee_green', bottom: 'shorts_black', hat: 'beanie_mustard', glasses: null } }),
  youth: folk('#21a6a0', '#157a76', '#34303e', '#221f2a', '#2f2b38', 'a', { fit: { top: 'hood_black', bottom: 'pants_black', hat: null, glasses: null } })
});
for (const k of ['gran2', 'gramps']) LOOKS[k].fit = Object.assign({ top: null, bottom: null, hat: null, glasses: null }, LOOKS[k].fit);
for (const k in LOOKS) if (LOOKS[k].fit) for (const s of ['top', 'bottom', 'hat', 'glasses']) if (LOOKS[k].fit[s] && !WEAR[LOOKS[k].fit[s]]) LOOKS[k].fit[s] = null;

/* ---------- share the everyday looks out across the valley ---------- */
// ordinary villagers (no tamers, no story roles) get one of several looks for their part, picked from their
// id so it never changes between visits; their words decide which way when they give it away
{
  const POOL = {
    man: ['man', 'man2', 'man3', 'man4', 'man5'], elder: ['elder', 'gran', 'gran2', 'gramps', 'gramps2'],
    girl: ['girl', 'girl2', 'girl3', 'wmn4'], kid: ['kid', 'kid3', 'kid4', 'girl2'], kid2: ['kid2', 'kid3', 'kid4'],
    hiker: ['hiker', 'hikerf', 'man5'], lass: ['lass', 'wmn1', 'wmn3', 'wmn6'], worker: ['worker', 'man2', 'wmn5'],
    clerk: ['clerk', 'clerkf'], explorer: ['explorer', 'hikerf'], stargazer: ['stargazer', 'wmn2'], nomad: ['nomad', 'wmn6'],
    mom: ['mom', 'wmn1', 'wmn3', 'wmn6'], fisher: ['fisher', 'man2'], sailor: ['sailor', 'wmn2'], miner: ['miner', 'man2']
  };
  const FEMALE = new Set(['gran', 'gran2', 'girl', 'girl2', 'girl3', 'wmn1', 'wmn2', 'wmn3', 'wmn4', 'wmn5', 'wmn6', 'hikerf', 'clerkf', 'lass', 'mom']);
  const HE = /\b(my wife|grandpa|grandad|old man|my sons?|my boy|the old fella|i'm a fisherman|husband's)\b/i;
  const SHE = /\b(my husband|grandma|granny|old lady|my girl|wife's|i'm a mother|my hubby)\b/i;
  const hashId = s => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  let n = 0;
  for (const id in MAPS) for (const p of MAPS[id].npcs || []) {
    const pool = POOL[p.look]; if (!pool || p.tamer || p.keepLook) continue;
    const words = p.talk ? String(p.talk) : '';
    if (/say\(\s*["'`][A-Z][A-Z .]{2,}:/.test(words)) continue; // a named character keeps their look
    let opts = pool;
    if (HE.test(words)) opts = pool.filter(l => !FEMALE.has(l)); else if (SHE.test(words)) opts = pool.filter(l => FEMALE.has(l));
    if (!opts.length) continue;
    const pick = opts[hashId(id + ':' + p.id) % opts.length];
    if (pick !== p.look) { p.look = pick; n++; }
  }
  window.FOLK_SHUFFLED = n;
}
