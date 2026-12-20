/* ================= Trial Halls: every hall dressed for its type, inside and out ================= */
// little 8-wide crest emblems, drawn from strings ('1' = filled)
const EMBLEMS = {
  stone: ['........', '..1.....', '.111..1.', '.111.111', '11111111', '11111111'],
  tide: ['...1....', '..111...', '..111...', '.11111..', '.11111..', '1111111.', '1111111.', '.11111..', '..111...'],
  spark: ['....111.', '...111..', '..111...', '.111111.', '...111..', '..111...', '.11.....', '1.......'],
  gust: ['.11111..', '1.....1.', '1.111..1', '1.1.1..1', '1...1..1', '.111..1.', '......1.', '11111...'],
  ghost: ['..1111..', '.111111.', '11.11.11', '11.11.11', '11111111', '11111111', '11111111', '1.11.1.1'],
  ground: ['...11...', '..1111..', '11111111', '........', '11111111', '........', '11111111'],
  ember: ['...1....', '...11...', '..111.1.', '.11111.1', '.111111.', '11111111', '11.11111', '.111111.'],
  astral: ['...1....', '...1....', '..111...', '1111111.', '..111...', '...1....', '...1....']
};
function hallEmblem(c, t, x, y, col, sc = 1) {
  const e = EMBLEMS[t]; if (!e) return;
  e.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === '1') R(c, x + i * sc, y + j * sc, sc, sc, col); }));
}

/* ---------- the themes ---------- */
const HALL_T = {};
const hallTheme = (t, o) => { HALL_T[t] = o; };
const px = (c, x, y, col) => R(c, x, y, 1, 1, col);

// STONE (Fernwick): rough-cut blocks, mossy flagstones, boulder pillars
hallTheme('stone', {
  accent: '#7a9a4a', medal: ['#8a8478', '#6a6458', '#b8d080'],
  wall(c, X, Y, x) {
    R(c, X, Y, 16, 16, '#8f897e');
    for (let r = 0; r < 3; r++) { const yy = Y + r * 5; R(c, X, yy, 16, 1, '#6e685e'); const o = (r + x) % 2 ? 5 : 10; R(c, X + o, yy, 1, 5, '#6e685e'); R(c, X + 1, yy + 1, o - 2, 1, '#a8a296'); R(c, X + o + 1, yy + 1, 14 - o, 1, '#a8a296'); }
    if (hash(x, 3, 71) < 0.5) { R(c, X + 2, Y + 11, 4, 2, '#5a8a3e'); R(c, X + 3, Y + 10, 2, 1, '#7aaa4e'); }
    R(c, X, Y + 13, 16, 3, '#5a554e'); R(c, X, Y + 13, 16, 1, '#7a7468');
  },
  floor(c, X, Y, x, y) {
    R(c, X, Y, 16, 16, '#6e6a5e');
    const a = hash(x, y, 72) * 3 | 0;
    [[1, 1, 8, 6], [10, 1, 5, 9], [1, 8, 6, 7], [8, 11, 7, 4]].forEach(([i, j, w, h], k) => { const col = (k + a) % 3 === 0 ? '#a8a294' : (k + a) % 3 === 1 ? '#9c9688' : '#b2ac9e'; R(c, X + i, Y + j, w, h, col); R(c, X + i, Y + j, w, 1, '#c2bcae'); });
    if (hash(x, y, 73) < 0.35) { R(c, X + 8, Y + 8, 2, 1, '#6a9a4a'); px(c, X + 9, Y + 7, '#8aba5a'); }
  },
  pillar(c, X, Y) {
    R(c, X + 2, Y - 3, 12, 19, '#231a2b'); R(c, X + 3, Y - 2, 10, 17, '#8f897e'); R(c, X + 3, Y - 2, 3, 17, '#aaa496');
    R(c, X + 3, Y + 3, 10, 1, '#6e685e'); R(c, X + 3, Y + 9, 10, 1, '#6e685e'); R(c, X + 9, Y - 2, 1, 5, '#6e685e');
    R(c, X + 3, Y - 2, 10, 2, '#5a8a3e'); R(c, X + 4, Y, 2, 2, '#7aaa4e'); R(c, X + 10, Y, 1, 3, '#5a8a3e');
    R(c, X + 1, Y + 13, 14, 3, '#5a554e');
  },
  ext: {
    roof: '#5f6f5a', wall: ['#9a9488', '#7a7468'], door: '#5a4a3a', win: '#a8c8b0', sign: '#5a7a3a',
    pat(c, x, y, w, h) { for (let r = 0, yy = y + 1; yy < y + h - 3; yy += 6, r++) { R(c, x, yy, w, 1, '#7a7468'); for (let xx = x + (r % 2) * 7 + 3; xx < x + w; xx += 13 + (r % 3)) R(c, xx, yy, 1, 6, '#7a7468'); R(c, x, yy + 1, w, 1, '#aaa496'); } },
    deco(c, o) {
      const { X, Y, w, roofH, dx, k, h } = o;
      for (let xx = X + 2; xx < X + w - 2; xx += 5) { R(c, xx, Y + roofH - 3, 3, 2, '#5a8a3e'); if (hash(xx, 1, 74) < 0.4) R(c, xx + 1, Y + roofH - 1, 1, 3 + (xx % 3), '#4a7a32'); }
      for (const bx of [dx - 14, dx + 18]) { R(c, bx, Y + h - 11, 12, 9, k); R(c, bx + 1, Y + h - 10, 10, 7, '#9c9688'); R(c, bx + 2, Y + h - 10, 5, 2, '#bab4a6'); R(c, bx + 1, Y + h - 10, 10, 1, '#5a8a3e'); }
    }
  }
});

