'use strict';
/* ================= city paving =================
   Coppervale is paved from edge to edge: grey cobbles for the squares and yards (the same stones the lamp
   posts stand on), darker setts with a kerb for the streets, trees in iron-ringed pits, flowers in stone
   planters and barrels where the countryside would have rocks. Any outdoor map with `paved` gets it. */
{
  const k = '#231a2b';
  const ST = ['#a8a4b0', '#9a96a4', '#b4b0ba'], MORTAR = '#6e6a76', HI = '#c8c4cc';
  // 7x3 cobbles in courses of 4px, every other course shifted half a stone, so the pattern runs on across tiles
  function cobble(c, X, Y, tx, ty) {
    R(c, X, Y, 16, 16, MORTAR);
    for (let r = 0; r < 4; r++) {
      const gy = ty * 4 + r, off = gy % 2 ? 4 : 0;
      for (let sx = off - 8; sx < 16; sx += 8) {
        const x0 = Math.max(0, sx), x1 = Math.min(16, sx + 7); if (x1 <= x0) continue;
        const col = ST[Math.floor(hash(Math.floor((tx * 16 + sx + 8) / 8), gy, 41) * 3)];
        R(c, X + x0, Y + r * 4, x1 - x0, 3, col); R(c, X + x0, Y + r * 4, x1 - x0, 1, HI);
      }
    }
  }
  // the streets: small dark setts, with a pale kerb wherever the street meets the cobbles
  const SE = ['#8a8494', '#7e7888', '#948e9c'], SM = '#58546a', KB = '#cfcbd4', KS = '#4a4658';
  function setts(c, X, Y, tx, ty, nb) {
    R(c, X, Y, 16, 16, SM);
    for (let r = 0; r < 4; r++) {
      const gy = ty * 4 + r, off = gy % 2 ? 2 : 0;
      for (let sx = off - 4; sx < 16; sx += 4) {
        const x0 = Math.max(0, sx), x1 = Math.min(16, sx + 3); if (x1 <= x0) continue;
        R(c, X + x0, Y + r * 4, x1 - x0, 3, SE[Math.floor(hash(Math.floor((tx * 16 + sx + 4) / 4), gy, 43) * 3)]);
      }
    }
    if (!nb.u) { R(c, X, Y, 16, 2, KB); R(c, X, Y + 2, 16, 1, KS); }
    if (!nb.d) { R(c, X, Y + 13, 16, 1, KS); R(c, X, Y + 14, 16, 2, KB); }
    if (!nb.l) { R(c, X, Y, 2, 16, KB); R(c, X + 2, Y, 1, 16, KS); }
    if (!nb.r) { R(c, X + 13, Y, 1, 16, KS); R(c, X + 14, Y, 2, 16, KB); }
  }
  function treePit(c, X, Y) {
    R(c, X + 2, Y + 10, 12, 6, '#2f2b38'); R(c, X + 3, Y + 11, 10, 4, '#5a4028'); R(c, X + 4, Y + 12, 8, 2, '#6a4c30');
    for (const x of [3, 6, 9, 12]) R(c, X + x, Y + 10, 1, 1, '#8a8698');
  }
  const FL = [['#ff6f7d', '#ffe08a'], ['#ffd84a', '#f08a3a'], ['#f4f0f6', '#f2c443'], ['#9fb0ff', '#ffffff'], ['#e86ad0', '#ffe08a']];
  function planter(c, X, Y, tx, ty, f) {
    R(c, X + 1, Y + 5, 14, 10, k); R(c, X + 2, Y + 6, 12, 8, '#b4b0ba'); R(c, X + 2, Y + 6, 12, 1, HI); R(c, X + 2, Y + 12, 12, 2, '#8a8698');
    R(c, X + 3, Y + 7, 10, 4, '#5a4028');
    for (let i = 0; i < 3; i++) {
      const [pc, cc] = FL[Math.floor(hash(tx, ty, 60 + i) * FL.length)], x = X + 4 + i * 4, y = Y + 5 + ((i + (f || 0)) % 2);
      R(c, x, y + 1, 1, 3, '#3f8c3a'); R(c, x - 1, y, 3, 1, pc); R(c, x, y - 1, 1, 3, pc); R(c, x, y, 1, 1, cc);
    }
  }
  function barrel(c, X, Y) {
    R(c, X + 3, Y + 14, 10, 2, 'rgba(0,0,0,.22)');
    R(c, X + 4, Y + 3, 8, 12, k); R(c, X + 3, Y + 5, 10, 8, k); R(c, X + 5, Y + 4, 6, 10, '#9a6a3a'); R(c, X + 4, Y + 6, 8, 6, '#9a6a3a');
    R(c, X + 5, Y + 4, 2, 10, '#b88450'); R(c, X + 4, Y + 6, 8, 1, '#5a5468'); R(c, X + 4, Y + 11, 8, 1, '#5a5468'); R(c, X + 5, Y + 3, 6, 1, '#c8945a');
  }
  // what a lamp, sign or barrel stands on: the big flagstones of a plaza or quay if that is what surrounds it,
  // otherwise the cobbles
  const COB = '.,*"BQT#o';
  function floorUnder(c, M, x, y, X, Y) {
    let fl = 0, cb = 0;
    for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) { const t = tileOf(M, x + dx, y + dy); if (t === 'F') fl++; else if (t && COB.includes(t)) cb++; }
    if (fl > cb) flagstone(c, X, Y, x, y); else cobble(c, X, Y, x, y);
  }
  const dt0 = drawTile;
  drawTile = function (c, M, ch, x, y, X, Y, f = 0) {
    if (!M.paved || M.indoor) return dt0(c, M, ch, x, y, X, Y, f);
    switch (ch) {
      case '.': case '"': return cobble(c, X, Y, x, y);
      case 'B': case 'Q': return floorUnder(c, M, x, y, X, Y);
      case '=': return setts(c, X, Y, x, y, nbOf(M, x, y, '=SG+v'));
      case ',': case '*': floorUnder(c, M, x, y, X, Y); return planter(c, X, Y, x, y, ch === '*' ? f : 0);
      case 'T': cobble(c, X, Y, x, y); treePit(c, X, Y); return tree(c, X, Y, x, y, PAL);
      case 'l': floorUnder(c, M, x, y, X, Y); return lampPost(c, X, Y, M.lit ? M.lit() : true, f);
      case 'S': floorUnder(c, M, x, y, X, Y); return sign(c, X, Y);
      case 'o': floorUnder(c, M, x, y, X, Y); return barrel(c, X, Y);
      case '#': floorUnder(c, M, x, y, X, Y); return fence(c, X, Y, nbOf(M, x, y, '#'));
    }
    return dt0(c, M, ch, x, y, X, Y, f);
  };
  window.cobbleT = cobble;
}
MAPS.coppervale.paved = 1; MAPS.cvwest.paved = 1;
