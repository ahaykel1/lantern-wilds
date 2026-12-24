'use strict';
/* ================= the Wishing Vale: Aspyre, and three wishes that are not your own ================= */
// A legend in the shape of a paper crane whose body is a sky lantern. Every lantern ever let go with a wish
// drifts, in the end, to the hidden vale between Ridgeway and Whisperwood, where Aspyre sleeps on them.

MV.wishfire = { n: 'Wishfire', t: 'ember', p: 90, a: 100, pp: 5, drain: 0.5 };
SPECIES.aspyre = {
  n: 'Aspyre', t: 'astral', t2: 'ember', b: [100, 95, 95, 105], cr: 3, xp: 270,
  learn: [[1, 'stardust'], [1, 'cinder'], [1, 'rewind'], [40, 'flamelash'], [50, 'comettail'], [56, 'wishfire'], [62, 'nova']],
  d: "It wakes only when three wishes that aren't your own are granted. Every sky lantern ever released drifts, at last, to the vale where it sleeps.",
  draw(p) {
    const PW = '#f7f1e6', PS = '#d8cdea', NV = '#34357a', GD = '#f0b84a', RD = '#d8484a', GL = '#ffd96a';
    // wings: folded paper, starry on the underside
    p.f(Pg([[22, 24], [3, 5], [9, 21], [16, 30]]), NV, { flat: true });
    p.f(Pg([[22, 24], [3, 5], [14, 20]]), PW);
    p.f(Pg([[27, 23], [46, 3], [40, 20], [33, 30]]), NV, { flat: true });
    p.f(Pg([[27, 23], [46, 3], [35, 19]]), PW);
    p.f(Pg([[22, 24], [14, 20], [9, 21]]), PS, { line: false });
    p.f(Pg([[27, 23], [35, 19], [40, 20]]), PS, { line: false });
    // a folded tail, pointing back
    p.f(Pg([[29, 34], [43, 39], [31, 39]]), PW);
    // the long neck and the crane's head, red crown and a sharp beak
    p.f(Pg([[20, 26], [13, 11], [16, 10], [24, 25]]), PW);
    p.f(Pg([[12, 8], [18, 8], [17, 13], [13, 13]]), PW);
    p.f(Pg([[13, 10], [4, 12], [13, 12]]), GD, { flat: true });
    p.f(E(15.5, 7.6, 2.2, 1.5), RD, { flat: true });
    // the lantern body: paper on gold ribs, a flame inside
    p.f(Rc(18.5, 20.5, 11, 2.4), RD);
    p.f(E(24, 31, 9, 9.5), '#fbe7c0');
    p.f(E(24, 32, 5.6, 6.2), GL, { flat: true, line: false });
    p.f(E(24, 33.5, 2.6, 3.6), '#ff9a3a', { flat: true, line: false });
    p.f(E(24, 34.4, 1.2, 2), '#fff6d0', { flat: true, line: false });
    for (const y of [25, 29, 35, 38]) p.f(Rc(16, y, 16, 0.8), GD, { flat: true, line: false });
    p.f(Rc(19.5, 39.6, 9, 2.2), RD);
    // a drop of light hanging below, and the little wish lanterns that follow it everywhere
    p.f(E(24, 44.5, 1.6, 2.2), '#ffb84a', { flat: true });
    for (const [x, y] of [[6, 31], [42, 27], [37, 45], [9, 42]]) { p.f(Rc(x - 1.5, y - 2, 3, 4), '#ffb03a', { flat: true }); p.dot(x, y - 3, RD); }
    // star pricks on the wings
    for (const [x, y] of [[7, 13], [10, 20], [14, 26], [41, 10], [38, 18], [35, 26], [43, 13]]) p.dot(x, y, '#fff8d8');
    p.eye(15, 10, { w: 2, h: 2 });
  }
};
DEX.push('aspyre');
if (typeof NO_BREED !== 'undefined') NO_BREED.add('aspyre');

