'use strict';
/* ================= text & dialogue ================= */
const sub = s => String(s).replace(/\{P\}/g, S ? S.name : 'Wren');
function wrap(s, n = 20) {
  const out = [];
  for (const para of s.split('\n')) { let line = ''; for (const w of para.split(' ')) { if (!line) line = w; else if ((line + ' ' + w).length <= n) line += ' ' + w; else { out.push(line); line = w; } } out.push(line); }
  return out;
}
// a page holds 3 lines. Whole sentences go together on a page: one that won't fit starts a fresh page instead of
// being split mid-way, and only a sentence longer than a whole page ever runs across two
const DLG_BIG = 58;
function pagesOf(s, per = 3) {
  const res = [];
  for (const pg of sub(s).split('|')) {
    const sents = pg.trim().replace(/([.!?\u2026]+["')]?)\s+/g, '$1\u0001').split('\u0001').filter(Boolean);
    let cur = '';
    for (const sn of sents) {
      const both = cur ? cur + ' ' + sn : sn;
      if (wrap(both).length <= per) { cur = both; continue; }
      if (cur) res.push(wrap(cur));
      const L = wrap(sn); let i = 0;
      for (; L.length - i > per; i += per) res.push(L.slice(i, i + per));
      cur = L.slice(i).join(' ');
    }
    if (cur || !sents.length) res.push(wrap(cur));
  }
  return res;
}
// type badges for a wildling; wraps to a second row if they don't fit. Returns the y below them.
function typeBadges(sp, x, y, maxX = W - 4) {
  let cx = x, cy = y;
  for (const t of typesOf(sp).map(k => TYPES[k])) { const w = t[0].length * 8 + 6; if (cx > x && cx + w > maxX) { cx = x; cy += 12; } card(cx, cy, w, 11, t[1]); text(t[0], cx + 3, cy + 2, '#fff'); cx += w + 2; }
  return cy + 12;
}
function card(x, y, w, h, fill = '#fffaf0', line = INK) { ctx.fillStyle = line; ctx.fillRect(x + 1, y, w - 2, h); ctx.fillRect(x, y + 1, w, h - 2); ctx.fillStyle = fill; ctx.fillRect(x + 1, y + 1, w - 2, h - 2); }

class Dlg {
  // out of battle the box is a line taller, so most sentences fit on one page; in battle it keeps clear of the HP boxes
  constructor(t, o, res) { this.o = o || {}; this.res = res; this.big = !G.scenes.some(s => s instanceof Battle); this.pg = pagesOf(t, this.big ? 4 : 3); this.p = 0; this.c = 0; this.sel = 0; this.w = 0; }
  get len() { return this.pg[this.p].join('').length; }
  get full() { return this.c >= this.len; }
  get last() { return this.p === this.pg.length - 1; }
  update(dt) {
    const tp = tapped(this), ch = this.o.choices;
    if (!this.full) { this.c += dt * 62; if (P('a') || P('b') || tp !== undefined) this.c = 1e9; return; }
    if (this.last && ch) {
      const n = ch.length;
      if (N('up')) { this.sel = (this.sel + n - 1) % n; Snd.sfx('sel'); }
      if (N('down')) { this.sel = (this.sel + 1) % n; Snd.sfx('sel'); }
      if (typeof tp === 'number') return this.done(tp);
      if (P('a')) return this.done(this.sel);
      if (P('b') && this.o.cancel != null) return this.done(this.o.cancel, true);
      return;
    }
    if (this.o.auto) { this.w += dt; if (this.w >= this.o.auto / 1000 || P('a') || tp !== undefined) this.next(); return; }
    if (P('a') || P('b') || tp !== undefined) { Snd.sfx('tick'); this.next(); }
  }
  next() { if (this.last) this.done(); else { this.p++; this.c = 0; } }
  done(v, back) { pop(this); G.dlgEnd = G.fno; if (this.o.choices) Snd.sfx(back ? 'back' : 'ok'); this.res(v); }
  draw() {
    const bh = this.big ? DLG_BIG : 48, y = H - bh; box(0, y, W, bh);
    let n = Math.floor(this.c);
    this.pg[this.p].forEach((l, i) => { if (n > 0) text(l.slice(0, n), 8, y + (this.big ? 7 : 9) + i * 12); n -= l.length; });
    if (this.full && !(this.last && this.o.choices) && !this.o.auto && Math.floor(G.time * 2.5) % 2) text('▼', W - 15, y + bh - 10);
    if (this.full && this.last && this.o.choices) {
      const ch = this.o.choices, w = Math.max(...ch.map(c => c.length)) * 8 + 26, h = ch.length * 14 + 9, bx = W - w, by = y - h + 2;
      box(bx, by, w, h);
      ch.forEach((c, i) => { const yy = by + 6 + i * 14; if (i === this.sel) cursor(bx + 7, yy); text(c, bx + 17, yy); hit(bx, yy - 3, w, 14, i); });
    }
  }
}
const say = (t, o) => new Promise(r => push(new Dlg(t, o, r)));
const ask = (t, ch, o = {}) => new Promise(r => push(new Dlg(t, Object.assign({}, o, { choices: ch, cancel: o.cancel != null ? o.cancel : ch.length - 1 }), r)));

/* ================= list widget ================= */
class List {
  constructor(items, o = {}) { this.it = items; this.sel = Math.min(o.sel || 0, Math.max(0, items.length - 1)); this.o = o; this.top = 0; }
  input(owner) {
    const n = this.it.length;
    if (N('up') && n) { this.sel = (this.sel + n - 1) % n; Snd.sfx('sel'); }
    if (N('down') && n) { this.sel = (this.sel + 1) % n; Snd.sfx('sel'); }
    const tp = tapped(owner);
    if (tp && tp.L === this) { this.sel = tp.i; Snd.sfx('ok'); return { ok: this.it[tp.i], i: tp.i }; }
    if (P('a') && n) { Snd.sfx('ok'); return { ok: this.it[this.sel], i: this.sel }; }
    if (P('b') && this.o.back !== false) { Snd.sfx('back'); return { back: true }; }
    return null;
  }
  draw(x, y, w, rows, rh = 14) {
    const n = this.it.length, vis = Math.min(rows || n, n);
    if (this.sel < this.top) this.top = this.sel; if (this.sel >= this.top + vis) this.top = this.sel - vis + 1;
    box(x, y, w, vis * rh + 10);
    for (let k = 0; k < vis; k++) {
      const i = this.top + k, it = this.it[i], yy = y + 5 + k * rh + ((rh - 8) >> 1);
      if (i === this.sel) cursor(x + 6, yy);
      text(it.t, x + 15, yy, it.dis ? '#9a90a8' : it.c || INK);
      if (it.r != null) textR(it.r, x + w - 7, yy, it.rc);
      hit(x, yy - 3, w, rh, { L: this, i });
    }
    if (this.top > 0) text('↑', x + w - 13, y + 1, '#8f86a8');
    if (this.top + vis < n) text('↓', x + w - 13, y + vis * rh + 3, '#8f86a8');
  }
}
function scene(cls, ...a) { return new Promise(r => push(new cls(r, ...a))); }

/* ================= overlays ================= */
class Preview {
  constructor(sp) { this.sp = sp; }
  draw() {
    const t = TYPES[SPECIES[this.sp].t];
    box(44, 10, 88, 88, '#fff3da');
    ctx.drawImage(monSprite(this.sp, 64), 56, 16 + Math.round(Math.sin(G.time * 5)));
    const ts = typesOf(this.sp).map(k => TYPES[k]), tw = ts.reduce((a, q) => a + q[0].length * 8 + 6, 0) + (ts.length - 1) * 2;
    if (ts.length === 1) { const bw = Math.max(44, t[0].length * 8 + 8); card(88 - bw / 2, 82, bw, 11, t[1], INK); textC(t[0], 88, 84, '#fff'); }
    else typeBadges(this.sp, Math.round(88 - tw / 2), 82, 176);
  }
}
class Banner {
  constructor(res, o = {}) { this.res = res; this.t = 0; this.o = Object.assign({ ch: 1, crest: 'bram', text: 'You earned the Moss Crest! Keep exploring Whisperwood and fill your Field Journal. The north road opens in a future chapter.' }, o); } get opaque() { return true; }
  update(dt) { this.t += dt; if (this.t > 1 && (P('a') || P('b') || I.tap)) { Snd.sfx('ok'); pop(this); this.res(); } }
  draw() {
    ctx.fillStyle = '#1b2c3a'; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { const a = (Math.sin(G.time * 2 + i) + 1) / 2; ctx.fillStyle = `rgba(255,214,120,${a * 0.8})`; ctx.fillRect(Math.floor(hash(i, 1, 9) * W), Math.floor(hash(i, 2, 9) * H), 1, 1); }
    const o = this.o, cs = o.crests || [o.crest], cw = cs.length * 20 - 4;
    cs.forEach((k, i) => drawCrest(88 - cw / 2 + i * 20, 18, 1, crestOf(k)));
    textO('CHAPTER ' + o.ch, 88 - 36, 60, '#ffd58a', '#3a1f10'); textO('COMPLETE!', 88 - 36, 72, '#ffd58a', '#3a1f10');
    wrap(o.text, 20).slice(0, 5).forEach((l, i) => text(l, 8, 92 + i * 12, '#efe6d2'));
    if (this.t > 1 && Math.floor(G.time * 2) % 2) textC('PRESS A', 88, 162, '#ffd58a');
  }
}
const CRESTS = [
  { flag: 'bram', n: 'MOSS', c: '#4fae46', g: '#86d86a', gem: '#9a96ac' },
  { flag: 'nerys', n: 'RIPPLE', c: '#3f8fe0', g: '#9fd8f2', gem: '#e8f6ff' },
  { flag: 'tessa', n: 'FLICKER', c: '#e2a21f', g: '#fff3a1', gem: '#fff8e0' },
  { flag: 'soren', n: 'FEATHER', c: '#7f9fe0', g: '#e8f0ff', gem: '#c8d8ff' },
  { flag: 'morrow', n: 'SHADE', c: '#7a5fb0', g: '#c8b0f0', gem: '#8af0e0' },
  { flag: 'ocher', n: 'DUNE', c: '#c69a52', g: '#f4dca0', gem: '#ffe8b0' }];
const crestOf = k => CRESTS.find(c => c.flag === k) || CRESTS[0];
function drawCrest(x, y, s = 1, cr = CRESTS[0]) {
  ctx.fillStyle = '#231a2b'; ctx.beginPath(); ctx.moveTo(x + 8 * s, y); ctx.lineTo(x + 16 * s, y + 6 * s); ctx.lineTo(x + 14 * s, y + 16 * s); ctx.lineTo(x + 8 * s, y + 21 * s); ctx.lineTo(x + 2 * s, y + 16 * s); ctx.lineTo(x, y + 6 * s); ctx.fill();
  ctx.fillStyle = cr.c; ctx.beginPath(); ctx.moveTo(x + 8 * s, y + 2 * s); ctx.lineTo(x + 14 * s, y + 7 * s); ctx.lineTo(x + 12.5 * s, y + 15 * s); ctx.lineTo(x + 8 * s, y + 19 * s); ctx.lineTo(x + 3.5 * s, y + 15 * s); ctx.lineTo(x + 2 * s, y + 7 * s); ctx.fill();
  ctx.fillStyle = cr.gem; ctx.fillRect(x + 5 * s, y + 9 * s, 6 * s, 5 * s); ctx.fillStyle = cr.g; ctx.fillRect(x + 7 * s, y + 4 * s, 2 * s, 5 * s); ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 4 * s, y + 6 * s, 1 * s, 2 * s);
}

/* ================= pause menu ================= */
class Pause {
  constructor() { this.build(); }
  build() {
    const it = []; if (S.party.length) it.push({ t: 'TEAM', v: 'team' });
    it.push({ t: 'BAG', v: 'bag' }); if (fl('journal')) it.push({ t: 'JOURNAL', v: 'dex' });
    it.push({ t: S.name.toUpperCase(), v: 'card' }, { t: 'STYLE', v: 'style' }, { t: 'SAVE', v: 'save' }, { t: 'TRANSFER', v: 'xfer' }, { t: 'CLOSE', v: 'close' });
    this.L = new List(it, { sel: this.L ? this.L.sel : 0 });
  }
  update() {
    if (this.busy) return;
    if (P('menu')) { Snd.sfx('back'); pop(this); return; }
    const r = this.L.input(this); if (!r) return;
    if (r.back) { pop(this); return; }
    this.go(r.ok.v);
  }
  async go(v) {
    this.busy = true;
    try {
      if (v === 'close') { pop(this); return; }
      if (v === 'team') await scene(Team, { mode: 'view' });
      else if (v === 'bag') await scene(Bag, {});
      else if (v === 'dex') await scene(Dex);
      else if (v === 'card') await scene(Card);
      else if (v === 'style') await editMe();
      else if (v === 'xfer') await transferMenu('pause');
      else if (v === 'save') { const r = await ask('Save your journey?', ['YES', 'NO']); if (r === 0) { saveNow(); Snd.jingle('heal'); await say('{P} saved the journey.'); } }
      this.build();
    } finally { this.busy = false; }
  }
  draw() { this.L.draw(W - 86, 4, 82); }
}

/* ================= team ================= */
class Team {
  // mode: 'view' | 'pick' (returns index) | 'battle' (switch target) ; forced: can't cancel
  constructor(res, o) { this.res = res; this.o = o || {}; this.sel = this.o.sel || 0; this.swap = -1; this.msg = this.o.msg || (this.o.mode === 'view' ? 'Choose a wildling.' : 'Choose a wildling.'); }
  get opaque() { return true; }
  close(v) { pop(this); this.res(v); }
  update() {
    if (this.busy) return;
    const n = S.party.length, tp = tapped(this);
    if (N('up')) { this.sel = (this.sel + n - 1) % n; Snd.sfx('sel'); }
    if (N('down')) { this.sel = (this.sel + 1) % n; Snd.sfx('sel'); }
    if (tp === 'back' || (P('b') && !this.o.forced)) { if (tp === 'back' && this.o.forced) return; Snd.sfx('back'); if (this.swap >= 0) { this.swap = -1; this.msg = 'Choose a wildling.'; return; } return this.close(-1); }
    let go = P('a'); if (typeof tp === 'number') { this.sel = tp; go = true; }
    if (go) { Snd.sfx('ok'); this.choose(this.sel); }
  }
  async choose(i) {
    const m = S.party[i];
    if (this.swap >= 0) { const a = S.party[this.swap]; S.party[this.swap] = m; S.party[i] = a; this.swap = -1; this.msg = 'Choose a wildling.'; return; }
    if (this.o.mode === 'pick') return this.close(i);
    this.busy = true;
    try {
      if (this.o.mode === 'battle') {
        const r = await ask(`What should ${mname(m)} do?`, ['SEND OUT', 'SUMMARY', 'CANCEL']);
        if (r === 0) {
          if (m.hp <= 0) await say(`${mname(m)} has no energy left to battle!`);
          else if (i === this.o.cur) { if (this.o.keep) return this.close(i); await say(`${mname(m)} is already out there!`); }
          else if (this.o.out && this.o.out.includes(i)) await say(`${mname(m)} is already battling!`);
          else return this.close(i);
        } else if (r === 1) await scene(Summary, i);
      } else {
        const r = await ask(`What about ${mname(m)}?`, ['SUMMARY', 'SWITCH', 'NICKNAME', 'CANCEL']);
        if (r === 0) await scene(Summary, i);
        else if (r === 1) { this.swap = i; this.msg = 'Move to where?'; }
        else if (r === 2) await nickname(m, false);
      }
    } finally { this.busy = false; }
  }
  draw() {
    ctx.fillStyle = '#5f9a8a'; ctx.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 8) for (let x = (y / 8) % 2 * 8; x < W; x += 16) { ctx.fillStyle = '#6aa696'; ctx.fillRect(x, y, 8, 8); }
    S.party.forEach((m, i) => {
      const y = 3 + i * 24, sel = i === this.sel, fill = i === this.swap ? '#d8ecff' : sel ? '#ffe7b0' : m.hp <= 0 ? '#f2d0c8' : '#fffaf0';
      card(3, y, W - 6, 23, fill);
      const bob = sel && Math.floor(G.time * 4) % 2 ? -1 : 0;
      ctx.drawImage(monSprite(m.sp, 24), 5, y + bob);
      text(mname(m), 31, y + 3, m.hp <= 0 ? '#a83a2a' : INK); textR('Lv' + m.lvl, W - 8, y + 3);
      text('HP', 31, y + 13, '#8a7a9a'); bar(48, y + 14, 64, m.hp / m.mhp); textR(`${m.hp}/${m.mhp}`, W - 8, y + 13);
      if (this.o.cur === i) { ctx.fillStyle = '#e8693a'; ctx.fillRect(W - 6, y + 3, 2, 17); }
      hit(3, y, W - 6, 23, i);
    });
    box(0, H - 28, W, 28); const ML = wrap(this.msg, this.o.forced ? 20 : 14).slice(0, 2); ML.forEach((l, i) => text(l, 8, H - (ML.length > 1 ? 23 : 18) + i * 10));
    if (!this.o.forced) { card(W - 48, H - 25, 44, 21, '#efe2c6'); text('BACK', W - 42, H - 18); hit(W - 50, H - 28, 50, 28, 'back'); }
  }
}
class Summary {
  constructor(res, i) { this.res = res; this.i = i; this.page = 0; }
  get opaque() { return true; }
  update() {
    const n = S.party.length, tp = tapped(this);
    if (N('up')) { this.i = (this.i + n - 1) % n; Snd.sfx('sel'); }
    if (N('down')) { this.i = (this.i + 1) % n; Snd.sfx('sel'); }
    if (N('left') || N('right') || tp === 'page') { this.page ^= 1; Snd.sfx('sel'); return; }
    if (P('a') || P('b') || (tp !== undefined && tp !== 'page')) { Snd.sfx('back'); pop(this); this.res(); }
  }
  draw() {
    const m = S.party[this.i], sp = SPECIES[m.sp], t = TYPES[sp.t];
    ctx.fillStyle = lerpHex(t[1], '#ffffff', 0.55); ctx.fillRect(0, 0, W, H);
    box(0, 0, W, 62);
    ctx.fillStyle = lerpHex(t[1], '#ffffff', 0.7); ctx.fillRect(6, 6, 50, 50);
    ctx.drawImage(monSprite(m.sp, 48), 7, 7 + Math.round(Math.sin(G.time * 4)));
    text(mname(m), 60, 8); typeBadges(m.sp, 60, 18, 172);
    text('HP', 60, 33, '#8a7a9a'); bar(78, 34, 90, m.hp / m.mhp); text('Lv' + m.lvl, 60, 43); textR(`${m.hp}/${m.mhp}`, 170, 43);
    const nx = xpAt(m.lvl + 1), pv = xpAt(m.lvl);
    ctx.fillStyle = INK; ctx.fillRect(60, 53, 56, 4); ctx.fillStyle = '#4f8fe0'; ctx.fillRect(61, 54, Math.round(54 * clamp((m.xp - pv) / (nx - pv), 0, 1)), 2);
    // two pages: stats, and every move with its power and accuracy (left/right, or tap the tab)
    card(120, 49, 52, 12, '#fff3da'); text(this.page ? 'MOVES' : 'STATS', 126, 51, '#8a7a9a'); hit(116, 44, 60, 20, 'page');
    if (!this.page) {
      box(0, 62, W, 34);
      if (m.nick) { text('ATK ' + m.atk, 8, 65); text('DEF ' + m.def, 92, 65); text('SPD ' + m.spd, 8, 75); text(m.lvl >= LVL_MAX ? 'NEXT --' : 'NEXT ' + Math.max(0, nx - m.xp), 92, 75); text('THE ' + sp.n.toUpperCase(), 8, 85, '#8a7a9a'); }
      else { text('ATK ' + m.atk, 8, 68); text('DEF ' + m.def, 92, 68); text('SPD ' + m.spd, 8, 80); text(m.lvl >= LVL_MAX ? 'NEXT --' : 'NEXT ' + Math.max(0, nx - m.xp), 92, 80); }
      box(0, 96, W, 80);
      m.moves.forEach((x, k) => { const mv = MV[x.id], y = 104 + k * 16; card(7, y - 1, 8, 9, TYPES[mv.t][1]); text(mv.n, 19, y); textR(`${x.pp}/${mv.pp}`, 169, y, x.pp ? INK : '#b5452a'); });
    } else {
      box(0, 62, W, 114);
      m.moves.forEach((x, k) => {
        const mv = MV[x.id], y = 69 + k * 26, t = TYPES[mv.t];
        card(7, y - 1, 8, 9, t[1]); text(mv.n, 19, y); textR(`${x.pp}/${mv.pp}`, 169, y, x.pp ? INK : '#b5452a');
        text(mv.p ? 'POW' : 'STATUS', 19, y + 11, '#8a7a9a'); if (mv.p) text(String(mv.p), 51, y + 11);
        text('ACC', 99, y + 11, '#8a7a9a'); textR(mv.a ? String(mv.a) : '---', 169, y + 11);
      });
    }
    if (S.party.length > 1) text('↑↓', 4, 1, '#8f86a8');
  }
}
async function pickMove(m, msg) { return scene(MovePick, m, msg); }
class MovePick {
  constructor(res, m, msg) { this.res = res; this.m = m; this.msg = msg; this.L = new List(m.moves.map(x => ({ t: MV[x.id].n, r: `${x.pp}/${MV[x.id].pp}` })).concat([{ t: 'CANCEL' }])); }
  update() { const r = this.L.input(this); if (!r) return; pop(this); this.res(r.back || r.i >= this.m.moves.length ? -1 : r.i); }
  draw() {
    box(0, H - 48, W, 48); text(this.msg, 8, H - 40);
    const x = this.m.moves[this.L.sel], mv = x && MV[x.id];
    if (mv) { card(8, H - 27, TYPES[mv.t][0].length * 8 + 4, 11, TYPES[mv.t][1]); text(TYPES[mv.t][0], 10, H - 25, '#fff'); text(mv.p ? 'POW ' + mv.p : 'STATUS', 64, H - 25, '#8a7a9a'); text('ACC ' + (mv.a || '---'), 64, H - 14, '#8a7a9a'); }
    this.L.draw(8, 30, 160, 5);
  }
}

/* ================= bag ================= */
// lines of text in a box that holds n of them: longer text rolls up slowly, rests at the end, then starts over
function scrollText(o, lines, x, y, n, lh = 12) {
  const key = lines.join('|'); if (o._stKey !== key) { o._stKey = key; o._stT = G.time; }
  const extra = Math.max(0, lines.length - n) * lh, roll = extra / 10, cyc = 1.6 + roll + 1.8;
  const t = (G.time - o._stT) % (cyc || 1), off = !extra ? 0 : t < 1.6 ? 0 : t < 1.6 + roll ? Math.round((t - 1.6) * 10) : extra;
  ctx.save(); ctx.beginPath(); ctx.rect(x - 2, y, W, n * lh + 1); ctx.clip();
  lines.forEach((l, i) => text(l, x, y + 1 + i * lh - off));
  ctx.restore();
  if (extra) { const a = off < extra; ctx.fillStyle = INK; if (a && Math.floor(G.time * 3) % 2) { ctx.fillRect(W - 12, y + n * lh - 2, 5, 1); ctx.fillRect(W - 11, y + n * lh - 1, 3, 1); ctx.fillRect(W - 10, y + n * lh, 1, 1); } }
}
class Bag {
  constructor(res, o) { this.res = res; this.o = o || {}; this.build(); }
  get opaque() { return true; }
  build() { const it = ITEM_ORDER.filter(k => S.bag[k] > 0).map(k => ({ t: IT[k].n, r: IT[k].use === 'toggle' ? (S.share ? 'ON' : 'OFF') : '×' + S.bag[k], v: k })); it.push({ t: 'CLOSE', v: null }); this.L = new List(it, { sel: this.L ? this.L.sel : 0 }); }
  close(v) { pop(this); this.res(v); }
  update() {
    if (this.busy) return;
    const r = this.L.input(this); if (!r) return;
    if (r.back || !r.ok.v) return this.close(null);
    this.use(r.ok.v);
  }
  async use(k) {
    this.busy = true;
    try {
      const it = IT[k];
      if (it.use === 'toggle') { S.share = !S.share; Snd.sfx(S.share ? 'ok' : 'back'); this.build(); return await say(S.share ? 'The Share Charm glows warmly. It is ON: the whole team will share XP.' : 'The Share Charm dims. It is OFF.'); }
      if (it.use === 'catch') {
        if (!this.o.battle) return await say("There's no wild wildling to invite right now!");
        if (!this.o.wild) return await say("You can't take another tamer's wildling!");
        return this.close({ item: k });
      }
      if (it.use === 'candy' && this.o.battle) return await say('Save that for after the battle!');
      const t = await scene(Team, { mode: 'pick', msg: `Use on which one?` });
      if (t < 0) return;
      const m = S.party[t];
      const ok = it.use === 'candy' ? m.lvl < LVL_MAX : it.use === 'heal' ? m.hp > 0 && m.hp < m.mhp : it.use === 'revive' ? m.hp <= 0 : m.moves.some(x => x.pp < MV[x.id].pp);
      if (!ok) return await say("It won't have any effect.");
      if (this.o.battle) return this.close({ item: k, target: t });
      S.bag[k]--;
      if (it.use === 'heal') { const h = Math.min(it.amt, m.mhp - m.hp); m.hp += h; Snd.sfx('up'); await say(`${mname(m)} recovered ${h} HP!`); }
      else if (it.use === 'candy') await useCandy(m);
      else if (it.use === 'revive') { m.hp = it.full ? m.mhp : Math.floor(m.mhp / 2); Snd.sfx('up'); await say(`${mname(m)} was revived!`); }
      else { m.moves.forEach(x => x.pp = Math.min(MV[x.id].pp, x.pp + 10)); Snd.sfx('up'); await say(`${mname(m)}'s moves were refreshed!`); }
      this.build();
    } finally { this.busy = false; }
  }
  draw() {
    ctx.fillStyle = '#c98e5a'; ctx.fillRect(0, 0, W, H); for (let y = 3; y < H; y += 6) { ctx.fillStyle = '#b87d4b'; ctx.fillRect(0, y, W, 1); }
    card(4, 4, 48, 14, '#e8693a'); text('BAG', 16, 7, '#fff');
    card(W - 70, 4, 66, 14, '#fffaf0'); textR('¢' + S.coins, W - 8, 7);
    this.L.draw(0, 22, W, 7);
    const cur = this.L.it[this.L.sel];
    box(0, H - 48, W, 48);
    if (cur && cur.v) scrollText(this, wrap(IT[cur.v].d, 20), 8, H - 40, 3); else text('Close the bag.', 8, H - 39);
  }
}

/* ================= journal ================= */
// The Journal's pages: a page counts as filled once it's caught, or once a one-time legendary has gone for good.
// MYTH.id is the hidden last page, which only appears once every other page is filled (see lastpage.js).
const GONE_FLAG = { veilux: 'veilux_gone', aeonyx: 'aeonyx_gone', orrerix: 'orrerix_gone', aspyre: 'aspyre_gone' };
const MYTH = { id: null };
const isGone = sp => !S.caught[sp] && !!GONE_FLAG[sp] && fl(GONE_FLAG[sp]);
const jrMain = () => DEX.filter(sp => sp !== MYTH.id && SPECIES[sp]);
const jrFilled = () => jrMain().filter(sp => S.caught[sp] || isGone(sp)).length;
const jrFull = () => jrFilled() === jrMain().length;
const mythShown = () => !!MYTH.id && !!SPECIES[MYTH.id] && (S.seen[MYTH.id] || jrFull());
const dexList = () => DEX.filter(sp => sp !== MYTH.id || mythShown());
const jrOpen = sp => S.seen[sp] || (sp === MYTH.id && mythShown());
// a little gold star: the Journal's last page is caught
function goldStar(x, y) {
  const A = ['....y....', '...yyy...', 'yyyyyyyyy', '.yyyyyyy.', '..yyyyy..', '.yyy.yyy.', '.yy...yy.'];
  for (const [dx, col] of [[1, '#7a4a10'], [0, '#ffd23a']]) A.forEach((r, j) => { for (let i = 0; i < 9; i++) if (r[i] === 'y') { ctx.fillStyle = j < 2 && dx === 0 ? '#fff2a0' : col; ctx.fillRect(x + i + dx, y + j + dx, 1, 1); } });
}
class Dex {
  constructor(res) { this.res = res; this.sel = 0; this.detail = false; this.top = 0; this.L = dexList(); }
  get opaque() { return true; }
  row(d) { const n = this.L.length, r = this.sel + d * 5; if (r >= 0 && r < n) this.sel = r; else if (d > 0 && Math.floor(this.sel / 5) < Math.floor((n - 1) / 5)) this.sel = n - 1; else return; Snd.sfx('sel'); }
  update() {
    const tp = tapped(this), n = this.L.length;
    if (this.detail) {
      // flip through the pages you've actually filled in, never onto an unknown one
      const flip = d => { for (let k = 1; k < n; k++) { const j = (this.sel + d * k + n * k) % n; if (jrOpen(this.L[j])) { this.sel = j; Snd.sfx('sel'); return; } } };
      if (N('left') || tp === 'prev') flip(-1); else if (N('right') || tp === 'next') flip(1);
      else if (P('a') || P('b') || tp !== undefined) { Snd.sfx('back'); this.detail = false; }
      return;
    }
    if (N('left')) { this.sel = (this.sel + n - 1) % n; Snd.sfx('sel'); }
    if (N('right')) { this.sel = (this.sel + 1) % n; Snd.sfx('sel'); }
    if (N('up') || tp === 'up') this.row(-1);
    if (N('down') || tp === 'down') this.row(1);
    if (tp === 'back' || P('b')) { Snd.sfx('back'); pop(this); this.res(); return; }
    let go = P('a'); if (typeof tp === 'number') { this.sel = tp; go = true; }
    if (go) { if (jrOpen(this.L[this.sel])) { Snd.sfx('ok'); this.detail = true; } else Snd.sfx('bump'); }
  }
  draw() {
    ctx.fillStyle = '#3d6a5a'; ctx.fillRect(0, 0, W, H);
    const nc = this.L.filter(s => S.caught[s]).length, ns = this.L.filter(s => S.seen[s]).length;
    if (this.detail) return this.drawDetail();
    card(3, 3, W - 6, 15, '#efe2c6'); text('JOURNAL', 8, 7); if (fl('myth_caught')) goldStar(66, 6);
    textR(`${jrFilled()}/${jrMain().length}`, W - 8, 7, jrFull() ? '#c8901a' : '#3f7a3a');
    const r = Math.floor(this.sel / 5), rows = Math.ceil(this.L.length / 5);
    if (r < this.top) this.top = r; if (r > this.top + 2) this.top = r - 2;
    this.L.forEach((sp, i) => {
      if (Math.floor(i / 5) < this.top || Math.floor(i / 5) > this.top + 2) return;
      const x = 4 + (i % 5) * 34, y = 22 + (Math.floor(i / 5) - this.top) * 34, sel = i === this.sel;
      const gone = isGone(sp), last = sp === MYTH.id && !S.seen[sp];
      card(x, y, 32, 32, sel ? '#ffe7b0' : S.caught[sp] ? '#fffaf0' : last ? '#f4e2b0' : '#d8d0c4');
      if (S.seen[sp]) { if (gone) ctx.globalAlpha = 0.45; ctx.drawImage(monSprite(sp, 24), x + 4, y + 4 + (sel && Math.floor(G.time * 4) % 2 ? -1 : 0)); ctx.globalAlpha = 1; }
      else if (last) lanternIcon(ctx, x + 12, y + 9, `hsl(${Math.floor(G.time * 90) % 360},85%,68%)`);
      else textC('?', x + 16, y + 12, '#9a90a8');
      if (S.caught[sp]) { ctx.fillStyle = '#e8693a'; ctx.fillRect(x + 25, y + 3, 4, 4); }
      if (gone) { ctx.fillStyle = '#7a7088'; for (let q = 0; q < 5; q++) { ctx.fillRect(x + 24 + q, y + 2 + q, 1, 1); ctx.fillRect(x + 28 - q, y + 2 + q, 1, 1); } }
      hit(x, y, 32, 32, i);
    });
    const sp = this.L[this.sel];
    box(0, H - 48, W, 48);
    text(`No.${String(this.sel + 1).padStart(2, '0')} ${S.seen[sp] ? SPECIES[sp].n : '?????'}`, 8, H - 39);
    text(S.caught[sp] ? 'Caught' : isGone(sp) ? 'Gone' : S.seen[sp] ? 'Seen' : sp === MYTH.id ? 'A new page' : 'Unknown', 8, H - 27, S.caught[sp] ? '#3f7a3a' : sp === MYTH.id && !S.seen[sp] ? '#c8901a' : '#8a7a9a');
    text(`Seen ${ns}`, 8, H - 15, '#8a7a9a');
    card(W - 48, H - 25, 44, 21, '#efe2c6'); text('BACK', W - 42, H - 18); hit(W - 50, H - 28, 50, 28, 'back');
    const up = this.top > 0, dn = this.top + 3 < rows;
    card(W - 72, H - 25, 20, 10, up ? '#efe2c6' : '#e6ddd0'); text('↑', W - 66, H - 24, up ? INK : '#c4b8c8'); hit(W - 74, H - 28, 24, 13, 'up');
    card(W - 72, H - 14, 20, 10, dn ? '#efe2c6' : '#e6ddd0'); text('↓', W - 66, H - 13, dn ? INK : '#c4b8c8'); hit(W - 74, H - 15, 24, 13, 'down');
  }
  drawDetail() {
    const sp = this.L[this.sel], s = SPECIES[sp], t = TYPES[s.t], c = S.caught[sp] || isGone(sp);
    if (sp === MYTH.id && !S.seen[sp] && typeof drawLastPage === 'function') { drawLastPage(this.sel + 1); return this.drawArrows(); }
    box(0, 0, W, 72, '#fff3da');
    ctx.fillStyle = lerpHex(t[1], '#ffffff', 0.65); ctx.fillRect(8, 8, 56, 56);
    ctx.drawImage(monSprite(sp, 48), 12, 12 + Math.round(Math.sin(G.time * 4)));
    text('No.' + String(this.sel + 1).padStart(2, '0'), 72, 10, '#8a7a9a'); textR(S.caught[sp] ? 'Caught' : c ? 'Gone' : 'Seen', 172, 10, S.caught[sp] ? '#3f7a3a' : '#8a7a9a'); text(s.n, 72, 22);
    typeBadges(sp, 72, 34, 172);
    box(0, 72, W, 104);
    const dl = c ? wrap(s.d, 20) : ['', 'You have only seen', 'this one so far.', '', 'Catch one to fill', 'in its page!'], dg = dl.length > 6 ? 12 : 13;
    dl.slice(0, 7).forEach((l, i) => text(l, 8, (dg === 12 ? 79 : 82) + i * dg, c ? INK : '#8a7a9a'));
    this.drawArrows();
  }
  drawArrows() {
    // page arrows (tap or ←/→)
    card(W - 46, 158, 20, 14, '#efe2c6'); ctx.fillStyle = '#6a5f84'; for (let i = 0; i < 4; i++) ctx.fillRect(W - 39 + i, 165 - i, 1, 1 + i * 2); hit(W - 48, 154, 24, 22, 'prev');
    card(W - 24, 158, 20, 14, '#efe2c6'); ctx.fillStyle = '#6a5f84'; for (let i = 0; i < 4; i++) ctx.fillRect(W - 11 - i, 165 - i, 1, 1 + i * 2); hit(W - 26, 154, 26, 22, 'next');
  }
}

/* ================= trainer card ================= */
class Card {
  constructor(res) { this.res = res; if (!S.tid) S.tid = 10000 + Math.floor(Math.random() * 90000); }
  get opaque() { return true; }
  update() { if (P('a') || P('b') || I.tap) { Snd.sfx('back'); pop(this); this.res(); } }
  draw() {
    const gold = fl('ch5'), lab = '#8a7a9a';
    ctx.fillStyle = '#2e5a6e'; ctx.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 8) { ctx.fillStyle = '#33627a'; ctx.fillRect(0, y, W, 4); }
    box(5, 5, W - 10, 166, '#fff3da');
    // header: title and ID number (a Lightbearer's card turns gold, with the First Flame)
    card(10, 10, W - 20, 16, gold ? '#d8962a' : '#e8693a'); text(gold ? 'LIGHTBEARER' : 'TAMER CARD', 15, 14, '#fff');
    if (gold && typeof flameAt === 'function') flameAt(ctx, 103, 17, Math.floor(G.time * 6), 0.8);
    textR(String(S.tid).slice(-5), W - 14, 14, '#ffe6c8');
    // portrait in the current outfit
    card(12, 31, 42, 50, '#cfe8f2', '#8fb4c4'); ctx.fillStyle = '#b8dcea'; ctx.fillRect(13, 64, 40, 16);
    ctx.drawImage(charImg('player', 'down', 0), 17, 34, 32, CH_H * 2);
    text('NAME', 60, 32, lab); text(S.name.slice(0, 13), 60, 42);
    if (fl('myth_caught')) goldStar(W - 24, 33);
    text('COINS', 60, 58, lab); text('¢' + S.coins, 60, 68);
    // journal and time
    const nc = DEX.filter(s => S.caught[s]).length, ns = DEX.filter(s => S.seen[s]).length, t = Math.floor(S.time / 60);
    const row = (l, v, y) => { text(l, 12, y, lab); textR(v, W - 12, y); ctx.fillStyle = '#e6d6b4'; ctx.fillRect(12, y + 10, W - 24, 1); };
    row('CAUGHT', String(nc), 86); row('SEEN', String(ns), 98); row('TIME', `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`, 110);
    // crest case: one socket per trial, filled as they are won
    const own = CRESTS.filter(c => fl(c.flag)).length, n = CRESTS.length, gap = Math.min(19, Math.floor((W - 26) / n)), x0 = Math.round(W / 2 - (gap * (n - 1) + 16) / 2);
    text('CRESTS', 12, 123, lab); textR(`${own}/${n}`, W - 12, 123);
    card(9, 133, W - 18, 31, '#e9dcbc', '#c9b48a');
    CRESTS.forEach((c, i) => fl(c.flag) ? drawCrest(x0 + i * gap, 138, 1, c) : crestSocket(x0 + i * gap, 138));
  }
}
function crestSocket(x, y) {
  ctx.fillStyle = '#c9b48a'; ctx.beginPath(); ctx.moveTo(x + 8, y); ctx.lineTo(x + 16, y + 6); ctx.lineTo(x + 14, y + 16); ctx.lineTo(x + 8, y + 21); ctx.lineTo(x + 2, y + 16); ctx.lineTo(x, y + 6); ctx.fill();
  ctx.fillStyle = '#ddcda7'; ctx.beginPath(); ctx.moveTo(x + 8, y + 2); ctx.lineTo(x + 14, y + 7); ctx.lineTo(x + 12.5, y + 15); ctx.lineTo(x + 8, y + 19); ctx.lineTo(x + 3.5, y + 15); ctx.lineTo(x + 2, y + 7); ctx.fill();
}

