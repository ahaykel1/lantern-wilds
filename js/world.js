'use strict';
/* ================= flags & helpers used by scripts ================= */
const fl = k => !!(S && S.flags[k]);
const setf = k => { S.flags[k] = 1; };
const seen = sp => { S.seen[sp] = 1; };
const caught = sp => { S.seen[sp] = 1; S.caught[sp] = 1; };
const npc = id => World.npcs.find(n => n.id === id);
const hide = id => { World.npcs = World.npcs.filter(n => n.id !== id); };
function faceTo(a, b) { if (!a || !b) return; const dx = b.x - a.x, dy = b.y - a.y; a.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); }
async function emote(e, ch = '!') { if (!e) return; e.emote = ch; Snd.sfx('exclaim'); await wait(700); e.emote = null; }
async function give(k, n = 1) { S.bag[k] = (S.bag[k] || 0) + n; Snd.jingle('item'); await say(`{P} received ${n > 1 ? n + ' ' : ''}${IT[k].n}${n > 1 && !IT[k].n.endsWith('s') ? 's' : ''}!`); }
async function healAll() { S.party.forEach(healMon); await wait(Math.min(1500, Snd.jingle('heal'))); }
async function run(fn) { World.busy++; try { await fn(); } catch (e) { console.error(e); } finally { World.busy--; } }
function walk(e, d, n = 1, dur = 0.22) {
  return (async () => {
    for (let i = 0; i < n; i++) {
      e.dir = d; const [dx, dy] = DIRS[d];
      if (!canWalk(e.x + dx, e.y + dy, e)) return false;
      await new Promise(r => { e.mv = { fx: e.x, fy: e.y, t: 0, d: dur, cb: r }; e.x += dx; e.y += dy; e.par ^= 1; });
    }
    return true;
  })();
}
async function walkTo(e, x, y) {
  if (!e) return;
  let guard = 0;
  while ((e.x !== x || e.y !== y) && guard++ < 40) {
    const d = e.x !== x ? (x > e.x ? 'right' : 'left') : (y > e.y ? 'down' : 'up');
    if (!(await walk(e, d, 1))) { const alt = e.y !== y ? (y > e.y ? 'down' : 'up') : null; if (!alt || !(await walk(e, alt, 1))) break; }
  }
}
async function approach(n) {
  const p = World.p; let guard = 0;
  while (Math.abs(n.x - p.x) + Math.abs(n.y - p.y) > 1 && guard++ < 20) {
    const dx = p.x - n.x, dy = p.y - n.y, d = Math.abs(dx) >= Math.abs(dy) && dx ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
    if (!(await walk(n, d, 1))) break;
  }
  faceTo(n, p); faceTo(p, n);
}
// the shortest walkable route from e to any of the goal tiles (a list of [x, y]), as a list of directions
function routeTo(e, goals, maxN = 1600) {
  const M = World.map, key = (x, y) => y * M.w + x, want = new Set(goals.map(([x, y]) => key(x, y)));
  if (want.has(key(e.x, e.y))) return [];
  const prev = new Map([[key(e.x, e.y), null]]), q = [[e.x, e.y]];
  for (let i = 0; i < q.length && prev.size < maxN; i++) {
    const [x, y] = q[i];
    for (const d of ['up', 'down', 'left', 'right']) {
      const [dx, dy] = DIRS[d], nx = x + dx, ny = y + dy, k = key(nx, ny);
      if (prev.has(k) || !canWalk(nx, ny, e)) continue;
      prev.set(k, [key(x, y), d]);
      if (want.has(k)) { const out = []; let c = k; while (prev.get(c)) { out.unshift(prev.get(c)[1]); c = prev.get(c)[0]; } return out; }
      q.push([nx, ny]);
    }
  }
  return null;
}
// walk along a real route (around walls and machines) to the goal tiles; falls back to a straight walk
async function walkRoute(e, goals, dur) {
  if (!e) return false;
  const r = routeTo(e, goals);
  if (!r) { const [x, y] = goals[0]; await walkTo(e, x, y); return false; }
  for (const d of r) if (!(await walk(e, d, 1, dur))) return false;
  return true;
}
// walk up to stand next to the player (on the nearest free side), then face each other
async function walkUpTo(e) {
  const p = World.p; if (!e) return;
  const sides = ['down', 'left', 'right', 'up'].map(d => [p.x + DIRS[d][0], p.y + DIRS[d][1]]);
  await walkRoute(e, sides); faceTo(e, p); faceTo(p, e);
}
async function warp(id, x, y, dir) {
  await fade(1, 180); World.load(id, x, y, dir); await wait(80); await fade(0, 180); saveGame();
  if (World.map.enter) await World.map.enter();
}

/* ================= map building ================= */
const SOLID_OUT = new Set('T~#o_SBG^lQ%vgYKXPJH'), SOLID_IN = new Set('WVwkhnLgtCbdp123Xq~MZJRNFH');
function tileOf(M, x, y) {
  if (x >= 0 && y >= 0 && x < M.w && y < M.h) return M.rows[y][x];
  if (M.indoor) return null;
  if (worldOf() && M.placed) { const [B, bx, by, f] = ownerOf(M, x, y); return f ? borderTile(B, bx, by) : B.rows[by][bx]; }
  if (M.wrapY) { const y2 = modY(M, y); return x >= 0 && x < M.w ? M.rows[y2][x] : borderTile(M, x, y2); }
  const s = srcOf(M, x, y); if (s) return s[0].rows[s[2]][s[1]];
  return borderTile(M, x, y);
}
// what lies just past a map's edge when no other area is there
const borderTile = (M, x, y) => (M.ext && M.ext[x + ',' + y]) || (M.borderAt ? M.borderAt(x, y) : M.border);
/* ---- one shared world: every outdoor area has a fixed place on a single grid, so the
   land past any edge is exactly the land you walk into, whichever side you look from ---- */
