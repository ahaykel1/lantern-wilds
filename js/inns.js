/* ================= inns: the Lantern Coach gets its own desk ================= */
// The keeper looks after your wildlings by the fire; a coach clerk at the second desk sells tickets
// to every town you've been to. Every inn in the valley gets the same desk on its right-hand side.
Object.assign(LOOKS, { coach: npcLook('#3a2a1a', '#24180e', 'b', { top: 'jacket_copper', bottom: 'pants_black', hat: 'cap_sailor' }) });

async function coachTalk() {
  if (!fl('ch2')) return say("COACH CLERK: The Lantern Coach will start running again once the roads are safe.|Rockslides, hooded strangers... Soon, I hope!");
  const here = World.map.exit && World.map.exit.to, list = TOWNS.filter(t => t.ok() && t.id !== here);
  if (!list.length) return say("COACH CLERK: Welcome to the Lantern Coach! ...There's nowhere else you've been yet. Come back after some exploring!");
  await say('COACH CLERK: Welcome to the Lantern Coach! We run to every town you have visited.');
  const v = await scene(PickList, 'LANTERN COACH', list.map(t => ({ t: t.n, v: t.id })));
  const t = TOWNS.find(t => t.id === v); if (!t) return say('COACH CLERK: Come back anytime!');
  await say(`COACH CLERK: One ticket to ${t.n}! The coach lanterns will light the way.`);
  Snd.sfx('door'); return warp(t.at[0], t.at[1], t.at[2], 'down');
}

// the keeper just looks after your team now
innHeal = async function () {
  const inn = World.map.name || 'Hearth Inn';
  if (fl('bram') && !S.bag.sharecharm) {
    await say("KEEPER: Oh! You're {P}, aren't you? A parcel came for you from Warden Ivy in Hollowbrook.");
    S.share = true; await give('sharecharm');
    await say("It's a Share Charm! While it's ON, team members that sit out a battle still earn half the XP.|You can switch it ON or OFF from your bag.");
  }
  const r = await ask(`KEEPER: Welcome to the ${inn}! Shall your wildlings rest by the fire?`, ['YES', 'NO']);
  if (r !== 0) return say(fl('ch2') ? 'KEEPER: Come back anytime! Coach tickets are at the desk to my left.' : 'KEEPER: Come back anytime!');
  await fade(1, 250); await healAll(true); await fade(0, 250);
  S.heal = { map: World.mid, x: 4, y: 4, dir: 'up' };
  await say("KEEPER: There you go! Your wildlings are well rested. Safe travels!");
  if (fl('ch2') && !fl('coach_tip')) { setf('coach_tip'); await say("KEEPER: Oh, and if your feet are tired, the Lantern Coach desk is just over there. It runs to every town you've visited."); }
};

{
  // add the coach desk to every inn: a short counter at (8..9, 3) with the clerk behind it
  for (const id in MAPS) {
    const M = MAPS[id];
    if (!M.indoor || M.wall !== 'inn' || !(M.npcs || []).some(n => n.id === 'keeper')) continue;
    const r = M.rows[3]; if (!r || r.length < 12 || r[8] !== '.' || r[9] !== '.') continue;
    M.rows = M.rows.slice(); M.rows[3] = r.slice(0, 8) + 'CC' + (r[10] === 'p' ? '.p' : r.slice(10));
    M.npcs = M.npcs.filter(n => !(n.x === 9 && n.y === 2)).concat([{ id: 'coach', look: 'coach', x: 9, y: 2, dir: 'down', talk: () => coachTalk() }]);
    // anyone loitering where the desk now stands steps aside
    for (const n of M.npcs) if (n.y === 3 && (n.x === 8 || n.x === 9)) n.y = 4;
    M.coachDesk = true;
  }
}
// a little LANTERN COACH placard on the desk
{
  const dw = drawTile;
  drawTile = function (c, M, ch, x, y, X, Y, f) {
    dw(c, M, ch, x, y, X, Y, f);
    if (M.coachDesk && ch === 'C' && y === 3 && x === 9) { R(c, X - 9, Y + 1, 18, 7, '#2a1f2a'); R(c, X - 8, Y + 2, 16, 5, '#e8693a'); R(c, X - 6, Y + 3, 3, 3, '#ffd65a'); R(c, X - 2, Y + 4, 8, 1, '#fff3da'); }
  };
}
