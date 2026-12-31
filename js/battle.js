'use strict';
const stageMul = s => s >= 0 ? (2 + s) / 2 : 2 / (2 - s);
const FOE_AT = [112, 18], ME_AT = [12, 62];

async function fight(o) {
  World.busy++;
  try {
    Snd.play(o.music || 'battle');
    await battleIntroFx();
    const b = push(o.double && o.trainer && (o.ally || o.trainer.team.length > 1 && S.party.filter(m => m.hp > 0).length > 1) && typeof Duo !== 'undefined' ? new Duo(o) : new Battle(o));
    await fade(0, 220);
    let r = 'lose';
    try { r = await b.run(); } catch (e) { console.error(e); r = 'run'; }
    if (typeof unmimic === 'function') unmimic(b);
    await fade(1, 320); pop(b);
    for (const m of S.party) { if (m.hp < 0) m.hp = 0; }
    if (r === 'lose' && !o.canLose) {
      S.coins = Math.floor(S.coins / 2);
      const h = S.heal; World.load(h.map, h.x, h.y, h.dir); S.party.forEach(healMon);
      await fade(0, 400);
      await say('{P} has no healthy wildlings left!|{P} hurried back to safety, dropping some coins along the way...');
      await say('Everyone rested and recovered. Time to try again!');
    } else {
      if (r === 'lose') S.party.forEach(healMon);
      for (const m of b.evo) await evolve(m);
      Snd.play(World.map.music);
      await fade(0, 320);
    }
    saveGame();
    return r;
  } finally { World.busy--; }
}
async function battleIntroFx() {
  Snd.sfx('enc');
  for (let i = 0; i < 2; i++) { await fade(0.8, 70, '#fff'); await fade(0, 70); }
  G.fade.c = '#000';
  let k = 0;
  G.post = c => { c.fillStyle = '#16121c'; for (let i = 0; i < 11; i++) { const w = Math.round(Math.min(W, (k * 1.5 - i * 0.04) * W)); if (w > 0) c.fillRect(i % 2 ? W - w : 0, i * 16, w, 16); } };
  await tween(520, t => k = t);
  G.fade.a = 1; G.post = null;
}

// a tamer's wildling: an ace tamer's are fully trained, and any tamer's can carry a hand-picked set of moves
function tamerMon(sp, l, mv, ace) {
  const m = mkMon(sp, l);
  if (ace) { m.iv = [7, 7, 7, 7]; calc(m); m.hp = m.mhp; }
  if (mv) m.moves = mv.map(id => ({ id, pp: MV[id].pp }));
  return m;
}
class Battle {
  constructor(o) {
    this.o = o; this.wild = !!o.wild; this.trainer = o.trainer || null;
    this.foeTeam = this.wild ? [o.wild] : o.trainer.team.map(([sp, l, mv]) => tamerMon(sp, l, mv, o.trainer.ace));
    this.foe = this.foeTeam[0];
    this.mi = Math.max(0, S.party.findIndex(m => m.hp > 0)); this.me = S.party[this.mi];
    this.st = { me: { atk: 0, def: 0, spd: 0 }, foe: { atk: 0, def: 0, spd: 0 } };
    this.part = new Set([this.mi]); this.evo = []; this.runs = 0;
    this.fv = { x: 0, y: 0, vis: false, white: false, scale: 1, clip: 0, blink: false };
    this.mv = { x: 0, y: 0, vis: false, white: false, scale: 1, clip: 0, blink: false };
    this.ft = { x: 0, vis: false }; this.pt = { x: 0, vis: true };
    this.hpv = { me: this.me.hp, foe: this.foe.hp }; this.xpv = 0; this.syncXp();
    this.foeHud = false; this.meHud = false; this.ui = null; this.sel = 0; this.msel = 0; this.fx = []; this.lan = null; this.shake = 0; this.flash = null;
  }
  get opaque() { return true; }
  say(t, o) { this.msg = t; return say(t, o); }
  label(side) { return side === 'me' ? mname(this.me) : (this.wild ? 'Wild ' : 'Foe ') + mname(this.foe); }
  syncXp() { const m = this.me, a = xpAt(m.lvl), b = xpAt(m.lvl + 1); this.xpv = clamp((m.xp - a) / (b - a), 0, 1); }
  spd(side) { const m = side === 'me' ? this.me : this.foe; return m.spd * stageMul(this.st[side].spd); }

