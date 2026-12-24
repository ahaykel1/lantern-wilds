'use strict';
/* ================= saving ================= */
const SAVE_KEY = 'lanternwilds.v1';
const later = (ms, v = null) => new Promise(r => setTimeout(() => r(v), ms));
const Store = {
  local: null, cloud: null, ref: null, ready: false, busy: false, pend: null, onCloud: null,
  init() {
    try { const s = localStorage.getItem(SAVE_KEY); this.local = s ? JSON.parse(s) : null; } catch (e) { this.local = null; }
    this.connect();
  },
  async connect() {
    try {
      const cl = window.claude; if (!cl || !cl.use) return;
      const both = await Promise.race([Promise.all([cl.use('db'), cl.use('user')]), later(15000, [null, null])]);
      const [db, user] = both || []; if (!db || !user) return;
      const id = await Promise.race([user.id(), later(10000)]); if (!id) return;
      const ref = db.doc('data/users/' + id + '/save');
      const snap = await Promise.race([ref.get(), later(10000)]); if (!snap) return;
      if (snap.exists) { try { this.cloud = JSON.parse(snap.data().json); } catch (e) { this.cloud = null; } }
      else if (snap.metadata && snap.metadata.fromCache) return; // not sure nothing is stored: never overwrite
      this.ref = ref; this.ready = true;
      if (this.onCloud) this.onCloud();
      this.flush();
    } catch (e) { console.warn('Cloud save unavailable:', e); }
  },
  best() { const a = this.local, b = this.cloud; if (!a) return b; if (!b) return a; return (b.t || 0) > (a.t || 0) ? b : a; },
  write(obj) {
    const j = JSON.stringify(obj);
    try { localStorage.setItem(SAVE_KEY, j); } catch (e) {}
    this.local = JSON.parse(j); this.pend = j; this.flush();
  },
  async flush() {
    if (!this.ready || this.busy || !this.pend) return;
    const j = this.pend; this.pend = null; this.busy = true;
    try { await this.ref.set({ json: j, t: Date.now() }); } catch (e) { console.warn('Cloud save failed:', e); }
    finally { this.busy = false; if (this.pend) this.flush(); }
  }
};
function fresh() {
  return { name: 'Wren', look: { h: 0, s: 0, e: 0 }, outfit: Object.assign({}, FIT0), closet: ['jacket_ember', 'pants_navy'], party: [], box: [], bag: { tonic: 1 }, coins: 300, flags: {}, seen: {}, caught: {}, map: 'home', x: 2, y: 3, dir: 'down', heal: { map: 'home', x: 6, y: 3, dir: 'left' }, time: 0, starter: null, t: 0 };
}
function capture() {
  if (World.map && G.scenes.includes(World)) { S.map = World.mid; S.x = World.p.x; S.y = World.p.y; S.dir = World.p.dir; }
  S.t = Date.now(); return S;
}
// the journey is only written when you choose SAVE in the menu: nothing saves by itself
function saveGame() {}
function saveNow() { if (S) Store.write(capture()); }
function loadSave(o) {
  const s = Object.assign(fresh(), JSON.parse(JSON.stringify(o)));
  for (const m of [...s.party, ...s.box]) { if (!SPECIES[m.sp]) continue; m.moves = (m.moves || []).filter(x => MV[x.id]); calc(m); m.hp = clamp(m.hp, 0, m.mhp); }
  s.party = s.party.filter(m => SPECIES[m.sp]); s.box = s.box.filter(m => SPECIES[m.sp]);
  if (!MAPS[s.map]) Object.assign(s, { map: 'home', x: 2, y: 3, dir: 'down' });
  s.closet = [...new Set(['jacket_ember', 'pants_navy'].concat(s.closet || []))].filter(id => WEAR[id]);
  s.outfit = Object.assign({}, FIT0, s.outfit); for (const k of SLOTS) if (s.outfit[k] && !s.closet.includes(s.outfit[k])) s.outfit[k] = FIT0[k];
  return s;
}

