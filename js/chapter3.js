'use strict';
/* ================= CHAPTER 3: THE LONG NIGHT =================
   Deep Whisperwood → Duskhollow (Keeper Morrow, GHOST) → Dustway Canyon & Wyrmhollow Cave (rare DRAGONs)
   → Sandmere (Keeper Ocher, GROUND) → Veilmere Shrine, where the Gloam try to bind Veilux, a wildling that folds reality. */

/* ---------- music ---------- */
Object.assign(SONGS, {
  dusk: { bpm: 84, ch: [
    { v: 0.045, s: 'A5 . E5 . C6 . B5 . | A5 . E5 . G5 . F5 . | E5 . C5 . A4 . C5 . | D5 . . . E5 . . . | F5 . A5 . C6 . B5 . | A5 . G5 . E5 . C5 . | D5 . E5 . F5 . D5 . | E5 . . . . . - -' },
    { w: 'triangle', v: 0.15, s: 'A2 . E3 . A3 . E3 . | F2 . C3 . F3 . C3 . | C3 . G3 . C4 . G3 . | G2 . D3 . G3 . D3 . | F2 . C3 . F3 . C3 . | A2 . E3 . A3 . E3 . | D3 . A3 . F3 . A3 . | E2 . B2 . E3 . B2 .' },
    { w: 'sine', v: 0.035, s: '- - E6 - - - E6 - | - - C6 - - - C6 - | - - A5 - - - A5 - | - - B5 - - - B5 - | - - C6 - - - C6 - | - - E6 - - - E6 - | - - D6 - - - D6 - | - - B5 - - - G#5 -' }] },
  canyon: { bpm: 120, ch: [
    { v: 0.05, s: 'E5 . . G5 A5 . B5 . | D6 . B5 . A5 . G5 . | E5 . . D5 E5 . G5 . | A5 . . . . . - . | B5 . . A5 G5 . E5 . | D5 . E5 . G5 . A5 . | B5 . A5 . G5 . F#5 . | E5 . . . . . - .' },
    { w: 'triangle', v: 0.16, s: 'E2 . B2 . E2 . B2 . | G2 . D3 . G2 . D3 . | C2 . G2 . C2 . G2 . | A1 . E2 . A1 . E2 . | E2 . B2 . E2 . B2 . | D2 . A2 . D2 . A2 . | C2 . G2 . D2 . A2 . | E2 . B2 . E2 . . .' }] },
  cave: { bpm: 72, ch: [
    { w: 'triangle', v: 0.12, s: 'E4 . . . G4 . . . | F#4 . . . . . - - | E4 . . . B4 . . . | A4 . . . . . - - | C5 . . . B4 . . . | G4 . . . F#4 . . . | E4 . . . D#4 . . . | E4 . . . . . - -' },
    { w: 'triangle', v: 0.13, s: 'E2 . . . . . . . | D2 . . . . . . . | C2 . . . . . . . | B1 . . . . . . . | A1 . . . . . . . | C2 . . . . . . . | B1 . . . . . . . | E2 . . . . . . .' },
    { w: 'sine', v: 0.03, s: '- - - - - - B5 - | - - - - - - - - | - - E6 - - - - - | - - - - - - - - | - - - - G5 - - - | - - - - - - - - | - - - B5 - - - - | - - - - - - - -' }] },
  legend: { bpm: 184, ch: [
    { v: 0.05, s: 'B4 C5 B4 F5 . E5 D5 C5 | B4 . F#5 . B5 . A5 . | G5 F#5 E5 D5 E5 . B4 . | C5 . D5 . E5 . F#5 . | B5 . A5 . G5 . F#5 . | E5 . G5 . B5 . D6 . | C6 B5 A5 G5 F#5 E5 D5 C5 | B4 . . . F#5 . B5 .' },
    { w: 'triangle', v: 0.17, s: 'B1 B2 B1 B2 B1 B2 B1 B2 | G1 G2 G1 G2 G1 G2 G1 G2 | E1 E2 E1 E2 E1 E2 E1 E2 | F#1 F#2 F#1 F#2 F#1 F#2 F#1 F#2 | B1 B2 B1 B2 B1 B2 B1 B2 | C2 C3 C2 C3 C2 C3 C2 C3 | A1 A2 A1 A2 F#1 F#2 F#1 F#2 | B1 B2 B1 B2 F#1 F#2 F#1 F#2' }] },
  // the hometown theme, played backwards and slowed down
  dream: { bpm: 66, ch: SONGS.town.ch.map((c, i) => ({ w: i ? 'triangle' : 'sine', v: i ? 0.12 : 0.06, s: c.s.split(/\s+/).filter(t => t && t !== '|').reverse().join(' ') })) }
});

/* ---------- moves & items ---------- */
Object.assign(MV, {
  spook: { n: 'Spook', t: 'ghost', p: 40, a: 100, pp: 30 },
  haunt: { n: 'Haunt', t: 'ghost', p: 65, a: 100, pp: 15 },
  shadeburst: { n: 'Shade Burst', t: 'ghost', p: 90, a: 90, pp: 10 },
  soulsip: { n: 'Soul Sip', t: 'ghost', p: 50, a: 100, pp: 15, drain: 0.5 },
  wail: { n: 'Wail', t: 'ghost', p: 0, a: 100, pp: 20, foe: ['atk', -1] },
  worldfold: { n: 'Worldfold', t: 'ghost', p: 100, a: 90, pp: 5 },
  mirrorveil: { n: 'Mirror Veil', t: 'ghost', p: 0, pp: 15, me: ['def', 2] },
  mudshot: { n: 'Mud Shot', t: 'ground', p: 45, a: 95, pp: 20, foe: ['spd', -1] },
  sandtoss: { n: 'Sand Toss', t: 'ground', p: 0, a: 100, pp: 20, foe: ['def', -1] },
  tunnel: { n: 'Tunnel', t: 'ground', p: 70, a: 95, pp: 15 },
  groundswell: { n: 'Groundswell', t: 'ground', p: 95, a: 90, pp: 10 },
  scaleswipe: { n: 'Scale Swipe', t: 'dragon', p: 40, a: 100, pp: 25 },
  drakefang: { n: 'Drake Fang', t: 'dragon', p: 65, a: 95, pp: 15 },
  wyrmflame: { n: 'Wyrmflame', t: 'dragon', p: 90, a: 90, pp: 10 },
  starbreath: { n: 'Star Breath', t: 'dragon', p: 120, a: 85, pp: 5 },
  drakedance: { n: 'Drake Dance', t: 'dragon', p: 0, pp: 20, me: ['atk', 1] },
  holdback: { n: 'Hold Back', t: 'plain', p: 40, a: 100, pp: 40, spare: true }
});
Object.assign(IT, {
  dusklantern: { n: 'Dusk Lantern', price: 400, d: 'Its violet flame burns brightest in the dark. Works wonders on GHOST wildlings.', use: 'catch', bonus: 1.5, ghost: 4 }
});
ITEM_ORDER.splice(ITEM_ORDER.indexOf('starlantern') + 1, 0, 'dusklantern');

/* ---------- people ---------- */
Object.assign(LOOKS, {
  morrow: { h: '#e8e4f0', H: '#a8a0c0', c: '#4a3a6a', C: '#2e2448', p: '#2a2238', sk: 'g' },
  ocher: { h: '#c8783a', H: '#8a4a20', c: '#e0b060', C: '#b08838', p: '#6a4a2a', sk: 'c' },
  medium: { h: '#5a3a7a', H: '#3a2454', c: '#9a6ac0', C: '#6a4890', p: '#3a2a4a', sk: 'g' },
  explorer: { h: '#6a4a2a', H: '#4a301a', c: '#a8a060', C: '#7a7440', p: '#5a4a3a', sk: 'b' },
  ranger: { h: '#e8cf7a', H: '#b89a4a', c: '#c8683a', C: '#9a4a24', p: '#5a4a3a' },
  doppel: { h: '#2fa08f', H: '#1d6b66', c: '#3a6aef', C: '#2a45b5', p: '#7c3c4a', P: '#572a34', custom: true, keep: ['c', 'C', 'p', 'P'] }
});

