'use strict';
/* ================= THE LAST PAGE: the Field Journal's reward ================= */
// Fill every page of the Journal (a one-time legendary that has gone for good still counts) and a new page appears
// at the very back: a drawing of Ivy's lodge, with a fourth lantern glowing on the table where the three starter
// lanterns once sat. The lantern is really there. Open it and the mythical wildling inside comes out to battle, Lv 70.
// Knock it out and it goes back into the lantern to wait, so it can always be caught. Catching it puts a gold star
// on your Tamer Card and on the Journal.
// MYTH.id (declared in ui.js) is set by the file that adds the mythical species. Until then nothing here happens.
Object.assign(MYTH, {
  lv: 70, bg: 'hall', music: 'legend2',
  col: t => `hsl(${Math.floor(t * 90) % 360},85%,68%)`,
  look: 'A fourth lantern sits on the table. It glows every colour at once, one after another.',
  meet: null, intro: null, caught: null, wait: null
});
const mythReady = () => !!MYTH.id && !!SPECIES[MYTH.id] && jrFull() && !fl('myth_caught');

/* ---------- the moment the last page fills ---------- */
{
  const u0 = World.update.bind(World); let tk = 0;
  World.update = function (dt) {
    u0(dt);
    if ((tk += dt) < 1) return; tk = 0;
    if (!S || !MYTH.id || !SPECIES[MYTH.id] || fl('jr_full') || this.busy || topS() !== this) return;
    if (jrFull()) { setf('jr_full'); run(jrNotice); }
  };
}
async function jrNotice() {
  Snd.jingle('caught'); await wait(400);
  await say(`Every page of the Field Journal is filled in!|${jrMain().length} wildlings, from the first page to the last.`);
  await say("...Wait. Someone has turned to the very back. There's a new page there, one nobody wrote.|It's a drawing of Ivy's lodge in Hollowbrook.");
}

/* ---------- Ivy's lodge: the fourth lantern ---------- */
{
  const L = MAPS.lodge, d0 = L.draw, u0 = L.use['6,3'];
  L.draw = (c, cx, cy) => {
    if (d0) d0(c, cx, cy);
    if (!mythReady()) return;
    const X = 6 * 16 - cx, Y = 3 * 16 - cy, t = G.time, a = 0.25 + 0.15 * Math.sin(t * 3);
    c.fillStyle = `rgba(255,240,200,${a.toFixed(2)})`; c.beginPath(); c.arc(X + 8, Y + 6, 12 + Math.sin(t * 3) * 1.5, 0, 7); c.fill();
    lanternIcon(c, X + 4, Y + 1, MYTH.col(t));
    for (let i = 0; i < 4; i++) { const k = (t * 0.7 + i / 4) % 1, sx = X + 8 + Math.sin(i * 2.4 + t) * 7, sy = Y + 4 - k * 14;
      c.fillStyle = `rgba(255,255,230,${(1 - k).toFixed(2)})`; c.fillRect(Math.round(sx), Math.round(sy), 1, 1); }
  };
  L.use['6,3'] = () => mythReady() ? mythLantern() : u0();
}
async function mythLantern() {
  const s = SPECIES[MYTH.id], ivy = npc('ivy');
  await say(MYTH.look);
  if (!fl('myth_met')) {
    setf('myth_met');
    if (ivy) { faceTo(ivy, World.p); await emote(ivy, '!'); }
    await say("IVY: {P}... I didn't put that there. I've never seen it before in my life.|Every page of the Journal filled, and now a lantern that nobody lit. I think it's been waiting for you.");
  }
  if (await ask('Open the lantern?', ['YES', 'NO']) !== 0) return say('The lantern keeps glowing quietly.');
  await say(MYTH.meet || `The lantern's light spills out across the table... and something steps out of it!`);
  const res = await fight({ wild: mkMon(MYTH.id, MYTH.lv), bg: MYTH.bg, music: MYTH.music, intro: MYTH.intro || `${s.n} came out of the lantern!`, canLose: true });
  if (res === 'caught') {
    setf('myth_caught'); saveGame();
    await say(MYTH.caught || `${s.n} curls up in its new lantern as if it had always lived there.`);
    if (ivy) faceTo(ivy, World.p);
    await say(`IVY: The very last page of the Journal. ${s.n}... I'll write it in myself, if you don't mind.|There. Now it's complete. Truly complete.`);
    Snd.jingle('item'); await say('A gold star appeared on your Tamer Card!');
    return;
  }
  await say(MYTH.wait || `${s.n}'s light slips back inside the lantern. It's still glowing.|It will be waiting whenever you're ready to try again.`);
}