/* ================= title ================= */
let LOGO = null;
// hand-drawn logo letters (10 rows, 2px strokes), drawn at 2x on the title
const LOGO_GL = {
  L: ['##....', '##....', '##....', '##....', '##....', '##....', '##....', '##....', '######', '######'],
  A: ['.#####.', '#######', '##...##', '##...##', '##...##', '#######', '#######', '##...##', '##...##', '##...##'],
  N: ['##...##', '###..##', '###..##', '####.##', '##.#.##', '##.####', '##..###', '##..###', '##...##', '##...##'],
  T: ['######', '######', '..##..', '..##..', '..##..', '..##..', '..##..', '..##..', '..##..', '..##..'],
  E: ['######', '######', '##....', '##....', '#####.', '#####.', '##....', '##....', '######', '######'],
  R: ['######.', '#######', '##...##', '##...##', '#######', '######.', '##.###.', '##..###', '##...##', '##...##'],
  W: ['##...##', '##...##', '##...##', '##...##', '##...##', '##.#.##', '##.#.##', '#######', '###.###', '##...##'],
  I: ['######', '######', '..##..', '..##..', '..##..', '..##..', '..##..', '..##..', '######', '######'],
  D: ['#####..', '######.', '##..###', '##...##', '##...##', '##...##', '##...##', '##..###', '######.', '#####..'],
  S: ['.######', '#######', '##.....', '##.....', '######.', '.######', '.....##', '.....##', '#######', '######.']
};
const logoW = s => [...s].reduce((w, ch) => w + LOGO_GL[ch][0].length + 1, -1);
function logoWord(x, s, X, Y, col) {
  x.fillStyle = col;
  for (const ch of s) { const g = LOGO_GL[ch]; g.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') x.fillRect(X + i, Y + j, 1, 1); }); X += g[0].length + 1; }
}
function logoImg() {
  if (LOGO) return LOGO;
  const LW = 60, LH = 27, lines = [['LANTERN', 2], ['WILDS', 14]];
  const put = (x, col) => { for (const [s, y] of lines) logoWord(x, s, Math.round((LW - logoW(s)) / 2), y, col); };
  const c = mk(LW, LH), x = c2d(c);
  put(x, '#ffe08a');
  // warm lantern-glow shading: pale top edge, gold body, amber base
  x.globalCompositeOperation = 'source-atop';
  for (const [, y] of lines) {
    x.fillStyle = '#fff7d6'; x.fillRect(0, y, LW, 1);
    x.fillStyle = '#ffc95c'; x.fillRect(0, y + 5, LW, 3);
    x.fillStyle = '#ff9f45'; x.fillRect(0, y + 8, LW, 2);
  }
  // dark outline all round, plus a drop shadow
  x.globalCompositeOperation = 'destination-over';
  const t = mk(LW, LH), tx = c2d(t); put(tx, '#2a1630');
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, 1], [1, -1], [-1, -1], [0, 2], [1, 2], [-1, 2]]) x.drawImage(t, dx, dy);
  return (LOGO = c);
}
let TBG = null;
function titleBg() {
  if (TBG) return TBG;
  const c = mk(W, H), x = c2d(c);
  const st = ['#171533', '#221c45', '#33265a', '#4d3168', '#6f3d70', '#984a6c', '#c35e62', '#e8875e', '#f6b26c'];
  for (let y = 0; y < 120; y++) { x.fillStyle = st[Math.min(st.length - 1, Math.floor(Math.pow(y / 120, 1.35) * st.length))]; x.fillRect(0, y, W, 1); }
  for (let r = 22; r > 0; r -= 2) { x.fillStyle = r > 16 ? '#f9c27a' : r > 12 ? '#fcd690' : '#ffe9b0'; for (let dy = -r; dy <= 0; dy++) { const w = Math.round(Math.sqrt(r * r - dy * dy)); x.fillRect(88 - w, 106 + dy, w * 2, 1); } }
  const hill = (base, amp, f, ph, col) => { x.fillStyle = col; for (let i = 0; i < W; i++) { const h = base - Math.round(Math.sin(i * f + ph) * amp + Math.sin(i * f * 2.7 + ph * 2) * amp * 0.35); x.fillRect(i, h, 1, H - h); } };
  hill(104, 6, 0.045, 1.2, '#5a3a6a'); hill(112, 5, 0.06, 3.1, '#3d2c56');
  for (let i = 0; i < 14; i++) { const tx = Math.floor(hash(i, 3, 5) * W), th = 8 + Math.floor(hash(i, 4, 5) * 6), ty = 114 - Math.round(Math.sin(tx * 0.06 + 3.1) * 5); x.fillStyle = '#2b2142'; for (let k = 0; k < th; k++) { const w = Math.max(1, Math.round((k / th) * 5)); x.fillRect(tx - (w >> 1), ty - th + k, w, 1); } }
  hill(124, 3, 0.05, 0.4, '#2f5a3e'); hill(130, 2, 0.09, 2, '#3f7a4a');
  for (let y = 132; y < H; y++) { x.fillStyle = y % 6 < 3 ? '#4f8f52' : '#478649'; x.fillRect(0, y, W, 1); }
  for (let i = 0; i < 40; i++) { const gx = Math.floor(hash(i, 7, 2) * W), gy = 134 + Math.floor(hash(i, 8, 2) * 40); x.fillStyle = '#6fb260'; x.fillRect(gx, gy, 1, 2); x.fillRect(gx + 2, gy + 1, 1, 1); }
  return (TBG = c);
}
class Title {
  constructor() { this.t = 0; this.menu = false; this.sel = 0; this.motes = []; for (let i = 0; i < 16; i++) this.motes.push(this.mote(true)); Snd.play('title'); }
  get opaque() { return true; }
  mote(init) { return { x: Math.random() * W, y: init ? 40 + Math.random() * 130 : H + 4, v: 5 + Math.random() * 8, ph: Math.random() * 6, s: Math.random() < 0.3 ? 2 : 1 }; }
  opts() { return Store.best() ? ['CONTINUE', 'NEW GAME', 'TRANSFER'] : ['NEW GAME', 'TRANSFER']; }
  update(dt) {
    this.t += dt;
    for (const m of this.motes) { m.y -= m.v * dt; if (m.y < 30) Object.assign(m, this.mote(false)); }
    if (this.going) return;
    const tp = tapped(this);
    if (!this.menu) { if (this.t > 0.6 && (P('a') || P('menu') || tp !== undefined)) { Snd.sfx('ok'); this.menu = true; this.sel = 0; } return; }
    const o = this.opts(); if (this.sel >= o.length) this.sel = 0;
    if (N('up') || N('down')) { this.sel = (this.sel + 1) % o.length; Snd.sfx('sel'); }
    if (P('b') && tp === undefined) { Snd.sfx('back'); this.menu = false; return; }
    let go = P('a'); if (typeof tp === 'number') { this.sel = tp; go = true; }
    if (go) { Snd.sfx('ok'); this.pick(o[this.sel]); }
  }
  async pick(o) {
    this.going = true;
    try {
      if (o === 'TRANSFER') { await transferMenu('title'); return; }
      if (o === 'CONTINUE') { S = loadSave(Store.best()); await fade(1, 400); pop(this); enterWorld(); await fade(0, 400); return; }
      if (Store.best()) { const r = await ask('Start a new journey? Your saved journey will be erased when you next save.', ['NO', 'YES'], { cancel: 0 }); if (r !== 1) return; }
      await fade(1, 400); pop(this); await newGame();
    } finally { this.going = false; }
  }
  draw() {
    ctx.drawImage(titleBg(), 0, 0);
    for (let i = 0; i < 34; i++) { const sx2 = Math.floor(hash(i, 1, 7) * W), sy = Math.floor(hash(i, 2, 7) * 70), tw = Math.sin(G.time * (1 + hash(i, 3, 7) * 2) + i) > 0.2; ctx.fillStyle = tw ? '#fff8e0' : '#9a90c0'; ctx.fillRect(sx2, sy, 1, 1); }
    for (const m of this.motes) { const x = Math.round(m.x + Math.sin(G.time * 1.3 + m.ph) * 4), y = Math.round(m.y), a = 0.55 + Math.sin(G.time * 3 + m.ph) * 0.35; ctx.globalAlpha = a * 0.35; ctx.fillStyle = '#ffcf6a'; ctx.fillRect(x - 1, y - 1, m.s + 2, m.s + 2); ctx.globalAlpha = a; ctx.fillStyle = '#fff2b0'; ctx.fillRect(x, y, m.s, m.s); ctx.globalAlpha = 1; }
    const ly = 14 + Math.round(Math.sin(G.time * 1.5) * 1.5);
    ctx.drawImage(logoImg(), 28, ly - 2, 120, 54);
    ctx.drawImage(lanternSpr(true), 6, ly + 14); ctx.drawImage(lanternSpr(true), W - 18, ly + 14);
    textC('a wildling tale', 88, ly + 54, '#f6d6b0');
    ['sprigling', 'emberkit', 'puddlop'].forEach((sp, i) => {
      const x = 10 + i * 56, b = Math.round(Math.abs(Math.sin(G.time * 2.4 + i * 1.7)) * -4);
      ctx.fillStyle = 'rgba(20,40,20,.35)'; ctx.fillRect(x + 12, 130, 24, 3); ctx.fillRect(x + 14, 129, 20, 5);
      ctx.drawImage(monSprite(sp, 48), x, 84 + b);
    });
    if (!this.menu) {
      if (this.t > 0.6 && Math.floor(G.time * 1.8) % 2 === 0) textO('PRESS A', 60, 150, '#fff4c8', '#2a1630');
      hit(0, 0, W, H, 'any');
    } else {
      const o = this.opts(), h = o.length * 14 + 10, y0 = H - h - 6;
      box(40, y0, 96, h);
      o.forEach((s, i) => { const y = y0 + 6 + i * 14; if (i === this.sel) cursor(48, y); text(s, 58, y); hit(40, y - 3, 96, 14, i); });
    }
  }
}