/* ---------- new wildlings ---------- */
Object.assign(SPECIES, {
  mistpup: { n: 'Mistpup', t: 'ghost', b: [44, 54, 40, 66], cr: 170, xp: 58, evo: [30, 'wraithound'],
    learn: [[1, 'bump'], [1, 'tailwag'], [5, 'spook'], [10, 'dash'], [15, 'wail'], [20, 'haunt'], [26, 'soulsip']],
    d: 'A puppy made of evening mist. It follows travelers home, then vanishes the moment they turn around to pet it.',
    draw(p) {
      const B = '#cfc4ee', L = '#ece6ff', D = '#a28ed8', In = '#b48ad8';
      p.f(U(K(30, 36, 37, 31, 5, 4.5), E(40, 27, 5, 4.6), E(42, 21, 3.6, 3.4)), B); p.f(U(E(41, 25, 2.6, 2.4), E(43, 20.5, 1.8, 1.6)), L, { line: false });
      p.f(E(21, 14, 3.4, 7, 0.9), D);
      p.f(E(26, 33, 11, 8.5, -0.1), B);
      p.f(E(31, 41, 4, 2.4), L, { line: false }); p.f(E(37, 38.5, 3, 2), L, { line: false });
      p.f(K(17, 38, 16, 44, 2.6, 2.2), B); p.f(K(23, 39, 23, 45, 2.6, 2.2), B);
      p.f(E(16, 23, 10, 9), B);
      p.f(E(9, 27, 5, 3.8), L, { line: false });
      p.f(E(22, 21, 3.6, 7.5, 0.5), B); p.f(E(22.4, 22, 1.7, 5, 0.5), In, { flat: true, line: false });
      p.eye(12.5, 22, { w: 4.4, h: 5.4, iris: '#6a4ab0' });
      p.dot(4.5, 26, '#3a2a5a'); p.mouth(8, 30, 'open'); p.blush(16, 28, '#d8a8f0');
    } },
  wraithound: { n: 'Wraithound', t: 'ghost', t2: 'gust', b: [74, 96, 62, 108], cr: 60, xp: 158,
    learn: [[1, 'bump'], [1, 'spook'], [10, 'dash'], [15, 'wail'], [20, 'haunt'], [26, 'soulsip'], [30, 'aircut'], [32, 'howl'], [36, 'shadeburst'], [42, 'skydive']],
    d: 'It hides its face behind a mask of old bone and rides the night wind. Its hind legs blow away like smoke and its tail spins into a whirlwind, so it leaves no tracks, only a cold gust and a far-off howl.',
    draw(p) {
      // a smoke hound behind a cracked bone mask; torn ribbon ears stream back into a whirlwind tail
      const B = '#6d60a6', Bd = '#463b7a', Sm = '#8b80c4', Bn = '#f4efe2', Wd = '#5fd0c8', Gw = '#9afff2', Kk = '#150f20';
      const tw = [...Array(8)].map((_, i) => { const t = i / 7; return [37 + 6.5 * t + Math.sin(t * 6) * 1.2, 28.5 - 21.5 * t, 1.4 + 4.3 * t, 1.3 + 0.8 * t]; });
      p.f(U(...tw.map(([x, y, rx, ry]) => E(x, y, rx, ry + 1.6))), '#cfc8ee', { k: 2 });                  // the tornado tail
      for (const [x, y, rx] of tw.filter((_, i) => i % 2)) p.f(K(x - rx + 0.6, y + 0.8, x + rx - 0.6, y - 0.6, 0.6), Wd, { flat: true });
      p.f(chain([[29, 30], [31, 36], [29, 41], [32, 45]], 3, 0.4), Bd);                                 // no hind legs, only smoke
      p.f(chain([[34, 29], [37, 35], [36, 40], [39, 44]], 2.6, 0.4), Sm);
      p.f(K(16, 30, 15.5, 44, 2.1, 1.7), Bd); p.f(Pg([[12.5, 45.5], [15, 43.5], [18, 45.5]]), Bn);
      p.f(U(E(27, 25.5, 11.5, 7, -0.05), Pg([[18, 28], [22, 35], [25, 30], [28, 36], [31, 30], [35, 34], [37, 27]])), B);
      p.f(K(21.5, 30, 21.5, 44, 2.4, 2), B); p.f(Pg([[18.5, 45.5], [21.5, 43.2], [24.5, 45.5]]), Bn);
      // torn ribbon ears streaming far behind
      p.f(chain([[16, 13], [23, 8.5], [29, 8.5], [34, 6], [38.5, 6.5]], 2.4, 0.6), Bd, { k: 1.5 });
      p.f(chain([[17, 15], [24, 12.5], [30, 13.5], [35, 11.5], [38.5, 12.5]], 2, 0.5), B, { k: 1.5 });
      p.f(K(18, 22, 23, 26, 4.2, 4.4), B);                                                               // neck
      p.f(E(14, 19.5, 7.6, 6.6), B);
      // the skull mask over its face and muzzle
      p.f(U(Df(E(12, 20, 7.2, 6.4), E(19.5, 19.5, 3.6, 8)), K(8.5, 23.5, 2.6, 24.5, 3.4, 2.5)), Bn, { k: 2 });
      p.f(E(10.6, 19.3, 2.9, 2.5, -0.3), Kk, { flat: true }); p.dot(10.3, 19.4, Gw, 1); p.dot(10.3, 19.4, '#ffffff');
      p.f(Pg([[13.5, 15.5], [17, 17], [14.5, 18]]), '#c9c2b0', { flat: true, line: false });                // a crack in the mask
      p.dot(3.2, 23.5, Kk); p.mouth(5.5, 27, 'fang');
      p.f(chain([[19, 26], [26, 23.5], [33, 24.5], [38, 22]], 1, 0.5), Wd, { flat: true });
      for (const [x, y] of [[7, 41], [25, 46], [40, 46]]) { p.dot(x, y, Gw); p.dot(x + 1.2, y - 0.6, Wd); }
    } },
  dimwick: { n: 'Dimwick', t: 'ghost', t2: 'ember', b: [50, 58, 52, 50], cr: 160, xp: 60, evo: [31, 'shadewick'],
    learn: [[1, 'cinder'], [1, 'spook'], [6, 'glare'], [12, 'wail'], [18, 'soulsip'], [24, 'haunt'], [29, 'flamelash']],
    d: 'A lost candle flame that found a body. It nibbles the light from lanterns left out overnight, so keep yours close.',
    draw(p) {
      const Wx = '#efe4d4', Fl = '#b48af0', Br = '#c8964a';
      p.f(E(24, 43, 12, 3.2), Br);
      p.f(U(Rc(15, 21, 18, 22), E(24, 21, 9, 3)), Wx);
      p.f(E(16.5, 26, 2.2, 5), Wx); p.f(E(31.5, 28, 2.2, 6), Wx);
      p.f(K(24, 19.5, 24, 15, 0.8), '#3a2a30');
      p.f(U(E(24, 11, 6, 6.5), Pg([[18.4, 10], [24, -2], [29.6, 10]])), Fl, { k: 2 });
      p.f(E(24, 12, 3, 3.6), '#f4eeff', { flat: true, line: false });
      p.f(K(15, 31, 10, 34, 1.8, 1.4), Wx); p.f(K(33, 31, 37, 34, 1.8, 1.4), Wx);
      p.eye(19.5, 30, { w: 3.6, h: 4.4, iris: '#6a4ab0' }); p.eye(26.5, 30, { w: 3.6, h: 4.4, iris: '#6a4ab0' });
      p.mouth(23, 35.5, 'smile'); p.blush(16.5, 34, '#f0a0b8'); p.blush(29.5, 34, '#f0a0b8');
    } },
  shadewick: { n: 'Shadewick', t: 'ghost', t2: 'ember', b: [80, 98, 78, 74], cr: 60, xp: 160,
    learn: [[1, 'cinder'], [1, 'spook'], [12, 'wail'], [18, 'soulsip'], [24, 'haunt'], [29, 'flamelash'], [31, 'shadeburst'], [37, 'inferno']],
    d: 'Its three flames burn with stolen light. On moonless nights it wanders graveyards, guiding lost wildlings home.',
    draw(p) {
      const Wx = '#5f4f8f', Wl = '#7a6aaa', Fl = '#8af0e0', Fv = '#b48af0', Br = '#8a6a3a', Bl = '#c8964a';
      p.f(E(24, 44, 13, 3), Br);
      p.f(K(16, 31, 7, 26, 2.2, 1.6), Wx); p.f(K(32, 31, 41, 26, 2.2, 1.6), Wx);
      p.f(E(6.5, 24, 3.6, 1.6), Bl); p.f(E(41.5, 24, 3.6, 1.6), Bl);
      p.f(U(E(6.5, 19, 2.8, 3.2), Pg([[3.7, 19], [6.5, 11], [9.3, 19]])), Fl, { k: 1.5 });
      p.f(U(E(41.5, 19, 2.8, 3.2), Pg([[38.7, 19], [41.5, 11], [44.3, 19]])), Fl, { k: 1.5 });
      p.f(U(Pg([[15, 17], [33, 17], [36, 43], [12, 43]]), E(24, 17, 9, 3.5)), Wx, { k: 3 });
      p.f(U(E(14, 40, 3.5, 4), E(34, 40, 3.5, 4)), Wx);
      p.f(E(16.5, 24, 2.4, 6.5), Wl); p.f(E(31.5, 27, 2.4, 7.5), Wl); p.f(E(22, 39, 2, 4), Wl); p.f(E(24, 18.5, 6, 2), Wl, { line: false });
      p.f(K(24, 15, 24, 11, 0.9), '#2a1a30');
      p.f(U(E(24, 8, 7, 6.5), Pg([[17.2, 7], [21, -2], [24, 3], [27.5, -3], [30.8, 7]])), Fv, { k: 2 });
      p.f(E(24, 9, 3.4, 3.6), '#f4eeff', { flat: true, line: false });
      for (const x of [20, 28.5]) { p.f(E(x, 28.5, 2.3, 2.6), '#ffd27a', { flat: true }); p.f(E(x - 0.6, 27.6, 0.9, 1), '#fff8e0', { flat: true, line: false }); }
      p.f(K(17, 24.5, 22.5, 26, 0.7), '#2a1a40', { flat: true, line: false }); p.f(K(31.5, 24.5, 26, 26, 0.7), '#2a1a40', { flat: true, line: false });
      p.mouth(24, 34, 'grr');
    } },
  snoutle: { n: 'Snoutle', t: 'ground', b: [56, 62, 50, 40], cr: 170, xp: 60, evo: [31, 'excavole'],
    learn: [[1, 'swipe'], [1, 'sandtoss'], [6, 'mudshot'], [12, 'dustkick'], [18, 'brace'], [24, 'tunnel'], [29, 'rockslam']],
    d: 'Its star-shaped nose can smell a buried berry from across a field. It sneezes whenever it digs up something shiny.',
    draw(p) {
      const B = '#a8784a', Bl = '#ecd0a0', Sn = '#ff9aa8', Cl = '#f4ead8';
      p.f(E(36, 42, 5, 2.6), B);
      p.f(E(26, 32, 14, 11, -0.05), B, { k: 3 });
      p.f(E(21, 37, 9, 6), Bl, { line: false });
      p.f(Pg([[22, 23], [24, 16], [26.5, 21.5], [29.5, 17], [30, 23]]), B);
      p.f(E(10, 30, 4.5, 3.4), Sn);
      p.f(U(E(5.5, 28.5, 2.2, 2.2), E(6, 32.5, 2, 1.8), E(9, 26, 1.8, 2)), Sn);
      p.f(E(13, 41, 6, 3.4, -0.2), Cl);
      p.f(K(8.5, 42, 6.5, 45.5, 1.2), Cl); p.f(K(11.5, 43, 10.5, 46, 1.2), Cl); p.f(K(14.5, 43, 14.5, 46, 1.2), Cl);
      p.eye(16.5, 25.5, { w: 3, h: 3.4 });
      p.dot(7.5, 30, '#c85a6a'); p.mouth(12, 35, 'smile'); p.blush(19.5, 30.5);
    } },
  excavole: { n: 'Excavole', t: 'ground', b: [86, 102, 80, 58], cr: 60, xp: 160,
    learn: [[1, 'swipe'], [1, 'sandtoss'], [6, 'mudshot'], [12, 'dustkick'], [18, 'brace'], [24, 'tunnel'], [29, 'rockslam'], [31, 'groundswell'], [37, 'quake']],
    d: 'It digs tunnels so long that whole towns use them as roads. Its shovel claws can scoop through solid stone.',
    draw(p) {
      const B = '#7a5a3a', Bl = '#c8a070', Pl = '#d8c090', Sn = '#ff8a9a', Cl = '#e8e0d0';
      p.f(E(39, 42, 6, 3), B);
      p.f(Pg([[22, 18], [26, 9], [31, 15], [36, 8], [40, 16], [45, 14], [45, 26], [30, 24]]), Pl, { k: 2 });
      p.f(E(31, 30, 15, 12, -0.1), B, { k: 3 });
      p.f(E(27, 36, 9, 6.5), Bl, { line: false });
      p.f(E(14, 28, 9.5, 8.5), B);
      p.f(Pg([[8, 22], [11, 15], [15, 19], [19, 13], [22, 20], [21, 25], [10, 25]]), Pl, { k: 1.8 });
      p.f(E(5.5, 31, 4.5, 3.6), Sn); p.f(U(E(2, 29, 2, 2.2), E(2.2, 33, 1.8, 1.8), E(5, 27.5, 1.8, 1.8)), Sn);
      p.f(Pg([[9, 37], [20, 35], [24, 41], [20, 47], [5, 47]]), Cl, { k: 2 });
      p.f(K(8, 47, 12, 41, 0.6), '#a89c88', { flat: true, line: false }); p.f(K(14, 47, 16, 40, 0.6), '#a89c88', { flat: true, line: false });
      p.eye(12.5, 26.5, { w: 3.4, h: 3.8, iris: '#5a3a24', look: 'angry' });
      p.dot(3.5, 31, '#b04a5a'); p.mouth(9, 34.5, 'fang');
    } },
  sandillo: { n: 'Sandillo', t: 'ground', b: [50, 56, 80, 34], cr: 170, xp: 58, evo: [30, 'armadune'],
    learn: [[1, 'bump'], [1, 'shellup'], [6, 'sandtoss'], [11, 'mudshot'], [17, 'rocktoss'], [23, 'tunnel'], [28, 'stoneskin']],
    d: 'It rolls into a ball and lets desert winds carry it for miles. Travelers sometimes mistake it for a tumbleweed.',
    draw(p) {
      const Sh = '#d8b070', Bd = '#a8803e', Sk = '#f0d8b0', Ear = '#f0a0a0';
      p.f(K(38, 36, 46, 41, 2.4, 1), Sk);
      p.f(K(33, 39, 34, 45, 2.2, 2), Sk); p.f(K(24, 40, 24, 45, 2.2, 2), Sk);
      p.f(Df(E(28, 31, 13, 11), Rc(0, 40, 48, 8)), Sh, { k: 3 });
      p.f((x, y) => E(28, 31, 13, 11)(x, y) && y < 40 && y > 21 && [22, 28, 34].some(c => Math.abs(x - c) < 0.8), Bd, { flat: true, line: false });
      p.f(E(14, 34, 7, 6), Sk);
      p.f(E(8, 37, 4.5, 2.8, 0.2), Sk);
      p.f(E(15, 25, 2.6, 5.5, -0.3), Sk); p.f(E(15, 26, 1.2, 3.6, -0.3), Ear, { flat: true, line: false });
      p.f(K(14, 40, 13, 45, 2, 1.8), Sk);
      p.eye(11, 33, { w: 3.6, h: 4, iris: '#5a3a24' });
      p.dot(4, 37.5, '#5a3a24'); p.mouth(8, 40.5, 'smile'); p.blush(15.5, 37);
    } },
  armadune: { n: 'Armadune', t: 'ground', t2: 'iron', b: [80, 88, 118, 48], cr: 60, xp: 158,
    learn: [[1, 'bump'], [1, 'shellup'], [6, 'sandtoss'], [11, 'mudshot'], [17, 'rocktoss'], [23, 'tunnel'], [28, 'stoneskin'], [30, 'groundswell'], [32, 'ironbash'], [36, 'rockslam']],
    d: 'It eats iron sand until its shell hardens into riveted plates. When it curls up and rolls, it leaves canyons in its wake.',
    draw(p) {
      const Sh = '#c88a4a', Sp = '#66707e', Sk = '#e8c89a', St = '#c9d1da', Ir = '#8d97a4', Rv = '#f2f5f8';
      p.f(K(40, 34, 47, 42, 3, 1.4), Sh);
      p.f(E(46.2, 41.6, 2.4, 2.2), Ir);                                   // an iron cap on the tail
      p.f(K(36, 38, 38, 46, 3, 2.6), Sk); p.f(K(26, 40, 26, 46, 3, 2.6), Sk);
      p.f(Rc(34.6, 45, 5, 1.8), St, { k: 1 }); p.f(Rc(23.6, 45, 5, 1.8), St, { k: 1 }); // steel claws
      p.f(Pg([[16, 20], [18, 10], [22, 17], [26, 7], [30, 15], [35, 8], [37, 17], [42, 13], [42, 24]]), Sp, { k: 2 }); // iron spikes
      p.f(Df(E(29, 29, 16, 13), Rc(0, 41, 48, 8)), Sh, { k: 3 });
      // riveted steel bands over the dune ridges
      const band = c => (x, y) => E(29, 29, 16, 13)(x, y) && y < 38 && y > 17.5 && Math.abs(x - c - (y - 29) * 0.12) < 1.25;
      for (const c of [21, 28, 35]) p.f(band(c), St, { k: 1 });
      // a steel rim along the bottom of the shell
      p.f((x, y) => E(29, 29, 16, 13)(x, y) && y >= 37.6 && y < 41, Ir, { k: 1.2 });
      for (const x of [16.5, 21.5, 26.5, 31.5, 36.5, 41.5]) p.dot(x, 39.2, Rv);
      for (const c of [21, 28, 35]) for (const y of [23, 31]) p.dot(c + (y - 29) * 0.12, y, Rv);
      p.f(E(12, 33, 8, 6.5), Sk);
      p.f(E(5, 36, 5, 3.2, 0.2), Sk);
      p.f(Pg([[2.5, 33.5], [5.5, 25], [8.5, 33.5]]), '#d8e0e8');          // a polished steel horn
      p.f(E(15, 25.5, 2.4, 4.5, -0.4), Sh);
      p.f(K(12, 39, 11, 46, 3, 2.6), Sk); p.f(Rc(8.6, 45, 5, 1.8), St, { k: 1 });
      p.eye(11, 31, { w: 3.6, h: 3.8, iris: '#5a3a24', look: 'angry' });
      p.dot(1.5, 36.5, '#5a3a24'); p.mouth(6.5, 40, 'flat');
    } },
  scalet: { n: 'Scalet', t: 'dragon', b: [52, 72, 50, 54], cr: 25, xp: 70, evo: [32, 'glintwyrm'],
    learn: [[1, 'scaleswipe'], [1, 'glare'], [8, 'cinder'], [14, 'drakefang'], [20, 'dash'], [26, 'drakedance'], [30, 'wyrmflame']],
    d: 'A dragon whelp found only in the deepest chamber of Wyrmhollow Cave. It sleeps curled around glowing crystals to stay warm.',
    draw(p) {
      const B = '#4a56d6', Bl = '#ffd27a', Wg = '#8af0e0', Hn = '#f4f0ff', Cr = '#ffe27a';
      p.f(K(31, 39, 43, 34, 3.6, 1.4), B); p.f(Pg([[41, 30.5], [47, 33], [42, 38]]), Cr);
      p.f(Pg([[27, 27], [34, 13], [38, 21], [44, 16], [42, 30], [33, 32]]), Wg, { k: 2 });
      p.f(K(32, 37, 33, 44, 2.6, 2.2), B);
      p.f(E(26, 34, 10, 8.5), B);
      p.f(E(22, 37.5, 6, 5.5), Bl, { line: false });
      p.f(K(19, 38, 18, 44, 2.6, 2.2), B); p.f(K(25.5, 40, 25.5, 45, 2.4, 2), B);
      p.f(K(21, 15, 26, 8, 1.6, 0.7), Hn);
      p.f(E(15, 22, 9, 8), B);
      p.f(E(7, 26, 5, 3.6), B);
      p.f(K(16, 15, 19, 7.5, 1.6, 0.7), Hn);
      p.f(E(9, 28.5, 3.6, 1.4), Bl, { line: false });
      p.eye(13, 21, { w: 4.4, h: 5.2, iris: '#e8a020' });
      p.dot(3.5, 25, '#1d1626'); p.mouth(7, 29.5, 'smile'); p.blush(17, 27, '#8a9af0');
      p.dot(25, 31, Cr); p.dot(29, 33, Cr);
    } },
  glintwyrm: { n: 'Glintwyrm', t: 'dragon', b: [72, 98, 80, 72], cr: 15, xp: 165, evo: [44, 'lumidrake'],
    learn: [[1, 'scaleswipe'], [1, 'glare'], [14, 'drakefang'], [20, 'dash'], [26, 'drakedance'], [32, 'wyrmflame'], [38, 'quake']],
    d: 'Crystals grow along its back as it ages. It coils around cave pools and hums, and the crystals answer with light.',
    draw(p) {
      const B = '#3f4ac0', Bl = '#ffd27a', Cy = '#8af0e0', Hn = '#f4f0ff';
      for (const [x, y, a] of [[30, 34, 0.1], [36, 33, 0.35], [42, 34, 0.7], [24, 16, -0.6], [26, 22, 1.2]]) p.f(Pg([[x - 2.2 * Math.cos(a), y - 2.2 * Math.sin(a)], [x + Math.sin(a) * 8, y - Math.cos(a) * 8], [x + 2.2 * Math.cos(a), y + 2.2 * Math.sin(a)]]), Cy, { k: 1.5 });
      p.f(K(46, 39, 35, 41, 1.4, 4), B);
      p.f(K(35, 41, 22, 40, 4, 5), B);
      p.f(K(22, 40, 15, 32, 5, 5), B);
      p.f(K(15, 32, 21, 25, 5, 4.4), B);
      p.f(K(21, 25, 19, 17, 4.4, 3.8), B);
      p.f(U(K(34, 43.5, 22, 43, 1.4, 1.8), K(20, 42, 14, 35, 1.8, 1.8)), Bl, { line: false });
      p.f(K(14, 37, 10, 43, 1.8, 1.5), B);
      p.f(E(13, 13, 7.5, 6), B); p.f(E(6, 16, 5, 3.2), B);
      p.f(K(15, 8, 21, 2, 1.4, 0.6), Hn);
      p.f(E(7, 18, 3.4, 1.2), Bl, { line: false });
      p.eye(11, 12, { w: 3.6, h: 4, iris: '#e8a020', look: 'angry' });
      p.dot(2.5, 15, '#1d1626'); p.mouth(6, 18.5, 'fang');
    } },
  lumidrake: { n: 'Lumidrake', t: 'dragon', t2: 'gust', b: [100, 134, 100, 98], cr: 5, xp: 270,
    learn: [[1, 'scaleswipe'], [1, 'drakefang'], [26, 'drakedance'], [32, 'wyrmflame'], [38, 'skydive'], [44, 'starbreath'], [48, 'nova']],
    d: 'Ancient songs say the first lantern was lit from its breath. A single beat of its great wings raises a gale that roars across the mountains for days.',
    draw(p) {
      const B = '#3a46b8', Bd = '#262e86', Wm = '#6ad8d0', Bl = '#ffd27a', Hn = '#f4f0ff', Cr = '#fff4c0';
      p.f(Pg([[27, 22], [34, 3], [39, 8], [46, 1], [47, 15], [42, 22]]), Bd, { k: 2 });
      p.f(K(36, 38, 46, 32, 4, 1.4), B); p.f(Pg([[44, 27], [48, 30], [45.5, 35]]), Cr);
      p.f(K(34, 38, 37, 46, 3.6, 3), B);
      p.f(E(28, 32, 12, 9, -0.2), B, { k: 3 });
      p.f(E(23, 35, 7, 6.5, -0.2), Bl, { line: false });
      p.f(Pg([[23, 27], [29, 7], [35, 13], [41, 5], [44, 18], [38, 28], [30, 30]]), B, { k: 2.5 });
      p.f(Pg([[28, 25], [31, 12], [35, 16.5], [40, 11], [41.5, 19], [36, 26]]), Wm, { flat: true, line: false });
      p.dot(33, 18, '#ffffff'); p.dot(38, 15, '#ffffff'); p.dot(36, 22, Cr);
      p.f(K(20, 36, 18, 46, 3.4, 2.8), B); p.f(K(26, 39, 27, 46, 3, 2.6), B);
      p.f(K(22, 28, 14, 18, 4.6, 4), B);
      p.f(E(14, 25, 2.6, 6, -0.6), Bl, { line: false });
      p.f(E(11, 15, 7.5, 6, -0.1), B);
      p.f(E(4.5, 18, 5, 3.4), B);
      p.f(K(14, 10, 22, 3, 1.6, 0.6), Hn); p.f(K(10, 10, 11, 3, 1.4, 0.5), Cr);
      p.eye(9, 14, { w: 3.6, h: 4, iris: '#e8a020', look: 'angry' });
      p.dot(1, 17, '#1d1626'); p.mouth(5, 20.5, 'fang');
      p.dot(30, 31, Cr); p.dot(34, 29, Cr); p.dot(32, 35, Cr);
    } },
  veilux: { n: 'Veilux', t: 'astral', t2: 'ghost', b: [100, 105, 100, 105], cr: 10, xp: 300,
    learn: [[1, 'spook'], [1, 'haunt'], [30, 'soulsip'], [34, 'mirrorveil'], [36, 'comettail'], [38, 'shadeburst'], [40, 'worldfold']],
    d: 'It folds the world like paper and hides inside the crease. Those who meet it are never quite sure they ever woke up.',
    draw(p) {
      const V = '#2e2266', Vi = '#5a3fa8', Vo = '#07040f', Mk = '#e6e2f2', Sh = '#c8f0ff', Gl = '#ddd0ff', St = '#ffe8a0', Ey = '#8af0e0', Bn = '#ecebf0';
      const ln = (pts, c) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [c2, d] = pts[i + 1]; for (let t = 0; t <= 1.001; t += 0.06) { const [X, Y] = p.P(a + (c2 - a) * t, b + (d - b) * t); p.set(X, Y, c); } } };
      // a shattered halo: shards of mirror glass hanging at odd angles
      [[-1.3, 12.5, 5, 0.5, 1.5], [-0.85, 13, 8, -0.3, 1.9], [-0.4, 12, 6, 0.45, 1.6], [0.12, 13, 6, -0.35, 1.7], [1.0, 12.5, 6, 0.35, 1.6], [1.38, 13, 5, -0.25, 1.5]].forEach(([a, r, L, tw, w], i) => {
        const dx = Math.sin(a), dy = -Math.cos(a), nx = Math.cos(a), ny = Math.sin(a);
        const bx = 24 + dx * r, by = 19 + dy * r, ta = a + tw, tx = bx + Math.sin(ta) * L, ty = by - Math.cos(ta) * L;
        p.f(Pg([[bx - nx * w, by - ny * w], [tx, ty], [bx + nx * w, by + ny * w], [bx - dx * 1.6, by - dy * 1.6]]), i % 2 ? Sh : Gl, { k: 1 });
      });
      for (const [x, y] of [[16.5, 2.5], [41, 8], [8.5, 13]]) p.f(Pg([[x, y - 1.6], [x + 1.3, y], [x, y + 1.6], [x - 1.3, y]]), Sh, { k: 1 });
      // the starry veil
      p.f(K(10, 30, 2, 40, 2, 0.8), Vi); p.f(K(38, 30, 46, 42, 2, 0.8), Vi);
      p.f(Pg([[16, 11], [32, 11], [37, 22], [42, 40], [37, 37], [34, 46], [29, 40], [24, 47], [19, 40], [14, 46], [11, 37], [6, 40], [11, 22]]), V, { k: 2.5 });
      p.f(Pg([[20, 26], [28, 26], [33, 40], [29, 37], [24, 43], [19, 37], [15, 40]]), Vi, { flat: true, line: false });
      for (const [x, y] of [[14, 32], [31, 30], [24, 38], [35, 40], [17, 41], [27, 33]]) p.dot(x, y, St);
      // long skeletal arms hanging at its sides, ending in hooked claws
      p.f(U(K(13.5, 20, 10.5, 29, 2.4, 2.2), Pg([[8, 27.5], [13.2, 27.5], [12.4, 32], [10.8, 30.5], [9.4, 32.5]])), '#3f2f80', { k: 1.5 });
      p.f(U(K(34.5, 20, 37.5, 29, 2.4, 2.2), Pg([[34.8, 27.5], [40, 27.5], [38.6, 32.5], [37.2, 30.5], [35.6, 32]])), '#3f2f80', { k: 1.5 });
      const bone = (pts, r) => { for (let i = 0; i < pts.length - 1; i++) p.f(K(...pts[i], ...pts[i + 1], r, r * 0.8), Bn, { flat: true, line: false }); };
      for (const sx of [1, -1]) {
        const X = x => 24 + (x - 24) * sx;
        bone([[X(10.6), 31], [X(9.2), 39]], 0.85);
        p.f(E(X(9), 39.8, 1.5, 1.2), Bn, { flat: true, line: false });
        bone([[X(8), 40.2], [X(5.8), 44], [X(6.4), 46.2]], 0.6); bone([[X(9), 40.6], [X(8.4), 45.4], [X(9.3), 47.3]], 0.6); bone([[X(10.2), 40.2], [X(11.4), 44.2], [X(11.2), 46]], 0.6);
      }
      // hood with a drooping peak, and a shadowed opening
      p.f(U(E(24, 16, 10, 8.5), Pg([[17, 11], [25, 8], [31, 5.5], [37, 4], [35, 7.5], [32, 12]])), V);
      p.f(E(24, 20.5, 7.7, 8.2), Vo, { flat: true });
      // cracked mirror mask with hollow eyes and a stitched grin
      p.f(U(E(24, 20.5, 6.5, 7), Pg([[18.5, 23], [29.5, 23], [24, 29.5]])), Mk, { k: 2 });
      p.f(E(20.9, 19.6, 2.1, 2.8, 0.4), Vo, { flat: true, line: false }); p.f(E(27.3, 20, 1.8, 2.3, -0.4), Vo, { flat: true, line: false });
      p.dot(21.1, 20.4, Ey); p.dot(27.2, 20.8, Ey);
      ln([[26.8, 13.8], [25.6, 15.6], [27, 16.8], [26.6, 18]], Vo);
      ln([[19.2, 23.4], [20.6, 24.6], [22.5, 25.1], [25.5, 25.1], [27.4, 24.6], [28.8, 23.4]], Vo);
      for (const x of [21, 23, 25, 27]) ln([[x, 24.2], [x, 26.1]], Vo);
    } }
});
DEX.push('mistpup', 'wraithound', 'dimwick', 'shadewick', 'snoutle', 'excavole', 'sandillo', 'armadune', 'scalet', 'glintwyrm', 'lumidrake', 'veilux');