// TIDE (Rillmouth): white tiles with a wave band, blue mosaic floor, coral columns
hallTheme('tide', {
  accent: '#2f8fd0', medal: ['#3f8fd0', '#2a6aa8', '#cfeeff'],
  wall(c, X, Y, x) {
    R(c, X, Y, 16, 16, '#e8f2f8');
    for (let i = 0; i < 16; i += 4) R(c, X + i, Y, 1, 9, '#c8dcea'); R(c, X, Y + 4, 16, 1, '#c8dcea');
    R(c, X, Y + 9, 16, 4, '#3f8fd0');
    for (let i = 0; i < 16; i += 4) { R(c, X + i + 1, Y + 8, 2, 1, '#3f8fd0'); px(c, X + i + 2, Y + 9, '#bfe8ff'); }
    R(c, X, Y + 13, 16, 3, '#2a5a8a'); R(c, X, Y + 13, 16, 1, '#4a7aaa');
  },
  floor(c, X, Y, x, y) {
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) R(c, X + i * 4, Y + j * 4, 4, 4, (i + j + x + y) % 2 ? '#a8d4e4' : '#bfe0ec');
    R(c, X, Y, 16, 1, '#93c4d8'); R(c, X, Y, 1, 16, '#93c4d8');
    if (hash(x, y, 75) < 0.12) { const sx = X + 6, sy = Y + 6; R(c, sx + 1, sy, 1, 4, '#f08a6a'); R(c, sx, sy + 1, 3, 1, '#f08a6a'); R(c, sx - 1, sy + 2, 5, 1, '#f08a6a'); }
    else if (hash(x, y, 76) < 0.2) R(c, X + 3, Y + 10, 6, 1, '#e8f8ff');
  },
  pillar(c, X, Y) {
    R(c, X + 3, Y - 3, 10, 19, '#231a2b'); R(c, X + 4, Y - 2, 8, 17, '#f0e6d8'); R(c, X + 4, Y - 2, 2, 17, '#fff8ee');
    for (let j = 0; j < 4; j++) R(c, X + 4, Y + j * 4, 8, 1, '#d8c8b4');
    R(c, X + 2, Y - 4, 4, 3, '#f08a6a'); R(c, X + 10, Y - 5, 3, 4, '#f08a6a'); px(c, X + 3, Y - 5, '#ffb08a'); px(c, X + 11, Y - 6, '#ffb08a');
    R(c, X + 2, Y + 13, 12, 3, '#3f8fd0');
  },
  ext: {
    wall: ['#eef6fa', '#c8dcea'], door: '#2f6a9a', win: '#7fc8f0', sign: '#2f7fc2',
    pat(c, x, y, w, h) {
      for (let i = 0; i < w; i += 6) R(c, x + i, y, 1, h - 9, '#d4e4ee');
      R(c, x, y + h - 9, w, 5, '#3f8fd0'); for (let i = 0; i < w; i += 6) { R(c, x + i + 1, y + h - 10, 3, 1, '#3f8fd0'); R(c, x + i + 2, y + h - 9, 2, 1, '#bfe8ff'); }
    },
    deco(c, o) {
      const { X, Y, w, roofH, dx, k, h } = o;
      for (let xx = X + 1; xx < X + w - 3; xx += 6) { R(c, xx, Y + roofH - 4, 6, 2, '#bfe8ff'); px(c, xx + 2, Y + roofH - 5, '#ffffff'); }
      // a life ring and a pair of starfish
      const rx = X + w - 18, ry = Y + roofH + 6; R(c, rx, ry + 2, 10, 6, k); R(c, rx + 2, ry, 6, 10, k); R(c, rx + 1, ry + 3, 8, 4, '#f4f4f4'); R(c, rx + 3, ry + 1, 4, 8, '#f4f4f4'); R(c, rx + 3, ry + 3, 4, 4, '#3f8fd0'); R(c, rx + 1, ry + 4, 2, 2, '#e8483a'); R(c, rx + 7, ry + 4, 2, 2, '#e8483a');
      for (const sx of [dx - 8, dx + 20]) { const sy = Y + h - 8; R(c, sx + 2, sy, 1, 5, '#f08a6a'); R(c, sx, sy + 2, 5, 1, '#f08a6a'); R(c, sx + 1, sy + 1, 3, 3, '#f08a6a'); px(c, sx + 2, sy + 2, '#ffd0a0'); }
    }
  }
});