let WORLD = null;
function worldOf() {
  if (WORLD) return WORLD;
  WORLD = { order: [] };
  const ids = Object.keys(MAPS).filter(id => MAPS[id].rows && !MAPS[id].indoor);
  for (const id of ids) { MAPS[id].id = id; prepMap(MAPS[id]); }
  for (const id of ids) {
    const R = MAPS[id], self = R.links.find(l => l.to === id && !l.ox);
    if (self) R.wrapY = Math.abs(self.oy); // a village whose road loops back on itself: rows repeat every wrapY
    if (R.placed || self || !R.links.length) continue;
    Object.assign(R, { gx: 0, gy: 0, placed: true, comp: id }); const q = [R];
    while (q.length) {
      const M = q.shift(); WORLD.order.push(M);
      for (const l of M.links) {
        const B = MAPS[l.to], gx = M.gx - l.ox, gy = M.gy - l.oy; if (B === M) continue;
        if (B.placed) { if (B.gx !== gx || B.gy !== gy) console.warn('world layout: ' + B.id + ' placed twice'); continue; }
        Object.assign(B, { gx, gy, placed: true, comp: id }); q.push(B);
      }
    }
  }
  // areas with no way in yet (reserved for later chapters) still take their place beside a named neighbour
  for (const id of ids) {
    const M = MAPS[id]; if (!M.place || M.placed) continue; const [to, dx, dy] = M.place, B = MAPS[to]; if (!B || !B.placed) continue;
    Object.assign(M, { gx: B.gx + dx, gy: B.gy + dy, placed: true, comp: B.comp }); WORLD.order.push(M);
  }
  // each area keeps a list of the areas close enough to show up around it (itself included), in one fixed order
  const R = 4 * PAD + 6;
  for (const M of WORLD.order) M.near = WORLD.order.filter(B => B.comp === M.comp && B.gx < M.gx + M.w + R && B.gx + B.w > M.gx - R && B.gy < M.gy + M.h + R && B.gy + B.h > M.gy - R);
  return WORLD;
}
// [area, x, y, isBorder] for a spot given in this map's coordinates: the first area (in the fixed order) that
// covers it, or else the nearest area's border. Every map answers the same for the same spot.
function ownerOf(M, x, y) {
  const key = (y + 4096) * 8192 + x + 4096; let o = M.own.get(key); if (o) return o;
  const wx = x + M.gx, wy = y + M.gy; let bd = 1e9;
  for (const B of M.near) {
    const bx = wx - B.gx, by = wy - B.gy, d = Math.max(bx < 0 ? -bx : bx >= B.w ? bx - B.w + 1 : 0, by < 0 ? -by : by >= B.h ? by - B.h + 1 : 0);
    if (d < bd) { bd = d; o = [B, bx, by, d > 0]; if (!d) break; }
  }
  M.own.set(key, o); return o;
}
const modY = (M, y) => ((y % M.wrapY) + M.wrapY) % M.wrapY;
// which area draws a spot of this map's picture, and where that spot is in its own coordinates
function own(M, x, y) {
  if (!M.indoor && M.placed) return ownerOf(M, x, y);
  if (M.wrapY) { const y2 = modY(M, y); return [M, x, y2, x < 0 || x >= M.w]; }
  if (x >= 0 && y >= 0 && x < M.w && y < M.h || M.indoor) return [M, x, y, false];
  const s = srcOf(M, x, y); return s ? [s[0], s[1], s[2], false] : [M, x, y, true];
}
/* ---- neighbouring maps: past an edge exit, a map shows the real area that exit leads to ---- */
// what every map needs before its tiles can be looked up from elsewhere (its own picture is built later)
function prepMap(M) {
  if (M.prepped) return M; M.prepped = true;
  M.h = M.rows.length; M.w = M.rows[0].length; M.ext = {}; M.links = []; M.oob = new Map(); M.own = new Map();
  if (M.indoor) return M;
  for (const w of M.warps || []) {
    const d = w.x === 0 ? [-1, 0] : w.x === M.w - 1 ? [1, 0] : w.y === 0 ? [0, -1] : w.y === M.h - 1 ? [0, 1] : null, ch = M.rows[w.y][w.x];
    if (!d) continue;
    // the exit's path runs on out through the border (used where no neighbour covers it)
    if (!SOLID_OUT.has(ch)) for (let i = 1; i <= PAD; i++) M.ext[(w.x + d[0] * i) + ',' + (w.y + d[1] * i)] = ch;
    const B = MAPS[w.to]; if (!B || B.indoor || !B.rows) continue;
    const bw = B.rows[0].length, bh = B.rows.length, ex = w.tx - d[0], ey = w.ty - d[1];
    // only a true side-by-side join: the tile you come back through sits on the opposite edge of the other map
    if (d[0] ? ex !== (d[0] > 0 ? 0 : bw - 1) : ey !== (d[1] > 0 ? 0 : bh - 1)) continue;
    const ox = ex - w.x, oy = ey - w.y;
    w.seam = { ox, oy, d }; // walking off this edge carries straight on into the next area
    if (!M.links.some(l => l.to === w.to && l.ox === ox && l.oy === oy)) M.links.push({ to: w.to, d, ox, oy, wx: w.x, wy: w.y });
  }
  return M;
}
// maps outside the shared world (the dream's looping village): past an edge shows what that exit leads to
function srcOf(M, x, y, depth = 2) {
  if (!M.links || !M.links.length) return null;
  const key = x + ',' + y + ',' + depth; if (M.oob.has(key)) return M.oob.get(key);
  let best = null, bd = 1e9;
  for (const l of M.links) {
    const [dx, dy] = l.d;
    if (!(dx < 0 ? x < 0 : dx > 0 ? x >= M.w : dy < 0 ? y < 0 : y >= M.h)) continue;
    const dist = dx ? Math.abs(y - l.wy) : Math.abs(x - l.wx); if (dist >= bd) continue;
    const B = prepMap(MAPS[l.to]), bx = x + l.ox, by = y + l.oy;
    if (bx >= 0 && by >= 0 && bx < B.w && by < B.h) { best = [B, bx, by]; bd = dist; }
    else if (depth > 1) { const s = srcOf(B, bx, by, depth - 1); if (s && s[0] !== M) { best = s; bd = dist; } }
  }
  M.oob.set(key, best); return best;
}
function nbOf(M, x, y, set) { const t = (a, b) => { const c = tileOf(M, a, b); return c === null || c === undefined ? true : set.includes(c); }; return { u: t(x, y - 1), d: t(x, y + 1), l: t(x - 1, y), r: t(x + 1, y) }; }
const PAD = 6;
function groundT(c, M, x, y, X, Y) { const g = M.ground || '.'; if (g === ';') gravel(c, X, Y, x, y); else if (g === ':') sand(c, X, Y, x, y); else if (g === 'm') moss(c, X, Y, x, y); else if (g === 'c') caveFloor(c, X, Y, x, y); else if (g === 'F') flagstone(c, X, Y, x, y); else grass(c, X, Y, x, y, false); }
const gPal = M => M.ground === 'm' ? SPOOK : M.ground === ':' ? DRY : PAL;
const cPal = M => M.ground === 'c' ? CAVE : M.ground === ':' ? CANYON : CLIFF;
const pEdge = M => ({ ';': '#cdbd9f', ':': '#efdca2', m: '#47645a', c: '#4d4258' })[M.ground] || PAL.g;
// beaches on grassy maps: a path blends into sand on the sides that touch sand, and rocks and signs stand on sand
const SANDY = ':JH';
function sandEdge(M, x, y) {
  const g = pEdge(M); if (M.ground === ':') return g;
  return [[0, -1], [0, 1], [-1, 0], [1, 0]].map(([dx, dy]) => SANDY.includes(tileOf(M, x + dx, y + dy)) ? '#efdca2' : g);
}
function onSand(M, x, y) {
  if (M.ground === ':') return false; let s = 0, g = 0;
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) { const t = tileOf(M, x + dx, y + dy); if (SANDY.includes(t)) s++; else if ('.,*"T'.includes(t)) g++; }
  return s > g;
}
function drawTile(c, M, ch, x, y, X, Y, f = 0) {
  if (!M.indoor) {
    switch (ch) {
      case '.': if ('mcF'.includes(M.ground)) groundT(c, M, x, y, X, Y); else grass(c, X, Y, x, y, false); break;
      case 'B': case 'Q': groundT(c, M, x, y, X, Y); break;
      case ';': if (M.ground === 'c') caveFloor(c, X, Y, x, y); else gravel(c, X, Y, x, y); break;
      case '^': cliff(c, X, Y, x, y, nbOf(M, x, y, '^%0'), cPal(M)); break;
      case '0': cliff(c, X, Y, x, y, nbOf(M, x, y, '^%0'), cPal(M)); caveMouth(c, X, Y); break;
      case 'v': if (M.pass && M.pass(x, y)) pathT(c, X, Y, x, y, nbOf(M, x, y, '=v'), pEdge(M), gPal(M)); else { groundT(c, M, x, y, X, Y); vines(c, X, Y, x, y, f); } break;
      case 'u': groundT(c, M, x, y, X, Y); shrooms(c, X, Y, x, y, f); break;
      case 'g': groundT(c, M, x, y, X, Y); wispStone(c, X, Y, x); break;
      case 'Y': groundT(c, M, x, y, X, Y); cactus(c, X, Y, x); break;
      case 'K': groundT(c, M, x, y, X, Y); crystal(c, X, Y, x, f); break;
      case '>': case '<': groundT(c, M, x, y, X, Y); ladderT(c, X, Y, ch === '>'); break;
      case 'F': flagstone(c, X, Y, x, y); break;
      case 'X': flagstone(c, X, Y, x, y); pillarT(c, X, Y, f); break;
      case 'P': flagstone(c, X, Y, x, y); altarT(c, X, Y, x); break;
      case '%': cloudT(c, X, Y, x, y, f); break;
      case '+': plank(c, X, Y, x, y, nbOf(M, x, y, '+'), nbOf(M, x, y, '~%'), f); break;
      case 'l': groundT(c, M, x, y, X, Y); if (M.paved) lampPad(c, X, Y, x, y); lampPost(c, X, Y, M.lit ? M.lit() : true, f); break;
      case ',': if (M.ground === 'm') moss(c, X, Y, x, y, true); else grass(c, X, Y, x, y, true); break;
      case '"': tallGrass(c, X, Y, false, gPal(M)); break;
      case '=': pathT(c, X, Y, x, y, nbOf(M, x, y, '=SG+v'), sandEdge(M, x, y), gPal(M)); break;
      case 'T': if ('mcF:'.includes(M.ground || '.')) groundT(c, M, x, y, X, Y); else grass(c, X, Y, x, y, false); tree(c, X, Y, x, y, M.ground === 'm' ? SPOOK : PAL); break;
      case '*': flowers(c, X, Y, x, y, f); break;
      case '~': water(c, X, Y, x, y, nbOf(M, x, y, '~'), f); break;
      case '#': groundT(c, M, x, y, X, Y); fence(c, X, Y, nbOf(M, x, y, '#')); break;
      case 'o': if (onSand(M, x, y)) sand(c, X, Y, x, y); else groundT(c, M, x, y, X, Y); rock(c, X, Y); break;
      case '_': ledge(c, X, Y, x, y, nbOf(M, x, y, '_')); break;
      case 'S': (onSand(M, x, y) ? sand(c, X, Y, x, y) : nbOf(M, x, y, '=').d ? pathT(c, X, Y, x, y, { u: 0, d: 1, l: 0, r: 0 }, pEdge(M), gPal(M)) : groundT(c, M, x, y, X, Y)); sign(c, X, Y); break;
      case 'G': pathT(c, X, Y, x, y, { u: 1, d: 1, l: 0, r: 0 }); if (M.pass && M.pass(x, y)) gateOpen(c, X, Y, tileOf(M, x - 1, y) !== 'G'); else gate(c, X, Y); break;
      case ':': sand(c, X, Y, x, y); break;
      case 'J': case 'H': sand(c, X, Y, x, y); break; // palm / lighthouse: drawn on top in a second pass
      default: groundT(c, M, x, y, X, Y);
    }
    return;
  }
  const base = () => (M.floor === 'x' ? stoneT : floorT)(c, X, Y, x, y);
  if ('JRNFH'.includes(ch) && clothesTile(c, M, ch, x, y, X, Y)) return;
  switch (ch) {
    case 'W': wallTop(c, X, Y); break;
    case 'V': wallFace(c, X, Y, M.wall); break;
    case 'w': windowT(c, X, Y, M.wall); break;
    case 'k': wallFace(c, X, Y, M.wall); shelfT(c, X, Y, x); break;
    case 'h': wallFace(c, X, Y, M.wall); hearth(c, X, Y, f); break;
    case 'n': { const bc = M.banner || '#7a4ab0'; wallFace(c, X, Y, M.wall); R(c, X + 2, Y + 1, 12, 13, '#231a2b'); R(c, X + 3, Y + 1, 10, 11, bc); R(c, X + 6, Y + 3, 4, 5, '#f2c443'); R(c, X + 5, Y + 6, 6, 2, '#f2c443'); R(c, X + 3, Y + 12, 3, 2, bc); R(c, X + 10, Y + 12, 3, 2, bc); break; }
    case '~': stoneT(c, X, Y, x, y); water(c, X, Y, x, y, nbOf(M, x, y, '~'), f); break;
    case 'M': (M.floor === 'x' ? stoneT : floorT)(c, X, Y, x, y); machine(c, X, Y, x, y, f); break;
    case 'Z': (M.floor === 'x' ? stoneT : floorT)(c, X, Y, x, y); coreLamp(c, X, Y, M.lit ? M.lit() : true, f); break;
    case 'L': wallFace(c, X, Y, M.wall); R(c, X, Y + 2, 16, 12, '#5a3a28'); R(c, X + 1, Y + 3, 14, 10, '#7a5034'); R(c, X + 1, Y + 8, 14, 1, '#4a2e20'); [[2, '#ffc24a'], [6, '#86cdf3'], [10, '#a6e07a']].forEach(([xx, gc]) => { R(c, X + xx + 1, Y + 3, 2, 1, '#231a2b'); R(c, X + xx, Y + 4, 4, 4, '#231a2b'); R(c, X + xx + 1, Y + 5, 2, 2, gc); }); [[3, '#ff8fa3'], [9, '#fff3a1']].forEach(([xx, gc]) => { R(c, X + xx, Y + 9, 4, 4, '#231a2b'); R(c, X + xx + 1, Y + 10, 2, 2, gc); }); break;
    case 'g': wallFace(c, X, Y, M.wall); R(c, X, Y + 1, 16, 15, '#4a5a7a'); R(c, X + 1, Y + 2, 14, 13, '#6a7aa0'); R(c, X + 1, Y + 8, 14, 1, '#3a4a6a'); for (let i = 0; i < 3; i++) { R(c, X + 2 + i * 5, Y + 4, 3, 4, ['#ff8fa3', '#ffc24a', '#a6e07a'][(i + x) % 3]); R(c, X + 2 + i * 5, Y + 10, 3, 4, ['#86cdf3', '#e8693a', '#fff3a1'][(i + x) % 3]); } break;
    case '.': case 'm': case 'r': case 't': case 'C': case 'b': case 'd': case 'p': case '1': case '2': case '3': floorT(c, X, Y, x, y);
      if (ch === 'm') { R(c, X + 1, Y + 3, 14, 11, '#231a2b'); R(c, X + 2, Y + 4, 12, 9, '#c8504a'); for (let i = 0; i < 3; i++) R(c, X + 2, Y + 5 + i * 3, 12, 1, '#e88a6a'); }
      if (ch === 'r') rugT(c, X, Y, nbOf(M, x, y, 'r'));
      if (ch === 't' || ch === '1' || ch === '2' || ch === '3') tableT(c, X, Y, nbOf(M, x, y, 't123'));
      if (ch === 'C') tableT(c, X, Y, nbOf(M, x, y, 'C'), '#e2b47a', '#9a6a3a');
      if (ch >= '1' && ch <= '3') lanternIcon(c, X + 4, Y + 1, ['#ffb14a', '#7fd0f5', '#8fe06a'][+ch - 1]);
      if (ch === 'b') { R(c, X + 1, Y, 14, 16, '#231a2b'); R(c, X + 2, Y + 1, 12, 4, '#8a5a32'); R(c, X + 2, Y + 5, 12, 11, '#fff8ea'); R(c, X + 3, Y + 6, 10, 5, '#ffffff'); R(c, X + 2, Y + 12, 12, 4, '#5f86d8'); }
      if (ch === 'd') { R(c, X + 1, Y, 14, 15, '#231a2b'); R(c, X + 2, Y, 12, 12, '#5f86d8'); R(c, X + 2, Y + 3, 12, 1, '#87a8ee'); R(c, X + 2, Y + 12, 12, 2, '#8a5a32'); }
      if (ch === 'p') { R(c, X + 4, Y + 10, 8, 6, '#231a2b'); R(c, X + 5, Y + 11, 6, 4, '#c8683a'); for (const [a, b2, w2] of [[3, 3, 5], [8, 1, 5], [6, 5, 5], [2, 7, 4], [10, 6, 4]]) { R(c, X + a, Y + b2, w2, 4, '#2f6a3a'); R(c, X + a + 1, Y + b2, w2 - 2, 2, '#5fae46'); } }
      break;
    case 'x': stoneT(c, X, Y, x, y); break;
    case 'X': stoneT(c, X, Y, x, y); R(c, X + 3, Y - 2, 10, 18, '#231a2b'); R(c, X + 4, Y - 1, 8, 16, '#bdb4a8'); R(c, X + 4, Y - 1, 3, 16, '#d6cfc5'); R(c, X + 2, Y + 13, 12, 3, '#8a8278'); break;
    case 'q': stoneT(c, X, Y, x, y); rock(c, X, Y); break;
    default: base();
  }
}
const ANIM = { '~': 1, '*': 1, 'h': 1, 'l': 1, 'G': 1, 'Z': 1, '%': 1, 'M': 1, '+': 1, 'v': 1, 'u': 1, 'K': 1, 'X': 1 };
const LIGHTS = { l: 30, u: 20, K: 30, X: 26 };
// a map's picture is drawn a row at a time, so the areas next door can be drawn in spare moments while you walk
function buildMap(M) { if (M.built) return; if (!M.gen) M.gen = buildSteps(M); while (!M.gen.next().done); M.gen = null; }
function buildSome(M, ms) {
  if (M.built) return true; if (!M.gen) M.gen = buildSteps(M);
  const t = performance.now(); do { if (M.gen.next().done) { M.gen = null; return true; } } while (performance.now() - t < ms);
  return false;
}
function* buildSteps(M) {
  prepMap(M); worldOf();
  const SOL = M.indoor ? SOLID_IN : SOLID_OUT;
  M.solid = new Uint8Array(M.w * M.h); M.anim = []; M.doors = {}; M.locked = {}; M.lights = [];
  for (let y = 0; y < M.h; y++) for (let x = 0; x < M.w; x++) { const ch = M.rows[y][x]; if (SOL.has(ch)) M.solid[y * M.w + x] = 1; if (M.indoor && ANIM[ch]) M.anim.push([x, y, ch, M, x, y]); }
  for (const b of M.buildings || []) { const [dx, dy] = b.door; if (b.locked) M.locked[dx + ',' + dy] = b.locked; else { M.solid[dy * M.w + dx] = 0; M.doors[dx + ',' + dy] = b; } }
  const cw = (M.w + PAD * 2) * 16, chh = (M.h + PAD * 2) * 16, c = mk(cw, chh), x2 = c2d(c);
  x2.fillStyle = '#000'; x2.fillRect(0, 0, cw, chh);
  M.tall = []; // palms and the lighthouse stand taller than their tile, so they're drawn over the shimmering water each frame
  for (let y = -PAD; y < M.h + PAD; y++) for (let x = -PAD; x < M.w + PAD; x++) {
    if (M.indoor && (x < 0 || y < 0 || x >= M.w || y >= M.h)) continue;
    // every spot is drawn by the area it belongs to, exactly as that area draws it
    const [O, ox, oy] = own(M, x, y), ch = tileOf(O, ox, oy); if (ch === null || ch === undefined) continue;
    drawTile(x2, O, ch, ox, oy, (x + PAD) * 16, (y + PAD) * 16, 0);
    if (M.indoor) continue;
    if (ANIM[ch]) M.anim.push([x, y, ch, O, ox, oy]);
    if (LIGHTS[ch]) M.lights.push([x * 16 + 8, y * 16 + (ch === 'X' ? -2 : 6), LIGHTS[ch], ch, O, ox * 16 + 8]);
    if (ch === 'J' || ch === 'H') M.tall.push([x, y, ch, ox, oy]);
    if ((x + PAD) % 8 === 7 || x === M.w + PAD - 1) yield; // a few tiles at a time, so a slow phone never waits long
  }
  // houses: this area's own, and every nearby area's, all in one fixed order
  const homes = M.placed ? M.near.map(B => [B, B.gx - M.gx, B.gy - M.gy]) : [[M, 0, 0]].concat((M.links || []).map(l => [MAPS[l.to], -l.ox, -l.oy]));
  for (const [B, dx, dy] of homes) {
    for (const b of B.buildings || []) { x2.save(); x2.translate((PAD + dx) * 16, (PAD + dy) * 16); building(x2, b); x2.restore(); yield; }
    if (B.paint) { x2.save(); x2.translate((PAD + dx) * 16, (PAD + dy) * 16); B.paint(x2); x2.restore(); yield; } // big set pieces drawn over the tiles, like a plaza sundial
  }
  M.img = c; M.built = true;
}
// the areas around this one, with where their origin sits in this map's coordinates
// (worked out once per area: it is asked several times a frame)
const nearOf = M => {
  const src = !M.indoor && M.placed ? M.near : null, n = src ? src.length : -1;
  if (M.nearC && M.nearC.src === src && M.nearC.n === n && M.nearC.w === M.wrapY) return M.nearC.list;
  const list = src ? src.filter(B => B !== M).map(B => [B, B.gx - M.gx, B.gy - M.gy]) : M.wrapY ? [[M, 0, -M.wrapY], [M, 0, M.wrapY]] : [];
  M.nearC = { src, n, w: M.wrapY, list }; return list;
};
// harbors, beacons and other moving scenery of the areas around this one. An area well off the screen is skipped:
// nothing an area draws reaches more than a mast's height past its edge, and most of them are nowhere near the view
function drawNeighbours(c, M, cx, cy, key = 'draw') {
  for (const [B, dx, dy] of nearOf(M)) {
    if (!B[key]) continue;
    const X = dx * 16 - cx, Y = dy * 16 - cy;
    if (X > W + 64 || Y > H + 64 || X + B.w * 16 < -64 || Y + B.h * 16 < -64) continue;
    B[key](c, cx - dx * 16, cy - dy * 16);
  }
}
// people and treasure of the areas around this one, standing where you left them (or where they start)
function neighbourEnts(M, cx, cy) {
  const out = [], x0 = Math.floor(cx / 16) - 3, y0 = Math.floor(cy / 16) - 3, x1 = x0 + W / 16 + 6, y1 = y0 + H / 16 + 6;
  for (const [B, dx, dy] of nearOf(M)) {
    if (dx >= x1 || dx + B.w <= x0 || dy >= y1 || dy + B.h <= y0) continue; // nowhere near the screen
    if (B === World.map) { // a looping village: the same people, seen again one loop away
      for (const n of World.npcs) out.push(Object.assign({}, n, { x: n.x + dx, y: n.y + dy, mv: n.mv && Object.assign({}, n.mv, { fx: n.mv.fx + dx, fy: n.mv.fy + dy }) }));
      for (const i of World.items) out.push({ item: 1, x: i.x + dx, y: i.y + dy });
      continue;
    }
    const st = World.stash[B.id];
    for (const n of B.npcs || []) {
      if (n.cond && !n.cond()) continue;
      const s = st && st[n.id]; out.push(ent(Object.assign({}, n, { x: (s ? s.x : n.x) + dx, y: (s ? s.y : n.y) + dy, dir: s ? s.dir : n.dir, other: B, odx: dx, ody: dy })));
    }
    for (const i of B.items || []) if (!fl(i.flag)) out.push({ item: 1, x: i.x + dx, y: i.y + dy });
  }
  return out;
}