/* ---------- town bookkeeping & the Lantern Coach ---------- */
const TOWNS = [
  { id: 'hollow', n: 'Hollowbrook', at: ['hollow', 5, 8], ok: () => true },
  { id: 'fernwick', n: 'Fernwick', at: ['fernwick', 5, 7], ok: () => true },
  { id: 'rillmouth', n: 'Rillmouth', at: ['rillmouth', 4, 7], ok: () => fl('g_quarry') },
  { id: 'coppervale', n: 'Coppervale', at: ['coppervale', 5, 14], ok: () => fl('cv_intro') },
  { id: 'galeholm', n: 'Galeholm', at: ['galeholm', 5, 14], ok: () => fl('rival4') || fl('soren') },
  { id: 'duskhollow', n: 'Duskhollow', at: ['duskhollow', 5, 15], ok: () => fl('v_duskhollow') },
  { id: 'sandmere', n: 'Sandmere', at: ['sandmere', 5, 15], ok: () => fl('v_sandmere') }];
{
  const load0 = World.load;
  World.load = function (id, x, y, dir, seamless) { load0.call(this, id, x, y, dir, seamless); if (TOWNS.some(t => t.id === id)) setf('v_' + id); };
}
innHeal = async function () {
  const inn = World.map.name || 'Hearth Inn', coach = fl('ch2');
  if (fl('bram') && !S.bag.sharecharm) {
    await say("KEEPER: Oh! You're {P}, aren't you? A parcel came for you from Warden Ivy in Hollowbrook.");
    S.share = true; await give('sharecharm');
    await say("It's a Share Charm!|While it's ON, resting wildlings earn half the XP.|You can switch it ON or OFF from your bag.");
  }
  const r = await ask(`KEEPER: Welcome to the ${inn}! ${coach ? 'Rest by the fire, or ride the Lantern Coach?' : 'Shall your wildlings rest by the fire?'}`, coach ? ['REST', 'TRAVEL', 'NO'] : ['YES', 'NO']);
  if (coach && r === 1) {
    const here = World.map.exit && World.map.exit.to, list = TOWNS.filter(t => t.ok() && t.id !== here);
    const v = await scene(PickList, 'LANTERN COACH', list.map(t => ({ t: t.n, v: t.id })));
    const t = TOWNS.find(t => t.id === v); if (!t) return say("KEEPER: Come back anytime!");
    await say(`KEEPER: One ticket to ${t.n}! The coach lanterns will light the way.`);
    Snd.sfx('door'); return warp(t.at[0], t.at[1], t.at[2], 'down');
  }
  if (r !== 0) return say("KEEPER: Come back anytime!");
  await fade(1, 250); await healAll(true); await fade(0, 250);
  S.heal = { map: World.mid, x: 4, y: 4, dir: 'up' };
  await say("KEEPER: There you go! Your wildlings are well rested. Safe travels!");
};