/* ---------- the drawing on the last page ---------- */
function drawLastPage(no) {
  const ink = '#7a5a3a', lt = '#c8a878', t = G.time;
  box(0, 0, W, 72, '#fff3da');
  const X = 8, Y = 6, w = 160, h = 60;
  // a sketch of the lodge, in ink on the page
  ctx.fillStyle = '#f6e8c8'; ctx.fillRect(X, Y, w, h);
  ctx.fillStyle = ink; ctx.fillRect(X, Y, w, 1); ctx.fillRect(X, Y + h - 1, w, 1); ctx.fillRect(X, Y, 1, h); ctx.fillRect(X + w - 1, Y, 1, h);
  ctx.fillStyle = lt; ctx.fillRect(X + 1, Y + 20, w - 2, 1);
  for (let i = 0; i < 9; i++) ctx.fillRect(X + 4 + i * 18, Y + 2, 1, 18);
  // shelves of books, a window, the hearth
  for (const sx of [X + 8, X + 120]) { ctx.fillStyle = ink; ctx.strokeStyle = ink; ctx.strokeRect(sx + 0.5, Y + 4.5, 32, 15); ctx.fillRect(sx, Y + 11, 33, 1);
    for (let i = 0; i < 7; i++) { ctx.fillRect(sx + 3 + i * 4, Y + 6, 1, 4); ctx.fillRect(sx + 3 + i * 4, Y + 13, 1, 5); } }
  ctx.strokeRect(X + 66.5, Y + 4.5, 26, 12); ctx.fillRect(X + 79, Y + 5, 1, 12); ctx.fillRect(X + 67, Y + 10, 26, 1);
  // the table
  ctx.strokeRect(X + 48.5, Y + 34.5, 62, 12); ctx.fillRect(X + 52, Y + 47, 1, 8); ctx.fillRect(X + 106, Y + 47, 1, 8);
  ctx.fillStyle = lt; ctx.fillRect(X + 50, Y + 37, 58, 1);
  // three faint rings where the starter lanterns sat
  for (const lx of [X + 58, X + 98]) { ctx.strokeStyle = lt; ctx.beginPath(); ctx.ellipse(lx, Y + 40, 5, 2, 0, 0, 7); ctx.stroke(); }
  // and the fourth lantern, the only thing on the page in colour
  const a = 0.3 + 0.2 * Math.sin(t * 3); ctx.fillStyle = `rgba(255,236,170,${a.toFixed(2)})`; ctx.beginPath(); ctx.arc(X + 80, Y + 32, 13, 0, 7); ctx.fill();
  lanternIcon(ctx, X + 76, Y + 26, MYTH.col(t));
  for (let i = 0; i < 5; i++) { const k = (t * 0.6 + i / 5) % 1; ctx.fillStyle = `rgba(255,220,120,${(1 - k).toFixed(2)})`; ctx.fillRect(Math.round(X + 80 + Math.sin(i * 2.1 + t) * 9), Math.round(Y + 26 - k * 18), 1, 1); }
  box(0, 72, W, 104);
  text('No.' + String(no).padStart(2, '0') + '  ?????', 8, 79, '#8a7a9a'); textR('NEW', 172, 79, '#c8901a');
  wrap("A page you never wrote: Ivy's lodge in Hollowbrook, where a fourth lantern is glowing on the table.", 20).slice(0, 6).forEach((l, i) => text(l, 8, 93 + i * 11, INK));
}

/* ---------- Ivy keeps an eye on the Journal ---------- */
{
  const t0 = talkIvy;
  talkIvy = async function () {
    if (!fl('fs_warden')) return t0();
    const n = jrFilled(), N = jrMain().length, left = N - n;
    await say(fl('myth_caught') ? "IVY: Every page, and the last page too. I still take the Journal out some nights just to look at it." :
      left === 0 ? "IVY: Every page of the Journal filled! I've been waiting my whole life to see that.|...Have you looked at the very back, {P}? There's something there I didn't write." :
      left <= 3 ? `IVY: ${n} of ${N} pages! Only ${left === 1 ? 'one' : left === 2 ? 'two' : 'three'} left. I can hardly sit still!` :
      n >= N * 0.75 ? `IVY: ${n} of ${N} pages filled. The Journal hasn't been this full since my old mentor's day.` :
      `IVY: ${n} of ${N} pages filled. There's a whole valley still waiting in those blank pages, Warden!`);
    await healAll(); await say('IVY: There, your team is all rested. Off you go!');
  };
}