  /* ---------- flow ---------- */
  async run() {
    if (this.wild) {
      seen(this.foe.sp); this.fv.vis = true;
      await tween(650, t => { const e = 1 - (1 - t) ** 2; this.fv.x = Math.round(-150 * (1 - e)); this.pt.x = Math.round(150 * (1 - e)); });
      this.foeHud = true;
      await this.say(this.o.intro || `A wild ${mname(this.foe)} appeared!`);
    } else {
      this.ft.vis = true;
      await tween(650, t => { const e = 1 - (1 - t) ** 2; this.ft.x = Math.round(-150 * (1 - e)); this.pt.x = Math.round(150 * (1 - e)); });
      await this.say(`${this.trainer.name} wants to battle!`);
      await this.sendFoe(true);
    }
    await tween(300, t => this.pt.x = Math.round(-110 * t)); this.pt.vis = false;
    await this.sendMe();
    while (true) {
      const act = await this.choose();
      const r = await this.turn(act);
      if (r) return r;
    }
  }
  async sendFoe(first) {
    if (first) await tween(300, t => this.ft.x = Math.round(130 * t));
    this.ft.vis = false;
    seen(this.foe.sp); this.hpv.foe = this.foe.hp;
    await this.say(`${this.trainer.name} sent out ${mname(this.foe)}!`, { auto: 700 });
    this.fv = { x: 0, y: 0, vis: true, white: true, scale: 0.2, clip: 0 }; Snd.sfx('pop');
    await tween(260, t => this.fv.scale = 0.2 + 0.8 * t); this.fv.white = false; this.fv.scale = 1;
    this.foeHud = true;
  }
  async sendMe() {
    this.hpv.me = this.me.hp; this.syncXp();
    await this.say(`Go, ${mname(this.me)}!`, { auto: 600 });
    this.mv = { x: 0, y: 0, vis: true, white: true, scale: 0.2, clip: 0 }; Snd.sfx('pop');
    await tween(260, t => this.mv.scale = 0.2 + 0.8 * t); this.mv.white = false; this.mv.scale = 1;
    this.meHud = true;
  }
  choose() { return new Promise(r => { this.pend = r; this.ui = 'main'; this.msg = null; }); }
  resolve(a) { const p = this.pend; this.pend = null; this.ui = null; p(a); }
  update() {
    if (!this.ui || this.busyUI) return;
    const tp = tapped(this);
    if (this.ui === 'main') {
      if (N('up')) { this.sel = (this.sel + 3) % 4; Snd.sfx('sel'); }
      if (N('down')) { this.sel = (this.sel + 1) % 4; Snd.sfx('sel'); }
      let go = P('a'); if (typeof tp === 'number') { this.sel = tp; go = true; }
      if (go) { Snd.sfx('ok'); this.mainPick(this.sel); }
    } else if (this.ui === 'moves') {
      const n = this.me.moves.length;
      if (N('up')) { this.msel = (this.msel + n - 1) % n; Snd.sfx('sel'); }
      if (N('down')) { this.msel = (this.msel + 1) % n; Snd.sfx('sel'); }
      if (P('b') || tp === 'back') { Snd.sfx('back'); this.ui = 'main'; return; }
      let go = P('a'); if (typeof tp === 'number') { this.msel = tp; go = true; }
      if (go) {
        if (this.me.moves.every(x => x.pp <= 0)) { Snd.sfx('ok'); return this.resolve({ kind: 'move', i: -1 }); }
        if (this.me.moves[this.msel].pp <= 0) { Snd.sfx('bump'); this.busyUI = true; say("There's no PP left for that move!").then(() => this.busyUI = false); return; }
        Snd.sfx('ok'); this.resolve({ kind: 'move', i: this.msel });
      }
    }
  }
  async mainPick(i) {
    if (i === 0) { this.ui = 'moves'; this.msel = Math.min(this.msel, this.me.moves.length - 1); return; }
    if (i === 3) return this.resolve({ kind: 'run' });
    this.busyUI = true;
    try {
      if (i === 1 && this.o.noBag) { await this.say("Items aren't allowed in the Lantern Spire!"); return; }
      if (i === 1) { const r = await scene(Bag, { battle: true, wild: this.wild }); if (r) return this.resolve(Object.assign({ kind: 'item' }, r)); }
      if (i === 2) { const r = await scene(Team, { mode: 'battle', cur: this.mi, out: this.out }); if (r >= 0) return this.resolve({ kind: 'switch', idx: r }); }
    } finally { this.busyUI = false; }
  }
  foeMove() {
    const ms = this.foe.moves.map((x, i) => ({ x, i })).filter(o => o.x.pp > 0);
    if (!ms.length) return -1;
    if (this.wild) return pick(ms).i;
    let best = ms[0].i, bs = -1;
    for (const o of ms) {
      const mv = MV[o.x.id]; let s;
      if (mv.p) s = mv.p * effOn(mv.t, this.me.sp) * (hasType(this.foe.sp, mv.t) ? 1.5 : 1) * (mv.a || 100) / 100;
      else s = mv.heal ? (this.foe.hp < this.foe.mhp * 0.5 ? 70 : 0) : mv.me ? (this.st.foe[mv.me[0]] < 2 ? 32 : 0) : mv.foe ? (this.st.me[mv.foe[0]] > -2 ? 30 : 0) : 0;
      if ((mv.p || mv.foe) && effOn(mv.t, this.me.sp) === 0) s = 0;
      s *= 0.7 + Math.random() * 0.6;
      if (s > bs) { bs = s; best = o.i; }
    }
    return best;
  }
  async turn(act) {
    this.tn = (this.tn || 0) + 1;
    const fa = this.aceAction ? this.aceAction() : null;
    if (fa) { // the tamer uses an item or calls its wildling back instead of attacking; that happens before any move
      this.first = null; this.halted = null;
      if (act.kind === 'run') { await this.say("No! There's no running from a tamer battle!"); return null; }
      if (act.kind === 'switch') await this.switchTo(act.idx);
      else if (act.kind === 'item') { const r = await this.useItem(act); if (r === 'caught') return 'caught'; if (r === 'nouse') return null; }
      await this.doFoeAction(fa);
      if (act.kind === 'move') await this.attack('me', act.i);
      return this.afterTurn();
    }
    const fmi = this.foeMove();
    if (act.kind === 'move') {
      const mid = act.i >= 0 ? this.me.moves[act.i].id : 'bump', fid = fmi >= 0 ? this.foe.moves[fmi].id : 'bump';
      const mp = MV[mid].pri || 0, fp = MV[fid].pri || 0, a = this.spd('me'), b = this.spd('foe');
      const meFirst = mp !== fp ? mp > fp : a !== b ? a > b : Math.random() < 0.5;
      this.first = meFirst ? 'me' : 'foe'; this.halted = null;
      for (const [side, i] of meFirst ? [['me', act.i], ['foe', fmi]] : [['foe', fmi], ['me', act.i]]) if (await this.attack(side, i)) break;
    } else {
      this.first = null; this.halted = null;
      if (act.kind === 'run') {
        if (this.trainer || this.o.noRun) { await this.say(this.trainer ? "No! There's no running from a tamer battle!" : typeof this.o.noRun === 'string' ? this.o.noRun : "There's nowhere to run!"); return null; }
        this.runs++;
        const a = this.me.spd, b = this.foe.spd, ok = a >= b || Math.random() * 256 < (a * 128 / b + 30 * this.runs);
        if (ok) { Snd.sfx('back'); await this.say('Got away safely!'); return 'run'; }
        await this.say("Couldn't get away!");
      } else if (act.kind === 'switch') await this.switchTo(act.idx);
      else if (act.kind === 'item') { const r = await this.useItem(act); if (r === 'caught') return 'caught'; if (r === 'nouse') return null; }
      await this.attack('foe', fmi);
    }
    return this.afterTurn();
  }
  async afterTurn() {
    if (this.foe.hp <= 0) {
      await this.awardXp();
      const next = this.nextFoe ? this.nextFoe() : this.foeTeam.findIndex(m => m.hp > 0);
      if (next < 0) return this.victory();
      this.foe = this.foeTeam[next]; this.st.foe = { atk: 0, def: 0, spd: 0 }; this.part = new Set([this.mi]);
      this.foeHud = false;
      // like a fair referee, you get a chance to swap before the next one comes out
      if (this.me.hp > 0 && S.party.some((m, i) => i !== this.mi && m.hp > 0)) {
        await this.say(`${this.trainer.name} is about to send out ${mname(this.foe)}.`);
        if ((await ask(`Will you switch your wildling?`, ['YES', 'NO'], { cancel: 1 })) === 0) {
          const idx = await scene(Team, { mode: 'battle', cur: this.mi, keep: true, msg: 'Who will go in?' });
          // the one coming back out never faced the next foe, so only the newcomer counts as having fought it
          if (idx >= 0 && idx !== this.mi) { await this.switchTo(idx); this.part = new Set([this.mi]); }
        }
      }
      await this.sendFoe(false);
    }
    if (this.me.hp <= 0) {
      if (!S.party.some(m => m.hp > 0)) {
        if (this.trainer && this.trainer.win) await this.say(this.trainer.win);
        return 'lose';
      }
      if (this.wild) {
        const r = await ask('Send out another wildling?', ['YES', 'NO'], { cancel: 0 });
        if (r === 1) {
          const a = S.party.reduce((x, m) => Math.max(x, m.hp > 0 ? m.spd : 0), 0);
          if (a >= this.foe.spd || Math.random() < 0.5) { Snd.sfx('back'); await this.say('Got away safely!'); return 'run'; }
          await this.say("Couldn't get away!");
        }
      }
      const idx = await scene(Team, { mode: 'battle', forced: true, cur: this.mi, msg: 'Who will battle next?' });
      await this.switchTo(idx, true);
    }
    return null;
  }
  async victory() {
    Snd.stop(); Snd.jingle('win');
    if (this.trainer) {
      this.ft.vis = true;
      await tween(400, t => this.ft.x = Math.round(130 * (1 - t)));
      await this.say(`You defeated ${this.trainer.name}!`);
      if (this.trainer.lose) await this.say(this.trainer.lose);
      const r = this.o.reward || 100; S.coins += r;
      await this.say(`{P} got ¢${r} for winning!`);
    }
    return 'win';
  }
  async switchTo(idx, forced) {
    if (!forced) { await this.say(`Come back, ${mname(this.me)}!`, { auto: 600 }); this.mv.white = true; await tween(220, t => this.mv.scale = 1 - t * 0.9); }
    this.mv.vis = false; this.meHud = false;
    this.mi = idx; this.me = S.party[idx]; this.st.me = { atk: 0, def: 0, spd: 0 }; this.part.add(idx);
    await this.sendMe();
  }