/* ---------- Whisperwood: the withered vines ---------- */
{
  const M = MAPS.whisper, r = M.rows[11];
  M.rows[11] = r.slice(0, 24) + 'vv';
  M.pass = (x, y) => M.rows[y][x] === 'v' && fl('ch2');
  M.warps.push({ x: 25, y: 11, to: 'deepwood', tx: 1, ty: 12, dir: 'right' });
  M.use = Object.assign(M.use || {}, { '22,11': () => say(fl('ch2') ? 'DEEP WHISPERWOOD|The glowing vines have withered away. A dark trail winds east, toward Duskhollow.' : 'DEEP WHISPERWOOD|The trail ahead is swallowed by thick, glowing vines. Not even lantern light gets through.') });
  MAPS.whisper.npcs.push({ id: 'wwelder', look: 'elder', x: 22, y: 10, dir: 'right', cond: () => fl('ch2') && !fl('morrow'), talk: async () => say("Those vines grew here for a hundred years. Last night they just... crumbled.|The trail beyond is pitch dark. Keep your lantern lit, and stay close to the glowing mushrooms.") });
}

/* ---------- the maps ---------- */
const dkCoal = 'Gloam Snuffer';
Object.assign(MAPS, {
  deepwood: {
    name: 'Deep Whisperwood', music: 'cave', border: 'T', ground: 'm', bg: 'dusk', rate: 0.12, dark: 0.9,
    enc: [['mistpup', 26, 25, 28], ['dimwick', 26, 25, 28], ['glimmoth', 16, 26, 28], ['coalbug', 14, 26, 28], ['stormoth', 6, 27, 29], ['wraithound', 2, 30, 30]],
    rows: paint(24, 24, '.', [
      ['T', 0, 0, 24, 1], ['T', 0, 23, 24, 1], ['T', 0, 0, 1, 24], ['T', 23, 0, 1, 24],
      ['T', 1, 1, 6, 3], ['T', 9, 1, 7, 2], ['T', 1, 4, 2, 5], ['T', 5, 6, 6, 2], ['T', 13, 4, 2, 5], ['T', 20, 1, 3, 6], ['T', 9, 9, 4, 2],
      ['T', 1, 14, 3, 2], ['T', 6, 14, 2, 4], ['T', 11, 16, 2, 5], ['T', 17, 12, 2, 4], ['T', 20, 9, 3, 4], ['T', 1, 20, 4, 3], ['T', 15, 20, 4, 3], ['T', 21, 17, 2, 6],
      ['"', 7, 1, 2, 4], ['"', 3, 4, 5, 2], ['"', 9, 3, 4, 3], ['"', 15, 9, 4, 3], ['"', 1, 9, 4, 3], ['"', 8, 17, 3, 4], ['"', 13, 13, 3, 3], ['"', 19, 13, 2, 4], ['"', 5, 19, 3, 3],
      ['=', 0, 12, 6, 1], ['=', 5, 8, 1, 5], ['=', 5, 8, 7, 1], ['=', 11, 4, 1, 5], ['=', 11, 4, 6, 1], ['=', 16, 0, 2, 5],
      ['=', 5, 12, 1, 6], ['=', 5, 17, 3, 1], ['g', 1, 17], ['g', 3, 17], ['g', 2, 18], ['g', 4, 18], ['g', 1, 19],
      ['~', 13, 17, 4, 2], ['~', 14, 19, 2, 1],
      ['u', 3, 7], ['u', 8, 2], ['u', 12, 6], ['u', 19, 3], ['u', 8, 12], ['u', 16, 8], ['u', 21, 14], ['u', 4, 16], ['u', 10, 21], ['u', 18, 19], ['u', 13, 11],
      ['o', 19, 7], ['o', 2, 13], ['S', 6, 11]]),
    warps: [{ x: 0, y: 12, to: 'whisper', tx: 24, ty: 11, dir: 'left' }, { x: 16, y: 0, to: 'duskhollow', tx: 11, ty: 18, dir: 'up' }, { x: 17, y: 0, to: 'duskhollow', tx: 12, ty: 18, dir: 'up' }],
    signs: { '6,11': 'DEEP WHISPERWOOD|North: Duskhollow|Stay near the glowing mushrooms.' },
    items: [{ x: 7, y: 5, item: 'starlantern', n: 2, flag: 'i_dw1' }, { x: 2, y: 16, item: 'leaf', n: 1, flag: 'i_dw2' }, { x: 22, y: 7, item: 'grandtonic', n: 1, flag: 'i_dw3' }, { x: 9, y: 22, item: 'spring', n: 1, flag: 'i_dw4' }],
    enter: async () => { if (fl('dw_in')) return; setf('dw_in'); await say('The air is cold and perfectly still. Your lantern is the only light for miles...|Somewhere in the dark, something giggles.'); },
    npcs: [
      { id: 'ines', look: 'medium', x: 8, y: 9, dir: 'down', tamer: { name: 'Medium Ines', team: [['dimwick', 26], ['mistpup', 27]], sight: 3, flag: 't_ines', intro: "INES: The spirits told me a tamer was coming. They didn't say you'd be so... short.", lose: "INES: The spirits are laughing at me now.", after: "INES: GHOST wildlings shrug off PLAIN moves. Try GHOST or EMBER instead." } },
      { id: 'rolf', look: 'hiker', x: 13, y: 9, dir: 'right', tamer: { name: 'Hiker Rolf', team: [['granitusk', 27], ['mistpup', 27]], sight: 3, flag: 't_rolf', intro: "ROLF: AAH! Oh. A person. Thank goodness. Let's battle so I stop shaking!", lose: "ROLF: Okay, now I'm shaking for a different reason.", after: "ROLF: I've been lost in here for two days. The mushrooms keep moving. I swear they do." } },
      { id: 'dwg', look: 'grunt', x: 18, y: 4, dir: 'left', cond: () => !fl('t_dwg'), tamer: { name: dkCoal, team: [['dimwick', 27], ['coalbug', 28]], sight: 4, flag: 't_dwg', music: 'gloam', reward: 900, intro: "GRUNT: Hey! Nobody follows the Gloam into the dark!", lose: "GRUNT: How do you even SEE in here?", then: async () => { await say("GRUNT: Whatever. Vesper already has what she needs. Soon there won't be a lantern left burning!"); await vanish('dwg'); } } },
      { id: 'wisp', look: 'medium', x: 4, y: 17, dir: 'left', talk: async () => say("These are wisp stones. Folks once carved lanterns on them so lost spirits could find their way home.|Some say a mirror-faced wildling watches over the far shrine at Veilmere. The Veilux.") }]
  },
  duskhollow: {
    name: 'Duskhollow', music: 'dusk', border: 'T', ground: 'm', bg: 'dusk', dark: 0.55, darkCol: '#1a0e30',
    rows: paint(24, 20, '.', [
      ['T', 0, 0, 2, 20], ['T', 22, 0, 2, 20], ['T', 0, 0, 24, 1], ['T', 0, 19, 24, 1],
      ['=', 11, 1, 2, 19], ['=', 3, 8, 18, 1], ['=', 3, 15, 21, 1],
      ['l', 10, 9], ['l', 13, 9], ['l', 10, 16], ['l', 13, 16], ['l', 2, 8], ['l', 21, 8], ['l', 10, 2], ['l', 13, 2],
      ['g', 15, 17], ['g', 17, 17], ['g', 19, 17], ['g', 16, 18], ['g', 18, 18], ['g', 20, 18], ['u', 21, 17], ['u', 14, 18],
      ['#', 3, 17, 6, 1], ['u', 9, 17], ['u', 2, 17], [',', 7, 10], [',', 16, 10], [',', 19, 1], ['o', 9, 18], ['S', 13, 14],
      ['^', 23, 0, 1, 15], ['^', 23, 16, 1, 4]], [
      { x: 3, y: 2, w: 8, h: 6 }, { x: 14, y: 3, w: 6, h: 5 }, { x: 3, y: 10, w: 6, h: 5 }, { x: 14, y: 10, w: 5, h: 5 }]),
    buildings: [
      { x: 3, y: 2, w: 8, h: 6, kind: 'hall', roof: '#4a3a6a', banner: '#7a5fb0', door: [6, 7], to: ['dusk_hall', 5, 12] },
      { x: 14, y: 3, w: 6, h: 5, kind: 'house', roof: '#5a6a8a', door: [16, 7], to: ['dusk_house', 4, 7] },
      { x: 3, y: 10, w: 6, h: 5, kind: 'inn', roof: '#8a4a6a', door: [5, 14], to: ['dusk_inn', 5, 7] },
      { x: 14, y: 10, w: 5, h: 5, kind: 'shop', roof: '#4a6aa0', door: [16, 14], to: ['dusk_shop', 4, 7] }],
    lit: () => true,
    warps: [{ x: 11, y: 19, to: 'deepwood', tx: 16, ty: 1, dir: 'down' }, { x: 12, y: 19, to: 'deepwood', tx: 17, ty: 1, dir: 'down' }, { x: 23, y: 15, to: 'dustway', tx: 1, ty: 13, dir: 'right' }],
    signs: { '13,14': 'DUSKHOLLOW|The town where the sun never rises.|East: Dustway Canyon' },
    enter: () => duskIntro(),
    npcs: [
      { id: 'dg', look: 'guard', x: 23, y: 15, dir: 'left', cond: () => !fl('morrow'), talk: async () => say("WATCHMAN: The canyon road is too dangerous in the dark. Wild wildlings everywhere.|Keeper Morrow only lets crest-holders through. Earn the Shade Crest first.") },
      { id: 'lamp', look: 'man', x: 18, y: 9, dir: 'left', wander: true, talk: async () => say(fl('morrow') ? "Hooded folks marched east through town last night, carrying glowing jars. Off toward the canyon." : "Ever since the Great Lantern flickered, the dusk here has gotten darker. Even our lamps look tired.") },
      { id: 'kid', look: 'kid2', x: 7, y: 16, dir: 'down', talk: async () => say("My Dimwick sleeps in my lantern at night! It steals a little light, but it gives it back in the morning.") },
      { id: 'mourn', look: 'elder', x: 17, y: 16, dir: 'down', talk: async () => say("Every name on these wisp stones belonged to a wildling partner. We light a lantern for each one on the longest night of the year.") },
      { id: 'juno', look: 'juno', x: 20, y: 15, dir: 'left', cond: () => fl('morrow') && !fl('rival5'), talk: () => rivalFive(true) }],
    triggers: rowTriggers([14, 15, 16], 19, null).map(t => ({ x: 19, y: t.x, run: () => rivalFive() }))
  },
  dusk_inn: innOf('Duskhollow', 'duskhollow', 5, 14, [{ id: 'trav', look: 'medium', x: 8, y: 4, dir: 'down', wander: true, talk: async () => say("Since the Great Lantern relit, the innkeepers can send a Lantern Coach anywhere you've been. Handy, right?") }], 'Guest book: "Couldn\'t sleep. Something kept tapping on the window. Probably a Mistpup."'),
  dusk_shop: shopOf('Duskhollow', 'duskhollow', 16, 14, [{ id: 'cust', look: 'medium', x: 7, y: 3, dir: 'left', wander: true, talk: async () => say("Dusk Lanterns burn with a violet flame. GHOST wildlings find them irresistible! The clerk only sells them to holders of the Shade Crest.") }]),
  dusk_house: houseOf('Candlemaker\'s House', 'duskhollow', 16, 7, [{ id: 'wick', look: 'elder', x: 7, y: 3, dir: 'left', talk: () => tutorWick() }]),
  dusk_hall: hallOf('duskhollow', 6, 7, '#7a5fb0', 'dusk', ['xxxxxxxxxxxx', 'xgxxxxxxxxgx', 'xxxxxxxxxxxx', 'xxxgxxxxgxxx', 'xxxxxxxxxxxx', 'xgxxxxxxxxgx', 'xxxxxxxxxxxx', 'xxxgxxxxgxxx', 'xxxxxxxxxxxx', 'xxxxxxxxxxxx'], [
    { id: 'sable', look: 'medium', x: 4, y: 9, dir: 'right', tamer: { name: 'Medium Sable', team: [['mistpup', 29], ['dimwick', 30]], sight: 2, flag: 't_sable', intro: "SABLE: Shh... can you hear them? The spirits want a battle!", lose: "SABLE: The spirits have gone quiet.", after: "SABLE: The Keeper's Wraithound is as fast as a shadow. EMBER moves won't scare it." } },
    { id: 'fen', look: 'medium', x: 8, y: 6, dir: 'left', tamer: { name: 'Mystic Fen', team: [['dimwick', 30], ['shadewick', 31]], sight: 4, flag: 't_fen', intro: "FEN: My candles never go out. Not even for you!", lose: "FEN: Snuffed!", after: "FEN: GHOST wildlings fear other GHOST moves. Spooky, huh?" } },
    { id: 'morrow', look: 'morrow', x: 5, y: 2, dir: 'down', talk: () => talkMorrow() }]),
  dustway: {
    name: 'Dustway Canyon', music: 'canyon', border: '^', ground: ':', bg: 'canyon', rate: 0.12,
    enc: [['snoutle', 26, 29, 31], ['sandillo', 26, 29, 31], ['granitusk', 14, 30, 32], ['fizzlet', 14, 29, 31], ['kitefin', 12, 29, 31], ['excavole', 4, 31, 32], ['armadune', 4, 30, 31]],
    rows: paint(30, 18, ':', [
      ['^', 0, 0, 30, 3], ['^', 0, 16, 30, 2], ['^', 0, 3, 1, 9], ['^', 29, 3, 1, 9], ['^', 0, 14, 1, 2], ['^', 29, 14, 1, 2],
      ['^', 5, 3, 4, 3], ['^', 18, 3, 6, 2], ['^', 11, 9, 5, 3], ['^', 22, 10, 3, 3], ['^', 3, 8, 3, 2],
      ['0', 14, 2],
      ['=', 0, 13, 30, 2], ['=', 14, 3, 2, 10],
      ['"', 1, 4, 4, 3], ['"', 9, 4, 4, 4], ['"', 18, 6, 5, 3], ['"', 6, 10, 5, 3], ['"', 25, 8, 4, 3], ['"', 17, 10, 4, 2],
      ['Y', 3, 11], ['Y', 21, 5], ['Y', 13, 5], ['Y', 27, 4], ['Y', 9, 15], ['Y', 19, 15], ['o', 16, 7], ['o', 24, 4], ['o', 5, 15], ['S', 13, 12],
      ['^', 0, 12], ['^', 0, 14], ['Y', 29, 0, 1, 13], ['Y', 29, 14, 1, 4]]),
    warps: [{ x: 0, y: 13, to: 'duskhollow', tx: 22, ty: 15, dir: 'left' }, { x: 29, y: 13, to: 'sandmere', tx: 1, ty: 15, dir: 'right' },
      { x: 14, y: 2, to: 'wyrm1', tx: 8, ty: 14, dir: 'up' }],
    signs: { '13,12': 'DUSTWAY CANYON|North: Wyrmhollow Cave|East: Sandmere' },
    items: [{ x: 1, y: 4, item: 'bigtonic', n: 2, flag: 'i_dc1' }, { x: 28, y: 5, item: 'starlantern', n: 2, flag: 'i_dc2' }, { x: 17, y: 3, item: 'leaf', n: 1, flag: 'i_dc3' }],
    npcs: [
      { id: 'moe', look: 'miner', x: 10, y: 8, dir: 'down', tamer: { name: 'Digger Moe', team: [['snoutle', 30], ['sandillo', 31]], sight: 3, flag: 't_moe', intro: "MOE: I dug all the way here from Coppervale! Let's see what you've unearthed!", lose: "MOE: Buried!", after: "MOE: GROUND moves rattle EMBER, SPARK and STONE wildlings. But a GUST wildling just floats away." } },
      { id: 'dell', look: 'ranger', x: 20, y: 9, dir: 'left', tamer: { name: 'Ranger Dell', team: [['kitefin', 30], ['sandillo', 31], ['fizzlet', 31]], sight: 3, flag: 't_dell', intro: "DELL: The canyon's my beat. Show me you can handle it!", lose: "DELL: You'll do fine out here.", after: "DELL: That cave up north? Wyrmhollow. Explorers swear there are dragons at the bottom." } },
      { id: 'dcg', look: 'grunt', x: 25, y: 13, dir: 'left', cond: () => !fl('t_dcg'), tamer: { name: dkCoal, team: [['mistpup', 31], ['excavole', 31]], sight: 4, flag: 't_dcg', music: 'gloam', reward: 1000, intro: "GRUNT: Halt! The Gloam is moving cargo through here. Precious, glowing cargo!", lose: "GRUNT: Ack! Careful! Don't break the jars!", then: async () => { await say("GRUNT: You're too late anyway. The light's already at Veilmere. Once it's bound, the long night begins!"); await vanish('dcg'); } } }]
  },
  wyrm1: {
    name: 'Wyrmhollow Cave', music: 'cave', border: '^', ground: 'c', bg: 'cave', rate: 0.09, encOn: ';', dark: 0.86, lightR: 50,
    enc: [['snoutle', 30, 30, 32], ['sandillo', 22, 30, 32], ['granitusk', 16, 31, 33], ['dimwick', 16, 30, 32], ['coalbug', 16, 30, 32]],
    rows: paint(20, 16, ';', [
      ['^', 0, 0, 20, 1], ['^', 0, 15, 20, 1], ['^', 0, 0, 1, 16], ['^', 19, 0, 1, 16],
      ['^', 1, 1, 4, 3], ['^', 9, 1, 4, 2], ['^', 15, 1, 4, 4], ['^', 5, 5, 6, 2], ['^', 13, 7, 3, 4], ['^', 1, 9, 5, 2], ['^', 9, 11, 3, 2], ['^', 16, 12, 3, 3], ['^', 1, 13, 3, 2],
      ['K', 6, 2], ['K', 14, 3], ['K', 2, 8], ['K', 17, 9], ['K', 7, 13], ['o', 11, 8], ['o', 4, 6], ['>', 17, 6], ['<', 8, 15]]),
    warps: [{ x: 8, y: 15, to: 'dustway', tx: 14, ty: 3, dir: 'down' }, { x: 17, y: 6, to: 'wyrm2', tx: 2, ty: 13, dir: 'right' }],
    items: [{ x: 1, y: 4, item: 'dusklantern', n: 2, flag: 'i_wy1' }, { x: 18, y: 11, item: 'grandtonic', n: 1, flag: 'i_wy2' }],
    npcs: [
      { id: 'dana', look: 'explorer', x: 10, y: 4, dir: 'down', talk: async () => say("DANA: Down that ladder is the deepest chamber of Wyrmhollow. I saw it with my own eyes: a little blue wildling with golden scales!|A Scalet. A real dragon! They live down there and nowhere else in the whole valley.|They're shy, though. You could search for hours and never see one.") },
      { id: 'pim', look: 'explorer', x: 3, y: 11, dir: 'right', tamer: { name: 'Explorer Pim', team: [['snoutle', 31], ['granitusk', 32]], sight: 3, flag: 't_pim', intro: "PIM: A fellow explorer! Let's see whose team is cave-ready!", lose: "PIM: I need a better map. And a better team.", after: "PIM: DRAGON moves hit everything hard. Only another DRAGON can really stand up to one." } }]
  },
  wyrm2: {
    name: 'Wyrmhollow Depths', music: 'cave', border: '^', ground: 'c', bg: 'cave', rate: 0.1, encOn: ';', dark: 0.82, lightR: 50,
    enc: [['snoutle', 22, 31, 33], ['granitusk', 18, 32, 34], ['dimwick', 18, 31, 33], ['sandillo', 12, 31, 33], ['excavole', 12, 32, 34], ['kilnhorn', 12, 32, 33], ['scalet', 6, 27, 30]],
    rows: paint(20, 16, ';', [
      ['^', 0, 0, 20, 1], ['^', 0, 15, 20, 1], ['^', 0, 0, 1, 16], ['^', 19, 0, 1, 16],
      ['^', 1, 1, 3, 3], ['^', 6, 4, 3, 3], ['^', 12, 1, 3, 2], ['^', 1, 8, 3, 2], ['^', 10, 9, 2, 4], ['^', 15, 12, 4, 3],
      ['~', 13, 5, 5, 3], ['~', 14, 8, 3, 1],
      ['K', 4, 1], ['K', 10, 2], ['K', 18, 4], ['K', 12, 6], ['K', 5, 11], ['K', 13, 13], ['K', 18, 9], ['K', 1, 12], ['o', 8, 13], ['<', 1, 13]]),
    warps: [{ x: 1, y: 13, to: 'wyrm1', tx: 16, ty: 6, dir: 'left' }],
    items: [{ x: 17, y: 2, item: 'starlantern', n: 3, flag: 'i_wz1' }, { x: 18, y: 10, item: 'leaf', n: 2, flag: 'i_wz2' }, { x: 7, y: 8, item: 'dusklantern', n: 2, flag: 'i_wz3' }],
    use: { '14,8': () => say('The pool is perfectly still. Crystals at the bottom glow like sunken stars.'), '15,8': () => say('Tiny scale-shaped ripples drift across the water. Something small was swimming here a moment ago.') },
    npcs: [{ id: 'sage', look: 'explorer', x: 9, y: 12, dir: 'up', talk: async () => say("I've camped here for a month just to watch the Scalets. They only come out when it's quiet.|Walk the cave floor long enough and one might wander right up to you.") }]
  },
  sandmere: {
    name: 'Sandmere', music: 'canyon', border: 'Y', ground: ':', bg: 'canyon',
    rows: paint(24, 20, ':', [
      ['Y', 0, 0, 2, 20], ['Y', 22, 0, 2, 20], ['Y', 0, 0, 24, 1], ['Y', 0, 19, 24, 1],
      ['=', 11, 0, 2, 19], ['=', 0, 15, 22, 1], ['=', 3, 8, 18, 1],
      ['~', 14, 16, 4, 3], ['"', 18, 16, 3, 3], ['"', 13, 18, 1, 1], ['T', 20, 10, 2, 1], ['T', 9, 16, 1, 1], ['T', 2, 9, 1, 1],
      ['o', 21, 6], ['o', 3, 17], ['Y', 6, 17], ['Y', 2, 1], ['Y', 20, 1], ['l', 10, 9], ['l', 13, 9], ['S', 13, 14]], [
      { x: 3, y: 2, w: 8, h: 6 }, { x: 14, y: 3, w: 5, h: 5 }, { x: 3, y: 10, w: 6, h: 5 }, { x: 14, y: 10, w: 5, h: 5 }]),
    buildings: [
      { x: 3, y: 2, w: 8, h: 6, kind: 'hall', roof: '#b87a3a', banner: '#c69a52', door: [6, 7], to: ['sand_hall', 5, 12] },
      { x: 14, y: 3, w: 5, h: 5, kind: 'boutique', roof: '#d8a060', aw: '#d0703a', tees: ['#f08a3a', '#e8c98a', '#3f8fe0'], door: [16, 7], to: ['dune_bazaar', 4, 7] },
      { x: 3, y: 10, w: 6, h: 5, kind: 'inn', roof: '#d0703a', door: [5, 14], to: ['sand_inn', 5, 7] },
      { x: 14, y: 10, w: 5, h: 5, kind: 'shop', roof: '#4a86d0', door: [16, 14], to: ['sand_shop', 4, 7] }],
    warps: [{ x: 0, y: 15, to: 'dustway', tx: 28, ty: 13, dir: 'left' }, { x: 11, y: 0, to: 'veilmere', tx: 7, ty: 16, dir: 'up' }, { x: 12, y: 0, to: 'veilmere', tx: 8, ty: 16, dir: 'up' }],
    signs: { '13,14': 'SANDMERE|An oasis at the edge of the canyon.|North: Veilmere Shrine' },
    npcs: [
      { id: 'sg1', look: 'guard', x: 11, y: 1, dir: 'down', cond: () => !fl('ocher'), talk: async () => say("GUARD: The road to Veilmere Shrine is closed. Keeper Ocher's orders.|There's been a strange light up there for two nights now.") },
      { id: 'sg2', look: 'guard', x: 12, y: 1, dir: 'down', cond: () => !fl('ocher'), talk: async () => say("GUARD: Only a tamer with the Dune Crest may pass. Sorry, kid.") },
      { id: 'well', look: 'ranger', x: 19, y: 15, dir: 'down', wander: true, talk: async () => say("This oasis never dries up, not even in the worst summer. Folks say a wildling sleeps under the sand and keeps it full.") },
      { id: 'gran', look: 'elder', x: 8, y: 16, dir: 'right', talk: async () => say("The pool at Veilmere is so still it mirrors the stars. My granny used to say: don't stare too long, or the reflection stares back.") },
      { id: 'kid', look: 'kid', x: 19, y: 9, dir: 'left', wander: true, talk: async () => say(fl('ocher') ? "Did you see the pillar of purple light over the shrine? It's giving me goosebumps!" : "Keeper Ocher can lift a boulder with one hand! Well, her Armadune can.") }]
  },
  sand_inn: innOf('Sandmere', 'sandmere', 5, 14, [{ id: 'trav', look: 'hiker', x: 8, y: 4, dir: 'down', wander: true, talk: async () => say("I hiked all the way through Dustway Canyon. I'm never taking off these boots again. My feet would escape.") }], 'Guest book: "Swam in the oasis at midnight. Swear the stars in the water were moving."'),
  sand_shop: shopOf('Sandmere', 'sandmere', 16, 14),
  sand_house: houseOf('Oasis House', 'sandmere', 16, 7, [{ id: 'oldie', look: 'man', x: 7, y: 3, dir: 'left', talk: async () => say("The old shrine at Veilmere was built to honor Veilux. It's said to fold the world like a sheet of paper.|If you ever meet it, they say you won't know if you're awake or dreaming. Brr.") }]),
  sand_hall: hallOf('sandmere', 6, 7, '#c69a52', 'canyon', ['xxxxxxxxxxxx', 'xqxxxxxxxxqx', 'xxxxxxxxxxxx', 'xxxqxxxxqxxx', 'xxxxxxxxxxxx', 'xqxxxxxxxxqx', 'xxxxxxxxxxxx', 'xxxqxxxxqxxx', 'xxxxxxxxxxxx', 'xxxxxxxxxxxx'], [
    { id: 'rufus', look: 'miner', x: 4, y: 9, dir: 'right', tamer: { name: 'Digger Rufus', team: [['snoutle', 33], ['excavole', 34]], sight: 2, flag: 't_rufus', intro: "RUFUS: Dig in! This hall's floor is packed with sand from wall to wall!", lose: "RUFUS: Dug my own hole there.", after: "RUFUS: TIDE and LEAF moves turn our sand into mud. Don't tell the Keeper I said that." } },
    { id: 'mae', look: 'ranger', x: 8, y: 6, dir: 'left', tamer: { name: 'Ranger Mae', team: [['sandillo', 33], ['armadune', 34]], sight: 4, flag: 't_mae', intro: "MAE: Hold it! The Keeper's busy. Battle me first!", lose: "MAE: Tough as a sandstorm, you are.", after: "MAE: The Keeper's Armadune has the hardest shell in the desert." } },
    { id: 'ocher', look: 'ocher', x: 5, y: 2, dir: 'down', talk: () => talkOcher() }]),
  veilmere: {
    name: 'Veilmere Shrine', music: 'gloam', border: 'd', ground: ':', bg: 'shrine', dark: () => fl('dream_solved') ? 0.4 : 0.6, darkCol: '#0c0626', lightR: 52,
    // the Mirror Court: a walled temple around a still pool that mirrors the stars (art in mirrorcourt.js)
    rows: [
      'ΩΩΩΩΩΩΩΩΩΩΩΩΩΩΩΩ',
      'ΩzXFFFFFFFFFFXzΩ',
      'ΩzFFFFFFFFFFFFzΩ',
      'ΩΞFFFFFPPFFFFFΞΩ',
      'ΩzFFFFFFFFFFFFzΩ',
      'ΩzXFFFFFFFFFFXzΩ',
      'ΩzFFFFFFFFFFFFzΩ',
      'ΩzΠΠΠΠΠΠΠΠΠΠΠΠzΩ',
      'ΩΓΨΨΨΨΨzzΨΨΨΨΨΓΩ',
      'ΩzΨΨΨΨΨzzΨΨΨΨΨzΩ',
      'ΩΓΨΨΨΨΨzzΨΨΨΨΨΓΩ',
      'ΩzΨΨΨΨΨzzΨΨΨΨΨzΩ',
      'ΩJzzzzzzzzzzzzJΩ',
      'ΩzΣzzzzzzzzzzΣzΩ',
      'ΩΞzzzΩΩzzΩΩzzzΞΩ',
      'ΩΩΩΩΩΩΩzzΩΩΩΩΩΩΩ',
      'dd:Y::Θ==Θ::Y:dd',
      'ddd:::d==:::dddd'],
    paint: c => drawMirrorCourt(c),
    warps: [{ x: 7, y: 17, to: 'sandmere', tx: 11, ty: 1, dir: 'down' }, { x: 8, y: 17, to: 'sandmere', tx: 12, ty: 1, dir: 'down' }],
    signs: Object.fromEntries(['6,15', '9,15', '6,16', '9,16'].map(k => [k, 'Carved beneath a great eye:|VEILMERE SHRINE|"What you see may not be what is."'])),
    use: { '7,3': () => lookAltar(), '8,3': () => lookAltar() },
    triggers: rowTriggers([7, 8], 7, () => shrineClimax()),
    enter: () => shrineEnter(),
    over: (c, cx, cy) => drawBinding(c, cx, cy),
    npcs: [
      { id: 'vg1', look: 'grunt', x: 6, y: 13, dir: 'right', cond: () => !fl('veil_free'), tamer: { name: dkCoal, team: [['shadewick', 35], ['granitusk', 36]], sight: 2, flag: 't_vg1', music: 'gloam', reward: 1100, intro: "GRUNT: The ritual has begun! Nobody gets near Vesper!", lose: "GRUNT: The ritual... can't stop now...", after: "GRUNT: It's too late. Veilux is almost bound." } },
      { id: 'vg2', look: 'grunt', x: 9, y: 12, dir: 'left', cond: () => !fl('veil_free'), tamer: { name: dkCoal, team: [['wraithound', 35], ['armadune', 36]], sight: 2, flag: 't_vg2', music: 'gloam', reward: 1100, intro: "GRUNT: You! You're the one who keeps relighting everything!", lose: "GRUNT: Snuffed again...", after: "GRUNT: Go ahead. See what happens when you meet the Veilux." } },
      { id: 'vesper', look: 'vesper', x: 8, y: 4, dir: 'up', cond: () => !fl('veil_free') },
      { id: 'mott', look: 'mott', x: 6, y: 5, dir: 'up', cond: () => !fl('veil_free') },
      { id: 'veilux', spr: 'veilux', x: 7, y: 2, dir: 'down', glow: 34, cond: () => !fl('veilux_gone') && !fl('veilux_caught'), talk: () => talkVeilux() },
      { id: 'juno', look: 'juno', x: 9, y: 6, dir: 'left', cond: () => fl('dream_solved'), talk: () => talkJunoShrine() }]
  }
});