/* ---------- the Wishing Stone, half swallowed by Ridgeway's southern trees ---------- */
const WISH_STONE = [20, 20], WISH_ARRIVE = [7, 15];
{
  const R = MAPS.ridgeway, V = MAPS.secretvale;
  const put = (M, x, y, ch) => { M.rows[y] = M.rows[y].slice(0, x) + ch + M.rows[y].slice(x + 1); };
  put(R, WISH_STONE[0], WISH_STONE[1], 'o');
  put(V, WISH_STONE[0] + 2, WISH_STONE[1] - 20, 'o'); // the same spot, as the vale sees it
  R.use = Object.assign(R.use || {}, { [WISH_STONE.join(',')]: () => wishStone() });
  // three hollows on the stone: one glows for every wish granted
  const d0 = R.draw;
  R.draw = (c, cx, cy) => {
    if (d0) d0(c, cx, cy);
    if (!fl('wish_q')) return;
    const X = WISH_STONE[0] * 16 - cx, Y = WISH_STONE[1] * 16 - cy, n = wishCount(), t = G.time;
    for (let i = 0; i < 3; i++) {
      const on = i < n, x = X + 4 + i * 3, y = Y + 7;
      c.fillStyle = on ? (Math.sin(t * 3 + i) > -0.2 ? '#ffd96a' : '#ffb84a') : '#3a3040'; c.fillRect(x, y, 2, 2);
    }
    if (fl('wish_open')) { c.fillStyle = `rgba(255,220,120,${0.25 + 0.15 * Math.sin(t * 2)})`; c.fillRect(X + 2, Y + 3, 12, 10); }
  };

  /* ---------- the vale itself ---------- */
  V.name = 'Wishing Vale'; V.music = 'forest';
  const row = (y, x0, s) => { V.rows[y] = V.rows[y].slice(0, x0) + s + V.rows[y].slice(x0 + s.length); };
  row(12, 12, '++++');                    // a footbridge over the Ridgeway river
  row(9, 16, '..~~~~..');
  row(10, 16, '.l~~~~l.');
  row(11, 16, '........');
  row(12, 16, '........');
  row(13, 16, '.l....l.');
  row(14, 16, '..*.....');
  row(15, 16, '.*...,..');
  row(16, 16, '.......');
  V.use = Object.assign(V.use || {}, { [(WISH_ARRIVE[0]) + ',' + (WISH_ARRIVE[1] - 1)]: () => valeStone() });
  V.lit = () => true;
  V.npcs = (V.npcs || []).concat([
    { id: 'aspyre', spr: 'aspyre', big: 64, x: 20, y: 11, dir: 'down', cond: () => fl('wish_open') && !fl('aspyre_caught') && !fl('aspyre_gone'), talk: () => talkAspyre() }
  ]);
  V.items = (V.items || []).concat([{ x: 9, y: 11, item: 'grandtonic', n: 3, flag: 'i_vale1' }, { x: 22, y: 15, item: 'sunlantern', n: 5, flag: 'i_vale2' }]);
  // sky lanterns, let go somewhere in the valley, still drifting in to land on the pool
  const vd0 = V.draw;
  V.draw = (c, cx, cy) => {
    if (vd0) vd0(c, cx, cy);
    const t = G.time;
    for (let i = 0; i < 9; i++) {
      const k = (t * 0.06 + i / 9) % 1, bx = 19.5 * 16 + Math.sin(i * 2.3) * 70, x = Math.round(bx + Math.sin(t * 0.8 + i) * 6 - cx), y = Math.round(9.5 * 16 - 90 + k * 90 - cy);
      const a = k < 0.15 ? k / 0.15 : k > 0.85 ? (1 - k) / 0.15 : 1;
      c.globalAlpha = a;
      c.fillStyle = '#2a1f2a'; c.fillRect(x - 2, y - 3, 5, 7);
      c.fillStyle = '#ffb03a'; c.fillRect(x - 1, y - 2, 3, 5);
      c.fillStyle = '#ffe9a0'; c.fillRect(x, y - 1, 1, 2);
      c.globalAlpha = 1;
    }
  };
}
function wishCount() { return ['wish1', 'wish2', 'wish3'].filter(fl).length; }