/* ================= intro ================= */
class IntroBG {
  constructor() { this.mon = 0; this.ivy = 1; } get opaque() { return true; }
  draw() {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3a5e'); g.addColorStop(1, '#6a8ab0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 26; i++) { const a = (G.time * 0.12 + hash(i, 1, 3)) % 1; ctx.fillStyle = `rgba(255,226,150,${Math.sin(a * Math.PI) * 0.7})`; ctx.fillRect(Math.floor(hash(i, 2, 3) * W), Math.floor(H - a * H), 2, 2); }
    ctx.fillStyle = '#f2e6c8'; ctx.beginPath(); ctx.ellipse(88, 116, 56, 10, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#e0d0aa'; ctx.beginPath(); ctx.ellipse(88, 118, 52, 7, 0, 0, 7); ctx.fill();
    if (this.ivy > 0) { ctx.globalAlpha = this.ivy; ctx.drawImage(charImg('ivy', 'down', 0), this.mon ? 34 : 56, 116 - CH_H * 4, 64, CH_H * 4); ctx.globalAlpha = 1; }
    if (this.mon > 0) { ctx.globalAlpha = this.mon; ctx.drawImage(monSprite('nibbit', 48), 104, 70 - Math.round(Math.abs(Math.sin(G.time * 3)) * 3)); ctx.globalAlpha = 1; }
  }
}
/* ================= character customization ================= */
function arrowT(x, y, d) { ctx.fillStyle = INK; for (let i = 0; i < 4; i++) ctx.fillRect(d < 0 ? x + i : x + 3 - i, y + 3 - i, 1, 1 + i * 2); }
class Styler {
  constructor(res) { this.res = res; this.row = 0; this.t = 0; if (!S.look) S.look = { h: 0, s: 0, e: 0 }; }
  get opaque() { return true; }
  change(d) { const k = 'hse'[this.row], n = [HAIRS, SKINS, EYES][this.row].length; S.look[k] = (S.look[k] + d + n) % n; Snd.sfx('sel'); }
  finish() { Snd.sfx('ok'); const r = this.res; this.res = null; if (r) r(); }
  update(dt) {
    this.t += dt; if (!this.res) return;
    const tp = tapped(this);
    if (tp && typeof tp === 'object') { if (tp.done) return this.finish(); this.row = tp.r; if (tp.d) this.change(tp.d); return; }
    if (N('up')) { this.row = (this.row + 3) % 4; Snd.sfx('sel'); }
    if (N('down')) { this.row = (this.row + 1) % 4; Snd.sfx('sel'); }
    if (this.row < 3) { if (N('left')) this.change(-1); if (N('right')) this.change(1); }
    if (P('a')) { if (this.row === 3) return this.finish(); this.row++; Snd.sfx('sel'); }
  }
  draw() {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3a5e'); g.addColorStop(1, '#6a8ab0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    card(4, 4, W - 8, 14, '#fffaf0'); textC('CHOOSE YOUR LOOK', 88, 7);
    // preview: walk in place, turning every couple of seconds
    box(4, 22, 64, 110, '#cfe8f2');
    ctx.fillStyle = '#a8d48a'; ctx.fillRect(7, 104, 58, 25); ctx.fillStyle = '#8cc06e'; ctx.fillRect(7, 104, 58, 2);
    const dir = ['down', 'left', 'up', 'right'][Math.floor(this.t / 2.2) % 4], fr = [0, 1, 0, 2][Math.floor(this.t * 4) % 4];
    ctx.fillStyle = 'rgba(20,40,20,.25)'; ctx.fillRect(15, 116, 42, 6); ctx.fillRect(12, 118, 48, 2);
    ctx.drawImage(charImg('player', dir, fr), 12, 120 - CH_H * 3 + (fr ? 1 : 0), 48, CH_H * 3);
    // options
    box(72, 22, 100, 110);
    const m = myLook(), rows = [['HAIR', HAIRS[m.h][1], HAIRS[m.h][0]], ['SKIN', SKINS[m.s][0], 'TONE ' + (m.s + 1)], ['EYES', EYES[m.e][1], EYES[m.e][0]]];
    rows.forEach(([lb, col, nm], i) => {
      const y = 29 + i * 26, on = this.row === i;
      if (on) cursor(78, y); text(lb, 88, y, on ? INK : '#7a6f8a');
      arrowT(81, y + 13, -1); arrowT(160, y + 13, 1);
      ctx.fillStyle = INK; ctx.fillRect(89, y + 11, 11, 11); ctx.fillStyle = col; ctx.fillRect(90, y + 12, 9, 9);
      text(nm, 103, y + 13);
      hit(74, y - 2, 98, 12, { r: i }); hit(76, y + 9, 14, 14, { r: i, d: -1 }); hit(155, y + 9, 16, 14, { r: i, d: 1 });
    });
    if (this.row === 3) cursor(78, 111); text('DONE', 88, 111, this.row === 3 ? '#2f8a5a' : '#7a6f8a'); hit(74, 107, 98, 16, { r: 3, done: true });
    box(4, 136, W - 8, 36);
    text(this.row < 3 ? 'LEFT/RIGHT: CHANGE' : 'A: THIS IS ME!', 12, 144); text(this.row < 3 ? 'UP/DOWN: PICK ROW' : 'UP: KEEP EDITING', 12, 156);
  }
}
async function styleLook(fx) {
  // fx: fade through black into and out of the editor (when opened from the world)
  if (fx) await fade(1, 250);
  const st = push(new Styler(null));
  if (fx) await fade(0, 250);
  while (true) {
    await new Promise(r => { st.res = r; st.row = 0; });
    if ((await ask("Is this how you look?", ['YES', 'NO'])) === 0) break;
  }
  if (fx) await fade(1, 250);
  pop(st);
  if (fx) await fade(0, 250);
}
/* ================= name entry ================= */
const NAME_MAX = 7, KB = ['ABCDEFGHI', 'JKLMNOPQR', 'STUVWXYZ-'], KB_FN = ['CAPS', 'DEL', 'OK'];
class Namer {
  constructor(res, o = {}) {
    this.res = res; this.o = o; this.max = o.max || NAME_MAX; this.s = o.name || ''; this.r = 0; this.c = 0; this.caps = !this.s; this.shake = 0;
    I.typing = k => this.typed(k);
  }
  get opaque() { return true; }
  close(v) { I.typing = null; pop(this); this.res(v); }
  add(ch) {
    if (this.s.length >= this.max) { Snd.sfx('back'); this.shake = 0.25; return; }
    this.s += ch; Snd.sfx('sel'); if (ch !== '-') this.caps = false;
  }
  del() { if (!this.s) return false; this.s = this.s.slice(0, -1); if (!this.s) this.caps = true; Snd.sfx('back'); return true; }
  ok() {
    if (!this.s && this.o.cancel) { Snd.sfx('ok'); return this.close(''); }   // a blank nickname just keeps the usual name
    if (!/[A-Za-z]/.test(this.s)) { Snd.sfx('back'); this.shake = 0.25; return; }
    Snd.sfx('ok'); this.close(this.s.replace(/^-+|-+$/g, ''));
  }
  typed(k) {
    if (k === 'Backspace') this.del();
    else if (k === 'Enter') this.ok();
    else this.add(this.s ? k : k.toUpperCase()); // first letter is always a capital
  }
  press() {
    if (this.r < 3) { const ch = KB[this.r][this.c]; return this.add(this.caps ? ch : ch.toLowerCase()); }
    const f = Math.floor(this.c / 3);
    if (f === 0) { this.caps = !this.caps; Snd.sfx('sel'); } else if (f === 1) this.del(); else this.ok();
  }
  update(dt) {
    this.shake = Math.max(0, this.shake - dt);
    const tp = tapped(this);
    if (tp && typeof tp === 'object') { this.r = tp.r; this.c = tp.c; return this.press(); }
    if (N('up')) { this.r = (this.r + 3) % 4; Snd.sfx('sel'); }
    if (N('down')) { this.r = (this.r + 1) % 4; Snd.sfx('sel'); }
    if (this.r < 3) { if (N('left')) { this.c = (this.c + 8) % 9; Snd.sfx('sel'); } if (N('right')) { this.c = (this.c + 1) % 9; Snd.sfx('sel'); } }
    else { const f = Math.floor(this.c / 3); if (N('left')) { this.c = ((f + 2) % 3) * 3 + 1; Snd.sfx('sel'); } if (N('right')) { this.c = ((f + 1) % 3) * 3 + 1; Snd.sfx('sel'); } }
    if (P('a')) this.press();
    else if (P('b')) { if (!this.del() && this.o.cancel) { Snd.sfx('back'); this.close(null); } }
    else if (P('menu')) { this.r = 3; this.c = 7; Snd.sfx('sel'); }
  }
  draw() {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3a5e'); g.addColorStop(1, '#6a8ab0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    card(4, 4, W - 8, 14, '#fffaf0'); textC(this.o.title || "WHAT'S YOUR NAME?", 88, 7);
    // you, and the name so far
    box(4, 22, 40, 54, '#cfe8f2'); if (this.o.mon) ctx.drawImage(monSprite(this.o.mon, 32), 8, 32 + Math.round(Math.sin(G.time * 4))); else ctx.drawImage(charImg('player', 'down', 0), 8, 26, 32, CH_H * 2);
    box(48, 22, 124, 54);
    const sx = Math.round(this.shake > 0 ? Math.sin(this.shake * 60) * 2 : 0), gap = this.max > 7 ? 11 : 12, x0 = (this.max > 7 ? 56 : 68) + sx;
    for (let i = 0; i < this.max; i++) {
      const x = x0 + i * gap, cur = i === this.s.length && Math.floor(G.time * 3) % 2 === 0;
      if (this.s[i]) text(this.s[i], x, 36);
      ctx.fillStyle = cur ? '#e2622e' : i < this.s.length ? INK : '#b8aec4'; ctx.fillRect(x, 47, 8, cur ? 2 : 1);
    }
    textC(this.s ? `${this.s.length}/${this.max}` : 'TYPE A NAME', 110, 58, '#8a7a9a');
    // keyboard
    box(4, 80, W - 8, 92);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) {
      const x = 7 + c * 18, y = 90 + r * 18, on = this.r === r && this.c === c, ch = KB[r][c];
      card(x, y, 16, 16, on ? '#ffe08a' : '#f2ecdf'); text(this.caps ? ch : ch.toLowerCase(), x + 4, y + 4, on ? '#2a1630' : INK);
      hit(x - 1, y - 1, 18, 18, { r, c });
    }
    KB_FN.forEach((lb, f) => {
      const x = 7 + f * 54, y = 144, on = this.r === 3 && Math.floor(this.c / 3) === f;
      const fill = on ? '#ffe08a' : f === 2 ? '#bfe8c8' : f === 0 && this.caps ? '#d8e4ff' : '#f2ecdf';
      card(x, y, 52, 16, fill); textC(f === 0 ? (this.caps ? 'ABC' : 'abc') : lb, x + 26, y + 4, f === 2 ? '#2f6a44' : INK);
      hit(x - 1, y - 1, 54, 18, { r: 3, c: f * 3 + 1 });
    });
  }
}
// give a wildling a name of your own (an empty name, or its species name, clears it)
async function nickname(m, offer = true) {
  const sn = SPECIES[m.sp].n;
  if (offer && (await ask(`Give ${mname(m)} a nickname?`, ['YES', 'NO'])) !== 0) return false;
  const nm = await scene(Namer, { name: m.nick || '', cancel: true, title: 'NICKNAME FOR ' + sn.toUpperCase(), mon: m.sp, max: 10 });
  if (nm === null || nm === undefined) return false;
  if (!nm || nm === sn) delete m.nick; else m.nick = nm;
  return true;
}
async function renameMe() {
  const nm = await scene(Namer, { name: S.name, cancel: true, title: 'CHANGE YOUR NAME' });
  if (!nm || nm === S.name) return false;
  if ((await ask(`Change your name to ${nm}?`, ['YES', 'NO'])) !== 0) return false;
  S.name = nm; Snd.jingle('heal'); await say('From now on, everyone will know you as {P}!');
  return true;
}
async function editMe() {
  const r = await ask('What would you like to change?', ['LOOK', 'CLOTHES', 'NAME', 'CANCEL']);
  if (r === 0) { await styleLook(true); await say('Looking good, {P}!'); saveGame(); }
  else if (r === 1) { await wardrobe(); saveGame(); }
  else if (r === 2) { if (await renameMe()) saveGame(); }
}
async function lookMirror() {
  if ((await ask("It's your bedroom mirror. Change how you look?", ['YES', 'NO'])) !== 0) return;
  await styleLook(true);
  await say('Looking good, {P}!'); saveGame();
}
function drawMirror(c, cx, cy) {
  const X = 9 * 16 - cx, Y = 16 - cy;
  c.fillStyle = '#3a2618'; c.fillRect(X + 3, Y + 1, 10, 13); c.fillStyle = '#c48a52'; c.fillRect(X + 4, Y + 2, 8, 11);
  c.fillStyle = '#bfe6f5'; c.fillRect(X + 5, Y + 3, 6, 9); c.fillStyle = '#e8f8ff'; c.fillRect(X + 6, Y + 4, 1, 3); c.fillRect(X + 7, Y + 3, 1, 2);
  c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(X + 4, Y + 14, 8, 1);
}
async function newGame() {
  S = fresh(); Snd.play('town');
  const bg = push(new IntroBG());
  await fade(0, 500);
  await say("Hello there! Welcome to the Lantern Wilds!|My name is Ivy. Folks around here call me the Warden.");
  await tween(400, t => bg.mon = t); Snd.sfx('pop');
  await say("This valley is home to creatures we call wildlings.|They live in the tall grass, the deep woods, the rivers... just about everywhere!");
  await say("Some people travel the valley with wildlings as partners and friends. We call them tamers.");
  await say("I study wildlings and look after them. But enough about me!");
  await say("Tell me, what's your name?");
  let nm = '';
  while (true) {
    S.name = nm = await scene(Namer, { name: nm });
    const ok = await ask(`So you're ${S.name}. Is that right?`, ['YES', 'NO']);
    if (ok === 0) break;
  }
  await say("{P}! What a fine name.|Now, let me get a good look at you. My eyes aren't what they used to be!");
  await styleLook();
  await say("Perfect! I'd know you anywhere now.|Your very own adventure is about to begin. Come see me at my lodge in Hollowbrook. I'll be waiting!");
  await fade(1, 600); pop(bg);
  S.t = Date.now();
  enterWorld();
  await fade(0, 600);
  await run(async () => { await wait(300); await say("{P} woke up to sunlight and the smell of breakfast.|Today's the day to meet Warden Ivy!"); });
  saveGame();
}

