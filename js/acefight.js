/* ================= ace tamers =================
   The Summit Hall's Lamplighters and the Lightbearer battle like the best in the valley:
   - they read the damage each move would really do, take a sure knockout when they see one,
     and strike first with a quick move when they're slower;
   - they power up or weaken you only when it's safe to;
   - they call back a wildling that's about to be knocked out by a bad matchup;
   - after a knockout they send in whichever wildling counters yours best, keeping their ace for last;
   - and they carry Grand Tonics for when a wildling is nearly down.
   Only single battles against a tamer marked `ace` work this way. */
const ACE_Z = { atk: 0, def: 0, spd: 0 };
// the damage A's move would do to D, before the random spread (no critical hits)
function aceDmg(A, D, id, sa, sd) {
  const mv = MV[id]; if (!mv || !(mv.p > 0)) return 0;
  const e = effOn(mv.t, D.sp); if (!e) return 0;
  const atk = A.atk * stageMul(sa.atk), def = D.def * stageMul(mv.pierce ? Math.min(0, sd.def) : sd.def);
  let d = Math.floor(Math.floor((Math.floor(2 * A.lvl / 5) + 2) * mv.p * atk / def) / 50) + 2;
  if (hasType(A.sp, mv.t)) d = Math.floor(d * 1.5);
  return Math.floor(d * e * 0.925);
}
// A's hardest hit on D, raw and as a share of D's current HP
function aceBest(A, D, sa, sd) {
  let raw = 0;
  for (const s of A.moves) if (s.pp > 0) raw = Math.max(raw, aceDmg(A, D, s.id, sa, sd) * ((MV[s.id].a || 100) / 100));
  return { raw, frac: D.hp > 0 ? Math.min(1, raw / D.hp) : 1 };
}
const isAce = B => B.trainer && B.trainer.ace && B.constructor === Battle;

{
  const foeMove0 = Battle.prototype.foeMove;
  Battle.prototype.foeMove = function () {
    if (!isAce(this)) return foeMove0.call(this);
    const F = this.foe, P = this.me, sf = this.st.foe, sp = this.st.me;
    const ms = F.moves.map((x, i) => ({ x, i })).filter(o => o.x.pp > 0); if (!ms.length) return -1;
    const theirs = aceBest(P, F, sp, sf).frac, mine = aceBest(F, P, sf, sp).frac;
    const slower = F.spd * stageMul(sf.spd) < P.spd * stageMul(sp.spd);
    let best = ms[0].i, bs = -1;
    for (const o of ms) {
      const mv = MV[o.x.id]; let s = 0;
      if (mv.p > 0) {
        const d = aceDmg(F, P, o.x.id, sf, sp), acc = (mv.a || 100) / 100;
        if (d >= P.hp) s = 1000 + acc * 200 + (mv.pri && slower ? 300 : 0); // a knockout: the surest one, first if it can
        else s = d * acc / P.hp * 100 + (mv.foe ? 6 : 0) + (mv.drain && F.hp < F.mhp ? d * mv.drain / F.mhp * 60 : 0);
        if (mv.pri && slower && theirs >= 1) s += 40; // about to be knocked out: get a hit in first
      } else if (mv.heal) s = F.hp < F.mhp * 0.45 && theirs < 0.5 ? 90 : 0;
      else if (mv.me) {
        const [k] = mv.me, safe = theirs < 0.34 && F.hp > F.mhp * 0.6;
        if (sf[k] < 2 && safe) s = k === 'atk' ? (mine < 0.5 ? 75 : 30) : k === 'def' ? (theirs > 0.15 ? 55 : 15) : 40;
      } else if (mv.foe) {
        const [k, n] = mv.foe, cur = sp[k];
        if (cur > -2 && theirs < 0.5) s = k === 'spd' ? (slower && P.spd * stageMul(cur + n) < F.spd * stageMul(sf.spd) ? 60 : 12)
          : k === 'atk' ? (theirs > 0.25 ? 45 : 12) : k === 'def' ? (mine < 0.5 ? 40 : 12) : 20;
      }
      if ((mv.p > 0 || mv.foe) && effOn(mv.t, P.sp) === 0) s = 0;
      s *= 0.92 + Math.random() * 0.16;
      if (s > bs) { bs = s; best = o.i; }
    }
    return best;
  };
}
// before moves: does the tamer use a Grand Tonic, or call its wildling back? (null: it attacks)
Battle.prototype.aceAction = function () {
  if (!isAce(this)) return null;
  const T = this.trainer, F = this.foe, P = this.me;
  if (this.tonics == null) { this.tonics = T.items || 0; this.swaps = T.swaps || 0; }
  if (F.hp <= 0 || P.hp <= 0) return null;
  const sf = this.st.foe, sp = this.st.me, theirs = aceBest(P, F, sp, sf), mine = aceBest(F, P, sf, sp).frac;
  const faster = F.spd * stageMul(sf.spd) > P.spd * stageMul(sp.spd);
  if (this.tonics > 0 && !F.tonic && F.hp <= F.mhp * 0.3 && theirs.raw < F.mhp * 0.85 && !(mine >= 1 && faster)) return { kind: 'item' };
  if (this.swaps > 0 && this.lastSwap !== this.tn - 1 && theirs.frac >= 0.9 && mine < 1) {
    const last = this.foeTeam.length - 1; let pick = -1, ps = -1e9;
    this.foeTeam.forEach((m, i) => {
      if (m === F || m.hp <= 0 || i === last) return;
      const th = aceBest(P, m, sp, ACE_Z).frac, out = aceBest(m, P, ACE_Z, sp).frac;
      if (th <= 0.45 && out >= 0.25 && out - th > ps) { ps = out - th; pick = i; }
    });
    if (pick >= 0 && Math.random() < 0.85) return { kind: 'switch', idx: pick };
  }
  return null;
};
Battle.prototype.doFoeAction = async function (fa) {
  const T = this.trainer, F = this.foe;
  if (fa.kind === 'item') {
    this.tonics--; F.tonic = 1; Snd.sfx('up');
    await this.say(`${T.name} used a Grand Tonic!`, { auto: 700 });
    await this.hp('foe', F.mhp - F.hp);
    await this.say(`Foe ${mname(F)} is back to full strength!`, { auto: 800 });
    return;
  }
  this.swaps--; this.lastSwap = this.tn;
  await this.say(`${T.name} called back ${mname(F)}!`, { auto: 700 });
  this.fv.white = true; await tween(220, t => this.fv.scale = 1 - t * 0.9); this.fv.vis = false; this.foeHud = false;
  this.foe = this.foeTeam[fa.idx]; this.st.foe = { atk: 0, def: 0, spd: 0 }; this.part = new Set([this.mi]);
  await this.sendFoe(false);
};
// who comes out after a knockout: the first one left, or for an ace, the best counter (the ace itself last)
Battle.prototype.nextFoe = function () {
  const alive = this.foeTeam.map((m, i) => i).filter(i => this.foeTeam[i].hp > 0);
  if (!alive.length) return -1;
  if (!isAce(this) || alive.length === 1) return alive[0];
  const last = this.foeTeam.length - 1, pool = alive.filter(i => i !== last);
  if (!pool.length) return last;
  let pick = pool[0], ps = -1e9;
  for (const i of pool) {
    const m = this.foeTeam[i], sc = aceBest(m, this.me, ACE_Z, this.st.me).frac - aceBest(this.me, m, this.st.me, ACE_Z).frac;
    if (sc > ps) { ps = sc; pick = i; }
  }
  return pick;
};