async function wishStone() {
  if (!fl('ch5')) return say('An old stone, half swallowed by the trees. Three hollows are carved into it, like cupped hands.|Words are cut around them, worn almost smooth. You can\'t make them out... yet.');
  if (!fl('wish_q')) {
    setf('wish_q');
    await say('An old stone, half swallowed by the trees. Three hollows are carved into it, like cupped hands.');
    await say('Now that you carry the First Flame, the worn words seem to glow just enough to read:');
    await say('"GRANT THREE WISHES THAT ARE NOT YOUR OWN,|A SISTER BY THE SEA, A CHILD AMONG THE FIELDS, AN OLD MAN IN THE DUSK,|AND THE ONE WHO KEEPS ALL WISHES WILL WAKE."');
    return say('Behind the stone, the trees are packed so tight that not even a breeze gets through.');
  }
  const n = wishCount();
  if (n < 3 && !fl('wish_open')) {
    return say(`${['None', 'One', 'Two'][n]} of the three hollows ${n === 1 ? 'glows' : 'glow'} softly.|"A SISTER BY THE SEA, A CHILD AMONG THE FIELDS, AN OLD MAN IN THE DUSK."`);
  }
  if (!fl('wish_open')) {
    World.p.moving = false;
    Snd.sfx('super');
    await say('All three hollows blaze with warm light!');
    for (let i = 0; i < 4; i++) { World.tint = i % 2 ? 'rgba(255,220,120,.30)' : 'rgba(255,190,90,.12)'; await wait(220); }
    World.tint = null;
    await say('Behind the stone, the trees creak... and lean slowly apart, like a curtain being drawn.|Hundreds of tiny paper lanterns drift through the gap, all going the same way. South.');
    setf('wish_open');
  }
  if ((await ask('Follow the lanterns into the trees?', ['YES', 'NO'])) !== 0) return;
  await warp('secretvale', WISH_ARRIVE[0], WISH_ARRIVE[1], 'down');
  if (!fl('vale_seen')) { setf('vale_seen'); await say('A hidden vale, warm and golden, though there is no sun to be seen.|Paper lanterns drift down out of the dark and settle on a still pool to the east.'); }
}
async function valeStone() {
  if ((await ask('The twin of the Wishing Stone. Go back to Ridgeway?', ['YES', 'NO'])) !== 0) return;
  await warp('ridgeway', WISH_STONE[0] - 1, WISH_STONE[1], 'right');
}
async function wishGranted(k, who) {
  if (fl(k)) return;
  setf(k);
  Snd.jingle('evolve');
  await say(`A tiny paper crane made of light rises out of ${who}'s hands. It circles you once...|...then drifts away, south, toward the trees between Ridgeway and Whisperwood.`);
  const n = wishCount();
  if (n === 3) await say('Far away to the south, something very old turns over in its sleep.|(All three wishes have been granted. Return to the Wishing Stone in Ridgeway!)');
  else if (fl('wish_q')) await say(`(${n} of 3 wishes granted.)`);
}

/* ---------- wish 1: a sister by the sea ---------- */
MAPS.rillmouth.npcs.push({ id: 'marta', look: 'elder', x: 4, y: 16, dir: 'down', cond: () => fl('ch5'), talk: () => martaTalk() });
async function martaTalk() {
  if (fl('wish1')) return say("MARTA: I read Wynn's letters every morning now. Thirty years of them!|He drew the lamp on every single page. The silly old goose.");
  if (fl('wish1_letter')) {
    await say("MARTA: What's that you've got? That handwriting...|It's Wynn's! My big brother! Oh, look at all of these... one for every year.");
    await say("MARTA: He kept writing, and I kept waiting, and the sea sat between us the whole time.|Thank you, dear. You've no idea what you've given me.");
    return wishGranted('wish1', 'Marta');
  }
  setf('wish1_ask');
  await say("MARTA: My brother Wynn kept the old lamp out on Lamp Isle, way out past the bay.|When the coast lamps went dark, the boats stopped going, and I haven't heard from him in thirty years.");
  await say("MARTA: I wish... oh, I just wish I knew he was all right.|I'm much too old to row that far. Listen to me, wishing like a little girl.");
  if (fl('skiff')) await say("MARTA: Ned's skiff? You can sail it? ...No, no, I couldn't ask that of you.|...Could I?");
}
{
  const w0 = typeof wynnTalk === 'function' ? wynnTalk : null;
  if (w0) wynnTalk = async function () {
    if (fl('wish1_ask') && !fl('wish1_letter') && !fl('wish1')) {
      await say("WYNN: Marta sent you? My little sister Marta?|Thirty years... I wrote her every single winter, and never had a boat to send them on.");
      await say('WYNN: Here. All of them. Tell her the lamp never once went out on my watch.');
      setf('wish1_letter'); Snd.jingle('item');
      return say("{P} received WYNN'S LETTERS, a thick bundle tied with fishing line.");
    }
    return w0();
  };
}