/* ================= world entry ================= */
function enterWorld() {
  World.busy = 0;
  World.load(S.map, S.x, S.y, S.dir);
  push(World);
}

/* ================= loop ================= */
let lastT = 0;
function loop(now) {
  const dt = lastT ? Math.min(0.05, Math.max(0, (now - lastT) / 1000)) : 0.016; lastT = now;
  G.dt = dt; G.time += dt; G.fno = (G.fno || 0) + 1;
  if (S && G.scenes.includes(World)) S.time += dt;
  inputFrame(dt);
  if (G.timers.length) { const due = G.timers.filter(t => G.time >= t.t); if (due.length) { G.timers = G.timers.filter(t => G.time < t.t); due.forEach(t => t.r()); } }
  if (G.tw.length) for (const tw of G.tw.slice()) { const t = Math.min(1, (G.time - tw.t0) / tw.d); tw.fn(t); if (t >= 1) { G.tw.splice(G.tw.indexOf(tw), 1); tw.r(); } }
  const s = topS();
  try { if (s && s.update) s.update(dt); } catch (e) { console.error(e); }
  inputEnd();
  try { render(); } catch (e) { console.error(e); }
  requestAnimationFrame(loop);
}
function render() {
  G.hits.length = 0;
  let i = G.scenes.length - 1; while (i > 0 && !G.scenes[i].opaque) i--;
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  for (i = Math.max(0, i); i < G.scenes.length; i++) { const s = G.scenes[i]; G.drawing = s; if (s.draw) s.draw(); }
  G.drawing = null;
  // a line of dialogue just closed and the next one opens a moment later: keep the box up in between, so it doesn't blink
  if (G.dlgEnd === G.fno && topS() === World && World.busy) box(0, H - DLG_BIG, W, DLG_BIG);
  if (G.fade.a > 0.001) { ctx.globalAlpha = clamp(G.fade.a, 0, 1); ctx.fillStyle = G.fade.c; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  if (G.post) G.post(ctx);
  sx.drawImage(buf, 0, 0, scr.width, scr.height);
}
function fit() {
  const dpr = window.devicePixelRatio || 1, w = Math.max(W, Math.round(scr.clientWidth * dpr));
  if (scr.width !== w) { scr.width = w; scr.height = w; sx.imageSmoothingEnabled = false; }
}
const screenResize = new ResizeObserver(fit);

/* ================= boot ================= */
async function start(data) {
  screenResize.observe(scr); fit();
  await fontInit();
  Store.init();
  window.claude?.hot?.snapshot?.(() => ({ save: S && G.scenes.includes(World) ? JSON.stringify(capture()) : null }));
  requestAnimationFrame(loop);
  if (data && data.save) {
    try { S = loadSave(JSON.parse(data.save)); enterWorld(); return; } catch (e) { console.warn(e); S = null; }
  }
  push(new Title());
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