/* ---------- the false Hollowbrook (Veilux's dream) ---------- */
const mirrorRows = rows => rows.map(r => [...r].reverse().join(''));
const DREAMY = { wave: 1.2, tint: 'rgba(120,60,190,.14)', music: 'dream' };
{
  const g = mirrorRows(MAPS.hollow.rows).map(r => r.split(''));
  for (const y of [16, 17]) g[y][9] = g[y][10] = '=';
  const pond = {}; g.forEach((r, y) => r.forEach((c, x) => { if (c === '~') pond[x + ',' + y] = () => seamPond(); }));
  MAPS.dreamhollow = Object.assign({
    name: 'Hollowbrook', border: 'T', bg: 'field', rows: g.map(r => r.join('')),
    buildings: [
      { x: 12, y: 4, w: 5, h: 4, kind: 'house', roof: '#d4574a', door: [14, 7], to: ['dreamhome', 5, 7] },
      { x: 3, y: 4, w: 5, h: 4, kind: 'house', roof: '#4f7fc9', door: [5, 7], locked: "The door is locked. Nobody has lived here for a very, very long time." },
      { x: 2, y: 10, w: 7, h: 5, kind: 'lodge', roof: '#4f9a5a', door: [5, 14], locked: '...' }],
    warps: [{ x: 9, y: 0, to: 'dreamhollow', tx: 9, ty: 16, dir: 'up' }, { x: 10, y: 0, to: 'dreamhollow', tx: 10, ty: 16, dir: 'up' },
      { x: 9, y: 17, to: 'dreamhollow', tx: 9, ty: 1, dir: 'down' }, { x: 10, y: 17, to: 'dreamhollow', tx: 10, ty: 1, dir: 'down' }],
    signs: { '3,15': "WARDEN IVY'S LODGE|Wildling research and ca... The rest of the sign has been scratched away." },
    use: Object.assign(pond, { '11,3': () => seamSign(), '5,14': () => seamDoor() }),
    enter: () => dreamEnter(), draw: (c, cx, cy) => drawSeams(c, cx, cy), over: (c, cx, cy) => drawMirrorFx(c, cx, cy), hud: () => seamHud(),
    npcs: [
      { id: 'tobin', look: 'kid', x: 8, y: 2, dir: 'right', talk: async () => say("TOBIN: Leave? Why would anyone leave Hollowbrook?|Nobody ever leaves. Nobody ever leaves. Nobody ever leaves.") },
      { id: 'rose', look: 'girl', x: 4, y: 2, dir: 'down', wander: true, talk: async () => say("ROSE: Warden Ivy? Who's that? There's no warden in Hollowbrook, silly.|...Why are you looking at me like that?") },
      { id: 'fisher', look: 'man', x: 12, y: 11, dir: 'right', talk: async () => say("The pond is so calm today. So very calm.|Have you looked at your reflection lately? You should. Everyone should.") },
      { id: 'doppel', look: 'doppel', x: 13, y: 12, dir: 'right', cond: () => !fl('seam_double'), talk: () => seamDouble() }]
  }, DREAMY);
  MAPS.dreamhome = Object.assign({
    name: 'Home', indoor: true, wall: 'paper',
    rows: mirrorRows(MAPS.home.rows),
    exit: { to: 'dreamhollow', x: 14, y: 8, dir: 'down' },
    signs: { '2,1': 'The hearth crackles merrily... but it gives off no warmth at all.', '7,1': 'A shelf of field guides. Every single page is blank.', '8,1': 'A shelf of field guides. Every single page is blank.', '5,1': 'Outside, the sky is the wrong color. You can\'t say which color it should be.' },
    use: { '8,3': () => tryWake(), '8,4': () => tryWake() },
    hud: () => seamHud(),
    npcs: [{ id: 'dmom', look: 'mom', x: 2, y: 3, dir: 'right', talk: async () => {
      if (seamCount() >= 4) return say("MOM: You look so tired, {P}. Why don't you lie down for a while?|Sleep. Sleep, and everything will be the way it's supposed to be.");
      await say("MOM: Something wrong, sweetie? You look like you've seen a ghost.|You know what my mother used to say? Dreams are never any good with the little details.|If the world ever feels wrong, look closely. Look at the things you see every day.");
    } }]
  }, DREAMY);
}
const SEAMS = ['sign', 'double', 'pond', 'door'];
const seamCount = () => SEAMS.filter(k => fl('seam_' + k)).length;
function seamHud() { const n = seamCount(); box(3, H - 19, 78, 16, '#efe6ff'); text(`SEAMS ${n}/4`, 9, H - 15, n >= 4 ? '#2f8a5a' : '#5a3fa8'); }
function sparkle(c, X, Y, ph) { const t = (G.time + ph) % 1.8; if (t > 0.6) return; const s = t < 0.15 || t > 0.45 ? 1 : 2; c.fillStyle = '#f8f0ff'; c.fillRect(X, Y - s, 1, s * 2 + 1); c.fillRect(X - s, Y, s * 2 + 1, 1); }
function drawSeams(c, cx, cy) {
  const pts = [['sign', 11, 3, 0], ['pond', 15, 11, 0.5], ['door', 5, 14, 1.1]];
  for (const [k, x, y, ph] of pts) if (!fl('seam_' + k)) sparkle(c, x * 16 + 12 - cx, y * 16 + 3 - cy, ph);
  const d = npc('doppel'); if (d) sparkle(c, d.x * 16 + 13 - cx, d.y * 16 - 4 - cy, 1.4);
}
async function seam(k, lines) {
  if (fl('seam_' + k)) return say('This seam is already torn open. Through the gap, you glimpse violet light.');
  await say(lines);
  setf('seam_' + k); Snd.sfx('ghost');
  await tween(600, t => World.wave = 1.2 + Math.sin(t * Math.PI) * 7); World.wave = null;
  await fade(0.7, 90, '#efe0ff'); await fade(0, 300); G.fade.c = '#000';
  const n = seamCount();
  await say(n < 4 ? `The world flickers. A seam in the dream tears open! (${n}/4)` : "The world flickers. The last seam tears open! (4/4)|Everything is fraying at the edges now... If you went back to sleep, maybe you'd finally wake up for real.");
  saveGame();
}
const seamSign = () => seam('sign', 'KOORBWOLLOH|.snigeb yenruoj yreve erehw egalliv teiuq A|...Every letter is backwards, like writing seen in a mirror.');
const seamPond = () => seam('pond', "You gaze into the pond. Your reflection gazes back.|You tilt your head. Your reflection doesn't.|It just keeps staring at you... and then, slowly, it smiles.");
const seamDoor = () => seam('door', "You reach for the lodge door. Your fingers brush against something flat and dry... Canvas?|The door is only a painting. Behind it, there's nothing at all.");
async function seamDouble() {
  if (fl('seam_double')) return;
  const d = npc('doppel');
  await say("???: ...Oh. Hi there.|I'm {P}. I live here. I've always lived here.|Wait. If I'm {P}... then who are you?");
  if (d) await reflectionBreaks(d);
  await seam('double', 'Where the other {P} stood, the air itself is cracked, like a broken mirror.');
}