/* ================= shop ================= */
class Shop {
  constructor(res) { this.res = res; this.q = 0; this.items = ['lantern', 'tonic', 'bigtonic', 'leaf', 'spring'].concat(fl('bram') ? ['sunlantern'] : [], fl('nerys') && IT.grandtonic ? ['grandtonic'] : [], fl('tessa') && IT.starlantern ? ['starlantern'] : [], fl('morrow') && IT.dusklantern ? ['dusklantern'] : [], fl('vega') && IT.cometlantern ? ['cometlantern'] : []); this.L = new List(this.items.map(k => ({ t: IT[k].n, r: '¢' + IT[k].price, v: k })).concat([{ t: 'DONE', v: null }])); }
  get opaque() { return true; }
  update() {
    if (this.busy) return;
    if (this.q) {
      const it = IT[this.qk], max = Math.max(1, Math.min(99, Math.floor(S.coins / it.price))), tp = tapped(this);
      if (N('up')) { this.q = this.q % max + 1; Snd.sfx('sel'); } if (N('down')) { this.q = this.q > 1 ? this.q - 1 : max; Snd.sfx('sel'); }
      if (N('right')) { this.q = Math.min(max, this.q + 10); Snd.sfx('sel'); } if (N('left')) { this.q = Math.max(1, this.q - 10); Snd.sfx('sel'); }
      if (tp === 'plus') { this.q = this.q % max + 1; Snd.sfx('sel'); return; } if (tp === 'minus') { this.q = this.q > 1 ? this.q - 1 : max; Snd.sfx('sel'); return; }
      if (P('b') || tp === 'cancel') { Snd.sfx('back'); this.q = 0; return; }
      if (P('a') || tp === 'buy') this.buy();
      return;
    }
    const r = this.L.input(this); if (!r) return;
    if (r.back || !r.ok.v) { pop(this); this.res(); return; }
    if (S.coins < IT[r.ok.v].price) { this.busy = true; say("CLERK: Sorry, you don't have enough coins for that.").then(() => this.busy = false); return; }
    this.qk = r.ok.v; this.q = 1;
  }
  async buy() {
    const it = IT[this.qk], cost = it.price * this.q;
    if (cost > S.coins) { Snd.sfx('bump'); return; }
    S.coins -= cost; S.bag[this.qk] = (S.bag[this.qk] || 0) + this.q; Snd.sfx('buy');
    const q = this.q; this.q = 0; this.busy = true;
    await say(`CLERK: Here you go! ${q} ${it.n}${q > 1 ? 's' : ''}. Thank you!`);
    if (this.qk === 'lantern' && q >= 10) { S.bag.lantern += 1; await say("CLERK: And a bonus Lantern for buying ten!"); }
    this.busy = false;
  }
  draw() {
    ctx.fillStyle = '#4a7ab8'; ctx.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 16) { ctx.fillStyle = '#5586c4'; ctx.fillRect(x, 0, 8, H); }
    card(4, 4, 52, 14, '#fffaf0'); text('SHOP', 14, 7);
    card(W - 74, 4, 70, 14, '#fffaf0'); textR('¢' + S.coins, W - 8, 7);
    this.L.draw(0, 22, W, 6);
    const cur = this.q ? this.qk : (this.L.it[this.L.sel] || {}).v;
    box(0, H - 48, W, 48);
    if (cur) scrollText(this, wrap(IT[cur].d, 20), 8, H - 40, 3);
    if (this.q) {
      const it = IT[this.qk];
      box(40, 56, 136, 62, '#fff3da');
      text('×' + String(this.q).padStart(2, '0'), 52, 66); textR('¢' + it.price * this.q, 168, 66);
      text('In bag: ' + (S.bag[this.qk] || 0), 52, 80, '#8a7a9a');
      card(52, 94, 22, 16, '#efe2c6'); textC('-', 63, 98); hit(50, 92, 26, 20, 'minus');
      card(78, 94, 22, 16, '#efe2c6'); textC('+', 89, 98); hit(76, 92, 26, 20, 'plus');
      card(108, 94, 60, 16, '#e8693a'); textC('BUY', 138, 98, '#fff'); hit(106, 92, 64, 20, 'buy');
      hit(0, 0, W, 50, 'cancel');
    }
  }
}
async function shop() {
  await say(`CLERK: Welcome to the ${World.map.name || 'shop'}! Take a look around.`);
  await scene(Shop);
  await say('CLERK: Come again!');
}

