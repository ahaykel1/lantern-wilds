'use strict';
/* ================= Sloane: the rival who took the third lantern ================= */
// A loner from Cinderwick, a hill town whose beacon the Gloam snuffed out. She takes the lantern nobody picked,
// fights the Gloam her own way, and crosses paths with you five times on the road.
const THIRD_OF = { emberkit: 'sprigling', puddlop: 'emberkit', sprigling: 'puddlop' };
const slLine = () => { const t = THIRD_OF[S.starter] || 'sprigling', a = SPECIES[t].evo[1], b = SPECIES[a].evo[1]; return [t, a, b]; };
Object.assign(LOOKS, { sloane: npcLook('#a8303e', '#6a1a28', 'a', { top: 'jacket_night', bottom: 'pants_black' }) });
Object.assign(SONGS, {
  // her theme: E minor, driving and a little reckless
  sloane: { bpm: 152, ch: [
    { v: 0.05, s: 'E5 . G5 . B5 . A5 G5 | F#5 . D5 . E5 . . . | E5 . G5 . B5 . D6 . | C6 . B5 . A5 . F#5 . | G5 . E5 . C5 . E5 G5 | F#5 . D5 . B4 . D5 F#5 | E5 . G5 B5 E6 . D6 B5 | C6 . A5 . B5 . . .' },
    { w: 'triangle', v: 0.17, s: 'E2 E2 E3 E2 E2 E2 E3 E2 | D2 D2 D3 D2 D2 D2 D3 D2 | C2 C2 C3 C2 C2 C2 C3 C2 | B1 B1 B2 B1 D2 D2 D3 D2 | C2 C2 C3 C2 C2 C2 C3 C2 | D2 D2 D3 D2 D2 D2 D3 D2 | E2 E2 E3 E2 G2 G2 G3 G2 | A1 A1 A2 A1 B1 B1 B2 B1' }] }
});
function slFight(team, lose) {
  return fight({ trainer: { name: 'Sloane', look: 'sloane', team, lose }, music: 'sloane', bg: World.map.bg || 'field', reward: team[team.length - 1][1] * 45 });
}
// players who left Hollowbrook before she showed up meet her properly the first time
async function slMeet() {
  if (fl('sl_met')) return;
  setf('sl_met');
  if (!fl('sl0')) { setf('sl0'); await say(`SLOANE: You're Ivy's errand kid, right? Sloane. I'm the one who walked off with the lantern nobody picked from her table.|Yeah, that one. ${SPECIES[slLine()[0]].n}. It's mine now. We get along fine.`); }
}

/* ---------- Hollowbrook: the lantern nobody picked ---------- */
async function sloaneTheft() {
  if (fl('sl0')) return;
  const [t] = slLine(), lx = { emberkit: 5, puddlop: 6, sprigling: 7 }[t], iv = npc('ivy');
  Snd.sfx('door'); await wait(300);
  const s = spawn({ id: 'sloane', look: 'sloane', x: 6, y: 8, dir: 'up' });
  Snd.play('sloane');
  await walkTo(s, 8, 8); await walkTo(s, 8, 4); await walkTo(s, lx, 4); s.dir = 'up'; await wait(300);
  await say("IVY: Oh! Good morning. Can I help you with something?");
  await say("???: Nope.");
  setf('sl0'); Snd.sfx('pop'); await wait(200);
  await say(`The girl lifts the last lantern off the table. ${SPECIES[t].n} blinks out at her.`);
  await say("IVY: Excuse me! Those lanterns are for Hollowbrook's new tamers!");
  faceTo(s, iv); await say("???: It's been sitting there all morning. Nobody picked it.");
  faceTo(s, World.p); await emote(World.p, '!');
  await say("???: So I'm picking it.|...What? You two got one. Don't look at me like I kicked your wildling.");
  await walkTo(s, 8, 4); await walkTo(s, 8, 8); await walkTo(s, 6, 8); Snd.sfx('door'); hide('sloane');
  Snd.play(World.map.music);
  faceTo(World.p, iv); faceTo(iv, World.p);
  await say("IVY: ...Well! I never.|{P}, if you run into that girl on your travels, keep an eye on her. And on that little one.");
}
{
  const p0 = pickStarter;
  pickStarter = async sp => fl('starter') && fl('sl0') && sp === THIRD_OF[S.starter] ? say('The third lantern is gone. Only a ring of dust marks where it sat.') : p0(sp);
  const L = MAPS.lodge, d0 = L.draw;
  L.draw = (c, cx, cy) => {
    if (d0) d0(c, cx, cy);
    if (!fl('starter') || !S.starter) return;
    // every lantern that left the table: yours, Juno's, and (once she's been) Sloane's
    const gone = [S.starter]; if (fl('juno_took') || fl('rival1')) gone.push(RIVAL_OF[S.starter]); if (fl('sl0')) gone.push(THIRD_OF[S.starter]);
    for (const sp of gone) { const x = { emberkit: 5, puddlop: 6, sprigling: 7 }[sp]; if (x) tableT(c, x * 16 - cx, 3 * 16 - cy, nbOf(L, x, 3, 't123')); }
  };
}