// SPARK (Coppervale): riveted copper plates, steel grating, hazard stripes
hallTheme('spark', {
  accent: '#f2c443', medal: ['#c87a46', '#8a5030', '#ffe070'],
  wall(c, X, Y, x) {
    R(c, X, Y, 16, 16, '#c87a46'); R(c, X, Y, 16, 1, '#e8a070');
    R(c, X + (x % 2 ? 0 : 15), Y, 1, 13, '#8a5030'); R(c, X, Y + 6, 16, 1, '#9a5a32');
    for (const [i, j] of [[2, 2], [13, 2], [2, 9], [13, 9]]) { px(c, X + i, Y + j, '#f8c898'); px(c, X + i + 1, Y + j + 1, '#7a4428'); }
    for (let i = 0; i < 16; i += 4) { R(c, X + i, Y + 13, 2, 3, '#f2c443'); R(c, X + i + 2, Y + 13, 2, 3, '#2a2430'); }
  },
  floor(c, X, Y, x, y) {
    R(c, X, Y, 16, 16, '#7a8290');
    for (let i = 0; i < 16; i += 4) { R(c, X + i, Y, 1, 16, '#5a606c'); R(c, X, Y + i, 16, 1, '#5a606c'); }
    for (let i = 1; i < 16; i += 4) R(c, X + i, Y + i, 2, 1, '#9aa2ae');
    if (hash(x, y, 77) < 0.1) { R(c, X + 5, Y + 7, 6, 2, '#f2c443'); }
  },
  pillar: null,
  ext: {
    roof: '#6f7886', wall: ['#c87a46', '#9a5a32'], door: '#4a5060', win: '#ffe48a', sign: '#c8783a',
    pat(c, x, y, w, h) {
      for (let i = 0; i < w; i += 16) { R(c, x + i, y, 1, h, '#9a5a32'); for (let j = 3; j < h - 4; j += 7) { px(c, x + i + 3, y + j, '#f8c898'); px(c, x + i + 12, y + j, '#f8c898'); } }
      R(c, x, y + 1, w, 1, '#e8a070');
      for (let i = 0; i < w; i += 6) { R(c, x + i, y + h - 4, 3, 3, '#f2c443'); R(c, x + i + 3, y + h - 4, 3, 3, '#2a2430'); }
    },
    deco(c, o) {
      const { X, Y, w, roofH, dx, k, h } = o;
      for (let xx = X + 6; xx < X + w - 2; xx += 10) R(c, xx, Y + 3, 1, roofH - 6, '#8a94a4');
      // a lightning rod on the ridge, and two coils by the door
      const lx = X + w - 14; R(c, lx, Y - 9, 1, 11, k); R(c, lx - 1, Y - 11, 3, 3, k); px(c, lx, Y - 10, '#ffe070'); R(c, lx - 2, Y + 1, 5, 2, k);
      for (const cx of [dx - 10, dx + 18]) { const cy = Y + h - 14; R(c, cx, cy, 8, 12, k); R(c, cx + 1, cy + 1, 6, 10, '#c87a46'); for (let j = 2; j < 10; j += 2) R(c, cx + 1, cy + j, 6, 1, '#f8c898'); R(c, cx + 3, cy - 2, 2, 2, '#ffe070'); }
    }
  }
});