  /* ---------- actions ---------- */
  async attack(side, i) {
    const A = side === 'me' ? this.me : this.foe, D = side === 'me' ? this.foe : this.me, ds = side === 'me' ? 'foe' : 'me';
    if (A.hp <= 0 || D.hp <= 0) return false;
    if (this.halted === side) { this.halted = null; await this.say(`${this.label(side)} is frozen in time and can't move!`); return false; }
    const slot = A.moves[i], id = slot ? slot.id : 'bump', mv = MV[id];
    if (slot && slot.pp > 0) slot.pp--;
    if (!slot) await this.say(`${this.label(side)} has no moves left!`, { auto: 700 });
    await this.say(`${this.label(side)} used ${mv.n}!`, { auto: 650 });
    if ((mv.p > 0 || mv.foe) && effOn(mv.t, D.sp) === 0) { await this.lunge(side); Snd.sfx('weak'); await this.say(`It doesn't affect ${this.label(ds)}...`); return false; }
    if (mv.a && Math.random() * 100 >= mv.a) { await this.lunge(side); await this.say(`${this.label(side)}'s attack missed!`); return false; }
    if (mv.p > 0) {
      await this.moveFx(side, mv);
      const e = effOn(mv.t, D.sp), crit = Math.random() < 1 / 128;
      let atk = A.atk * stageMul(this.st[side].atk), def = D.def * stageMul(mv.pierce ? Math.min(0, this.st[ds].def) : this.st[ds].def);
      if (crit) { atk = Math.max(atk, A.atk); def = Math.min(def, D.def); }
      let dmg = Math.floor(Math.floor((Math.floor(2 * A.lvl / 5) + 2) * mv.p * atk / def) / 50) + 2;
      if (hasType(A.sp, mv.t)) dmg = Math.floor(dmg * 1.5);
      dmg = Math.max(1, Math.floor(dmg * e * (crit ? 1.5 : 1) * (0.85 + Math.random() * 0.15)));
      dmg = Math.min(dmg, mv.spare ? D.hp - 1 : D.hp);
      Snd.sfx(e > 1 ? 'super' : e < 1 ? 'weak' : 'hit');
      await Promise.all([this.hitFx(ds, e), this.hp(ds, -dmg)]);
      if (crit) await this.say('A critical hit!', { auto: 700 });
      if (e >= 4) await this.say("It's extremely effective!", { auto: 900 }); else if (e > 1) await this.say("It's super effective!", { auto: 800 });
      else if (e <= 0.25) await this.say("It barely did a thing...", { auto: 900 }); else if (e < 1) await this.say("It's not very effective...", { auto: 800 });
      if (mv.drain && A.hp > 0 && A.hp < A.mhp) { const h = Math.min(A.mhp - A.hp, Math.max(1, Math.floor(dmg * mv.drain))); await this.hp(side, h); await this.say(`${this.label(ds)} had its energy sapped!`, { auto: 800 }); }
      if (D.hp <= 0) { await this.faint(ds); return true; }
      if (mv.foe) await this.stage(ds, mv.foe[0], mv.foe[1]);
      if (mv.me) await this.stage(side, mv.me[0], mv.me[1]);
      if (mv.stop && this.first === side && Math.random() < mv.stop) { this.halted = ds; Snd.sfx('tock'); await this.say(`Time stood still around ${this.label(ds)}!`, { auto: 900 }); }
    } else {
      if (this.statusFx) await this.statusFx(side, mv);
      if (mv.foe) await this.stage(ds, mv.foe[0], mv.foe[1]);
      if (mv.me) await this.stage(side, mv.me[0], mv.me[1]);
      if (mv.heal) {
        const h = Math.min(A.mhp - A.hp, Math.max(1, Math.floor(A.mhp * mv.heal)));
        if (A.hp >= A.mhp) await this.say('But nothing happened!');
        else { Snd.sfx('up'); await this.hp(side, h); await this.say(mv.healMsg ? mv.healMsg.replace('{W}', this.label(side)) : `${this.label(side)} recovered its health!`); }
      }
    }
    return false;
  }
  hp(side, delta) {
    const m = side === 'me' ? this.me : this.foe, from = m.hp, to = clamp(from + delta, 0, m.mhp);
    m.hp = to;
    const ms = clamp(Math.abs(to - from) / m.mhp * 1100, 200, 900);
    return tween(ms, t => this.hpv[side] = lerp(from, to, t));
  }
  async stage(side, stat, n) {
    const s = this.st[side], nm = { atk: 'attack', def: 'defense', spd: 'speed' }[stat];
    if ((n > 0 && s[stat] >= 6) || (n < 0 && s[stat] <= -6)) { await this.say(`${this.label(side)}'s ${nm} won't go any ${n > 0 ? 'higher' : 'lower'}!`); return; }
    s[stat] = clamp(s[stat] + n, -6, 6);
    Snd.sfx(n > 0 ? 'up' : 'down'); await this.statFx(side, n > 0);
    await this.say(`${this.label(side)}'s ${nm} ${n > 1 ? 'rose sharply' : n > 0 ? 'rose' : 'fell'}!`, { auto: 900 });
  }
  async faint(side) {
    const v = side === 'me' ? this.mv : this.fv, n = side === 'me' ? 64 : 48;
    Snd.sfx('faint'); await tween(420, t => v.clip = Math.round(n * t)); v.vis = false; v.clip = 0;
    if (side === 'me') this.meHud = false; else this.foeHud = false;
    await this.say(`${this.label(side)} fainted!`);
  }
  async awardXp() {
    if (this.o.noXp) return null;
    const f = this.foe, gain = Math.max(1, Math.floor(SPECIES[f.sp].xp * f.lvl / 5 * (this.trainer ? 1.5 : 1)));
    for (const i of this.part) {
      const m = S.party[i]; if (!m || m.hp <= 0) continue;
      await this.say(`${mname(m)} gained ${gain} XP!`, { auto: 900 });
      await this.giveXp(m, gain);
    }
    // the Share Charm: everyone who sat this one out still earns half
    const rest = S.share && S.bag.sharecharm ? S.party.filter((m, i) => m.hp > 0 && !this.part.has(i) && m.lvl < LVL_MAX) : [];
    if (rest.length) {
      const half = Math.max(1, Math.floor(gain / 2));
      await this.say(`The others gained ${half} XP from the Share Charm!`, { auto: 900 });
      for (const m of rest) await this.giveXp(m, half);
    }
  }
  async giveXp(m, amt) {
    while (amt > 0 && m.lvl < LVL_MAX) {
      const need = xpAt(m.lvl + 1) - m.xp, step = Math.min(amt, need), a = xpAt(m.lvl), b = xpAt(m.lvl + 1);
      if (m === this.me) { const x0 = (m.xp - a) / (b - a), x1 = (m.xp + step - a) / (b - a); Snd.sfx('xp'); await tween(Math.max(250, (x1 - x0) * 900), t => this.xpv = lerp(x0, x1, t)); }
      m.xp += step; amt -= step;
      if (m.xp < b) break;
      m.lvl++; calc(m); if (m === this.me) { this.hpv.me = m.hp; this.xpv = 0; }
      await wait(Snd.jingle('level') * 0.3);
      await this.say(`${mname(m)} grew to Lv ${m.lvl}!`);
      for (const [l, id] of SPECIES[m.sp].learn) if (l === m.lvl) await learnMove(m, id);
      const ev = SPECIES[m.sp].evo; if (ev && m.lvl >= ev[0] && !this.evo.includes(m)) this.evo.push(m);
    }
    if (m === this.me) this.syncXp();
  }
  async useItem(a) {
    const it = IT[a.item];
    if (it.use === 'catch') { S.bag[a.item]--; return this.throwLantern(it); }
    S.bag[a.item]--;
    const m = S.party[a.target];
    await this.say(`{P} used a ${it.n}.`, { auto: 600 });
    if (it.use === 'heal') { const h = Math.min(it.amt, m.mhp - m.hp); Snd.sfx('up'); if (m === this.me) await this.hp('me', h); else m.hp += h; await this.say(`${mname(m)} recovered ${h} HP!`); }
    else if (it.use === 'revive') { m.hp = it.full ? m.mhp : Math.floor(m.mhp / 2); Snd.sfx('up'); await this.say(`${mname(m)} was revived!`); }
    else { m.moves.forEach(x => x.pp = Math.min(MV[x.id].pp, x.pp + 10)); Snd.sfx('up'); await this.say(`${mname(m)}'s moves were refreshed!`); }
    return 'ok';
  }
  async throwLantern(it) {
    await this.say(`{P} tossed a ${it.n}!`, { auto: 500 });
    Snd.sfx('throw');
    this.lan = { x: 20, y: 118, rot: 0, open: false };
    await tween(520, t => { this.lan.x = lerp(20, 130, t); this.lan.y = lerp(118, 34, t) - Math.sin(t * Math.PI) * 38; });
    this.lan.open = true; Snd.sfx('pop'); this.fv.white = true; this.burst([136, 42], ['#fff6c0', '#ffd04a'], 14);
    await tween(320, t => this.fv.scale = 1 - t); this.fv.vis = false; this.fv.white = false; this.fv.scale = 1; this.lan.open = false;
    await tween(260, t => this.lan.y = lerp(34, 52, t * t));
    const f = this.foe, bonus = it.ghost && hasType(f.sp, 'ghost') ? it.ghost : it.vs && hasType(f.sp, it.vs[0]) ? it.vs[1] : it.hour ? Math.min(4, 1 + (this.tn || 0) * 0.3) : it.bonus, a = ((3 * f.mhp - 2 * f.hp) * SPECIES[f.sp].cr * bonus) / (3 * f.mhp);
    let sh = 0; if (a >= 255) sh = 4; else { const b = 65536 / Math.pow(255 / a, 0.1875); while (sh < 4 && Math.random() * 65536 < b) sh++; }
    for (let i = 0; i < Math.min(sh, 3); i++) { await wait(380); Snd.sfx('wobble'); await tween(420, t => this.lan.rot = Math.sin(t * Math.PI * 2) * 0.4); this.lan.rot = 0; }
    await wait(350);
    if (sh >= 4) {
      this.burst([136, 58], ['#ffd04a', '#ffffff', '#ffb14a'], 18);
      Snd.stop(); await wait(Snd.jingle('caught') * 0.4);
      const first = !S.caught[f.sp];
      await this.say(`Gotcha! ${mname(f)} was caught!`);
      caught(f.sp);
      // catching a wildling is a win too: the team earns the same XP as for beating it
      await this.awardXp();
      if (first && fl('journal')) await this.say(`${mname(f)}'s entry was added to the Field Journal!`);
      await nickname(f);
      if (S.party.length < 6) S.party.push(f); else { S.box.push(f); await this.say(`Your team is full, so ${mname(f)} was sent to the Lantern Shelf at Fernwick's inn.`); }
      this.lan = null; return 'caught';
    }
    Snd.sfx('pop'); this.lan = null; this.fv.vis = true; this.fv.white = true; await tween(220, t => this.fv.scale = 0.3 + 0.7 * t); this.fv.white = false; this.fv.scale = 1;
    await this.say(['Oh no! It broke right out!', 'Aww! It almost stayed!', 'Argh! So close!'][Math.min(sh, 2)]);
    return 'ok';
  }