/* ---------- 1. Rillmouth docks ---------- */
async function slOne() {
  if (fl('sl1') || !fl('nerys')) return;
  const s = npc('sloane'); if (!s) return;
  World.p.moving = false; Snd.play('sloane'); await emote(s, '!'); await approach(s);
  await say("SLOANE: Hey. Errand kid.");
  await slMeet();
  await say("SLOANE: Heard you beat the Keeper here. Big deal.|Crests are just shiny proof that somebody else said you're allowed.");
  await say("SLOANE: I don't need permission. Let's see whose way works.");
  const [, a] = slLine();
  const r = await slFight([['dimwick', 15], ['kitefin', 15], [a, 17]], "SLOANE: ...Tch. Lucky.");
  if (r !== 'win') return;
  setf('sl1');
  await say(`SLOANE: Don't get cocky. ${SPECIES[a].n} and I are just getting started.|...It eats like crazy, by the way. Nobody told me that.`);
  s.dir = 'right'; await walkTo(s, 23, 15); hide('sloane');
  Snd.play(World.map.music);
}
MAPS.rillmouth.npcs.push({ id: 'sloane', look: 'sloane', x: 22, y: 15, dir: 'left', cond: () => fl('nerys') && !fl('sl1'), talk: () => slOne() });
MAPS.rillmouth.triggers = (MAPS.rillmouth.triggers || []).concat([19, 20, 21].map(x => ({ x, y: 15, run: () => slOne() })));

/* ---------- 2. Skyreach Trail ---------- */
async function slTwo() {
  if (fl('sl2') || !fl('tessa')) return;
  const s = npc('sloane'); if (!s) return;
  World.p.moving = false; Snd.play('sloane'); await emote(s, '!'); await approach(s);
  await slMeet();
  await say("SLOANE: So you really went into the Lantern Works. Against the Gloam.|...Huh. Didn't think Ivy's errand kid had it in them.");
  await say("SLOANE: I was in there too, you know. Got there first. Half those grunts you fought were already worn out.|You're welcome.");
  await say("SLOANE: The Gloam snuffed out my hometown's beacon three years ago. Cinderwick, up in the hills.|No light, no travelers. One by one, everybody left.");
  await say("SLOANE: My gran was the lamplighter. They took her lantern too.|So no, I'm not doing this for a crest. Battle me. I need to know if I'm strong enough yet.");
  const [, a] = slLine();
  const r = await slFight([['dimwick', 23], ['skyray', 23], ['excavole', 23], [a, 25]], "SLOANE: ...Not yet, then.");
  if (r !== 'win') return;
  setf('sl2');
  await say("SLOANE: Don't follow me. I work alone.");
  await walkTo(s, s.x, 3); await walkTo(s, 11, 3); await walkTo(s, 11, 1); hide('sloane');
  Snd.play(World.map.music);
}
MAPS.skyreach.npcs.push({ id: 'sloane', look: 'sloane', x: 16, y: 4, dir: 'down', cond: () => fl('tessa') && !fl('sl2'), talk: () => slTwo() });
MAPS.skyreach.triggers = (MAPS.skyreach.triggers || []).concat([13, 14, 15, 16, 17].map(x => ({ x, y: 6, run: () => slTwo() })));

