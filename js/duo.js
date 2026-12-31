/* ================= double battles ================= */
// Two of yours against two of theirs. A Duo reuses everything a normal battle does: before each action it points
// `me`, `foe` (and their stats, sprites and health bars) at the two wildlings involved, so the same attack, damage,
// animation and XP code runs unchanged.
// With o.ally ({ name, look, team }) it's a tag battle: a partner fights in slot 1 with a team of their own and picks
// their own moves, while you command slot 0.
const D_FOE = [[86, 26], [128, 14]], D_ME = [[0, 76], [42, 70]];      // sprite corners: slot 0 is the front one
const D_FSZ = 40, D_MSZ = 48;
const blankVis = () => ({ x: 0, y: 0, vis: false, white: false, scale: 1, clip: 0, blink: false });
const blankSt = () => ({ atk: 0, def: 0, spd: 0 });

class Duo extends Battle {
  constructor(o) {
    super(o);
    this.ally = o.ally || null;
    if (this.ally) this.allyTeam = this.ally.team.map(([sp, l, mv]) => tamerMon(sp, l, mv));
    const up = S.party.map((m, i) => i).filter(i => S.party[i].hp > 0);
    this.M = [up[0], this.ally ? 0 : up[1] ?? -1]; this.F = [0, this.foeTeam.length > 1 ? 1 : -1];
    this.MS = [blankSt(), blankSt()]; this.FS = [blankSt(), blankSt()];
    this.MV2 = [blankVis(), blankVis()]; this.FV2 = [blankVis(), blankVis()];
    this.MH = [0, 1].map(k => this.M[k] >= 0 ? this.monAt(k).hp : 0); this.FH = this.F.map(i => i >= 0 ? this.foeTeam[i].hp : 0);
    this.MHud = [false, false]; this.FHud = [false, false];
    this.am = 0; this.af = 0; this.frozen = new Set(); this.out = [];
    // the single-battle names now mean "the pair acting right now"
    for (const k of ['me', 'mi', 'foe', 'mv', 'fv', 'st', 'hpv', 'meHud', 'foeHud']) delete this[k];
    const self = this, st = {}, hpv = {};
    Object.defineProperties(st, { me: { get: () => self.MS[self.am], set: v => self.MS[self.am] = v }, foe: { get: () => self.FS[self.af], set: v => self.FS[self.af] = v } });
    Object.defineProperties(hpv, { me: { get: () => self.MH[self.am], set: v => self.MH[self.am] = v }, foe: { get: () => self.FH[self.af], set: v => self.FH[self.af] = v } });
    Object.defineProperties(this, {
      me: { get: () => this.monAt(this.am), set: v => { const i = (this.isAlly(this.am) ? this.allyTeam : S.party).indexOf(v); if (i >= 0) this.M[this.am] = i; } },
      mi: { get: () => this.M[this.am], set: v => this.M[this.am] = v },
      foe: { get: () => this.foeTeam[this.F[this.af]], set: v => { const i = this.foeTeam.indexOf(v); if (i >= 0) this.F[this.af] = i; } },
      mv: { get: () => this.MV2[this.am], set: v => this.MV2[this.am] = v },
      fv: { get: () => this.FV2[this.af], set: v => this.FV2[this.af] = v },
      st: { get: () => st, set: () => {} }, hpv: { get: () => hpv, set: () => {} },
      meHud: { get: () => this.MHud[this.am], set: v => this.MHud[this.am] = v },
      foeHud: { get: () => this.FHud[this.af], set: v => this.FHud[this.af] = v }
    });
    this.part = new Set(this.mine());
  }
  isAlly(k) { return !!this.ally && k === 1; }
  monAt(k) { const i = this.M[k]; return i >= 0 ? (this.isAlly(k) ? this.allyTeam : S.party)[i] : undefined; }
  mine() { return (this.ally ? [this.M[0]] : this.M).filter(i => i >= 0); }   // your wildlings that are out now
  mAlive(k) { const m = this.monAt(k); return !!m && m.hp > 0; }
  fAlive(j) { const i = this.F[j]; return i >= 0 && this.foeTeam[i].hp > 0; }
  liveM() { return [0, 1].filter(k => this.mAlive(k)); }
  liveF() { return [0, 1].filter(j => this.fAlive(j)); }
  pos(side) { const [x, y] = side === 'me' ? D_ME[this.am] : D_FOE[this.af], n = side === 'me' ? D_MSZ : D_FSZ; return [x + n / 2, y + n / 2 + 2]; }

