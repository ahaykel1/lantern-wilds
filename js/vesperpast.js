'use strict';
/* ================= Vesper's past, as a cutscene =================
   When the Unlit Engine rolls the hours back, it lands on the worst hour of Vesper's life: lost on a hillside in a
   storm as a little girl, and Lio, her Lumote, burning out its own light to lead her home. Five painted scenes. */
Object.assign(SONGS, {
  // a music-box lullaby for Lio
  lio: { bpm: 76, ch: [
    { w: 'sine', v: 0.08, s: 'A5 . E5 . C6 . B5 . | A5 . . . E5 . . . | F5 . A5 . C6 . E6 . | D6 . . . C6 B5 . . | A5 . E5 . C6 . B5 . | A5 . . . G5 . . . | F5 . E5 . D5 . E5 . | A4 . . . . . . -' },
    { w: 'triangle', v: 0.09, s: 'A3 . . . E3 . . . | A3 . . . C4 . . . | F3 . . . C4 . . . | G3 . . . D4 . . . | A3 . . . E3 . . . | F3 . . . C4 . . . | D3 . . . E3 . . . | A2 . . . . . . -' }] }
});
class VesperPast {
  constructor() {
    this.t0 = G.time; this.ph = 'storm'; this.pt = G.time; this.bolt = -1;
    this.drops = Array.from({ length: 110 }, (_, i) => [hash(i, 1, 81) * 230 - 20, hash(i, 2, 81) * 190, 3 + hash(i, 3, 81) * 5, 0.8 + hash(i, 4, 81) * 0.5]);
  }
  get opaque() { return true; }
  go(ph) { this.ph = ph; this.pt = G.time; this.snuffed = 0; }
  update() {}
  draw() {
    const c = ctx, t = G.time - this.t0, u = G.time - this.pt;
    c.save();
    if (this.ph === 'storm' || this.ph === 'walk') this.storm(c, t, u, this.ph === 'walk');
    else if (this.ph === 'dawn') this.dawn(c, t, u);
    else if (this.ph === 'grown') this.grown(c, t, u);
    else this.smile(c, t, u);
    c.restore();
    // a film's black bars, and a soft fade into each new scene
    R(c, 0, 0, W, 9, '#000'); R(c, 0, H - 9, W, 9, '#000');
    if (u < 0.7) { c.fillStyle = `rgba(0,0,0,${(1 - u / 0.7).toFixed(2)})`; c.fillRect(0, 0, W, H); }
  }
  sky(c, top, mid, bot) { const g = c.createLinearGradient(0, 0, 0, 120); g.addColorStop(0, top); g.addColorStop(0.6, mid); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  hills(c, scroll, far, near, ground) {
    c.fillStyle = far; for (let x = 0; x < W; x++) { const y = 84 + Math.sin((x + scroll * 0.3) / 23) * 6 + Math.sin((x + scroll * 0.3) / 9) * 2; c.fillRect(x, Math.round(y), 1, H); }
    c.fillStyle = near; for (let x = 0; x < W; x++) { const y = 100 + Math.sin((x + scroll * 0.7 + 40) / 17) * 5; c.fillRect(x, Math.round(y), 1, H); }
    c.fillStyle = ground; c.fillRect(0, 114, W, H);
    for (let i = 0; i < 24; i++) { const x = ((i * 37 - scroll) % 200 + 200) % 200 - 12; R(c, Math.round(x), 113, 1, 2, near); R(c, Math.round(x) + 2, 112, 1, 3, near); }
  }
  rain(c, t, n, col) {
    c.fillStyle = col;
    for (let i = 0; i < n && i < this.drops.length; i++) { const [x0, y0, len, sp] = this.drops[i], y = (y0 + t * 170 * sp) % 190 - 10, x = x0 - y * 0.28; for (let j = 0; j < len; j++) c.fillRect(Math.round(x - j * 0.28), Math.round(y - j), 1, 1); }
  }
  glow(c, x, y, r, a, col = '255,236,170') {
    const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a.toFixed(2)})`); g.addColorStop(1, `rgba(${col},0)`);
    c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalCompositeOperation = 'source-over';
  }
  person(c, look, dir, f, x, feet, s = 2, a = 1) { const im = charImg(look, dir, f); c.globalAlpha = a; c.imageSmoothingEnabled = false; c.drawImage(im, Math.round(x - 8 * s), Math.round(feet - CH_H * s), 16 * s, CH_H * s); c.globalAlpha = 1; }
  lio(c, x, y, a, size = 32) { c.globalAlpha = a; c.drawImage(monSprite('lumote', size), Math.round(x - size / 2), Math.round(y - size / 2)); c.globalAlpha = 1; }
  storm(c, t, u, walking) {
    const scroll = walking ? u * 16 : 0, light = walking ? Math.min(1, u / 7) : 0;
    this.sky(c, '#0b0818', '#1e1834', '#2a2444');
    // heavy clouds rolling over
    for (let i = 0; i < 6; i++) { const x = ((i * 47 + t * 6) % 240) - 40; disc(c, Math.round(x), 18 + (i % 3) * 7, 14 + (i % 2) * 6, '#151026'); }
    // lightning: a flash and a bolt every few seconds, with a rumble
    const cyc = Math.floor(t / 3.6), ph = t % 3.6;
    if (!walking || u < 4) {
      if (cyc !== this.bolt && ph < 0.1) { this.bolt = cyc; tones([[55, 0.12, 1.1, 0.6], [70, 0.2, 0.8, 0.7]], 'sawtooth', 0.045); }
      if (ph < 0.08 || (ph > 0.16 && ph < 0.22)) {
        c.fillStyle = 'rgba(220,226,255,.45)'; c.fillRect(0, 0, W, H);
        c.strokeStyle = '#f4f6ff'; c.lineWidth = 1; c.beginPath(); let x = 20 + hash(cyc, 1, 83) * 136, y = 10; c.moveTo(x, y);
        while (y < 86) { x += (hash(cyc, y, 84) - 0.5) * 14; y += 6 + hash(cyc, y, 85) * 6; c.lineTo(x, y); } c.stroke();
      }
    }
    this.hills(c, scroll, '#241e3a', '#18142a', '#110d1e');
    // far away, the lights of home appear as the walk goes on
    if (walking) for (let i = 0; i < 6; i++) { const a = Math.min(1, Math.max(0, (u - 2 - i * 0.4) / 2)); if (a > 0) { R(c, 150 + i * 4 - Math.round(scroll * 0.05), 84 - (i % 2) * 3, 2, 2, `rgba(255,200,110,${a.toFixed(2)})`); } }
    // the hillside slowly lights up around Lio, until it's bright as morning
    const gx = walking ? 112 : 104, gy = 92 + Math.sin(t * 2.2) * 3, rad = 26 + light * 110;
    this.glow(c, gx, gy, rad, 0.28 + light * 0.4);
    if (light > 0) { c.fillStyle = `rgba(255,236,190,${(light * 0.22).toFixed(2)})`; c.fillRect(0, 0, W, H); }
    this.rain(c, t, Math.round(110 * (1 - light * 0.85)), 'rgba(150,164,214,.55)');
    // the girl: shivering and crying at first, then walking toward the light
    const f = walking ? (Math.floor(t * 4) % 2 ? 1 : 2) : 0, shiver = !walking && Math.floor(t * 10) % 4 === 0 ? 1 : 0;
    this.person(c, 'vkid', walking ? 'right' : 'down', f, 66 + shiver, 116);
    if (!walking && Math.sin(t * 3) > 0.2) { R(c, 62, 80 + Math.floor((t * 20) % 8), 1, 2, '#9ad8ff'); R(c, 71, 81 + Math.floor((t * 20 + 4) % 8), 1, 2, '#9ad8ff'); }
    this.lio(c, gx, gy, 1);
  }
  dawn(c, t, u) {
    this.sky(c, '#3a3266', '#c8708a', '#f2b07a');
    disc(c, 150, 92, 16, '#ffd89a'); disc(c, 150, 92, 12, '#fff0c8');
    this.hills(c, 260, '#6a4a6a', '#4a3450', '#3a2a40');
    // the village gate and its lit windows
    const k = '#2a1f2a';
    for (const [x, w, h] of [[112, 22, 26], [136, 18, 20], [156, 24, 30]]) { R(c, x, 114 - h, w, h, k); R(c, x - 2, 114 - h - 6, w + 4, 7, '#3a2a40'); R(c, x + 4, 114 - h + 8, 4, 4, '#ffd27a'); if (w > 20) R(c, x + w - 8, 114 - h + 8, 4, 4, '#ffd27a'); }
    R(c, 96, 84, 3, 30, k); R(c, 106, 84, 3, 30, k); R(c, 94, 82, 17, 4, k); disc(c, 102, 90, 2, '#ffd27a');
    // Lio's light flickers, fades, and floats away in sparks
    const fadeA = Math.max(0, 1 - u / 5), flick = fadeA * (0.75 + 0.25 * Math.sin(t * 17) * Math.sin(t * 7));
    const lx = 52, ly = 90 - u * 2;
    this.glow(c, lx, ly, 30 * fadeA + 6, 0.5 * flick);
    this.lio(c, lx, ly, Math.max(0, flick));
    for (let i = 0; i < 14; i++) { const v = (u * 0.35 + i / 14) % 1; if (u < 0.8) continue; star4(c, lx + Math.sin(i * 2.3 + v * 5) * (6 + v * 14), ly - v * 70, v < 0.7 ? 1 : 0, ['#fff0b0', '#ffd27a', '#ffffff'][i % 3]); }
    // she turns back to it
    this.person(c, 'vkid', u > 1.5 ? 'left' : 'right', 0, 80, 116);
  }
  grown(c, t, u) {
    this.sky(c, '#06040e', '#110c20', '#1a1430');
    R(c, 0, 108, W, H, '#0c0a16'); for (let x = 0; x < W; x += 12) R(c, x, 108, 10, 1, '#1a1628');
    // a street lantern... until she snuffs it out
    const k = '#2a1f2a', on = u < 2.4 ? 1 : Math.max(0, 1 - (u - 2.4) / 0.5);
    R(c, 104, 50, 3, 58, k); R(c, 98, 44, 15, 4, k); R(c, 100, 48, 11, 12, k); R(c, 101, 49, 9, 10, on > 0.05 ? '#ffd27a' : '#2a2238');
    if (on > 0.05) { this.glow(c, 105, 54, 48 * on, 0.55 * on); R(c, 104, 51 + Math.round(3 * (1 - on)), 3, Math.max(1, Math.round(5 * on)), '#fff6d0'); }
    if (u > 2.2 && !this.snuffed) { this.snuffed = 1; tones([[220, 0, 0.3, 0.5]], 'sine', 0.05); }
    // a wisp of smoke after the light goes out
    if (u > 2.9) for (let i = 0; i < 5; i++) { const v = ((u - 2.9) * 0.4 + i / 5) % 1; c.fillStyle = `rgba(140,130,160,${(0.4 * (1 - v)).toFixed(2)})`; c.fillRect(Math.round(105 + Math.sin(v * 6 + i) * 3), Math.round(46 - v * 30), 2, 2); }
    this.person(c, 'vesper', u > 1.6 ? 'right' : 'down', 0, 84, 110);
    this.rain(c, t, 90, 'rgba(120,130,180,.45)');
  }
  smile(c, t, u) {
    const a = Math.min(1, u / 2);
    this.sky(c, '#120c24', '#2a1c3c', '#3a2a40');
    this.glow(c, 88, 70, 70 + Math.sin(t * 1.5) * 6, 0.35 + a * 0.35);
    this.glow(c, 88, 70, 30, 0.5);
    for (let i = 0; i < 18; i++) { const v = (t * 0.12 + i / 18) % 1, ang = i * 2.4; star4(c, 88 + Math.cos(ang) * (20 + v * 60), 70 + Math.sin(ang) * (16 + v * 40), v < 0.6 ? 1 : 0, ['#fff0b0', '#ffd27a', '#ffffff'][i % 3]); }
    const s = 64; this.lio(c, 88, 70 + Math.sin(t * 2) * 2, 1, s);
    // a little smile, drawn right on
    if (u > 1) { const k = '#2a1f2a', y = 78 + Math.round(Math.sin(t * 2) * 2); R(c, 84, y, 1, 1, k); R(c, 85, y + 1, 6, 1, k); R(c, 91, y, 1, 1, k); }
  }
}
async function vesperPast() {
  await fade(1, 600, '#000');
  const s = push(new VesperPast());
  Snd.play('lio');
  await fade(0, 800); G.fade.c = '#000';
  return s;
}
async function vesperPastEnd(s) { await fade(1, 500, '#ffffff'); pop(s); await fade(0, 700); G.fade.c = '#000'; }