/* ---------- 3. Sandmere: a grunt in a corner ---------- */
// right after the Dune Crest. The grunt she has cornered gives up where the jars are filled, and the password.
const slThreeOn = () => fl('ocher') && !fl('sl3') && !fl('den') && !fl('den_sl') && !fl('sh_in');
async function slThree() {
  if (!slThreeOn()) return;
  const s = npc('sloane'), g = npc('slg'); if (!s) return;
  World.p.moving = false; Snd.stop();
  await say("Shouting, up the alley by the boutique! A Gloam grunt is backed against the wall. Someone has him cornered.");
  await say("SLOANE: Last chance. Where do they fill the jars?");
  await say("GRUNT: I-I don't know! I just carry them! Nobody tells me anything!");
  await say("SLOANE: Then maybe your lantern goes down the town well. You can go fishing for it.");
  await emote(World.p, '!'); Snd.play('sloane');
  s.dir = 'down'; await emote(s, '...');
  await approach(s);
  await slMeet();
  await say("SLOANE: Stay out of this, errand kid. He's Gloam. He'll snuff out the next town he walks into.");
  await say("GRUNT: Kid! Kid, please, help me out here!");
  await say("SLOANE: ...Fine. You want him? Go through me.");
  const [, , b] = slLine();
  const r = await slFight([['skyray', 34], ['shadewick', 34], ['excavole', 34], [b, 36]], "SLOANE: ...Seriously?");
  if (r !== 'win') return;
  setf('sl3');
  if (g) {
    faceTo(g, World.p);
    await say("GRUNT: Th-thank you! Okay, okay, I'll talk!|The jars get filled under the old smelter in Coppervale. Foundry Row, on the west side!");
    await say("GRUNT: Knock on the iron door and say 'the dark remembers.' They'll let you right in.|And I'm done. I quit! Tell the Foreman I quit!");
    setf('den_pw');
    await walkTo(g, g.x, 8); await walkTo(g, 22, 8); hide('slg');
  }
  await say("SLOANE: You let him go. He'll just snuff out another town.|...Whatever. Maybe I wasn't actually going to throw it.");
  await say("SLOANE: Coppervale. Right under the Spark Keeper's nose.|...I've been watching that smelter for days. There are too many of them in there for one person.");
  await say("SLOANE: So here's the deal, errand kid. I'll wait for you on Foundry Row, by the old smelter door.|We go in together. Don't keep me waiting.");
  await walkTo(s, s.x, 8); await walkTo(s, 3, 8); hide('sloane');
  Snd.play(World.map.music);
}
MAPS.sandmere.npcs.push(
  { id: 'sloane', look: 'sloane', x: 13, y: 5, dir: 'up', cond: slThreeOn, talk: () => slThree() },
  { id: 'slg', look: 'grunt', x: 13, y: 4, dir: 'down', cond: slThreeOn, talk: () => slThree() });
MAPS.sandmere.triggers = (MAPS.sandmere.triggers || []).concat(range(3, 20).map(x => ({ x, y: 8, run: () => slThree() })), [[11, 1], [12, 1], [11, 5], [12, 5]].map(([x, y]) => ({ x, y, run: () => slThree() })));