  /* ---------- flow ---------- */
  async run() {
    this.ft.vis = true;
    await tween(650, t => { const e = 1 - (1 - t) ** 2; this.ft.x = Math.round(-150 * (1 - e)); this.pt.x = Math.round(150 * (1 - e)); });
    await this.say(this.ally ? `${this.trainer.name} wants to battle!|It's a tag battle! ${this.ally.name} is fighting beside you!` : `${this.trainer.name} wants to battle!|It's a double battle!`);
    for (const j of [0, 1]) if (this.F[j] >= 0) { this.af = j; await this.sendFoe(j === 0); }
    await tween(300, t => this.pt.x = Math.round(-110 * t)); this.pt.vis = false;
    for (const k of [0, 1]) if (this.M[k] >= 0) { this.am = k; await this.sendMe(); }
    while (true) {
      const acts = await this.choose();
      const r = await this.turn(acts);
      if (r) return r;
    }
  }
  // each of your wildlings picks what to do; an attack also picks which foe to aim at
  async choose() {
    const acts = [];
    for (const k of this.liveM()) {
      if (this.isAlly(k)) continue;
      while (true) {
        this.am = k; this.out = [...this.mine(), ...acts.filter(x => x.kind === 'switch').map(x => x.idx)];
        const a = await new Promise(r => { this.pend = r; this.ui = 'main'; this.msg = null; });
        if (a.kind === 'run') { await this.say("No! There's no running from a tamer battle!"); continue; }
        if (a.kind === 'switch' && this.out.includes(a.idx)) { await this.say(`${mname(S.party[a.idx])} is already battling!`); continue; }
        if (a.kind === 'move') {
          const mv = MV[a.i >= 0 ? this.me.moves[a.i].id : 'bump'], foes = this.liveF();
          if ((mv.p > 0 || mv.foe) && foes.length > 1) { const t = await this.pickTarget(foes); if (t < 0) continue; a.tgt = t; } else a.tgt = foes[0];
        }
        a.slot = k; acts.push(a); break;
      }
    }
    this.out = [];
    return acts;
  }
  // the partner goes for whatever hits hardest, and finishes off anything that's nearly down
  allyMove() {
    const me = this.monAt(1); let best = { i: -1, tgt: this.liveF()[0], s: -1 };
    for (const j of this.liveF()) {
      const f = this.foeTeam[this.F[j]];
      me.moves.forEach((x, i) => {
        if (x.pp <= 0) return;
        const mv = MV[x.id]; let s;
        if (mv.p) s = mv.p * effOn(mv.t, f.sp) * (hasType(me.sp, mv.t) ? 1.5 : 1) * (mv.a || 100) / 100 * (f.hp < f.mhp * 0.35 ? 1.25 : 1);
        else s = mv.heal ? (me.hp < me.mhp * 0.5 ? 70 : 0) : mv.me ? (this.MS[1][mv.me[0]] < 2 ? 28 : 0) : mv.foe ? (this.FS[j][mv.foe[0]] > -2 ? 26 : 0) : 0;
        if ((mv.p || mv.foe) && effOn(mv.t, f.sp) === 0) s = 0;
        s *= 0.75 + Math.random() * 0.5;
        if (s > best.s) best = { i, tgt: j, s };
      });
    }
    return best;
  }
  async sendMe() {
    if (!this.isAlly(this.am)) return super.sendMe();
    this.hpv.me = this.me.hp;
    await this.say(`${this.ally.name} sent out ${mname(this.me)}!`, { auto: 700 });
    this.mv = { x: 0, y: 0, vis: true, white: true, scale: 0.2, clip: 0 }; Snd.sfx('pop');
    await tween(260, t => this.mv.scale = 0.2 + 0.8 * t); this.mv.white = false; this.mv.scale = 1;
    this.meHud = true;
  }
  label(side) { const l = super.label(side); return side === 'me' && this.isAlly(this.am) ? `${this.ally.name}'s ${l}` : l; }
  async victory() { const r = await super.victory(); if (this.ally && this.ally.win) await this.say(this.ally.win); return r; }
  pickTarget(foes) { this.tsel = foes[0]; this.ui = 'target'; return new Promise(r => { this.tpend = r; }); }
  update() {
    if (this.ui !== 'target') return super.update();
    if (this.busyUI) return;
    const tp = tapped(this), foes = this.liveF(), done = v => { const r = this.tpend; this.tpend = null; this.ui = v < 0 ? 'moves' : null; r(v); };
    if (N('left') || N('right') || N('up') || N('down')) { this.tsel = foes[(foes.indexOf(this.tsel) + 1) % foes.length]; Snd.sfx('sel'); }
    if (P('b') || tp === 'back') { Snd.sfx('back'); return done(-1); }
    let go = P('a'); if (typeof tp === 'number' && foes.includes(tp)) { this.tsel = tp; go = true; }
    if (go) { Snd.sfx('ok'); done(this.tsel); }
  }