/* ---------- animated tiles, drawn once per frame of their animation and then copied ----------
   Machines, lamps, braziers, crystals and the rest used to be drawn from scratch every frame, dozens of little
   rectangles each. Now each one's few frames are drawn once into a shared sheet and copied from there. Nothing they
   draw depends on the clock between frames; the sheets are emptied whenever the area, the story flags or the game
   change, and tiles nobody has looked at for a while make room for new ones, so the sheets stay a few MB at most.
   Plain water, clouds, star pools and the void are as quick to draw as to copy, so they are still just drawn. */
const ANIM_DIRECT = { G: 1, v: 1, Z: 1, '~': 1, '%': 1, 'Ψ': 1, N: 1 };
const ANIM_SMALL = { '*': 1, '+': 1, O: 1 }; // these stay inside their own square
const AC = {
  gen: 1, frame: 0, map: null, save: null, nflags: -1, vis: [],
  // small slots: the tile's own square; big slots: room for what reaches above, to the right and just below
  cls: [{ w: 16, h: 16, ox: 0, oy: 0, cols: 32, rows: 32, max: 2 }, { w: 24, h: 34, ox: -2, oy: -16, cols: 21, rows: 15, max: 3 }]
};
AC.cls.forEach(k => { k.pages = []; k.slots = []; k.free = []; });
function animReset() {
  AC.gen++;
  for (const k of AC.cls) { k.free.length = 0; for (let i = k.slots.length - 1; i >= 0; i--) { k.slots[i].e = null; k.free.push(i); } }
}
function animFrame(M) {
  AC.frame++;
  let n = 0; if (S && S.flags) for (const k in S.flags) n++;
  if (M !== AC.map || S !== AC.save || n !== AC.nflags) { AC.map = M; AC.save = S; AC.nflags = n; animReset(); }
}
function animSlot(k) {
  if (k.free.length) return k.free.pop();
  const per = k.cols * k.rows;
  if (k.slots.length < k.max * per) {
    if (k.slots.length >= k.pages.length * per) k.pages.push(mk(k.cols * k.w, k.rows * k.h));
    const i = k.slots.length, j = i % per;
    k.slots.push({ pg: k.pages[Math.floor(i / per)], x: (j % k.cols) * k.w, y: Math.floor(j / k.cols) * k.h, e: null, v: 0, used: 0 });
    return i;
  }
  // full: let go of every tile that has not been on screen for a moment
  for (let i = 0; i < k.slots.length; i++) { const sl = k.slots[i]; if (sl.e && sl.used < AC.frame - 30) { if (sl.e.ag === AC.gen) sl.e.ac[sl.v] = -1; sl.e = null; k.free.push(i); } }
  return k.free.length ? k.free.pop() : -1;
}
const animVar = (O, ch, f) => ch === 'l' ? f * 2 + ((O.lit ? O.lit() : true) ? 1 : 0) : f;
function animFill(M, vis) {
  for (let q = 0; q < vis.length; q += 4) {
    const e = vis[q], [x, y, ch, SM, sx, sy] = e; if (ANIM_DIRECT[ch]) continue;
    const O = SM || M, f = vis[q + 3], v = animVar(O, ch, f), k = AC.cls[ANIM_SMALL[ch] ? 0 : 1];
    if (e.ag !== AC.gen) { e.ag = AC.gen; e.ac = e.ac || []; e.ac.fill(-1); }
    if (e.ac[v] >= 0) continue;
    const i = animSlot(k); if (i < 0) continue; // no room: drawn directly this time
    const sl = k.slots[i], g = sl.pg.getContext('2d');
    g.save(); g.beginPath(); g.rect(sl.x, sl.y, k.w, k.h); g.clip(); g.clearRect(sl.x, sl.y, k.w, k.h);
    drawTile(g, O, ch, SM ? sx : x, SM ? sy : y, sl.x - k.ox, sl.y - k.oy, f); g.restore();
    sl.e = e; sl.v = v; sl.used = AC.frame; e.ac[v] = i;
  }
}
function animTile(c, M, e, X, Y, f) {
  const [x, y, ch, SM, sx, sy] = e, O = SM || M;
  const i = !ANIM_DIRECT[ch] && e.ag === AC.gen ? e.ac[animVar(O, ch, f)] : -1;
  if (!(i >= 0)) return drawTile(c, O, ch, SM ? sx : x, SM ? sy : y, X, Y, f);
  const k = AC.cls[ANIM_SMALL[ch] ? 0 : 1], sl = k.slots[i]; sl.used = AC.frame;
  c.drawImage(sl.pg, sl.x, sl.y, k.w, k.h, X + k.ox, Y + k.oy, k.w, k.h);
}

