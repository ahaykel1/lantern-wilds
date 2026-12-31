'use strict';
/* ================= exits =================
   Nobody pops in or out of thin air while you can see them. When a scene is done with someone who is still in
   view, they walk to a real way out (the edge of the area, a door, a doormat) and are gone once they're through
   it or out of sight. And the people standing in a neighbouring area only change while you can't see them. */
{
  const GH = []; World.ghosts = GH; // people on their way out: drawn and walking, but no longer part of the scene
  const SHOWN = new Map();          // a neighbour's villager -> whether they were drawn the last time they were in view
  const DREAMS = new Set(['dreamhollow', 'dreamhome', 'dreamvale', 'rift']); // in a dream, people can just fade away
  let camX = 0, camY = 0;
  const seenAt = (x, y, m = 0) => { const X = x * 16 - camX, Y = y * 16 - camY; return X > -16 - m && X < W + m && Y > -24 - m && Y < H + 8 + m; };
  const faded = () => G.fade && G.fade.a > 0.5;
  const dirOf = d => Object.keys(DIRS).find(k => DIRS[k][0] === d[0] && DIRS[k][1] === d[1]);
  function exitsOf(M) {
    const ex = new Map();
    for (const w of M.warps || []) ex.set(w.y * M.w + w.x, w.seam ? { seam: dirOf(w.seam.d) } : { door: 1 });
    for (const k in M.doors || {}) { const [x, y] = k.split(',').map(Number); ex.set(y * M.w + x, { door: 1 }); }
    if (M.indoor) for (let y = 0; y < M.h; y++) for (let x = 0; x < M.w; x++) if (M.rows[y][x] === 'm') ex.set(y * M.w + x, { door: 1 });
    return ex;
  }
  // the shortest way (a list of steps) to the nearest spot that is a goal
  function bfs(M, sx, sy, goal, pass) {
    const key = (x, y) => y * M.w + x, prev = new Map([[key(sx, sy), null]]), q = [[sx, sy]];
    for (let i = 0; i < q.length && i < 6000; i++) {
      const [x, y] = q[i];
      if (i > 0 && goal(x, y)) { const path = []; let k = key(x, y); while (prev.get(k)) { const [pk, d] = prev.get(k); path.unshift(d); k = pk; } return path; }
      for (const d of ['up', 'down', 'left', 'right']) {
        const nx = x + DIRS[d][0], ny = y + DIRS[d][1], k = key(nx, ny);
        if (nx < 0 || ny < 0 || nx >= M.w || ny >= M.h || prev.has(k) || !pass(nx, ny)) continue;
        prev.set(k, [key(x, y), d]); q.push([nx, ny]);
      }
    }
    return null;
  }
  function leave(e) {
    const M = World.map; if (!M || !M.solid) return;
    const ex = exitsOf(M), at = (x, y) => ex.get(y * M.w + x);
    const g = ent(Object.assign({}, e, { talk: null, tamer: null, cond: null, wander: false, ghost: 1, mv: null, emote: null, def: null }));
    const here = at(g.x, g.y);
    if (here && here.door && !e.exitDir) return; // already in the doorway: in they go
    const pass = (x, y) => (!M.solid[y * M.w + x] || !!at(x, y)) && !(World.p.x === x && World.p.y === y);
    // a scene can say which way someone is headed (exitDir: 'left' leaves by the west edge); otherwise the nearest way out
    const want = e.exitDir, toWant = want && bfs(M, g.x, g.y, (x, y) => { const t = at(x, y); return !!t && t.seam === want; }, pass);
    let path = toWant || (here ? [] : bfs(M, g.x, g.y, (x, y) => !!at(x, y), pass));
    if (!path) path = bfs(M, g.x, g.y, (x, y) => !seenAt(x, y, 8), pass); // no way out: at least get out of sight
    Object.assign(g, { path: path || [], fading: !path, check: 1, out: 0 });
    GH.push(g);
  }
  World.leave = e => { const n = typeof e === 'string' ? World.npcs.find(o => o.id === e) : e; if (!n) return; World.npcs = World.npcs.filter(o => o !== n); };

  /* every frame: walk the leavers along, and let them go once nobody can see them */
  let last = 0;
  function tick() {
    const now = G.time, dt = Math.min(0.1, Math.max(0, now - last)); last = now;
    const M = World.map; if (!M) return;
    const ex = GH.length ? exitsOf(M) : null;
    for (let i = GH.length - 1; i >= 0; i--) {
      const g = GH[i];
      // the scene put someone straight back in the same spot (a costume change, a swap): no walking twin
      if (g.check) { g.check = 0; if (World.npcs.some(n => Math.abs(n.x - g.x) + Math.abs(n.y - g.y) <= 1 && (n.id === g.id || n.look === g.look))) { GH.splice(i, 1); continue; } }
      if (g.mv) { g.mv.t += dt; if (g.mv.t < g.mv.d) continue; g.mv = null; }
      if (!seenAt(g.x, g.y)) { GH.splice(i, 1); continue; }
      if (g.fading) { g.alpha = (g.alpha == null ? 1 : g.alpha) - dt * 2.5; if (g.alpha <= 0) GH.splice(i, 1); continue; }
      let d = g.path.shift();
      if (!d) {
        const t = g.x >= 0 && g.y >= 0 && g.x < M.w && g.y < M.h ? ex.get(g.y * M.w + g.x) : null;
        if (g.seam || (t && t.seam)) { g.seam = g.seam || t.seam; if (++g.out > 18) { GH.splice(i, 1); continue; } d = g.seam; } // on along the road, out of sight
        else if (t && t.door) { Snd.sfx('door'); GH.splice(i, 1); continue; }
        else { g.fading = 1; continue; }
      }
      g.dir = d; g.mv = { fx: g.x, fy: g.y, t: 0, d: 0.22 }; g.x += DIRS[d][0]; g.y += DIRS[d][1]; g.par ^= 1;
    }
  }

  /* someone taken out of the scene while still in view walks out instead of vanishing */
  let npcs = World.npcs || [], loading = 0;
  Object.defineProperty(World, 'npcs', {
    configurable: true, enumerable: true, get: () => npcs,
    set: v => {
      const was = npcs; npcs = v;
      if (loading || faded() || !World.map || World.map.noGhosts || DREAMS.has(World.mid)) return;
      camX = World.cx || 0; camY = World.cy || 0;
      for (const e of was) if (!v.includes(e) && e.look && !e.spr && !e.paintE && !e.ghost && seenAt(e.x, e.y)) leave(e);
    }
  });
  const ld = World.load;
  World.load = function (id, x, y, dir, seamless) {
    const old = this.map, oldN = npcs.slice(), ox = old && old.placed && MAPS[id].placed ? old.gx - MAPS[id].gx : null, oy = ox == null ? 0 : old.gy - MAPS[id].gy;
    loading = 1; let r; try { r = ld.apply(this, arguments); } finally { loading = 0; }
    if (!seamless || ox == null || old === this.map) { GH.length = 0; SHOWN.clear(); return r; } // nothing stays in view across a fade or a door
    // stepping into the next area: the view hardly moves, so whoever is walking off keeps walking
    camX = (this.cx || 0) + ox * 16; camY = (this.cy || 0) + oy * 16;
    for (const g of GH) { g.x += ox; g.y += oy; if (g.mv) { g.mv.fx += ox; g.mv.fy += oy; } }
    // the people behind you stay as they are while you can see them: whoever is standing there now, and nobody who
    // already left (a note from an earlier look at this area must not bring them back)
    for (const n of old.npcs || []) SHOWN.set(n, oldN.some(e => e.def === n));
    // anyone here who was in view a moment ago but is gone now walks off rather than vanishing
    const st = this.stash[id] || {};
    for (const n of this.map.npcs || []) {
      if (SHOWN.get(n) !== true || !n.cond || n.cond() || !n.look || n.spr) continue;
      const s = st[n.id], e = ent(Object.assign({}, n, { x: s ? s.x : n.x, y: s ? s.y : n.y, dir: s ? s.dir : n.dir }));
      if (seenAt(e.x, e.y)) leave(e);
    }
    return r;
  };

  /* the next area's people: only who was there when you last looked, until you look away */
  neighbourEnts = function (M, cx, cy) {
    camX = cx; camY = cy; tick();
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
        const s = st && st[n.id], x = (s ? s.x : n.x) + dx, y = (s ? s.y : n.y) + dy;
        let show = !n.cond || !!n.cond();
        if (SHOWN.has(n) && SHOWN.get(n) !== show && !faded() && seenAt(x, y, 16)) show = SHOWN.get(n); else SHOWN.set(n, show);
        if (!show) continue;
        out.push(ent(Object.assign({}, n, { x, y, dir: s ? s.dir : n.dir, other: B, odx: dx, ody: dy })));
      }
      for (const i of B.items || []) if (!fl(i.flag)) out.push({ item: 1, x: i.x + dx, y: i.y + dy });
    }
    for (const g of GH) out.push(g);
    return out;
  };
}