  async turn(acts) {
    this.tn = (this.tn || 0) + 1; this.halted = null;
    // the other side decides, each going after one of yours
    const all = [];
    for (const j of this.liveF()) { this.af = j; this.am = pick(this.liveM()); all.push({ side: 'foe', slot: j, i: this.foeMove(), tgt: this.am }); }
    // swaps and items happen before any attacks
    for (const a of acts) {
      if (a.kind === 'switch') await this.switchSlot(a.slot, a.idx);
      else if (a.kind === 'item') { const sk = this.ally ? (this.M[0] === a.target ? 0 : -1) : this.M.indexOf(a.target); this.am = sk >= 0 ? sk : a.slot; await this.useItem(a); }
      else all.push({ side: 'me', slot: a.slot, i: a.i, tgt: a.tgt });
    }
    if (this.ally && this.mAlive(1)) { this.am = 1; const b = this.allyMove(); all.push({ side: 'me', slot: 1, i: b.i, tgt: b.tgt }); }
    // priority moves first, then the fastest
    for (const a of all) {
      if (a.side === 'me') { this.am = a.slot; a.mon = this.me; } else { this.af = a.slot; a.mon = this.foe; }
      const mv = MV[a.i >= 0 ? a.mon.moves[a.i].id : 'bump'];
      a.pri = mv.pri || 0; a.spd = this.spd(a.side) + Math.random() * 0.01;
    }
    all.sort((x, y) => y.pri - x.pri || y.spd - x.spd);
    const done = new Set();
    for (const a of all) {
      if (a.mon.hp <= 0) continue;
      const opp = a.side === 'me' ? this.liveF() : this.liveM();
      if (!opp.length) break;
      const tgt = opp.includes(a.tgt) ? a.tgt : opp[0];          // aim again if the target already went down
      if (a.side === 'me') { this.am = a.slot; this.af = tgt; } else { this.af = a.slot; this.am = tgt; }
      const key = a.side + a.slot; done.add(key);
      if (this.frozen.has(key)) { this.frozen.delete(key); await this.say(`${this.label(a.side)} is frozen in time and can't move!`); continue; }
      this.first = done.has((a.side === 'me' ? 'foe' : 'me') + tgt) ? null : a.side;
      const fell = await this.attack(a.side, a.i);
      if (this.halted) { this.frozen.add(this.halted === 'me' ? 'me' + this.am : 'foe' + this.af); this.halted = null; }
      if (fell && a.side === 'me') { await this.awardXp(); this.part = new Set(this.liveM().filter(k => !this.isAlly(k)).map(k => this.M[k])); }
      if (!this.foeTeam.some(m => m.hp > 0)) return this.victory();
      if (!S.party.some(m => m.hp > 0)) { if (this.trainer.win) await this.say(this.trainer.win); return 'lose'; }
    }
    this.frozen.clear();
    return this.refill();
  }
  // empty spots get filled: the tamer sends out the next one, and you pick who steps in
  async refill() {
    for (const j of [0, 1]) {
      if (this.fAlive(j)) continue;
      const next = this.foeTeam.findIndex((m, i) => m.hp > 0 && !this.F.includes(i));
      this.af = j; this.FS[j] = blankSt(); this.FHud[j] = false;
      if (next < 0) { this.F[j] = -1; continue; }
      this.F[j] = next; await this.sendFoe(false);
    }
    for (const k of [0, 1]) {
      if (this.mAlive(k)) continue;
      this.am = k; this.MS[k] = blankSt(); this.MHud[k] = false; this.MV2[k].vis = false;
      if (this.isAlly(k)) {
        const next = this.allyTeam.findIndex(m => m.hp > 0);
        if (next < 0) { if (this.M[1] >= 0) { this.M[1] = -1; await this.say(`${this.ally.name} has no wildlings left to battle! It's up to you now!`); } continue; }
        this.M[1] = next; await this.sendMe(); continue;
      }
      const act = this.ally ? [] : this.M.filter((i, kk) => kk !== k && i >= 0);
      const bench = S.party.findIndex((m, i) => m.hp > 0 && !act.includes(i));
      if (bench < 0) { this.M[k] = -1; continue; }
      const idx = await scene(Team, { mode: 'battle', forced: true, cur: this.M[k], out: act, sel: bench, msg: 'Who will battle next?' });
      if (this.M[k] < 0) this.M[k] = idx;
      await this.switchSlot(k, idx, true);
    }
    return null;
  }
  async switchSlot(k, idx, forced) { this.am = k; await this.switchTo(idx, forced); this.part.add(idx); }