// GUST (Galeholm): sky-blue boards, birch floor with wind inlays, pinwheel posts
hallTheme('gust', {
  accent: '#7f9fe0', medal: ['#e8f0fa', '#9ab4e0', '#5a7ad0'],
  wall(c, X, Y, x) {
    R(c, X, Y, 16, 16, '#cfe2f2');
    for (let i = 0; i < 16; i += 4) { R(c, X + i, Y, 1, 13, '#b4cce0'); R(c, X + i + 1, Y, 1, 13, '#e2eefa'); }
    if (x % 3 === 1) { R(c, X + 3, Y + 4, 8, 1, '#ffffff'); R(c, X + 10, Y + 3, 2, 1, '#ffffff'); R(c, X + 5, Y + 7, 6, 1, '#ffffff'); }
    R(c, X, Y + 13, 16, 3, '#7a9ac0'); R(c, X, Y + 13, 16, 1, '#9ab4d8');
  },
  floor(c, X, Y, x, y) {
    R(c, X, Y, 16, 16, '#e8d8b8');
    for (let r = 0; r < 4; r++) { R(c, X, Y + r * 4 + 3, 16, 1, '#cdb894'); R(c, X + ((hash(x, y * 4 + r, 78) * 12) | 0) + 2, Y + r * 4, 1, 3, '#d8c4a0'); }
    if ((x + y * 3) % 5 === 0) { R(c, X + 3, Y + 6, 8, 1, '#9ab4e0'); R(c, X + 11, Y + 5, 2, 1, '#9ab4e0'); R(c, X + 5, Y + 9, 6, 1, '#9ab4e0'); }
  },
  pillar(c, X, Y, f) {
    R(c, X + 6, Y - 2, 4, 18, '#231a2b'); R(c, X + 7, Y - 1, 2, 16, '#f4f4f8');
    const a = (f | 0) % 2, cx = X + 8, cy = Y - 4, cols = ['#e8483a', '#f2c443', '#4fae46', '#3f74d0'];
    for (let q = 0; q < 4; q++) { const [ox, oy] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][(q + a) % 4]; R(c, cx + (ox < 0 ? -4 : 0), cy + (oy < 0 ? -4 : 0), 4, 4, cols[q]); }
    R(c, cx - 1, cy - 1, 2, 2, '#ffffff');
    R(c, X + 4, Y + 13, 8, 3, '#7a9ac0');
  },
  ext: {
    wall: ['#d8e8f6', '#b4cce0'], door: '#3f5a9a', win: '#cfeeff', sign: '#5a7ad0',
    pat(c, x, y, w, h) { for (let i = 0; i < w; i += 5) { R(c, x + i, y, 1, h - 3, '#b4cce0'); R(c, x + i + 1, y, 1, h - 3, '#eef6fe'); } },
    deco(c, o) {
      const { X, Y, w, dx, k, h } = o, vx = X + w / 2 | 0;
      // a weather vane on the ridge
      R(c, vx, Y - 10, 1, 11, k); R(c, vx - 5, Y - 9, 11, 1, k); R(c, vx + 4, Y - 10, 2, 3, k); R(c, vx - 6, Y - 10, 2, 3, k); R(c, vx - 1, Y - 12, 3, 2, '#f2c443');
      for (const sx of [dx - 8, dx + 20]) { const sy = Y + h - 16; R(c, sx + 2, sy + 4, 1, 12, k); R(c, sx, sy, 3, 3, '#e8483a'); R(c, sx + 3, sy, 3, 3, '#f2c443'); R(c, sx, sy + 3, 3, 3, '#3f74d0'); R(c, sx + 3, sy + 3, 3, 3, '#4fae46'); }
    }
  }
});