/* ---------- the reflection breaks: cracks, bleeding eyes, and a face at the glass ---------- */
// a seeded crack pattern: jagged lines spreading out from one point, with a few side branches
function crackLines(seed, cx, cy, n, len) {
  let r = seed; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647, out = [];
  for (let i = 0; i < n; i++) {
    let a = (i / n) * Math.PI * 2 + rnd() * 0.7, x = cx, y = cy; const pts = [[x, y]], L = len * (0.55 + rnd() * 0.6), st = 4 + Math.floor(rnd() * 3);
    for (let k = 0; k < st; k++) { a += (rnd() - 0.5) * 0.9; x += Math.cos(a) * L / st; y += Math.sin(a) * L / st; pts.push([x, y]); }
    out.push(pts);
    if (rnd() < 0.65) { const [bx, by] = pts[2], ba = a + (rnd() < 0.5 ? -1 : 1) * (0.7 + rnd() * 0.5); out.push([[bx, by], [bx + Math.cos(ba) * L * 0.22, by + Math.sin(ba) * L * 0.22], [bx + Math.cos(ba + 0.4) * L * 0.4, by + Math.sin(ba + 0.4) * L * 0.4]]); }
  }
  return out;
}
// draws the first fraction t of every crack as a bright line with a dark edge
function drawCracks(c, lines, t, ox = 0, oy = 0, col = '#f2f6ff', dark = 'rgba(16,8,32,.75)') {
  for (const pts of lines) {
    const segs = pts.length - 1, upto = t * segs;
    for (let i = 0; i < segs && i < upto; i++) {
      const f = Math.min(1, upto - i), [x0, y0] = pts[i], [x1, y1] = pts[i + 1], x2 = x0 + (x1 - x0) * f, y2 = y0 + (y1 - y0) * f, n = Math.max(1, Math.ceil(Math.hypot(x2 - x0, y2 - y0)));
      for (let k = 0; k <= n; k++) { const x = Math.round(ox + x0 + (x2 - x0) * k / n), y = Math.round(oy + y0 + (y2 - y0) * k / n); c.fillStyle = dark; c.fillRect(x + 1, y + 1, 1, 1); c.fillStyle = col; c.fillRect(x, y, 1, 1); }
    }
  }
}
// where the eyes are on a character frame (so blood can come from them)
function eyePixels(look, dir) {
  const img = charImg(look, dir, 0), d = img.getContext('2d').getImageData(0, 0, img.width, img.height).data, pal = lookPal(look), out = [];
  const is = (x, y, hex) => { const [r, g, b] = hx(hex), i = (y * img.width + x) * 4; return d[i + 3] > 200 && Math.abs(d[i] - r) < 6 && Math.abs(d[i + 1] - g) < 6 && Math.abs(d[i + 2] - b) < 6; };
  for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) if (is(x, y, pal.e)) out.push([x, y]);
  // the whites of the eyes go red too
  const rows = new Set(out.map(p => p[1])), cols = out.map(p => p[0]);
  for (const y of rows) for (let x = Math.min(...cols) - 2; x <= Math.max(...cols) + 2; x++) if (x >= 0 && x < img.width && is(x, y, pal.w)) out.push([x, y, 1]);
  return out;
}
// the world overlay while the reflection cracks: drawn on top of the doppelganger
function drawMirrorFx(c, cx, cy) {
  const f = World.mirrorFx; if (!f || !f.e || f.e.hidden) return;
  const r = rpos(f.e), X = Math.round(r[0] - cx) + (f.jit ? irnd(-1, 1) : 0), Y = Math.round(r[1] - cy) + 14 - CH_H + Math.round(r[2]);
  if (f.blood > 0) {
    if (!f.eyes || f.eyesDir !== f.e.dir) { f.eyes = eyePixels(f.e.look, f.e.dir); f.eyesDir = f.e.dir; }
    for (const [ex, ey, white] of f.eyes) {
      c.fillStyle = white ? '#c8142c' : '#ff3048'; c.fillRect(X + ex, Y + ey, 1, 1);
      if (white) continue;
      const len = Math.round(f.blood * (5 + ((ex * 7 + ey) % 4)));
      c.fillStyle = '#9a0a1e'; c.fillRect(X + ex, Y + ey + 1, 1, len);
      if (len > 2) { c.fillStyle = '#d81830'; c.fillRect(X + ex, Y + ey + len, 1, 1); }
    }
  }
  if (f.crack > 0) drawCracks(c, f.lines, f.crack, X, Y, 'rgba(240,246,255,.85)');
}
// a face, up close: your own, pale, cracked like glass, with bleeding eyes and a grin that's far too wide
function scareFace() {
  const c = mk(88, 88), x = c.getContext('2d'), m = myLook(), sk = SKINS[m.s] || SKINS[0], hr = HAIRS[m.h] || HAIRS[0];
  const skin = lerpHex(sk[0], '#c4ccd8', 0.42), skinD = lerpHex(sk[1], '#7a8296', 0.45), skinDD = shadeHex(skinD, -0.35);
  const P = (px, py, col) => { x.fillStyle = col; x.fillRect(px, py, 1, 1); };
  x.fillStyle = '#000'; x.fillRect(0, 0, 88, 88);
  for (let py = 0; py < 88; py++) for (let px = 0; px < 88; px++) {
    const hx2 = ((px - 44) / 31) ** 2 + ((py - 50) / 37) ** 2;
    if (hx2 <= 1) P(px, py, hx2 > 0.8 ? skinDD : hx2 > 0.55 || px > 58 ? skinD : skin);
    const hair = ((px - 44) / 34) ** 2 + ((py - 44) / 38) ** 2 <= 1 && py < 27 + ((px * 7) % 5) + (px % 9 < 3 ? 5 : 0) + (Math.abs(px - 44) > 22 ? 16 : 0);
    if (hair) P(px, py, (px + py * 2) % 11 === 0 ? shadeHex(hr[1], 0.3) : py < 16 || Math.abs(px - 44) > 24 ? hr[2] : hr[1]);
  }
  // sunken sockets and bloodshot eyes, staring straight at you
  for (const ex of [30, 58]) {
    for (let py = -8; py <= 8; py++) for (let px = -11; px <= 11; px++) {
      const sock = (px / 11) ** 2 + (py / 8) ** 2, eye = (px / 8) ** 2 + (py / 5) ** 2;
      if (sock <= 1) P(ex + px, 48 + py, sock > 0.7 ? skinDD : '#2a1420');
      if (eye <= 1) P(ex + px, 48 + py, (px * 3 + py * 5 + 99) % 7 === 0 ? '#5a0610' : eye > 0.6 ? '#7a0a18' : '#c0142a');
    }
    for (let py = -3; py <= 3; py++) for (let px = -3; px <= 3; px++) if (px * px + py * py <= 9) P(ex + px, 48 + py, px * px + py * py <= 2 ? '#000' : '#ff4054');
    P(ex - 1, 46, '#ffd0d8');
  }
  // nose
  P(41, 60, skinDD); P(42, 61, '#2a1420'); P(46, 61, '#2a1420'); P(47, 60, skinDD);
  // the grin: corners pulled up to the cheeks, rows of sharp teeth
  for (let px = 16; px <= 72; px++) {
    const k = ((px - 44) / 28) ** 2, up = Math.round(71 - 11 * k), lo = Math.round(up + 1 + 8 * (1 - k));
    for (let py = up; py <= lo; py++) P(px, py, '#1a0610');
    const tw = (px - 16) % 4, th = [3, 2, 1, 0][tw];
    for (let py = 0; py < th && up + py < lo; py++) P(px, up + py, '#efe6cc');
    for (let py = 0; py < [0, 1, 2, 1][tw] && lo - py > up + 2; py++) P(px, lo - py, '#d8cca8');
    P(px, up - 1, skinDD);
  }
  // the mirror it's trapped in has cracked
  drawCracks(x, crackLines(9013, 52, 30, 8, 64), 1, 0, 0, '#e8f2ff', 'rgba(0,0,0,.7)');
  const big = mk(W, H), b = big.getContext('2d'); b.imageSmoothingEnabled = false; b.drawImage(c, 0, 0, W, H);
  return big;
}
// a full-screen pane of glass that breaks apart and falls away
class Shards {
  constructor(img, o = {}) {
    this.img = img; this.o = o; this.t0 = G.time; this.tri = [];
    const n = 6, pt = [];
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const e = i === 0 || j === 0 || i === n || j === n; pt.push([i * W / n + (e ? 0 : (Math.random() - 0.5) * 18), j * H / n + (e ? 0 : (Math.random() - 0.5) * 18)]); }
    const P = (i, j) => pt[j * (n + 1) + i];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) for (const t of (i + j) % 2 ? [[P(i, j), P(i + 1, j), P(i, j + 1)], [P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)]] : [[P(i, j), P(i + 1, j), P(i + 1, j + 1)], [P(i, j), P(i + 1, j + 1), P(i, j + 1)]]) {
      const cx = (t[0][0] + t[1][0] + t[2][0]) / 3, cy = (t[0][1] + t[1][1] + t[2][1]) / 3, dx = cx - W / 2, dy = cy - H / 2, dl = Math.hypot(dx, dy) || 1, sp = 40 + Math.random() * 90;
      this.tri.push({ t, cx, cy, vx: dx / dl * sp, vy: dy / dl * sp - 60 - Math.random() * 60, va: (Math.random() - 0.5) * 7, delay: Math.random() * 0.08 + dl / 900 });
    }
  }
  get opaque() { return true; }
  draw() {
    const T = G.time - this.t0;
    ctx.fillStyle = this.o.bg || '#000'; ctx.fillRect(0, 0, W, H);
    for (const s of this.tri) {
      const t = Math.max(0, T - s.delay), dx = s.vx * t, dy = s.vy * t + 330 * t * t, a = s.va * t;
      ctx.save(); ctx.translate(s.cx + dx, s.cy + dy); ctx.rotate(a); ctx.translate(-s.cx, -s.cy);
      ctx.beginPath(); ctx.moveTo(...s.t[0]); ctx.lineTo(...s.t[1]); ctx.lineTo(...s.t[2]); ctx.closePath();
      ctx.save(); ctx.clip(); ctx.drawImage(this.img, 0, 0); ctx.restore();
      if (t > 0) { ctx.strokeStyle = 'rgba(235,245,255,.75)'; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.restore();
    }
    const fl2 = 1 - T / 0.3; if (fl2 > 0) { ctx.globalAlpha = fl2; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  }
}
// the face at the glass
class ScareFace {
  constructor() { this.face = scareFace(); this.t0 = G.time; this.frame = mk(W, H); }
  get opaque() { return true; }
  draw() {
    const T = G.time - this.t0, f = this.frame.getContext('2d');
    f.imageSmoothingEnabled = false; f.fillStyle = '#000'; f.fillRect(0, 0, W, H);
    const sc = T < 0.08 ? lerp(1.9, 1.02, T / 0.08) : 1.02 + Math.sin(T * 38) * 0.012, sh = Math.max(1, 8 * (1 - T / 0.45));
    const w = W * sc, ox = (W - w) / 2 + (Math.random() - 0.5) * sh * 2, oy = (H - w) / 2 + (Math.random() - 0.5) * sh * 2;
    f.drawImage(this.face, Math.round(ox), Math.round(oy), Math.round(w), Math.round(w));
    // the tears of blood keep running
    const len = Math.min(1, T / 0.9);
    for (const [ex, d] of [[22, 0], [26, 1], [30, 2], [34, 0], [52, 1], [56, 2], [60, 0], [64, 1]]) {
      const L = Math.round(len * (22 + d * 9)), X = ox + ex * 2 * sc, Y = oy + 108 * sc;
      f.fillStyle = '#7a0614'; f.fillRect(Math.round(X), Math.round(Y), 2, L * 2); f.fillStyle = '#d4142c'; f.fillRect(Math.round(X), Math.round(Y), 1, L * 2);
      if (L > 4) { f.fillStyle = '#a00a1c'; f.fillRect(Math.round(X) - 1, Math.round(Y) + L * 2, 4, 3); }
    }
    // a red pulse at the edges
    const v = f.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 125); v.addColorStop(0, 'rgba(120,0,10,0)'); v.addColorStop(1, `rgba(120,0,10,${0.55 + Math.sin(T * 20) * 0.2})`); f.fillStyle = v; f.fillRect(0, 0, W, H);
    ctx.drawImage(this.frame, 0, 0);
    if (T < 0.05) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); } else if (T < 0.1) { ctx.fillStyle = 'rgba(255,0,30,.45)'; ctx.fillRect(0, 0, W, H); }
  }
}
async function reflectionBreaks(d) {
  Snd.stop(); faceTo(d, World.p);
  const f = World.mirrorFx = { e: d, crack: 0, blood: 0, lines: crackLines(4127, 7, 4, 4, 8) };
  await wait(600);
  await say('The other {P} stops blinking.|Its smile stays exactly where it is.');
  for (let i = 0; i < 4; i++) { Snd.sfx('crack'); await tween(260, t => f.crack = (i + t) / 4); await wait(160); }
  await say('A crack runs down its face... like a mirror, splitting.');
  Snd.sfx('heart'); await tween(1300, t => f.blood = t); Snd.sfx('heart');
  await say('Something red wells up in its eyes. It runs down its cheeks in thin, dark lines.');
  f.jit = true; Snd.sfx('heart'); await wait(700); Snd.sfx('heart'); await wait(500);
  await say("???: You shouldn't have looked.");
  await fade(1, 140); hide('doppel'); World.mirrorFx = null;
  await wait(900);
  const sc = push(new ScareFace()); G.fade.a = 0; Snd.sfx('scare');
  await wait(1050);
  Snd.sfx('shatter'); const sh = push(new Shards(sc.frame)); pop(sc);
  await wait(1500); G.fade.a = 1; pop(sh);
  await wait(600); await fade(0, 900);
  Snd.play('dream');
}
async function dreamEnter() {
  const p = World.p;
  if (p.y === 1 || p.y === 16) {
    const n = (S.flags.dloops || 0) + 1; S.flags.dloops = n;
    return say(n === 1 ? "...Huh? You walked out of the village, but you're right back where you started." : n === 2 ? 'Hollowbrook. Again. The path just loops around on itself.' : "There's no way out of Hollowbrook. Not on foot, anyway.");
  }
  if (!fl('dh_in')) { setf('dh_in'); await say("Hollowbrook. Sunny, peaceful, perfect.|...A little too perfect. Something about it feels backwards."); }
}
async function enterDream() {
  Snd.sfx('ghost');
  const w0 = World.wave || 0; await tween(1400, t => World.wave = w0 + t * (9 - w0));
  await fade(1, 700, '#f4eaff'); World.wave = null;
  World.load('dreamhome', 7, 3, 'left'); setf('dream_in'); saveGame();
  await wait(700); await fade(0, 1400); G.fade.c = '#000';
  await say("...{P}? {P}! Wake up, sleepyhead!");
  await say("MOM: You were tossing and turning all night. Mumbling about a shrine, and a wildling with a mirror for a face?|Silly thing. You've never even left Hollowbrook! Now go outside and play.");
}
async function tryWake() {
  const n = seamCount();
  if (n < 4) {
    await say('You lie down and close your eyes...');
    await fade(1, 400); await wait(600); await fade(0, 400);
    return say(n ? `...but you wake up in the same strange room. The dream won't let go yet. (Seams: ${n}/4)` : "...but you wake up in the same room. Mom is humming in the kitchen. Everything is fine.|Everything is perfectly fine.");
  }
  await say('You lie down and close your eyes. This time, you remember everything.|The shrine. Veilux. Juno. Your team. None of this is real!');
  Snd.stop(); Snd.sfx('ghost');
  await tween(1100, t => World.wave = 1.2 + t * 10); World.wave = null;
  // the whole dream cracks like a pane of glass...
  const lines = crackLines(7331, 92, 80, 11, 150); let ck = 0; G.post = c => drawCracks(c, lines, ck);
  for (let i = 0; i < 5; i++) { Snd.sfx('crack'); await tween(220, t => ck = (i + t) / 5); await wait(120); }
  await wait(350);
  // ...and falls apart
  const snap = mk(W, H); snap.getContext('2d').drawImage(buf, 0, 0); G.post = null;
  Snd.sfx('shatter'); const sh = push(new Shards(snap, { bg: '#ffffff' }));
  await wait(1400); G.fade.c = '#ffffff'; G.fade.a = 1; pop(sh);
  await say('The dream shatters like a mirror!');
  setf('dream_solved');
  World.load('veilmere', 7, 6, 'up');
  await wait(400); await fade(0, 900); G.fade.c = '#000';
  await wakeScene();
}