/* ================= entities ================= */
function drawTall(c, M, cx, cy) {
  for (const [x, y, ch, ox, oy] of M.tall || []) {
    const X = x * 16 - cx, Y = y * 16 - cy; if (X < -24 || Y < -16 || X > W + 8 || Y > H + 44) continue;
    if (ch === 'J') palmTree(c, X, Y, ox, oy); else lighthouse(c, X, Y);
  }
}
function ent(o) { return Object.assign({ x: 0, y: 0, dir: 'down', mv: null, par: 0, look: 'player', emote: null, wt: 1 + Math.random() * 3 }, o); }
function rpos(e) {
  if (!e.mv) return [e.x * 16, e.y * 16, 0];
  const t = clamp(e.mv.t / e.mv.d, 0, 1);
  return [lerp(e.mv.fx, e.x, t) * 16, lerp(e.mv.fy, e.y, t) * 16, e.mv.jump ? -Math.sin(t * Math.PI) * 9 : 0];
}
function frameOf(e) { if (!e.mv) return e.bumpT && G.time - e.bumpT < 0.2 ? (e.par ? 1 : 2) : 0; const t = e.mv.t / e.mv.d; return t < 0.55 ? (e.par ? 1 : 2) : 0; }
function canWalk(x, y, e) {
  const M = World.map; if (x < 0 || y < 0 || x >= M.w || y >= M.h) return false;
  if (M.solid[y * M.w + x] && !(M.pass && M.pass(x, y))) return false;
  if (M.blockAt && M.blockAt(x, y)) return false; // gates and doors that open while you watch
  if (World.npcs.some(n => n !== e && n.x === x && n.y === y)) return false;
  if (e !== World.p && World.p.x === x && World.p.y === y) return false;
  if (World.items.some(i => i.x === x && i.y === y)) return false;
  return true;
}