// GHOST (Duskhollow): violet stone, candle sconces, dark checker floor, candelabras
hallTheme('ghost', {
  accent: '#a67ae0', medal: ['#3a3050', '#241c34', '#c8a8ff'],
  wall(c, X, Y, x) {
    R(c, X, Y, 16, 16, '#3e3352');
    for (let r = 0; r < 3; r++) { R(c, X, Y + r * 5, 16, 1, '#2e2640'); R(c, X + (r % 2 ? 4 : 11), Y + r * 5, 1, 5, '#2e2640'); R(c, X + 1, Y + r * 5 + 1, 14, 1, '#4e4266'); }
    if (x % 3 === 0) { R(c, X + 6, Y + 6, 4, 2, '#8a7a5a'); R(c, X + 7, Y + 3, 2, 3, '#efe6cc'); R(c, X + 7, Y + 1, 2, 2, '#b88aff'); px(c, X + 7, Y, '#e8d8ff'); }
    R(c, X, Y + 13, 16, 3, '#241c34'); R(c, X, Y + 13, 16, 1, '#4e4266');
  },
  floor(c, X, Y, x, y) {
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) R(c, X + i * 8, Y + j * 8, 8, 8, (i + j + x + y) % 2 ? '#2e2840' : '#3a3350');
    R(c, X, Y, 16, 1, '#26203a');
    if (hash(x, y, 79) < 0.3) { R(c, X + 2, Y + 10, 6, 1, '#4e4270'); R(c, X + 5, Y + 11, 7, 1, '#463a64'); }
  },
  pillar(c, X, Y) {
    const k = '#231a2b';
    R(c, X + 7, Y - 2, 2, 17, k); R(c, X + 3, Y + 13, 10, 3, k); R(c, X + 2, Y - 3, 12, 2, k);
    for (const cx of [X + 2, X + 7, X + 12]) { R(c, cx, Y - 7, 2, 4, '#efe6cc'); R(c, cx, Y - 10, 2, 3, '#b88aff'); px(c, cx, Y - 11, '#f0e6ff'); }
    R(c, X + 4, Y + 14, 8, 1, '#5a4a78');
  },
  ext: {
    roof: '#3a2e52', wall: ['#4a3e60', '#2e2640'], door: '#2a2038', win: '#b88aff', sign: '#7a5fb0',
    pat(c, x, y, w, h) { for (let r = 0, yy = y + 1; yy < y + h - 3; yy += 6, r++) { R(c, x, yy, w, 1, '#2e2640'); for (let xx = x + 3 + (r % 2) * 6; xx < x + w; xx += 12) R(c, xx, yy, 1, 6, '#2e2640'); R(c, x, yy + 1, w, 1, '#5a4c74'); } },
    deco(c, o) {
      const { X, Y, w, roofH, dx, k, h } = o;
      // cobwebs in the eaves, and lanterns with violet flames by the door
      for (const [cx, s] of [[X + 2, 1], [X + w - 3, -1]]) for (let i = 0; i < 6; i++) { px(c, cx + i * s, Y + roofH + i, '#c8c0d8'); px(c, cx, Y + roofH + i, '#c8c0d8'); px(c, cx + i * s, Y + roofH, '#c8c0d8'); }
      for (const lx of [dx - 6, dx + 18]) { const ly = Y + h - 22; R(c, lx + 2, ly - 3, 1, 3, k); R(c, lx, ly, 5, 7, k); R(c, lx + 1, ly + 1, 3, 5, '#b88aff'); px(c, lx + 2, ly + 2, '#f0e6ff'); }
    }
  }
});