/* ---------- wish 2: a child among the fields ---------- */
{
  const k = MAPS.fallow.npcs.find(n => n.id === 'fkid');
  if (k) { const t0 = k.talk; k.talk = () => fl('ch5') ? kidWish(t0) : t0(); }
}
async function kidWish(t0) {
  if (fl('wish2')) return say("I named my egg Squeak. Pia says it'll hatch soon! I sing to it every night.|...The windmill sings too. Squeak, squeak.");
  await say("Pia at the nursery finds eggs sometimes. She let me hold one once. It was warm!|I wish I had an egg of my very own to look after. I'd be SO careful with it.");
  const E = (S.eggs || []);
  if (!E.length) return say('...But eggs only come to big tamers, I guess.');
  if ((await ask('Give the child one of your eggs?', ['YES', 'NO'])) !== 0) return say("That's okay! I'll just keep wishing.");
  const v = E.length === 1 ? 0 : await scene(PickList, 'Give which egg?', E.map((e, i) => ({ t: `Egg ${i + 1}${e.from ? ' (' + e.from.slice(5) + ')' : ''}`, v: i })));
  if (v == null || v < 0) return say("That's okay! I'll just keep wishing.");
  E.splice(v, 1); Snd.jingle('item');
  await say("For me? FOR ME?! I'll keep it warm every single day! I'll sing to it! I'll...|...I have to go tell everyone. THANK YOU!");
  return wishGranted('wish2', 'the child');
}

/* ---------- wish 3: an old man in the dusk ---------- */
MAPS.duskhollow.npcs.push({ id: 'fenn', look: 'elder', x: 6, y: 9, dir: 'down', cond: () => fl('ch5'), talk: () => fennTalk() });
async function fennTalk() {
  if (fl('wish3')) return say("FENN: Hah! Let them laugh now. I've SEEN one. Up close!|Fifty years I waited. Worth every one.");
  await say("FENN: Fifty years ago I went down into Wyrmhollow, deeper than anyone. And I saw it. A DRAGON, glowing in the dark.|Nobody in this town believed me. Not one person. They called me Dragon Fenn, and not kindly.");
  await say("FENN: I'm too old for caves now. I only wish I could see one again. Just once, before my eyes give out.");
  const m = S.party.find(w => hasType(w.sp, 'dragon'));
  if (!m) return say("FENN: ...Bah. Listen to me. Go on, young one. Don't let an old man's stories slow you down.");
  await say(`FENN: Wait. What's that you've got there...? Is that... a ${SPECIES[m.sp].n}?`);
  Snd.cry && Snd.cry(m.sp);
  await say(`${mname(m)} glows softly in the dusk.|FENN: It's real. It's REAL! Ha! HA! Somebody fetch the mayor!`);
  await say('FENN: Thank you. You have no idea... Thank you.');
  return wishGranted('wish3', 'Fenn');
}

/* ---------- Aspyre ---------- */
async function talkAspyre() {
  World.p.moving = false;
  if (!fl('asp_met')) {
    setf('asp_met');
    await say('A great crane, folded from paper and lantern light, sleeps above the pool. Its body glows like a sky lantern.');
    await say('Its eyes open. You feel three warm wishes, a letter, an egg and a dragon, drift out of your heart and into its flame.');
    await say("Somewhere inside your head, a voice like a thousand whispered wishes says:|...YOU ASKED FOR NOTHING FOR YOURSELF. SO I WILL ASK INSTEAD: SHOW ME WHAT YOU WISH FOR.");
  }
  return legendFight('aspyre', 60, 'shrine', 'aspyre_caught', 'aspyre_gone', {
    meet: 'Aspyre spreads its paper wings over the pool. Every lantern in the vale flickers at once.',
    wait: 'Aspyre folds its wings and settles back over the pool. The little lanterns keep drifting in. It is in no hurry.',
    intro: 'Aspyre unfolded its wings!',
    caught: 'The lantern fills with tiny paper cranes, circling a single warm flame. The Keeper of Wishes has chosen you.',
    gone: "Aspyre's flame gutters... and the great crane unfolds into a thousand scraps of paper that drift away on the wind.|It's gone. Somehow, you know it will never return."
  });
}