/* ================= world scene ================= */
const World = {
  opaque: true, map: null, mid: null, p: ent({ look: 'player' }), npcs: [], items: [], busy: 0, popup: null, stash: {},
  load(id, x, y, dir, seamless) {
    const M = MAPS[id]; buildMap(M);
    // walking between areas keeps everyone where they were; any other trip (doors, coaches, fades) resets them
    if (!seamless) this.stash = {};
    const st = this.stash[id];
    const prevName = this.map && this.map.name;
    this.map = M; this.mid = id; this.cam = null;
    Object.assign(this.p, { x, y, mv: null, emote: null, turn: 0 }); if (dir) this.p.dir = dir;
    this.npcs = (M.npcs || []).filter(n => !n.cond || n.cond()).map(n => { const s = st && st[n.id]; return ent(Object.assign({}, n, { def: n, ox: n.x, oy: n.y }, s ? { x: s.x, y: s.y, dir: s.dir } : {})); });
    this.items = (M.items || []).filter(i => !fl(i.flag)).map(i => Object.assign({}, i));
    if (!M.indoor && M.name !== prevName) this.popup = { t: M.name, t0: G.time };
    Snd.play(M.music, seamless);
    S.map = id; S.x = x; S.y = y; S.dir = this.p.dir;
  },
  tile(x, y) { return tileOf(this.map, x, y); },
  // draw the areas you can walk into next a little at a time, so stepping across never stalls
  warm() {
    const M = this.map; if (!M || M.indoor) return;
    for (const l of M.links || []) { const B = MAPS[l.to]; if (!B.built) { buildSome(B, 2); return; } }
  },
  update(dt) {
    const p = this.p; this.warm();
    for (const e of [p, ...this.npcs]) if (e.mv) {
      e.mv.t += dt;
      if (e.mv.t >= e.mv.d) { const m = e.mv; e.mv = null; if (m.cb) m.cb(); else if (e === p) this.onStep(); }
    }
    if (this.busy) return;
    this.wander(dt);
    if (p.mv) return;
    if (P('menu')) { Snd.sfx('ok'); push(new Pause()); return; }
    if (P('a')) { this.interact(); return; }
    const d = curDir();
    if (!d) { p.moving = false; p.turn = 0; return; }
    if (d !== p.dir && !p.moving) { p.dir = d; p.turn = 0.09; return; }
    if (p.turn > 0) { p.turn -= dt; if (p.turn > 0) return; }
    p.moving = this.step(d, I.held.b);
  },
  step(d, runF) {
    const p = this.p, [dx, dy] = DIRS[d], nx = p.x + dx, ny = p.y + dy, M = this.map;
    p.dir = d;
    if (d === 'down' && this.tile(nx, ny) === '_' && canWalk(nx, ny + 1, p)) { p.mv = { fx: p.x, fy: p.y, t: 0, d: 0.38, jump: true }; p.y += 2; Snd.sfx('ledge'); return true; }
    if (!canWalk(nx, ny, p)) {
      const out = nx < 0 || ny < 0 || nx >= M.w || ny >= M.h, w = out && !M.indoor && (M.warps || []).find(w => w.seam && w.x === p.x && w.y === p.y && w.seam.d[0] === DIRS[d][0] && w.seam.d[1] === DIRS[d][1]);
      if (w) { this.cross(w); return true; }
      if (M.indoor && d === 'down' && this.tile(p.x, p.y) === 'm') { Snd.sfx('door'); const e = M.exit; run(() => warp(e.to, e.x, e.y, e.dir)); return false; }
      if (G.time - (p.bumpT || 0) > 0.35) { Snd.sfx('bump'); p.bumpT = G.time; p.par ^= 1; }
      return false;
    }
    p.mv = { fx: p.x, fy: p.y, t: 0, d: runF ? 0.11 : 0.2 }; p.x = nx; p.y = ny; p.par ^= 1; return true;
  },
  onStep() {
    const p = this.p, M = this.map, k = p.x + ',' + p.y;
    S.x = p.x; S.y = p.y; S.dir = p.dir;
    const door = M.doors[k];
    if (door) { Snd.sfx('door'); p.moving = false; run(() => warp(door.to[0], door.to[1], door.to[2], 'up')); return; }
    if (M.indoor && this.tile(p.x, p.y) === 'm') { Snd.sfx('door'); p.moving = false; const e = M.exit; run(() => warp(e.to, e.x, e.y, e.dir)); return; }
    const w = (M.warps || []).find(w => w.x === p.x && w.y === p.y);
    const along = w && w.seam && DIRS[p.dir][0] === w.seam.d[0] && DIRS[p.dir][1] === w.seam.d[1];
    if (w && w.seam && !M.indoor) { if (along) { this.cross(w); return; } }
    else if (w) { p.moving = false; run(() => warp(w.to, w.tx, w.ty, w.dir)); return; }
    const tr = (M.triggers || []).find(t => t.x === p.x && t.y === p.y);
    if (tr) { run(tr.run); }
    // a trigger (a dial-stone, a cutscene...) has the floor this step: nobody spots you mid-warp
    else if (this.sight()) { p.moving = false; return; }
    if ((M.encOn || '"').includes(this.tile(p.x, p.y)) && M.enc && !isTown(M) && S.party.some(m => m.hp > 0) && Math.random() < M.rate && !tr) { p.moving = false; run(wildBattle); }
  },
  // stepping onto an edge exit: the next area takes over right where you stand and you carry on walking
  cross(w) {
    const p = this.p, from = this.mid, B = MAPS[w.to], run2 = I.held.b;
    this.stash[from] = {}; for (const n of this.npcs) this.stash[from][n.id] = { x: n.x, y: n.y, dir: n.dir };
    const x = w.x + w.seam.ox, y = w.y + w.seam.oy, cam = this.cam && [this.cam[0] + w.seam.ox * 16, this.cam[1] + w.seam.oy * 16];
    if (w.to === from) { p.x = x; p.y = y; S.x = x; S.y = y; } else this.load(w.to, x, y, p.dir, true);
    this.cam = cam;
    if (!canWalk(w.tx, w.ty, p)) { p.moving = false; saveGame(); if (B.enter) run(B.enter); return; }
    p.mv = { fx: x, fy: y, t: 0, d: run2 ? 0.11 : 0.2, cb: () => { S.x = p.x; S.y = p.y; S.dir = p.dir; saveGame(); if (B.enter) run(B.enter); } };
    p.x = w.tx; p.y = w.ty; p.par ^= 1; p.moving = true;
  },
  sight() {
    const town = isTown(this.map);
    for (const n of this.npcs) {
      const t = n.tamer; if (!t || fl(t.flag)) continue;
      if (town && !t.event) continue; // towns are safe: their tamers only battle if you ask
      const [dx, dy] = DIRS[n.dir];
      for (let i = 1; i <= t.sight; i++) {
        const x = n.x + dx * i, y = n.y + dy * i;
        if (this.p.x === x && this.p.y === y) { run(() => tamerSpot(n)); return true; }
        if (this.map.solid[y * this.map.w + x] || this.npcs.some(o => o.x === x && o.y === y)) break;
      }
    }
    return false;
  },
  wander(dt) {
    for (const n of this.npcs) {
      if (!n.wander || n.mv) continue;
      n.wt -= dt; if (n.wt > 0) continue;
      n.wt = 1.5 + Math.random() * 3;
      const d = pick(Object.keys(DIRS)), [dx, dy] = DIRS[d], x = n.x + dx, y = n.y + dy;
      n.dir = d;
      if (Math.abs(x - n.ox) <= 2 && Math.abs(y - n.oy) <= 2 && canWalk(x, y, n) && this.tile(x, y) !== '"') { n.mv = { fx: n.x, fy: n.y, t: 0, d: 0.36 }; n.x = x; n.y = y; n.par ^= 1; }
    }
  },
  npcAt(x, y) { return this.npcs.find(n => n.x === x && n.y === y); },
  interact() {
    const p = this.p, [dx, dy] = DIRS[p.dir], x = p.x + dx, y = p.y + dy, M = this.map, k = x + ',' + y;
    let n = this.npcAt(x, y);
    if (!n && this.tile(x, y) === 'C') n = this.npcAt(x + dx, y + dy);
    if (n && !n.mv) { Snd.sfx('tick'); return run(() => talkTo(n)); }
    const it = this.items.find(i => i.x === x && i.y === y);
    if (it) return run(async () => { this.items = this.items.filter(i => i !== it); setf(it.flag); await give(it.item, it.n); });
    if (M.use && M.use[k]) return run(M.use[k]);
    if (M.signs && M.signs[k]) { Snd.sfx('tick'); return run(() => say(M.signs[k])); }
    if (M.locked[k]) return run(() => say(M.locked[k]));
    if (this.tile(x, y) === '~') return run(fishHere);
  },
  draw() {
    const M = this.map, p = this.p, [px, py, pj] = rpos(p);
    let cx = Math.round(px + 8 - W / 2), cy = Math.round(py + 8 - H / 2 - 4);
    if (M.w * 16 <= W) cx = Math.round((M.w * 16 - W) / 2); if (M.h * 16 <= H - 8) cy = Math.round((M.h * 16 - H) / 2);
    this.pcx = cx; this.pcy = cy; if (this.cam) [cx, cy] = this.cam;
    this.cx = cx; this.cy = cy;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    ctx.drawImage(M.img, cx + PAD * 16, cy + PAD * 16, W, H, 0, 0, W, H);
    const f4 = Math.floor(G.time * 2.4) % 4, f2 = Math.floor(G.time * 1.6) % 2, f3 = Math.floor(G.time * 7) % 3;
    animFrame(M);
    const vis = AC.vis; vis.length = 0;
    for (const e of M.anim) {
      const [x, y, ch] = e;
      const X = x * 16 - cx, Y = y * 16 - cy; if (X < -16 || Y < -16 || X > W || Y > H) continue;
      vis.push(e, X, Y, ch === '~' || ch === '+' || ch === '%' ? f4 : ch === '*' || ch === 'v' ? f2 : f3);
    }
    animFill(M, vis); // every missing frame is drawn into the sheets first: drawing into a sheet between copies is slow
    for (let i = 0; i < vis.length; i += 4) animTile(ctx, M, vis[i], vis[i + 1], vis[i + 2], vis[i + 3]);
    drawTall(ctx, M, cx, cy);
    drawNeighbours(ctx, M, cx, cy);
    if (M.draw) M.draw(ctx, cx, cy);
    const others = neighbourEnts(M, cx, cy), onScreen = o => o.x * 16 - cx > -32 && o.x * 16 - cx < W + 16 && o.y * 16 - cy > -32 && o.y * 16 - cy < H + 32;
    for (const it of this.items.concat(others.filter(o => o.item && onScreen(o)))) itemBall(ctx, it.x * 16 - cx, it.y * 16 - cy - 1 + (Math.floor(G.time * 2) % 2));
    const ents = [p, ...this.npcs, ...others.filter(o => !o.item && onScreen(o))].map(e => ({ e, r: rpos(e) })).sort((a, b) => a.r[1] - b.r[1]);
    for (const { e, r } of ents) {
      const X = Math.round(r[0] - cx) + (e.px || 0), Y = Math.round(r[1] - cy);
      const big = e.big || 0; // a legend in its own home can be drawn at twice the size
      if (X < -16 - big / 2 || Y < -24 || X > W + big / 2 || Y > H + 8 + big) continue;
      if (e.paintE) { e.paintE(ctx, X, Y, e); continue; } // statues and other things that draw themselves
      if (e.spr) {
        const b = Math.round(Math.sin(G.time * 2.4) * 2), z = big || (typeof owSize === 'function' ? owSize(e.spr) : 32), sw = Math.round(z * 0.44);
        ctx.fillStyle = 'rgba(20,10,40,.3)'; if (big) { ctx.fillRect(X - 8, Y + 13, 32, 2); ctx.fillRect(X - 4, Y + 12, 24, 4); } else { ctx.fillRect(X + 8 - sw / 2, Y + 13, sw, 2); ctx.fillRect(X + 10 - sw / 2, Y + 12, sw - 4, 4); }
        ctx.globalAlpha = e.alpha == null ? 1 : e.alpha; ctx.drawImage(monSprite(e.spr, z, e.flip ? 'flip' : ''), X + 8 - z / 2, Y + 10 - z + b); ctx.globalAlpha = 1;
        if (e.emote) bubble(ctx, X, Y - 34, e.emote);
        continue;
      }
      if (e === p && S.boat && typeof drawRider === 'function') { drawRider(ctx, X, Y, e); if (e.emote) bubble(ctx, X, Y - 23, e.emote); continue; }
      ctx.fillStyle = 'rgba(20,40,20,.24)'; ctx.fillRect(X + 3, Y + 12, 10, 3); ctx.fillRect(X + 2, Y + 13, 12, 1);
      const fr = frameOf(e), bob = fr && !e.mv?.jump ? 1 : 0;
      if (e.alpha != null) ctx.globalAlpha = e.alpha; ctx.drawImage(charImg(e.look, e.dir, fr), X, Y + 14 - CH_H + Math.round(r[2]) + bob); ctx.globalAlpha = 1;
      const tx = e.mv && e.mv.t / e.mv.d < 0.45 ? e.mv.fx : e.x, ty = e.mv && e.mv.t / e.mv.d < 0.45 ? e.mv.fy : e.y;
      if (!e.mv?.jump && tileOf(M, tx, ty) === '"') tallGrass(ctx, Math.round(tx * 16 - cx), Math.round(ty * 16 - cy), true, gPal(own(M, tx, ty)[0]));
      if (e.emote) bubble(ctx, X, Y - 23, e.emote);
    }
    drawNeighbours(ctx, M, cx, cy, 'over');
    if (M.over) M.over(ctx, cx, cy);
    if (!M.indoor && M.placed) shadeWorld(M, cx, cy, others);
    else {
      if (M.dim && M.dim()) { ctx.fillStyle = 'rgba(30,16,60,.4)'; ctx.fillRect(0, 0, W, H); }
      const dk = darkOf(M); if (dk) drawDark(dk, M, cx, cy);
    }
    const wv = World.wave != null ? World.wave : M.wave || 0;
    if (wv) { const c = WAVEC || (WAVEC = mk(W, H)), x = c2d(c); x.clearRect(0, 0, W, H); x.drawImage(buf, 0, 0); for (let y = 0; y < H; y += 2) { const o = Math.round(Math.sin(G.time * 2.2 + y * 0.07) * wv); if (o) ctx.drawImage(c, 0, y, W, 2, o, y, W, 2); } }
    const tn = World.tint || M.tint; if (tn) { ctx.fillStyle = tn; ctx.fillRect(0, 0, W, H); }
    if (M.fx) M.fx(ctx, cx, cy); if (World.fx) World.fx(ctx, cx, cy);
    if (this.popup) {
      const a = G.time - this.popup.t0; if (a > 2.6) this.popup = null;
      else { const y = Math.round(a < 0.3 ? -22 + a / 0.3 * 26 : a > 2.2 ? 4 - (a - 2.2) / 0.4 * 26 : 4), w = this.popup.t.length * 8 + 18; box(4, y, w, 20, '#fff3da'); text(this.popup.t, 13, y + 6); }
    }
    if (M.hud) M.hud();
  }
};