// GROUND (Sandmere): carved adobe, rippled sand floor, clay urns
hallTheme('ground', {
  accent: '#c69a52', medal: ['#d8a868', '#a87840', '#fff0c0'],
  wall(c, X, Y, x) {
    R(c, X, Y, 16, 16, '#d8a868');
    R(c, X, Y + 3, 16, 1, '#b88850');
    for (let i = 0; i < 16; i += 4) { px(c, X + i, Y + 6, '#a87840'); px(c, X + i + 1, Y + 7, '#a87840'); px(c, X + i + 2, Y + 6, '#a87840'); px(c, X + i + 3, Y + 5, '#a87840'); }
    R(c, X, Y + 10, 16, 1, '#b88850');
    R(c, X, Y + 13, 16, 3, '#9a6a3a'); R(c, X, Y + 13, 16, 1, '#c89860');
  },
  floor(c, X, Y, x, y) {
    R(c, X, Y, 16, 16, '#e8c88a');
    for (let r = 0; r < 3; r++) { const yy = Y + 3 + r * 5 + ((hash(x, y + r, 80) * 2) | 0); R(c, X + 1, yy, 6, 1, '#d4b070'); R(c, X + 9, yy + 1, 6, 1, '#d4b070'); }
    if (hash(x, y, 81) < 0.25) { px(c, X + 12, Y + 3, '#b8986a'); px(c, X + 4, Y + 12, '#c0a070'); }
  },
  pillar(c, X, Y) {
    const k = '#231a2b';
    R(c, X + 3, Y + 1, 10, 14, k); R(c, X + 5, Y - 2, 6, 4, k);
    R(c, X + 4, Y + 2, 8, 12, '#c8683a'); R(c, X + 6, Y - 1, 4, 3, '#c8683a'); R(c, X + 4, Y + 2, 2, 12, '#e08a5a');
    R(c, X + 4, Y + 6, 8, 2, '#3a2a2a'); for (let i = 5; i < 12; i += 2) px(c, X + i, Y + 6, '#f2c443');
    R(c, X + 3, Y + 14, 10, 2, 'rgba(60,30,20,.35)');
  },
  ext: {
    roof: '#c8945a', wall: ['#dcae6e', '#b88850'], door: '#7a4a2a', win: '#5a3a2a', sign: '#a87840',
    pat(c, x, y, w, h) { R(c, x, y + 4, w, 1, '#b88850'); for (let i = 0; i < w; i += 4) { px(c, x + i, y + 7, '#a87840'); px(c, x + i + 1, y + 8, '#a87840'); px(c, x + i + 2, y + 7, '#a87840'); px(c, x + i + 3, y + 6, '#a87840'); } R(c, x, y + h - 6, w, 1, '#b88850'); },
    deco(c, o) {
      const { X, Y, w, dx, k, h } = o;
      // crenellations along the flat roof line, a cactus and an urn
      for (let xx = X + 1; xx < X + w - 4; xx += 8) { R(c, xx, Y - 4, 6, 6, k); R(c, xx + 1, Y - 3, 4, 5, '#dcae6e'); }
      const cx = dx - 10, cy = Y + h - 16; R(c, cx + 2, cy, 5, 15, k); R(c, cx + 3, cy + 1, 3, 14, '#4f9a5a'); R(c, cx, cy + 5, 3, 5, k); R(c, cx + 1, cy + 6, 1, 3, '#4f9a5a'); px(c, cx + 4, cy + 3, '#8fd08a');
      const ux = dx + 19, uy = Y + h - 12; R(c, ux, uy + 2, 10, 9, k); R(c, ux + 2, uy, 6, 3, k); R(c, ux + 1, uy + 3, 8, 7, '#c8683a'); R(c, ux + 1, uy + 5, 8, 1, '#3a2a2a');
    }
  }
});

// EMBER (Hourwell): red brick with glowing seams, obsidian floor with lava cracks, braziers
hallTheme('ember', {
  accent: '#e8693a', medal: ['#3a2a2a', '#241818', '#ff9a4a'],
  wall(c, X, Y, x) {
    R(c, X, Y, 16, 16, '#7a3020');
    for (let r = 0; r < 4; r++) for (let i = -1; i < 3; i++) { const bx = X + i * 7 + (r % 2 ? 3 : 0); R(c, Math.max(X, bx), Y + r * 3 + 1, Math.min(6, X + 16 - Math.max(X, bx)), 2, hash(x * 3 + i, r, 82) < 0.5 ? '#a84a32' : '#b85a3a'); }
    if (x % 2) R(c, X + 4, Y + 10, 5, 1, '#ff9a4a');
    R(c, X, Y + 13, 16, 3, '#3a2020'); R(c, X, Y + 13, 16, 1, '#8a4028');
  },
  floor(c, X, Y, x, y) {
    R(c, X, Y, 16, 16, '#3a2a2a'); R(c, X, Y, 16, 1, '#4a3636'); R(c, X, Y, 1, 16, '#4a3636');
    R(c, X + 2, Y + 2, 5, 5, '#443232'); R(c, X + 9, Y + 9, 5, 5, '#443232');
    if (hash(x, y, 83) < 0.4) { let cx = X + 2 + ((hash(x, y, 84) * 10) | 0), cy = Y + 3; for (let i = 0; i < 6; i++) { px(c, cx, cy, i % 2 ? '#ff7a2a' : '#ffcf5a'); cx += (hash(x + i, y, 85) < 0.5 ? 1 : -1); cy += 2; } }
  },
  pillar(c, X, Y, f) {
    const k = '#231a2b';
    R(c, X + 6, Y + 3, 4, 12, k); R(c, X + 7, Y + 3, 2, 11, '#5a4040'); R(c, X + 3, Y + 13, 10, 3, k);
    R(c, X + 1, Y - 2, 14, 6, k); R(c, X + 2, Y - 1, 12, 4, '#8a5a3a'); R(c, X + 2, Y - 1, 12, 1, '#b07a4a');
    const fl = [[3, '#ff7a2a'], [5, '#ffb33a'], [7, '#fff0a0'], [9, '#ffb33a'], [11, '#ff7a2a']];
    fl.forEach(([fx, col], i) => { const hgt = 3 + ((f + i) % 3) + (i === 2 ? 2 : 0); R(c, X + fx, Y - 2 - hgt, 2, hgt, col); });
  },
  ext: {
    roof: '#c8682a', wall: ['#a84a32', '#7a3020'], door: '#4a2a20', win: '#ffb860', sign: '#e8693a',
    pat(c, x, y, w, h) { for (let r = 0, yy = y; yy < y + h - 3; yy += 4, r++) { R(c, x, yy, w, 1, '#7a3020'); for (let xx = x + (r % 2) * 5; xx < x + w; xx += 10) R(c, xx, yy, 1, 4, '#7a3020'); } },
    deco(c, o) {
      const { X, Y, w, dx, k, h } = o;
      for (const bx of [dx - 12, dx + 18]) {
        const by = Y + h - 14; R(c, bx + 3, by + 4, 4, 10, k); R(c, bx + 4, by + 4, 2, 9, '#5a4040'); R(c, bx, by, 10, 5, k); R(c, bx + 1, by + 1, 8, 3, '#8a5a3a');
        R(c, bx + 2, by - 4, 2, 4, '#ff7a2a'); R(c, bx + 4, by - 6, 2, 6, '#ffb33a'); R(c, bx + 6, by - 3, 2, 3, '#ff7a2a'); px(c, bx + 4, by - 3, '#fff0a0');
      }
      const cx = X + w - 22; R(c, cx, Y - 6, 9, 10, k); R(c, cx + 1, Y - 5, 7, 9, '#8a3a2a'); R(c, cx + 2, Y - 8, 2, 3, '#ff9a4a'); R(c, cx + 4, Y - 10, 2, 4, '#ffcf5a');
    }
  }
});