/* ---------- Veilmere Shrine ---------- */
const PILLARS = [[2, 1], [13, 1], [2, 5], [13, 5]];
function drawBinding(c, cx, cy) {
  if (fl('veil_free')) return;
  const tx = 7 * 16 + 8 - cx, ty = 2 * 16 - 10 - cy;
  for (const [px, py] of PILLARS) {
    const sx = px * 16 + 8 - cx, sy = py * 16 - 8 - cy;
    for (let i = 0; i < 14; i++) {
      const t = (i / 14 + G.time * 0.45) % 1, x = Math.round(lerp(sx, tx, t)), y = Math.round(lerp(sy, ty, t) - Math.sin(t * Math.PI) * 6);
      c.fillStyle = i % 3 ? '#ffd65a' : '#fff6c8'; c.fillRect(x, y, 2, 2);
    }
  }
}
async function lookAltar() {
  return say(fl('veil_free') ? 'The altar is cold now. Its carved eyes seem to follow you wherever you stand.' : 'An ancient altar carved with dozens of eyes. Some are open. Some are closed. One of them just blinked.');
}
async function shrineEnter() {
  if (fl('veil_free')) { if (!fl('dream_solved')) await enterDream(); return; }
  if (fl('sh_in')) return;
  setf('sh_in');
  await wait(300); await pan(World.cx, 0, 1100);
  await say("Streams of stolen lantern light pour from the pillars into a strange wildling floating above the altar.|HOODED FIGURE: Keep the light flowing! Once Veilux is bound, its power is ours.");
  await say("VESPER: Do you feel it, Mott? Veilux folds the world like paper.|With it, we will fold this whole valley into one endless night. No lanterns. No bonds. Only dreams.");
  await pan();
}
async function shrineClimax() {
  if (fl('veil_free')) return;
  const p = World.p, v = npc('vesper'), m = npc('mott'); if (!v || !m) return;
  p.moving = false;
  if (!fl('vm_mott')) {
    await emote(m, '!'); m.dir = 'down';
    await say("MOTT: You?! AGAIN?! How do you keep FINDING us?!|Boss, the ritual's almost done. Let me deal with the brat!");
    await approach(m);
    const r = await fight({ trainer: { name: 'Captain Mott', look: 'mott', team: [['deluglop', 36], ['kilnhorn', 36], ['wraithound', 37]], lose: 'MOTT: Three times... THREE TIMES!' }, bg: 'shrine', music: 'gloam', reward: 2600 });
    if (r !== 'win') return;
    setf('vm_mott'); saveGame();
    await say("MOTT: Boss... I'm sorry. I couldn't stop the kid. Again.");
  }
  v.dir = 'down'; await wait(300);
  await say("VESPER: So the little lantern-bearer has come to watch the end of the light.|It's a shame, really. You and your wildlings share such a bright bond.");
  await approach(v);
  await say("VESPER: Every lantern in this valley is a cage. Tonight, Veilux will fold the world into a dream with no cages at all.|You cannot stop the long night. But come. Let me show you how dark it gets.");
  const r = await fight({ trainer: { name: 'Vesper', look: 'vesper', team: [['shadewick', 38], ['armadune', 38], ['stormoth', 38], ['glintwyrm', 40]], lose: "VESPER: The light... it's slipping away..." }, bg: 'shrine', music: 'boss', reward: 4000 });
  if (r !== 'win') return;
  Snd.play('legend');
  await say("VESPER: No... no! The binding is slipping! Mott, hold the siphons!");
  await tween(900, t => World.wave = t * 2.5);
  await say("MOTT: I can't, Boss! The light's going wild!");
  setf('veil_free');
  await fade(0.8, 100, '#fff6c8'); await fade(0, 500); G.fade.c = '#000';
  const vx = npc('veilux'); if (vx) { vx.dir = 'down'; await emote(vx, '!'); }
  await say("The streams of light snap like threads. Veilux's mirror-mask turns slowly toward you.|In it you see yourself... and behind you, the village of Hollowbrook.");
  await say("VESPER: Get back! It's waking up! Everyone, RUN!");
  World.wave = 3; await vanish('vesper', 'mott', 'vg1', 'vg2');
  await say("Veilux lets out a soundless cry. The shrine, the pool, the stars... everything folds in on itself.");
  await enterDream();
}
async function wakeScene() {
  const j = npc('juno'), p = World.p;
  if (j) { faceTo(j, p); await emote(j, '!'); faceTo(p, j); }
  await say("JUNO: {P}! {P}, can you hear me?!|You were just standing there, staring at nothing! I've been shaking you for ages!");
  await say("JUNO: When that thing broke free, Vesper and Mott ran for it. The rest of the Gloam scattered too.|But it's still here. Look...");
  p.dir = 'up';
  await say("Veilux hovers above the altar, perfectly still. Its mirror-mask reflects your face back at you.|It pulled you into a dream... and you found your way out. It almost looks impressed.");
  if (j) faceTo(p, j);
  await say("JUNO: I think it wants to see what you're made of. But be careful, {P}.|Something that powerful... if it faints, I don't think it'll ever come back. You'd have to catch it.");
  Snd.play('dusk'); saveGame();
}
async function talkVeilux(n) {
  if (!fl('veil_free')) return say("Veilux is bound by streams of stolen light. It cannot move, but its eye follows you.");
  if (!fl('dream_solved')) return enterDream();
  const v = n || npc('veilux');
  await say("Veilux stares at you. The air around it bends like heat over a summer road.");
  const r = await ask("If Veilux faints, it will fade from the world forever. Challenge Veilux?", ['YES', 'NO']);
  if (r !== 0) return say('Veilux waits, silent and patient.');
  const res = await fight({ wild: mkMon('veilux', 40), bg: 'shrine', music: 'legend', intro: 'Veilux folded the world around you!' });
  if (res === 'caught') {
    hide('veilux'); setf('veilux_caught'); saveGame();
    await say("The violet glow settles into your lantern. For the first time all night, the world feels steady.");
    return ch3End(true);
  }
  if (res === 'win') {
    setf('veilux_gone'); saveGame(); Snd.sfx('ghost');
    if (v) await tween(1500, t => { v.alpha = 1 - t; World.wave = Math.sin(t * Math.PI) * 4; });
    World.wave = null; hide('veilux');
    await say("Veilux's form flickers like a candle in the wind... and unravels into nothing.|It's gone. Somehow, you know it will never return.");
    return ch3End(false);
  }
  if (res === 'run') return say('You back away. Veilux is still watching you from above the altar.');
}
async function talkJunoShrine() {
  if (fl('ch3')) return say("JUNO: Vesper's still out there somewhere. But tonight? Tonight we won.|Let's go home and tell Ivy everything!");
  return say("JUNO: Careful, {P}. If Veilux faints, it'll be gone for good.|Wear it down slowly. Dusk Lanterns work best on GHOST wildlings, remember?");
}
async function ch3End(caught) {
  if (fl('ch3')) return;
  const j = npc('juno');
  if (j) { await walkTo(j, World.p.x + 1, World.p.y); faceTo(j, World.p); faceTo(World.p, j); }
  await say(caught ? "JUNO: You... you actually caught it! {P}, that's incredible!" : "JUNO: It's gone... Wow. I guess some things just aren't meant to be held onto.");
  await say("JUNO: Vesper's still out there. But without Veilux, the Gloam's big plan is finished. For now.|Let's head home and tell Ivy everything. Whatever comes next, we'll face it together!");
  setf('ch3'); saveGame();
}