/* darkness: a dim overlay with stepped light pools around the player's lantern and glowing tiles */
let DARKC = null, WAVEC = null;
function lightHole(x, px, py, r) {
  for (const [k, al] of [[1, 0.42], [0.76, 0.6], [0.52, 1]]) {
    const rr = r * k; x.fillStyle = `rgba(0,0,0,${al})`;
    for (let dy = -Math.floor(rr); dy <= rr; dy++) { const w = Math.floor(Math.sqrt(rr * rr - dy * dy)); x.fillRect(Math.round(px - w), Math.round(py + dy), w * 2 + 1, 1); }
  }
}
const darkOf = M => (typeof M.dark === 'function' ? M.dark() : M.dark) || 0;
const rgbOf = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
// out in the shared world, every spot takes the darkness (and dimness) of the area it belongs to,
// softened over a few tiles where two areas meet, so dusk falls gradually as you walk into a dark area
let SHADE = null;
const NOSHADE = [0, 0, [0, 0, 0]];
function shadeWorld(M, cx, cy, others) {
  let key = '', anyDk = 0, anyDm = 0;
  for (const B of M.near) { const a = darkOf(B), m = B.dim && B.dim() ? 0.4 : 0; anyDk += a; anyDm += m; if (a || m) key += B.id + ':' + a + ':' + m + ';'; }
  if (!anyDk && !anyDm) return;
  // the shading is worked out once for a patch a few tiles bigger than the screen, and only again when the view
  // leaves that patch or an area's darkness changes, so walking costs one picture copy a frame
  const R = 3, GR = 4, tx0 = Math.floor(cx / 16) - 1, ty0 = Math.floor(cy / 16) - 1, bw = Math.ceil(W / 16) + 3 + GR * 2, bh = Math.ceil(H / 16) + 3 + GR * 2;
  const bx0 = Math.floor(tx0 / GR) * GR - GR, by0 = Math.floor(ty0 / GR) * GR - GR;
  key = M.id + '@' + bx0 + ',' + by0 + '|' + key;
  if (!SHADE || SHADE.key !== key) SHADE = shadePatch(M, bx0, by0, bw, bh, R, key, SHADE);
  if (SHADE.none) return;
  const X0 = bx0 * 16 - cx, Y0 = by0 * 16 - cy;
  if (SHADE.anyDm) ctx.drawImage(SHADE.dmBig, X0, Y0);
  if (!SHADE.anyDk) return;
  const c = DARKC || (DARKC = mk(W, H)), x = c2d(c);
  x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H); x.drawImage(SHADE.dkBig, X0, Y0);
  x.globalCompositeOperation = 'destination-out';
  const p = World.p, [px, py] = rpos(p), PO = own(M, p.x, p.y)[0];
  lightHole(x, px + 8 - cx, py + 6 - cy, (PO.lightR || 46) + Math.sin(G.time * 7) * 1.2 + Math.sin(G.time * 2.3));
  for (const [lx, ly, r, ch, O, ph] of M.lights) { if (ch === 'l' && !(O.lit ? O.lit() : true)) continue; const X = lx - cx, Y = ly - cy; if (X < -r || Y < -r || X > W + r || Y > H + r) continue; lightHole(x, X, Y, r + Math.sin(G.time * 3 + ph) * 0.8); }
  for (const n of World.npcs.concat(others)) if (n.glow) { const [nx, ny] = rpos(n); lightHole(x, nx + 8 - cx, ny + 2 - cy, n.glow); }
  if (M.glows) for (const [gx, gy, r] of M.glows()) lightHole(x, gx - cx, gy - cy, r + Math.sin(G.time * 5 + gx) * 0.9);
  x.globalCompositeOperation = 'source-over';
  ctx.drawImage(c, 0, 0);
}
// every spot takes the darkness (and dimness) of the area it belongs to, softened over a few tiles where areas meet
function shadePatch(M, bx0, by0, bw, bh, R, key, old) {
  const vals = new Map(); for (const B of M.near) vals.set(B, [darkOf(B), B.dim && B.dim() ? 0.4 : 0, rgbOf(B.darkCol || '#08061a')]);
  const gw = bw + R * 2, gh = bh + R * 2, raw = new Array(gw * gh); let hit = 0;
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const v = vals.get(own(M, bx0 - R + i, by0 - R + j)[0]) || NOSHADE; raw[j * gw + i] = v; if (v[0] || v[1]) hit = 1; }
  const S = old && old.bw === bw && old.bh === bh ? old : { bw, bh, dk: mk(bw, bh), dm: mk(bw, bh), dkBig: mk(bw * 16, bh * 16), dmBig: mk(bw * 16, bh * 16) };
  S.key = key; S.none = !hit; S.anyDk = 0; S.anyDm = 0; if (!hit) return S;
  const dkI = c2d(S.dk).createImageData(bw, bh), dmI = c2d(S.dm).createImageData(bw, bh), n = (R * 2 + 1) ** 2;
  for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) {
    let a = 0, m = 0, r = 0, g = 0, b = 0;
    for (let v = 0; v <= R * 2; v++) for (let u = 0; u <= R * 2; u++) { const q = raw[(j + v) * gw + i + u]; a += q[0]; m += q[1]; r += q[0] * q[2][0]; g += q[0] * q[2][1]; b += q[0] * q[2][2]; }
    const k = (j * bw + i) * 4;
    if (a) { dkI.data[k] = r / a; dkI.data[k + 1] = g / a; dkI.data[k + 2] = b / a; } dkI.data[k + 3] = Math.round(a / n * 255);
    dmI.data[k] = 30; dmI.data[k + 1] = 16; dmI.data[k + 2] = 60; dmI.data[k + 3] = Math.round(m / n * 255);
    if (dkI.data[k + 3]) S.anyDk = 1; if (dmI.data[k + 3]) S.anyDm = 1;
  }
  const soft = (big, small, img) => { c2d(small).putImageData(img, 0, 0); const x = c2d(big); x.clearRect(0, 0, bw * 16, bh * 16); x.imageSmoothingEnabled = true; x.drawImage(small, 0, 0, bw, bh, 0, 0, bw * 16, bh * 16); x.imageSmoothingEnabled = false; };
  if (S.anyDm) soft(S.dmBig, S.dm, dmI);
  if (S.anyDk) soft(S.dkBig, S.dk, dkI);
  return S;
}
function drawDark(a, M, cx, cy) {
  const c = DARKC || (DARKC = mk(W, H)), x = c2d(c);
  x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
  x.globalAlpha = a; x.fillStyle = M.darkCol || '#08061a'; x.fillRect(0, 0, W, H); x.globalAlpha = 1;
  x.globalCompositeOperation = 'destination-out';
  const [px, py] = rpos(World.p), lit = M.lit ? M.lit() : true;
  lightHole(x, px + 8 - cx, py + 6 - cy, (M.lightR || 46) + Math.sin(G.time * 7) * 1.2 + Math.sin(G.time * 2.3));
  for (const [lx, ly, r, ch, O, ph] of M.lights) { if (ch === 'l' && !lit) continue; const X = lx - cx, Y = ly - cy; if (X < -r || Y < -r || X > W + r || Y > H + r) continue; lightHole(x, X, Y, r + Math.sin(G.time * 3 + ph) * 0.8); }
  for (const n of World.npcs) if (n.glow) { const [nx, ny] = rpos(n); lightHole(x, nx + 8 - cx, ny + 2 - cy, n.glow); }
  if (M.glows) for (const [gx, gy, r] of M.glows()) lightHole(x, gx - cx, gy - cy, r + Math.sin(G.time * 5 + gx) * 0.9); // braziers, lava
  x.globalCompositeOperation = 'source-over';
  ctx.drawImage(c, 0, 0);
}