// ASTRAL (Starwatch): midnight walls full of stars, star-speckled floor, crystal obelisks
hallTheme('astral', {
  accent: '#c25ac8', medal: ['#22285a', '#161a40', '#fff3c0'],
  wall(c, X, Y, x) {
    R(c, X, Y, 16, 16, '#22285a');
    for (let i = 0; i < 4; i++) { const sx = X + ((hash(x, i, 86) * 15) | 0), sy = Y + ((hash(x, i, 87) * 11) | 0); px(c, sx, sy, i % 2 ? '#fff3c0' : '#9ab0ff'); }
    if (x % 2 === 0) { R(c, X + 3, Y + 4, 5, 1, '#3e4a90'); R(c, X + 8, Y + 5, 4, 1, '#3e4a90'); px(c, X + 3, Y + 4, '#fff3c0'); px(c, X + 12, Y + 5, '#fff3c0'); }
    R(c, X, Y + 13, 16, 3, '#161a40'); R(c, X, Y + 13, 16, 1, '#c25ac8');
  },
  floor(c, X, Y, x, y) {
    R(c, X, Y, 16, 16, '#2a2f5e'); R(c, X, Y, 16, 1, '#1e2248'); R(c, X, Y, 1, 16, '#1e2248'); R(c, X + 8, Y, 1, 16, '#252a56'); R(c, X, Y + 8, 16, 1, '#252a56');
    if (hash(x, y, 88) < 0.5) px(c, X + 2 + ((hash(x, y, 89) * 12) | 0), Y + 2 + ((hash(x, y, 90) * 12) | 0), '#c8d0ff');
  },
  pillar(c, X, Y) {
    const k = '#231a2b';
    R(c, X + 5, Y - 6, 6, 21, k); R(c, X + 6, Y - 8, 4, 3, k);
    R(c, X + 6, Y - 5, 4, 19, '#b08ae8'); R(c, X + 7, Y - 7, 2, 3, '#d8c0ff'); R(c, X + 6, Y - 5, 1, 19, '#e8d8ff'); R(c, X + 9, Y - 5, 1, 19, '#7a5ab0');
    R(c, X + 3, Y + 13, 10, 3, '#161a40'); px(c, X + 7, Y - 1, '#ffffff');
  },
  ext: {
    roof: '#3a3070', wall: ['#2a3068', '#1e2450'], door: '#161a40', win: '#c8a8ff', sign: '#c25ac8',
    pat(c, x, y, w, h) { for (let i = 0; i < w * h / 40; i++) px(c, x + ((hash(i, x, 91) * w) | 0), y + ((hash(i, y, 92) * (h - 2)) | 0), i % 3 ? '#9ab0ff' : '#fff3c0'); },
    deco(c, o) {
      const { X, Y, w, roofH, dx, k, h } = o, sx = X + w / 2 | 0;
      for (let i = 0; i < 8; i++) px(c, X + 3 + ((hash(i, 3, 93) * (w - 6)) | 0), Y + 4 + ((hash(i, 4, 94) * (roofH - 8)) | 0), '#fff3c0');
      // a star finial on the roof, and crystals by the door
      R(c, sx, Y - 8, 1, 9, k); hallEmblem(c, 'astral', sx - 3, Y - 15, '#fff3c0');
      for (const cx of [dx - 8, dx + 20]) { const cy = Y + h - 14; R(c, cx, cy, 6, 12, k); R(c, cx + 1, cy + 1, 4, 10, '#b08ae8'); R(c, cx + 1, cy + 1, 1, 10, '#e8d8ff'); R(c, cx + 2, cy - 2, 2, 3, k); px(c, cx + 2, cy - 1, '#d8c0ff'); }
    }
  }
});