  /* ---------- effects ---------- */
  pos(side) { return side === 'me' ? [44, 96] : [136, 44]; }
  async lunge(side) { const v = side === 'me' ? this.mv : this.fv, d = side === 'me' ? 1 : -1; await tween(110, t => { v.x = d * 9 * t; v.y = -d * 4 * t; }); await tween(140, t => { v.x = d * 9 * (1 - t); v.y = -d * 4 * (1 - t); }); }
  burst([x, y], cols, n, sp = 60, up = 0) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = sp * (0.4 + Math.random()); this.fx.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - up, ay: up ? 40 : 0, life: 0.35 + Math.random() * 0.3, c: pick(cols), w: 2, h: 2 }); } }
  shoot(from, to, cols, n, dur, size = 3, wob = 0) {
    for (let i = 0; i < n; i++) {
      const dl = i * dur / n * 0.6, j = () => (Math.random() - 0.5) * 10;
      this.fx.push({ x: from[0] + j(), y: from[1] + j(), vx: (to[0] - from[0]) / dur, vy: (to[1] - from[1]) / dur, life: dur, delay: dl, c: pick(cols), w: size, h: size, wob, ph: Math.random() * 6 });
    }
  }
  async moveFx(side, mv) {
    const from = this.pos(side), to = this.pos(side === 'me' ? 'foe' : 'me'), t = mv.t;
    Snd.sfx(t === 'plain' ? 'plain' : t);
    if (t === 'plain') { await this.lunge(side); this.burst(to, ['#ffffff', '#ffe8a0'], 10, 70); return; }
    if (t === 'ember') { this.shoot(from, to, ['#ff7a2a', '#ffb33a', '#fff0a0'], 16, 0.45, 3); await wait(480); this.burst(to, ['#ff7a2a', '#ffb33a', '#ff4a1a'], 18, 40, 60); await wait(200); return; }
    if (t === 'tide') { this.shoot(from, to, ['#7fd0f5', '#bfe9ff', '#4aa4e0'], 12, 0.45, 4, 8); await wait(480); this.burst(to, ['#bfe9ff', '#ffffff', '#4aa4e0'], 16, 70); await wait(150); return; }
    if (t === 'leaf') { this.shoot(from, to, ['#5fae46', '#8fdb64', '#3f8a3d'], 10, 0.5, 3, 14); await wait(520); this.burst(to, ['#8fdb64', '#5fae46'], 10, 50); return; }
    if (t === 'spark') { await this.lunge(side); this.flash = { c: '#fff7c0', t: G.time }; this.fx.push({ bolt: true, x: to[0], y: to[1], life: 0.45 }); this.burst(to, ['#fff59a', '#ffffff', '#ffd04a'], 14, 80); await wait(450); return; }
    if (t === 'stone') { for (let i = 0; i < 6; i++) this.fx.push({ x: to[0] + (Math.random() - 0.5) * 34, y: to[1] - 60 - Math.random() * 20, vx: 0, vy: 220, life: 0.32 + Math.random() * 0.12, delay: i * 0.05, c: pick(['#9a96ac', '#7c7890', '#c6c2d0']), w: 5, h: 5 }); await wait(420); this.shake = 0.35; this.burst(to, ['#a07a4e', '#c6c2d0'], 12, 60); await wait(150); return; }
    if (t === 'ghost') { for (let i = 0; i < 7; i++) this.fx.push({ x: from[0] + (Math.random() - 0.5) * 16, y: from[1] - 10, vx: (to[0] - from[0]) * 1.6, vy: (to[1] - from[1]) * 1.6 + (i % 2 ? -30 : 30), life: 0.62, delay: i * 0.06, c: i % 2 ? '#b89ae8' : '#5a3f8a', w: 4, h: 4 }); await wait(620); this.flash = { c: '#3a2458', t: G.time }; this.burst(to, ['#b89ae8', '#e8dcff', '#5a3f8a'], 14, 45); await wait(200); return; }
    if (t === 'ground') { await this.lunge(side); this.shake = 0.35; for (let i = 0; i < 14; i++) this.fx.push({ x: to[0] + (Math.random() - 0.5) * 50, y: to[1] + 22, vx: (Math.random() - 0.5) * 40, vy: -140 - Math.random() * 90, ay: 420, life: 0.6, delay: i * 0.015, c: i % 3 ? '#b8874a' : '#e0c088', w: 3, h: 3 }); await wait(560); return; }
    if (t === 'dragon') { this.flash = { c: '#8a96ff', t: G.time }; this.shoot(from, to, ['#4a56d6', '#8af0e0', '#ffd27a', '#ffffff'], 20, 0.4, 4); await wait(440); this.shake = 0.4; this.burst(to, ['#4a56d6', '#8af0e0', '#ffd27a'], 22, 80, 70); await wait(220); return; }
    if (t === 'gust') { await this.lunge(side); for (let i = 0; i < 8; i++) this.fx.push({ x: to[0] - 40, y: to[1] - 18 + i * 5, vx: 220, vy: 0, life: 0.38, delay: i * 0.03, c: i % 2 ? '#ffffff' : '#d4ecff', w: 12, h: 1 }); await wait(420); return; }
  }
  async hitFx(ds, e) {
    const v = ds === 'me' ? this.mv : this.fv;
    if (e > 1) this.shake = 0.3;
    for (let i = 0; i < 4; i++) { v.blink = true; await wait(60); v.blink = false; await wait(60); }
  }
  async statFx(side, up) {
    const [x, y] = this.pos(side);
    for (let i = 0; i < 10; i++) this.fx.push({ x: x - 22 + Math.random() * 44, y: y + (up ? 20 : -24) + Math.random() * 10, vx: 0, vy: up ? -70 : 70, life: 0.5, delay: i * 0.04, c: up ? '#ffd04a' : '#6aa6ff', w: 2, h: 5, arrow: up ? 1 : -1 });
    await wait(600);
  }
  anim(dt) {
    for (const p of this.fx) {
      if (p.delay > 0) { p.delay -= dt; continue; }
      p.life -= dt; if (p.bolt) continue;
      p.x += p.vx * dt; p.y += p.vy * dt; if (p.ay) p.vy += p.ay * dt;
    }
    this.fx = this.fx.filter(p => p.life > 0);
    if (this.shake > 0) this.shake -= dt;
  }

  /* ---------- drawing ---------- */
  drawMon(m, v, X, Y, n, flip) {
    if (!v.vis || v.blink) return;
    const img = v.white ? monSprite(m.sp, n, 'white') : monSprite(m.sp, n);
    const bob = (this.ui ? Math.round(Math.sin(G.time * (flip ? 6 : 3.5)) * (flip ? 1 : 0.6)) : 0);
    const x = Math.round(X + v.x), y = Math.round(Y + v.y + bob);
    ctx.save();
    if (v.clip) { ctx.beginPath(); ctx.rect(x - 4, 0, n + 8, Y + n); ctx.clip(); }
    const s = v.scale, w = Math.max(1, Math.round(n * s));
    const dx = x + Math.round((n - w) / 2), dy = y + n - w + v.clip;
    if (flip) { ctx.translate(dx + w, dy); ctx.scale(-1, 1); ctx.drawImage(img, 0, 0, w, w); } else ctx.drawImage(img, dx, dy, w, w);
    ctx.restore();
  }
  draw() { this.drawScene(); this.drawUI(); }
  drawScene() {
    this.anim(G.dt || 0.016);
    const sh = this.shake > 0 ? Math.round(Math.sin(G.time * 70) * 2) : 0;
    ctx.save(); ctx.translate(sh, 0);
    ctx.drawImage(battleBg(this.o.bg || 'field'), 0, 0);
    if (this.ft.vis && this.trainer) ctx.drawImage(charImg(this.trainer.look, 'down', 0), FOE_AT[0] + this.ft.x, FOE_AT[1] + 50 - CH_H * 3, 48, CH_H * 3);
    this.drawMon(this.foe, this.fv, FOE_AT[0], FOE_AT[1], 48, false);
    if (this.pt.vis) ctx.drawImage(charImg('player', 'up', 0), ME_AT[0] + this.pt.x, ME_AT[1] + 64 - CH_H * 4, 64, CH_H * 4);
    this.drawMon(this.me, this.mv, ME_AT[0], ME_AT[1], 64, true);
    if (this.lan) { ctx.save(); ctx.translate(Math.round(this.lan.x) + 6, Math.round(this.lan.y) + 14); ctx.rotate(this.lan.rot); ctx.drawImage(lanternSpr(this.lan.open), -6, -14); ctx.restore(); }
    for (const p of this.fx) {
      if (p.delay > 0) continue;
      if (p.bolt) { ctx.fillStyle = Math.floor(G.time * 20) % 2 ? '#fff59a' : '#ffffff'; let x = p.x + 4, y = p.y - 46; while (y < p.y + 6) { const nx = x + (Math.random() - 0.5) * 14; for (let k = 0; k < 6; k++) ctx.fillRect(Math.round(lerp(x, nx, k / 6)), Math.round(y + k), 3, 1); x = nx; y += 6; } continue; }
      const ox = p.wob ? Math.sin(G.time * 18 + p.ph) * p.wob * 0.3 : 0;
      ctx.fillStyle = p.c; ctx.fillRect(Math.round(p.x + ox - p.w / 2), Math.round(p.y - p.h / 2), p.w, p.h);
      if (p.arrow) { ctx.fillRect(Math.round(p.x - 2), Math.round(p.y - p.arrow * 2), 5, 1); }
    }
    if (this.ov) this.drawOv(false);
    ctx.restore();
    if (this.flash && G.time - this.flash.t < 0.15) { ctx.fillStyle = this.flash.c; ctx.globalAlpha = 0.6; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
    if (this.foeHud) this.drawFoeHud();
    if (this.meHud) this.drawMeHud();
    if (this.trainer) { this.drawTeam(this.foeTeam, 6, this.foeHud ? 37 : 8, false); this.drawTeam(S.party, W - 6, this.meHud ? 74 : 112, true); }
  }
  drawUI() {
    box(0, H - 48, W, 48);
    if (!this.ui && this.msg) { const pg = pagesOf(this.msg), L = pg[pg.length - 1]; L.forEach((l, i) => text(l, 8, H - 39 + i * 12)); }
    if (this.ui === 'main') {
      box(0, H - 48, 104, 48);
      text('What will', 8, H - 40); text(mname(this.me), 8, H - 28); text('do?', 8, H - 16);
      box(100, H - 48, 76, 48);
      ['FIGHT', 'BAG', 'TEAM', 'RUN'].forEach((o, i) => { const y = H - 43 + i * 10; if (i === this.sel) cursor(106, y); text(o, 116, y); hit(100, y - 1, 76, 10, i); });
    } else if (this.ui === 'moves') {
      box(0, H - 48, 108, 48);
      this.me.moves.forEach((x, i) => { const y = H - 43 + i * 10; if (i === this.msel) cursor(6, y); text(MV[x.id].n, 15, y, x.pp ? INK : '#a89eb4'); hit(0, y - 1, 104, 10, i); });
      const cur = this.me.moves[this.msel], mv = MV[cur.id], t = TYPES[mv.t];
      box(104, H - 48, 72, 48);
      text('PP', 110, H - 44, '#8a7a9a'); textR(`${cur.pp}/${mv.pp}`, 170, H - 44, cur.pp ? INK : '#b5452a');
      card(109, H - 34, t[0].length * 8 + 4, 11, t[1]); text(t[0], 111, H - 32, '#fff');
      if (mv.p) { text('POW', 110, H - 22, '#8a7a9a'); textR(String(mv.p), 170, H - 22); } else text('STATUS', 110, H - 22, '#8a7a9a');
      text('ACC', 110, H - 12, '#8a7a9a'); textR(mv.a ? String(mv.a) : '---', 170, H - 12);
      hit(104, H - 48, 72, 48, 'back');
    }
  }
  // a tray of little lanterns: one per wildling on that side, dark once it has fainted
  drawTeam(team, x, y, right) {
    const n = team.length, w = n * 8 + 5, x0 = right ? x - w : x;
    card(x0, y, w, 10, '#fffaf0');
    team.forEach((m, i) => {
      const lx = x0 + 3 + i * 8, up = m.hp > 0;
      R(ctx, lx + 1, y + 2, 4, 1, INK); R(ctx, lx, y + 3, 6, 5, INK);
      R(ctx, lx + 1, y + 4, 4, 3, up ? '#ffc24a' : '#8a8296'); if (up) R(ctx, lx + 1, y + 4, 2, 1, '#fff3c0');
    });
  }
  drawFoeHud() {
    const f = this.foe, x = 4, y = 6;
    box(x, y, 100, 30, '#fffaf0');
    text(mname(f), x + 7, y + 6);
    if (this.wild && S.caught[f.sp]) { ctx.fillStyle = INK; ctx.fillRect(x + 89, y + 6, 5, 7); ctx.fillStyle = '#ffc24a'; ctx.fillRect(x + 90, y + 8, 3, 4); }
    text(lvTxt(f.lvl), x + 7, y + 17); bar(x + 44, y + 18, 50, this.hpv.foe / f.mhp);
  }
  drawMeHud() {
    const m = this.me, x = 72, y = 84;
    box(x, y, 102, 40, '#fffaf0');
    text(mname(m), x + 7, y + 6);
    text(lvTxt(m.lvl), x + 7, y + 17); bar(x + 46, y + 18, 50, this.hpv.me / m.mhp);
    textR(`${Math.ceil(this.hpv.me)}/${m.mhp}`, x + 96, y + 27);
    ctx.fillStyle = INK; ctx.fillRect(x + 7, y + 36 - 1, 89, 3); ctx.fillStyle = '#4f8fe0'; ctx.fillRect(x + 8, y + 36, Math.round(87 * this.xpv), 1);
  }
}