/* camera pans for cutscenes: pan(cx, cy) moves the view, pan() returns it to the player */
async function pan(tx, ty, ms = 700) {
  const sx = World.cx, sy = World.cy, back = tx === undefined;
  await tween(ms, t => { const e = t * t * (3 - 2 * t), gx = back ? World.pcx : tx, gy = back ? World.pcy : ty; World.cam = [Math.round(lerp(sx, gx, e)), Math.round(lerp(sy, gy, e))]; });
  World.cam = back ? null : [tx, ty];
}

/* ================= battles from the overworld ================= */
async function talkTo(n) {
  faceTo(n, World.p);
  const t = n.tamer;
  if (t) {
    if (!fl(t.flag)) {
      if (isTown(World.map) && !t.event) { // in town nobody jumps you: they ask first
        faceTo(n, World.p);
        if ((await ask(`${t.name} wants to battle! Accept?`, ['BATTLE', 'NOT NOW'])) !== 0) return say('Maybe another time, then!');
      }
      return tamerBattle(n);
    }
    if (n.talk) return n.talk(n); return say(t.after);
  }
  if (n.talk) await n.talk(n);
}
// towns (and the city's districts) are safe ground: no wild wildlings, and no tamer jumps you there
const SAFE_TOWNS = new Set(['hollow', 'fernwick', 'rillmouth', 'coppervale', 'cvwest', 'galeholm', 'duskhollow', 'sandmere', 'hourwell', 'starwatch', 'kindle', 'fallow', 'oasis', 'ford', 'lastlight', 'wickfield']);
const isTown = M => !!M && !M.indoor && (SAFE_TOWNS.has(M.id) || !!M.town);
async function tamerSpot(n) { const at = World.mid; World.p.moving = false; await emote(n, '!'); if (World.mid !== at || !World.npcs.includes(n)) return; await approach(n); if (World.mid !== at) return; await tamerBattle(n); }
async function tamerBattle(n) {
  const t = n.tamer; faceTo(n, World.p); faceTo(World.p, n);
  await say(t.intro);
  const last = t.team[t.team.length - 1];
  const r = await fight({ trainer: { name: t.name, look: n.look, look2: t.look2, team: t.team, lose: t.lose }, bg: t.bg || World.map.bg || 'field', music: t.music, double: t.double, reward: t.reward || last[1] * 30 });
  if (r === 'win') { setf(t.flag); if (t.then) await t.then(n); }
}
async function wildBattle() {
  const M = World.map, tot = M.enc.reduce((a, e) => a + e[1], 0);
  let r = Math.random() * tot, e = M.enc[0];
  for (const x of M.enc) { if ((r -= x[1]) < 0) { e = x; break; } }
  await fight({ wild: mkMon(e[0], irnd(e[2], e[3])), bg: M.bg || 'field' });
}