/* ---------- which hall is which ---------- */
const HALL_OF = { hall: 'stone', rill_hall: 'tide', copper_hall: 'spark', gale_hall: 'gust', dusk_hall: 'ghost', sand_hall: 'ground', hour_hall: 'ember', star_hall: 'astral' };
for (const [id, t] of Object.entries(HALL_OF)) {
  const M = MAPS[id]; if (!M) continue;
  M.hallT = t; if (!M.banner) M.banner = HALL_T[t].accent;
  for (const town of Object.values(MAPS)) for (const b of town.buildings || []) if (b.kind === 'hall' && b.to && b.to[0] === id) { b.theme = t; if (!b.banner) b.banner = HALL_T[t].accent; }
}
// a round crest medallion set into the floor in front of the Keeper
const MEDALS = {};
function medal(t) {
  if (MEDALS[t]) return MEDALS[t];
  const T = HALL_T[t], c = mk(32, 32).getContext('2d'), [rim, face, em] = T.medal;
  for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { const d = Math.hypot(x - 15.5, y - 15.5); if (d < 15.5) R(c, x, y, 1, 1, d > 14.5 ? '#231a2b' : d > 12.5 ? rim : face); if (d > 12.5 && d < 14.5 && (x + y) % 5 === 0) R(c, x, y, 1, 1, em); }
  hallEmblem(c, t, 8, 8 + (EMBLEMS[t].length < 8 ? 2 : 0), '#231a2b', 2); hallEmblem(c, t, 8, 7 + (EMBLEMS[t].length < 8 ? 2 : 0), em, 2);
  return MEDALS[t] = c.canvas;
}
{
  const d0 = drawTile;
  drawTile = function (c, M, ch, x, y, X, Y, f) {
    const t = M.indoor && M.hallT, T = t && HALL_T[t];
    if (!T) return d0(c, M, ch, x, y, X, Y, f);
    switch (ch) {
      case 'V': case 'g': if (ch === 'V' || y < 2) return T.wall(c, X, Y, x); break;
      case 'n': T.wall(c, X, Y, x); R(c, X + 2, Y + 1, 12, 13, '#231a2b'); R(c, X + 3, Y + 1, 10, 11, M.banner || T.accent); hallEmblem(c, t, X + 4, Y + 2, '#f2c443'); R(c, X + 3, Y + 12, 3, 2, M.banner || T.accent); R(c, X + 10, Y + 12, 3, 2, M.banner || T.accent); return;
      case 'x': T.floor(c, X, Y, x, y); if ((x === 5 || x === 6) && (y === 3 || y === 4)) c.drawImage(medal(t), (x - 5) * 16, (y - 3) * 16, 16, 16, X, Y, 16, 16); return;
      case '~': T.floor(c, X, Y, x, y); water(c, X, Y, x, y, nbOf(M, x, y, '~'), f); return;
    }
    if (ch === 'M' && t === 'spark') { T.floor(c, X, Y, x, y); return machine(c, X, Y, x, y, f); }
    if ('XgqZ'.includes(ch) && T.pillar) { T.floor(c, X, Y, x, y); return T.pillar(c, X, Y, f); }
    return d0(c, M, ch, x, y, X, Y, f);
  };
}