/* ================= lantern shelf (storage) ================= */
class PickList {
  constructor(res, title, items) { this.res = res; this.title = title; this.L = new List(items.concat([{ t: 'CANCEL', v: -1 }])); }
  get opaque() { return true; }
  update() { const r = this.L.input(this); if (!r) return; pop(this); this.res(r.back ? -1 : r.ok.v); }
  draw() {
    ctx.fillStyle = '#7a5a8a'; ctx.fillRect(0, 0, W, H);
    card(4, 4, W - 8, 14, '#fffaf0'); text(this.title, 10, 7);
    this.L.draw(0, 22, W, 8);
    const cur = this.L.it[this.L.sel]; if (cur && cur.sp) { box(W - 60, H - 60, 56, 56, '#fff3da'); ctx.drawImage(monSprite(cur.sp, 48), W - 56, H - 56); }
  }
}
async function storage() {
  while (true) {
    const r = await ask(`The Lantern Shelf. ${S.box.length} wildling${S.box.length === 1 ? '' : 's'} rest here.`, ['WITHDRAW', 'DEPOSIT', 'CANCEL']);
    if (r === 0) {
      if (!S.box.length) { await say('The shelf is empty.'); continue; }
      if (S.party.length >= 6) { await say('Your team is full! Deposit a wildling first.'); continue; }
      const i = await scene(PickList, 'WITHDRAW', S.box.map((m, k) => ({ t: mname(m), r: 'Lv' + m.lvl, v: k, sp: m.sp })));
      if (i >= 0) { const m = S.box.splice(i, 1)[0]; S.party.push(m); Snd.sfx('pop'); await say(`${mname(m)} joined your team!`); }
    } else if (r === 1) {
      if (S.party.length <= 1) { await say("You can't leave without at least one partner!"); continue; }
      const i = await scene(Team, { mode: 'pick', msg: 'Deposit which one?' });
      if (i >= 0) { if (S.party.filter((m, k) => k !== i && m.hp > 0).length === 0) { await say('Keep at least one healthy wildling with you!'); continue; } const m = S.party.splice(i, 1)[0]; healMon(m); S.box.push(m); Snd.sfx('pop'); await say(`${mname(m)} settles into its lantern on the shelf.`); }
    } else return;
  }
}