/* ---------- Duskhollow & Sandmere ---------- */
async function duskIntro() {
  if (fl('dusk_in')) return; setf('dusk_in');
  await say("Duskhollow. The sky here is stuck somewhere between sunset and night.|Lamps glow in every window, but the shadows between them are very, very deep.");
}
async function tutorWick() {
  await say("WICK: Hm? A young tamer. I make candles, mostly. But I also teach an old trick called HOLD BACK.|It's a gentle move. It never makes a wildling faint, no matter how hard it hits. Perfect for catching something... special.");
  const r = await ask('Teach Hold Back to one of your wildlings?', ['YES', 'NO']);
  if (r !== 0) return say("WICK: Come back anytime. Candles and wisdom, both free of charge.");
  const i = await scene(Team, { mode: 'pick', msg: 'Teach which one?' });
  if (i < 0) return say("WICK: Changed your mind? No matter.");
  const m = S.party[i];
  if (m.moves.some(x => x.id === 'holdback')) return say(`WICK: ${mname(m)} already knows it! Clever little thing.`);
  await learnMove(m, 'holdback');
}
async function talkMorrow() {
  if (fl('morrow')) return say("MORROW: The Gloam passed through here with jars of stolen light, heading east across the canyon.|Beyond Sandmere lies Veilmere Shrine. Legend says a wildling there can fold the world itself. I fear that's what they're after.");
  await say("MORROW: ...Welcome. I am Morrow, Keeper of Duskhollow. I listen to what the dark has to say.|Tonight, it says a lantern-bearer has come to challenge me. Let us see if your light holds against the shadows.");
  const r = await fight({ trainer: { name: 'Keeper Morrow', look: 'morrow', team: [['dimwick', 30], ['shadewick', 32], ['wraithound', 34]], lose: 'MORROW: Your light did not waver. Not once.' }, bg: 'dusk', music: 'boss', reward: 2600 });
  if (r !== 'win') return;
  setf('morrow'); Snd.jingle('crest'); await say('{P} received the SHADE CREST!');
  await give('dusklantern', 5);
  await say("MORROW: Dusk Lanterns burn with a violet flame that GHOST wildlings can't resist. The shop will sell them to you now.|The watchman will let you onto the canyon road. The Gloam went that way, carrying their stolen light sealed up in glass jars.|Beyond Sandmere lies Veilmere Shrine. Legend says a wildling there can fold the world itself... Be careful, {P}.");
  saveGame();
}
async function rivalFive(talked) {
  if (!fl('morrow') || fl('rival5')) return;
  const j = npc('juno'); if (!j) return;
  World.p.moving = false;
  if (!talked) { await emote(j, '!'); await approach(j); } else faceTo(j, World.p);
  await say("JUNO: {P}! I came through Deep Whisperwood right behind you. That place gave me goosebumps!|I caught a few new friends in there. Ready for round five?");
  const rv = RIVAL_OF[S.starter], fin = SPECIES[SPECIES[rv].evo[1]].evo[1];
  const r = await fight({ trainer: { name: 'Juno', look: 'juno', team: [['granitusk', 32], ['skyray', 33], ['wraithound', 33], [fin, 35]], lose: "JUNO: Nooo! My partner evolved and everything!" }, bg: 'dusk', reward: 1800 });
  if (r !== 'win') return;
  setf('rival5');
  await say("JUNO: You're amazing, you know that?|Wick the candle-maker saw hooded people wheel a cart of glowing jars out of town last night. Heading east.");
  await say("JUNO: That's the Gloam, I'm sure of it. I'm going after them!|See you on the other side of the canyon!");
  await walkTo(j, 22, 15); hide('juno'); saveGame();
}
async function talkOcher() {
  if (fl('ocher')) {
    if (fl('den') && !fl('den_told') && !fl('sh_in')) { setf('den_told'); return say("OCHER: You're back! And that look says you found something.|...Stolen lantern light. Jars of it, poured into the shrine to wake that thing up. Vesper's plan, start to finish.|Right. My guards are standing down. Go on, kid. Veilmere Shrine is straight north. End this!"); }
    if (!fl('den') && !fl('sh_in')) return say("OCHER: Coppervale, kid! The old smelter on Foundry Row, on the west side of the city.|Find out what the Gloam are filling those jars with. Fly there from any inn!");
    return say("OCHER: Go on, kid! Veilmere Shrine is straight north. Whatever the Gloam is doing up there, put a stop to it!");
  }
  await say("OCHER: Ha! A challenger! I'm Ocher, Keeper of Sandmere. Solid ground, solid team, solid heart!|Good timing, too. Hooded folks keep rolling carts of glowing jars past my town at night. I could use a fight to clear my head.");
  await say("OCHER: My GROUND wildlings have weathered a hundred sandstorms. Let's see if you can shake 'em!");
  const r = await fight({ trainer: { name: 'Keeper Ocher', look: 'ocher', team: [['sandillo', 34], ['excavole', 35], ['armadune', 37]], lose: 'OCHER: Ha ha! You knocked the sand right out of my boots!' }, bg: 'canyon', music: 'boss', reward: 2900 });
  if (r !== 'win') return;
  setf('ocher'); Snd.jingle('crest'); await say('{P} received the DUNE CREST!');
  await say("OCHER: You earned it! Now listen. Two nights ago, a pillar of violet light rose over Veilmere Shrine, north of town.|Hooded folks have been hauling glowing jars up that road. My guards have kept everyone else away.");
  await say("OCHER: But those jars come from somewhere. My scouts trailed the carts west... all the way to Coppervale.|Keeper Tessa says lights have been moving in the old smelter on Foundry Row. Nobody's worked that place in twenty years.");
  await say("OCHER: Before anyone walks up to that shrine, I want to know what's in those jars.|Find their den, shut it down, and come back. Fly there from any inn. Go on, kid!");
  saveGame();
}