  /* ---------- drawing ---------- */
  drawScene() {
    this.anim(G.dt || 0.016);
    const sh = this.shake > 0 ? Math.round(Math.sin(G.time * 70) * 2) : 0;
    ctx.save(); ctx.translate(sh, 0);
    ctx.drawImage(battleBg(this.o.bg || 'field'), 0, 0);
    if (this.ft.vis) {                                           // a pair of tamers stands side by side
      const L2 = this.trainer.look2, w = L2 ? 40 : 48, h = Math.round(CH_H * w / 16);
      if (L2) ctx.drawImage(charImg(L2, 'down', 0), FOE_AT[0] + 22 + this.ft.x, FOE_AT[1] + 48 - h, w, h);
      ctx.drawImage(charImg(this.trainer.look, 'down', 0), FOE_AT[0] - (L2 ? 14 : 0) + this.ft.x, FOE_AT[1] + 50 - h, w, h);
    }
    for (const j of [1, 0]) if (this.F[j] >= 0) this.drawMon(this.foeTeam[this.F[j]], this.FV2[j], D_FOE[j][0], D_FOE[j][1], D_FSZ, false);
    if (this.pt.vis) {
      if (this.ally) ctx.drawImage(charImg(this.ally.look, 'up', 0), ME_AT[0] + 40 + this.pt.x, ME_AT[1] + 64 - CH_H * 4, 64, CH_H * 4);
      ctx.drawImage(charImg('player', 'up', 0), ME_AT[0] + (this.ally ? -6 : 0) + this.pt.x, ME_AT[1] + 64 - CH_H * 4, 64, CH_H * 4);
    }
    for (const k of [1, 0]) if (this.M[k] >= 0) this.drawMon(this.monAt(k), this.MV2[k], D_ME[k][0], D_ME[k][1], D_MSZ, true);
    for (const p of this.fx) {
      if (p.delay > 0) continue;
      if (p.bolt) { ctx.fillStyle = Math.floor(G.time * 20) % 2 ? '#fff59a' : '#ffffff'; let x = p.x + 4, y = p.y - 46; while (y < p.y + 6) { const nx = x + (Math.random() - 0.5) * 14; for (let q = 0; q < 6; q++) ctx.fillRect(Math.round(lerp(x, nx, q / 6)), Math.round(y + q), 3, 1); x = nx; y += 6; } continue; }
      const ox = p.wob ? Math.sin(G.time * 18 + p.ph) * p.wob * 0.3 : 0;
      ctx.fillStyle = p.c; ctx.fillRect(Math.round(p.x + ox - p.w / 2), Math.round(p.y - p.h / 2), p.w, p.h);
      if (p.arrow) ctx.fillRect(Math.round(p.x - 2), Math.round(p.y - p.arrow * 2), 5, 1);
    }
    if (this.ov) this.drawOv(false);
    if (this.ui === 'target') {                                  // a bobbing arrow over the foe you're aiming at
      const [x, y] = D_FOE[this.tsel], b = Math.floor(G.time * 4) % 2, cx = x + D_FSZ / 2;
      R(ctx, cx - 5, y - 9 + b, 11, 4, INK); R(ctx, cx - 3, y - 5 + b, 7, 2, INK); R(ctx, cx - 1, y - 3 + b, 3, 1, INK);
      R(ctx, cx - 4, y - 8 + b, 9, 2, '#ffd04a'); R(ctx, cx - 2, y - 6 + b, 5, 1, '#ffd04a');
    }
    ctx.restore();
    if (this.flash && G.time - this.flash.t < 0.15) { ctx.fillStyle = this.flash.c; ctx.globalAlpha = 0.6; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
    const picking = this.ui === 'main' || this.ui === 'moves';
    for (const j of [0, 1]) if (this.FHud[j] && this.F[j] >= 0) this.hudD(this.foeTeam[this.F[j]], this.FH[j], 2, 2 + j * 24, false, this.ui === 'target' && this.tsel === j);
    for (const k of [0, 1]) if (this.MHud[k] && this.M[k] >= 0) this.hudD(this.monAt(k), this.MH[k], W - 88, 74 + k * 27, true, picking && k === this.am);
    this.drawTeam(this.foeTeam, 4, this.FHud[0] || this.FHud[1] ? 51 : 6, false); this.drawTeam(S.party, W - 4, 62, true);
  }
  // a slimmer health box, so four fit on screen; a lit box marks who you're choosing for (or aiming at)
  hudD(m, hv, x, y, mine, lit) {
    box(x, y, 86, mine ? 26 : 23, lit ? '#ffeeb0' : '#fffaf0');
    const nm = mname(m); text(nm.length > 9 ? nm.slice(0, 9) : nm, x + 6, y + 4);
    if (mine) { bar(x + 6, y + 16, 40, hv / m.mhp); textR(String(Math.ceil(hv)), x + 80, y + 13, '#6a5a7a'); }   // yours: exact HP
    else { text(lvTxt(m.lvl), x + 6, y + 13, '#6a5a7a'); bar(x + 40, y + 14, 40, hv / m.mhp); }
  }
  drawUI() {
    if (this.ui !== 'target') return super.drawUI();
    box(0, H - 48, W, 48);
    text('Aim at which one?', 8, H - 41);
    this.liveF().forEach((j, n) => { const x = 6 + n * 86, y = H - 22; if (j === this.tsel) cursor(x, y); text(mname(this.foeTeam[this.F[j]]).slice(0, 9), x + 10, y); hit(x, y - 3, 84, 14, j); });
    hit(0, H - 48, W, 18, 'back');
  }
}

/* ---------- tamer pairs: two people, one double battle ---------- */
// Either one can spot you; beating them sets one flag, so both stand down.
function tamerPair(id, A, B, t) {
  const M = MAPS[id]; if (!M) return;
  const base = Object.assign({ double: true }, t);
  M.npcs.push(
    { id: A.id, look: A.look, x: A.x, y: A.y, dir: A.dir, tamer: Object.assign({}, base, { look2: B.look }) },
    { id: B.id, look: B.look, x: B.x, y: B.y, dir: B.dir, tamer: Object.assign({}, base, { look2: A.look, intro: t.intro2 || t.intro, after: t.after2 || t.after }) });
}
tamerPair('ridgeway', { id: 'kit', look: 'kid', x: 21, y: 15, dir: 'left' }, { id: 'kat', look: 'kid2', x: 21, y: 16, dir: 'left' }, {
  name: 'Twins Kit & Kat', team: [['nibbit', 15], ['fizzlet', 15], ['breezle', 16], ['shellsnap', 16]], sight: 4, flag: 't_twins',
  intro: "KIT: Halt! You've walked into...|KAT: ...a DOUBLE battle! Two of yours against two of ours!",
  intro2: "KAT: Ooh, a challenger! Kit, get over here!|KIT: Two against two! Send out a pair!",
  lose: "KIT: We lost... together.|KAT: At least we lost in sync!",
  after: "KIT: In a double battle, watch who's aiming at who. Gang up on the scary one first!",
  after2: "KAT: Some moves hit way harder against one of us than the other. Pick your target!"
});
tamerPair('dustway', { id: 'rhea', look: 'ranger', x: 7, y: 15, dir: 'up' }, { id: 'rhys', look: 'explorer', x: 8, y: 15, dir: 'up' }, {
  name: 'Rangers Rhea & Rhys', team: [['sandillo', 29], ['kitefin', 29], ['snoutle', 30], ['basklet', 30]], sight: 2, flag: 't_rangers',
  intro: "RHEA: The canyon road's ours to patrol. Nobody passes without a proper test!|RHYS: And proper tests come in pairs.",
  lose: "RHYS: The canyon's in good hands with you on it.",
  after: "RHEA: We patrol Dustway together. One of us watches the cliffs, the other the road.",
  after2: "RHYS: Teamwork isn't splitting the work. It's covering each other's blind spots."
});
tamerPair('starfall', { id: 'ash', look: 'hiker', x: 26, y: 4, dir: 'left' }, { id: 'ivy2', look: 'girl', x: 26, y: 5, dir: 'left' }, {
  name: 'Climbers Ash & Ivy', team: [['ironcrest', 43], ['montusk', 43], ['glimmoth', 44], ['stormoth', 44]], sight: 3, flag: 't_climbers',
  intro: "ASH: You made the summit! Roped teams climb in pairs, and we battle the same way!",
  intro2: "IVY: Air's thin up here. Let's see if your wildlings can keep up, both of them!",
  lose: "ASH: Hah! Like getting caught in an avalanche.",
  after: "ASH: Starwatch is just past the pass. Mind the wind on the way.",
  after2: "IVY: Every climber knows: never go up alone. Same goes for battling."
});
tamerPair('crestway', { id: 'lux', look: 'ace', x: 9, y: 14, dir: 'left' }, { id: 'nyx', look: 'acef', x: 9, y: 15, dir: 'left' }, {
  name: 'Ace Duo Lux & Nyx', team: [['skyray', 50], ['solarisk', 50], ['nacrelle', 51], ['nimbolt', 51]], sight: 1, flag: 't_aceduo',
  intro: "LUX: The Crestway is where the best tamers come to prove themselves.|NYX: And the best come in twos. Ready?",
  lose: "NYX: ...Flawless. We'll be telling everyone at the summit about you.",
  after: "LUX: Up top, the Summit Hall waits. You've got what it takes.",
  after2: "NYX: Lux and I have trained together for ten years. You beat that in ten minutes."
});

/* ---------- a partner at your side ---------- */
// Someone in PARTNERS walks one step behind you in every area where their where(mapId) is true. You can walk
// straight through them (you swap places), so they never box you in, and every tamer battle there turns into a tag
// battle with them fighting beside you.
const PARTNERS = [];
const PTRAIL = { last: null };
const partnerOf = () => World.npcs && World.npcs.find(n => n.partner);
{
  const ld0 = World.load;
  World.load = function (id) {
    const r = ld0.apply(this, arguments);
    const P = PARTNERS.find(q => q.where(id));
    if (P) {
      this.npcs = this.npcs.filter(n => n.id !== P.id);
      const p = this.p, back = { up: 'down', down: 'up', left: 'right', right: 'left' }[p.dir] || 'down';
      const spots = [back, ...['down', 'left', 'right', 'up'].filter(d => d !== back)].map(d => [p.x + DIRS[d][0], p.y + DIRS[d][1]]);
      const [x, y] = spots.find(([sx, sy]) => canWalk(sx, sy, null)) || spots[0];
      const def = { id: P.id, look: P.look, x, y, dir: p.dir, talk: P.talk };
      this.npcs.push(ent(Object.assign({}, def, { def, ox: x, oy: y, partner: P })));
    }
    PTRAIL.last = [this.p.x, this.p.y];
    return r;
  };
  // each step you take, they take the step onto the tile you just left
  const up0 = World.update;
  World.update = function (dt) {
    up0.call(this, dt);
    const p = this.p, e = partnerOf(), L = PTRAIL.last;
    if (e && L && (L[0] !== p.x || L[1] !== p.y) && !(e.mv && e.mv.cb) && (e.x !== L[0] || e.y !== L[1])) {
      const [lx, ly] = L;
      if (Math.abs(e.x - lx) + Math.abs(e.y - ly) === 1) {
        e.dir = lx > e.x ? 'right' : lx < e.x ? 'left' : ly > e.y ? 'down' : 'up';
        e.mv = { fx: e.x, fy: e.y, t: 0, d: p.mv ? p.mv.d : 0.2 }; e.x = lx; e.y = ly; e.par ^= 1;
      } else { e.x = lx; e.y = ly; e.mv = null; }        // fell behind (a ledge, a shove): catch right up
    }
    PTRAIL.last = [p.x, p.y];
  };
  const cw0 = canWalk;
  canWalk = function (x, y, e) {
    const q = e === World.p && partnerOf();
    if (q && q.x === x && q.y === y) { q.x = -99; try { return canWalk(x, y, e); } finally { q.x = x; } }
    return cw0(x, y, e);
  };
  const f0 = fight;
  fight = function (o) {
    const e = partnerOf(), P = e && e.partner;
    if (P && P.ally && o.trainer && !o.ally && !o.solo) o = Object.assign({}, o, { double: true, ally: P.ally() });
    return f0(o);
  };
}