/* ================= learning & evolving ================= */
async function learnMove(m, id) {
  if (m.moves.some(x => x.id === id)) return;
  const mv = MV[id];
  if (m.moves.length < 4) { m.moves.push({ id, pp: mv.pp }); Snd.jingle('level'); await say(`${mname(m)} learned ${mv.n}!`); return; }
  await say(`${mname(m)} wants to learn ${mv.n}, but it already knows four moves.`);
  while (true) {
    const r = await ask(`Forget a move to make room for ${mv.n}?`, ['YES', 'NO']);
    if (r === 0) {
      const i = await pickMove(m, 'Forget which move?');
      if (i >= 0) { const old = MV[m.moves[i].id].n; m.moves[i] = { id, pp: mv.pp }; Snd.jingle('level'); await say(`1, 2, and... poof!|${mname(m)} forgot ${old} and learned ${mv.n}!`); return; }
    } else {
      const r2 = await ask(`Stop trying to learn ${mv.n}?`, ['YES', 'NO']);
      if (r2 === 0) { await say(`${mname(m)} did not learn ${mv.n}.`); return; }
    }
  }
}
class EvoScene {
  constructor(sp) { this.show = sp; this.white = false; this.glow = 0; }
  get opaque() { return true; }
  draw() {
    const g = ctx.createRadialGradient(88, 70, 4, 88, 70, 110); g.addColorStop(0, '#3a4a7a'); g.addColorStop(1, '#141a2e');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 30; i++) { const a = (G.time * 0.6 + i / 30) % 1, ang = i * 2.4 + G.time; ctx.fillStyle = `rgba(255,230,150,${1 - a})`; ctx.fillRect(88 + Math.cos(ang) * a * 80, 70 + Math.sin(ang) * a * 60, 2, 2); }
    const img = this.white ? monSprite(this.show, 64, 'white') : monSprite(this.show, 64);
    ctx.drawImage(img, 56, 36);
    if (this.glow > 0) { ctx.fillStyle = `rgba(255,255,255,${this.glow})`; ctx.fillRect(0, 0, W, H); }
  }
}
async function evolve(m) {
  const from = m.sp, to = SPECIES[from].evo[1], sc = push(new EvoScene(from));
  Snd.stop(); await fade(0, 300);
  await say(`What? ${m.nick || SPECIES[from].n} is evolving!`);
  sc.white = true;
  for (let i = 0; i < 16; i++) { sc.show = i % 2 ? to : from; Snd.sfx('xp'); await wait(Math.max(70, 420 - i * 24)); }
  sc.show = to; await tween(300, t => sc.glow = t); m.sp = to; calc(m); seen(to); caught(to); sc.white = false; await tween(500, t => sc.glow = 1 - t);
  await wait(Snd.jingle('evolve') * 0.4);
  await say(`Congratulations! Your ${m.nick || SPECIES[from].n} evolved into ${SPECIES[to].n}!`);
  if (typeLabel(to) !== typeLabel(from)) await say(`${SPECIES[to].n} is now ${typeLabel(to)} type!`);
  for (const [l, id] of SPECIES[to].learn) if (l === m.lvl) await learnMove(m, id);
  await fade(1, 300); pop(sc);
}