/* ---------- 4. Hourwell: going after a legend ---------- */
async function slFour() {
  if (fl('sl4') || !fl('sunniva') || fl('aeonyx_taken')) return;
  const s = npc('sloane'); if (!s) return;
  World.p.moving = false; Snd.play('sloane'); await emote(s, '!'); await approach(s);
  await slMeet();
  await say("SLOANE: Took you long enough. The Keeper of Time is somewhere under those ruins.|If the Gloam want it, I'm getting to it first. Chain it, hide it, whatever it takes.");
  await emote(World.p, '...');
  await say("SLOANE: Don't look at me like that. If I have it, Vesper doesn't. Simple.|...Fine. Beat me, and I'll leave it to you. You're better at the whole 'gentle' thing anyway.");
  const [, , b] = slLine();
  const r = await slFight([['skyray', 43], ['wraithound', 43], ['shadewick', 44], ['excavole', 44], [b, 46]], "SLOANE: ...Yeah. Okay.");
  if (r !== 'win') return;
  setf('sl4');
  await say("SLOANE: Chaining a legend just to keep it from somebody else... I'd be no better than her.|Go. I'll watch the road in case more hoods show up.");
  await walkTo(s, 14, 6); s.dir = 'left';
  Snd.play(World.map.music);
}
MAPS.hourwell.npcs.push({ id: 'sloane', look: 'sloane', x: 14, y: 6, dir: 'left', cond: () => fl('sunniva') && !fl('aeonyx_taken'),
  talk: async () => fl('sl4') ? say("SLOANE: Go on, the ruins are that way. I've got the road.|...And if you see a guy in a hooded coat, hit him once for me.") : slFour() });
MAPS.hourwell.triggers = (MAPS.hourwell.triggers || []).concat([[11, 6], [12, 6], [11, 3], [12, 3]].map(([x, y]) => ({ x, y, run: () => slFour() })));

/* ---------- 5. The Crestway: one more, no holding back ---------- */
async function slFive() {
  if (fl('sl5') || !fl('ch4')) return;
  const s = npc('sloane'); if (!s) return;
  World.p.moving = false; Snd.play('sloane'); await emote(s, '!'); await approach(s);
  await say("SLOANE: Hey, errand kid. ...Fine. {P}.");
  await slMeet();
  await say("SLOANE: I found it. In the Gloam Keep, after you dealt with Vesper. A whole room full of snuffed lanterns.|Gran's was on the top shelf.");
  await say("SLOANE: I'm taking it home. Cinderwick's beacon has been dark long enough.|But first: one more battle. No holding back this time. Not from either of us.");
  const [, , b] = slLine();
  const r = await slFight([['skyray', 52], ['wraithound', 52], ['shadewick', 53], ['excavole', 52], ['solarisk', 53], [b, 55]], "SLOANE: ...Yeah. You're the real deal.");
  if (r !== 'win') return;
  setf('sl5');
  await say("SLOANE: When the beacon's lit, come visit. I'll even say please.|...Don't tell anyone I said that.");
  // the lantern nobody picked comes back to Hollowbrook after all
  if (typeof giveRivalEgg === 'function' && !fl('egg_sloane')) {
    const [t] = slLine();
    await say(`SLOANE: ...Hang on. One more thing.|My ${SPECIES[b].n} has been guarding this for days. Growls at anyone who gets close. Even me.`);
    await say(`SLOANE: It's a ${SPECIES[t].n} egg. I can't relight a beacon and babysit at the same time.|Ivy wanted all three lanterns to go to Hollowbrook kids. So. Now they have. Don't make it weird.`);
    await giveRivalEgg('sloane', t);
  }
  await walkTo(s, 13, 4); await walkTo(s, 20, 4); await walkTo(s, 20, 9); hide('sloane');
  Snd.play(World.map.music);
}
MAPS.crestway.npcs.push({ id: 'sloane', look: 'sloane', x: 13, y: 2, dir: 'left', cond: () => fl('ch4') && !fl('sl5'), talk: () => slFive() });
MAPS.crestway.triggers = (MAPS.crestway.triggers || []).concat([[12, 3], [12, 2]].map(([x, y]) => ({ x, y, run: () => slFive() })));
