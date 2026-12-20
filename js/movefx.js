/* ================= signature moves get animations of their own ================= */
// Ordinary moves use their type's animation. These special ones (mostly legendary and evolution-line signatures) get
// a hand-made scene instead. Each one is an async function (battle, side, from, to); overlays are drawn on top of the battle.
const MV_ID = new Map();
const mvId = mv => { if (!MV_ID.size) for (const [k, v] of Object.entries(MV)) MV_ID.set(v, k); return MV_ID.get(mv); };
const snap = () => { const c = mk(W, H); c.getContext('2d').drawImage(buf, 0, 0); return c; };
// screen overlays that run for a while: { t0, d, draw(t) }
// top: drawn over everything (the HUD and text box too), for effects that take over the whole screen
function fxOverlay(b, d, draw, top = false) { (b.ov = b.ov || []).push({ t0: G.time, d: d / 1000, draw, top }); return wait(d); }
Battle.prototype.drawOv = function (top) {
  this.ov = this.ov.filter(o => { const t = (G.time - o.t0) / o.d; if (t >= 1) return false; if (o.top === top) o.draw(Math.max(0, t)); return true; });
};
{
  const bd0 = Battle.prototype.draw;
  Battle.prototype.draw = function () { bd0.call(this); if (this.ov && this.ov.length) this.drawOv(true); };
}
const star4 = (c, x, y, r, col) => { c.fillStyle = col; c.fillRect(Math.round(x - r), Math.round(y), r * 2 + 1, 1); c.fillRect(Math.round(x), Math.round(y - r), 1, r * 2 + 1); if (r > 2) c.fillRect(Math.round(x - 1), Math.round(y - 1), 3, 3); };
const tones = (list, w = 'triangle', v = 0.1) => { if (!Snd.ac) return; const t = Snd.ac.currentTime + 0.01; list.forEach(([f, o, d, sl]) => Snd.note(f, t + o, d, w, v, sl)); };

const SIG_FX = {
  // Veilux: the whole world folds like a sheet of paper, then snaps back
  async worldfold(b, side, from, to) {
    tones([[520, 0, 0.5, 0.5], [260, 0.05, 0.9, 2], [390, 0.35, 0.6, 0.4]], 'sine', 0.12); Snd.sfx('ghost');
    // the screen creases into an accordion like a sheet of paper, squeezes shut, then springs open
    const img = snap(), n = 8, sw = W / n, stars = Array.from({ length: 40 }, (_, i) => [hash(i, 1, 7) * W, hash(i, 2, 7) * H]);
    await fxOverlay(b, 1300, t => {
      const f = Math.sin(Math.min(1, t * 1.2) * Math.PI), w = sw * (1 - 0.8 * f), x0 = (W - w * n) / 2, lift = f * 10;
      ctx.fillStyle = '#0c0626'; ctx.fillRect(0, 0, W, H);
      for (const [x, y] of stars) star4(ctx, x, y, 0, '#8a7ac8');
      for (let i = 0; i < n; i++) {
        const x = x0 + i * w, up = i % 2 ? lift : -lift, sq = 1 - f * 0.12;
        ctx.drawImage(img, i * sw, 0, sw, H, x, up + H * (1 - sq) / 2, w + 0.6, H * sq);
        ctx.fillStyle = i % 2 ? `rgba(30,10,60,${0.55 * f})` : `rgba(255,245,255,${0.22 * f})`; ctx.fillRect(x, up + H * (1 - sq) / 2, w + 0.6, H * sq);
        if (f > 0.05) { ctx.fillStyle = i % 2 ? '#3a2458' : '#e8dcff'; ctx.fillRect(Math.round(x), up + H * (1 - sq) / 2, 1, H * sq); }
      }
      ctx.fillStyle = `rgba(120,60,200,${0.2 * f})`; ctx.fillRect(0, 0, W, H);
    }, true);
    b.flash = { c: '#e8dcff', t: G.time }; b.shake = 0.45; Snd.sfx('shatter');
    b.burst(to, ['#e8dcff', '#b89ae8', '#ffffff', '#5a3f8a'], 26, 90);
    await wait(300);
  },
  // Veilux: panes of mirror glass circle it, then lock into place
  async mirrorveil(b, side, from) {
    tones([[1568, 0, 0.12], [2093, 0.08, 0.12], [2637, 0.16, 0.3]], 'sine', 0.07);
    await fxOverlay(b, 900, t => {
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3 + t * 5 * (1 - t * 0.6), r = 26 - t * 6, x = from[0] + Math.cos(a) * r, y = from[1] - 6 + Math.sin(a) * r * 0.55;
        ctx.fillStyle = '#1d1626'; ctx.fillRect(Math.round(x) - 4, Math.round(y) - 6, 9, 13);
        ctx.fillStyle = '#cfe6ff'; ctx.fillRect(Math.round(x) - 3, Math.round(y) - 5, 7, 11);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(x) - 2, Math.round(y) - 4, 2, 4);
        ctx.fillStyle = '#9ab0e8'; ctx.fillRect(Math.round(x) + 2, Math.round(y) + 2, 1, 3);
      }
    });
    b.flash = { c: '#ffffff', t: G.time };
  },
  // Lumidrake: a roaring beam of starlight
  async starbreath(b, side, from, to) {
    Snd.sfx('dragon'); tones([[880, 0.1, 0.6, 1.5], [1320, 0.2, 0.5, 1.5]], 'square', 0.05);
    await fxOverlay(b, 1000, t => {
      const grow = Math.min(1, t * 3), fade = t > 0.75 ? 1 - (t - 0.75) * 4 : 1, x1 = from[0] + (to[0] - from[0]) * grow, y1 = from[1] - 8 + (to[1] - from[1] + 8) * grow;
      for (const [w, col] of [[9, '#2a2a8a'], [7, '#4a56d6'], [4, '#8af0e0'], [2, '#ffffff']]) {
        ctx.strokeStyle = col; ctx.globalAlpha = fade; ctx.lineWidth = w * (0.8 + Math.sin(t * 60) * 0.2); ctx.beginPath(); ctx.moveTo(from[0], from[1] - 8); ctx.lineTo(x1, y1); ctx.stroke();
      }
      for (let i = 0; i < 10; i++) { const u = (i / 10 + t * 3) % 1; star4(ctx, from[0] + (x1 - from[0]) * u + Math.sin(i * 7) * 6, from[1] - 8 + (y1 - from[1] + 8) * u + Math.cos(i * 5) * 6, i % 3 ? 1 : 2, i % 2 ? '#fff3c0' : '#ffffff'); }
      ctx.globalAlpha = 1;
    });
    b.shake = 0.4; b.burst(to, ['#fff3c0', '#8af0e0', '#ffffff', '#4a56d6'], 24, 90, 40);
    await wait(250);
  },
  // Grovestag: vines burst from the ground and flowers bloom all over the target
  async wildgrowth(b, side, from, to) {
    Snd.sfx('leaf'); Snd.sfx('ground');
    const vines = Array.from({ length: 7 }, (_, i) => ({ x: to[0] - 24 + i * 8 + (Math.random() - 0.5) * 4, h: 34 + Math.random() * 22, ph: Math.random() * 6 }));
    await fxOverlay(b, 1100, t => {
      const g = Math.min(1, t * 1.6);
      for (const v of vines) {
        const top = to[1] + 26 - v.h * g;
        for (let y = to[1] + 26; y > top; y -= 1) { const x = v.x + Math.sin(y * 0.25 + v.ph) * 3; ctx.fillStyle = '#2f6a3a'; ctx.fillRect(Math.round(x) - 1, Math.round(y), 3, 1); ctx.fillStyle = '#5fae46'; ctx.fillRect(Math.round(x), Math.round(y), 1, 1); }
        for (let y = to[1] + 20; y > top; y -= 9) { const x = v.x + Math.sin(y * 0.25 + v.ph) * 3; ctx.fillStyle = '#8fdb64'; ctx.fillRect(Math.round(x) + 1, Math.round(y), 3, 2); }
        if (t > 0.6) { const x = v.x + Math.sin(top * 0.25 + v.ph) * 3; ctx.fillStyle = '#ff8fa3'; ctx.fillRect(Math.round(x) - 2, Math.round(top) - 2, 5, 5); ctx.fillStyle = '#fff3a1'; ctx.fillRect(Math.round(x), Math.round(top), 1, 1); }
      }
    });
    b.shake = 0.3; b.burst(to, ['#8fdb64', '#ff8fa3', '#fff3a1', '#5fae46'], 22, 70, 40);
    await wait(200);
  },
  // Aeonyx: a great clock face appears and its hands spin backwards
  async rewind(b, side, from) {
    tones([[1046, 0, 0.1], [988, 0.12, 0.1], [880, 0.24, 0.1], [784, 0.36, 0.1], [698, 0.48, 0.1], [659, 0.6, 0.3]], 'triangle', 0.08);
    await fxOverlay(b, 1100, t => {
      ctx.fillStyle = `rgba(255,220,140,${0.25 * Math.sin(t * Math.PI)})`; ctx.fillRect(0, 0, W, H);
      const cx = from[0], cy = from[1] - 10, r = 26;
      ctx.globalAlpha = Math.sin(t * Math.PI); ctx.strokeStyle = '#e8b84a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.fillStyle = '#fff0b0'; ctx.fillRect(Math.round(cx + Math.cos(a) * (r - 4)), Math.round(cy + Math.sin(a) * (r - 4)), 2, 2); }
      const a1 = -t * 14, a2 = -t * 3;
      ctx.strokeStyle = '#5a3a6a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a1) * (r - 6), cy + Math.sin(a1) * (r - 6)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a2) * (r - 12), cy + Math.sin(a2) * (r - 12)); ctx.stroke();
      ctx.globalAlpha = 1;
      for (let i = 0; i < 4; i++) { const y = ((i * 47 - t * 400) % H + H) % H; ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, y, W, 2); }
    });
    b.burst([from[0], from[1] - 10], ['#fff0b0', '#e8b84a', '#ffffff'], 16, 50);
  },
  // Aeonyx: everything stops. The colour drains out, a clock strikes, and the moment breaks
  async stillhour(b, side, from, to) {
    tones([[784, 0, 0.6], [784, 0.7, 0.6]], 'sine', 0.12);
    await fxOverlay(b, 1300, t => {
      const img = ctx.getImageData(0, 0, W, H), d = img.data, k = Math.min(1, t * 3);
      for (let i = 0; i < d.length; i += 4) { const g = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; d[i] = d[i] + (g * 0.85 - d[i]) * k; d[i + 1] = d[i + 1] + (g * 0.92 - d[i + 1]) * k; d[i + 2] = d[i + 2] + (g * 1.1 - d[i + 2]) * k; }
      ctx.putImageData(img, 0, 0);
      const cx = W / 2, cy = 70, r = 40 + Math.sin(t * Math.PI) * 4;
      ctx.globalAlpha = Math.min(1, t * 3) * (t > 0.85 ? (1 - t) / 0.15 : 1);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(cx + Math.cos(a) * (r - 6)) - 1, Math.round(cy + Math.sin(a) * (r - 6)) - 1, 3, 3); }
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - r + 10); ctx.moveTo(cx, cy); ctx.lineTo(cx + r - 16, cy); ctx.stroke();
      ctx.globalAlpha = 1;
    }, true);
    b.flash = { c: '#ffffff', t: G.time }; b.shake = 0.4; Snd.sfx('shatter');
    b.burst(to, ['#ffffff', '#e8dcff', '#fff0b0'], 26, 100);
    await wait(250);
  },
  // Orrerix: space itself tears open across the target, full of stars, then slams shut
  async riftrend(b, side, from, to) {
    tones([[110, 0, 1, 3], [164, 0.1, 0.9, 2.5]], 'sawtooth', 0.06); Snd.sfx('ghost');
    const pts = Array.from({ length: 9 }, (_, i) => [to[0] - 40 + i * 10, to[1] - 2 + (i % 2 ? -6 : 6) * (0.5 + Math.random() * 0.5)]);
    await fxOverlay(b, 1100, t => {
      const open = t < 0.7 ? Math.sin(t / 0.7 * Math.PI / 2) : 1 - (t - 0.7) / 0.3;
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      for (const [x, y] of pts) ctx.lineTo(x, y - 14 * open);
      for (const [x, y] of pts.slice().reverse()) ctx.lineTo(x, y + 14 * open);
      ctx.closePath(); ctx.fillStyle = '#0a0620'; ctx.fill(); ctx.strokeStyle = '#b08af0'; ctx.lineWidth = 2; ctx.stroke(); ctx.strokeStyle = '#62d8f0'; ctx.lineWidth = 1; ctx.stroke();
      ctx.save(); ctx.clip();
      for (let i = 0; i < 26; i++) star4(ctx, to[0] - 40 + ((i * 37 + t * 60) % 80), to[1] - 12 + ((i * 13) % 24), i % 4 ? 0 : 1, i % 3 ? '#ffffff' : '#c8d0ff');
      ctx.restore();
    });
    b.flash = { c: '#b08af0', t: G.time }; b.shake = 0.5; b.burst(to, ['#b08af0', '#62d8f0', '#ffffff'], 24, 90);
    await wait(250);
  },
  // Dialtle / Solistoise: a great stone sundial slams down from the sky
  async dialslam(b, side, from, to) {
    tones([[300, 0, 0.5, 0.4]], 'triangle', 0.15);
    await fxOverlay(b, 620, t => {
      const y = -30 + (to[1] - 4 + 30) * Math.min(1, t * t * 1.6), cx = to[0];
      ctx.fillStyle = '#2a1f2a'; ctx.beginPath(); ctx.ellipse(cx, y, 24, 9, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#d8b478'; ctx.beginPath(); ctx.ellipse(cx, y - 1, 22, 7.5, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#f0dcaa'; ctx.beginPath(); ctx.ellipse(cx, y - 1, 17, 5.5, 0, 0, 7); ctx.fill();
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.fillStyle = '#5a3a6a'; ctx.fillRect(Math.round(cx + Math.cos(a) * 14), Math.round(y - 1 + Math.sin(a) * 4.5), 1, 1); }
      ctx.fillStyle = '#2a1f2a'; ctx.fillRect(cx - 1, y - 13, 3, 12); ctx.fillStyle = '#e8b84a'; ctx.fillRect(cx, y - 12, 1, 11);
    });
    Snd.sfx('stone'); b.shake = 0.5; b.burst([to[0], to[1] + 10], ['#d8b478', '#a07a4e', '#f0dcaa'], 20, 70, 60);
    await wait(250);
  },
  // Conifur: a whole pine tree topples onto the target
  async timberfall(b, side, from, to) {
    Snd.sfx('leaf');
    await fxOverlay(b, 700, t => {
      const a = -Math.min(1, t * t * 1.5) * 1.25, bx = to[0] + 28, by = to[1] + 24;
      ctx.save(); ctx.translate(bx, by); ctx.rotate(a);
      ctx.fillStyle = '#2a1f2a'; ctx.fillRect(-3, -60, 7, 60); ctx.fillStyle = '#8a5a34'; ctx.fillRect(-2, -60, 5, 60);
      for (let i = 0; i < 4; i++) { const w = 24 - i * 5; ctx.fillStyle = '#1f4a2a'; ctx.fillRect(-w / 2 - 1, -62 + i * 10, w + 2, 12); ctx.fillStyle = '#3f8a3d'; ctx.fillRect(-w / 2, -61 + i * 10, w, 10); ctx.fillStyle = '#5fae46'; ctx.fillRect(-w / 2, -61 + i * 10, w, 2); }
      ctx.restore();
    });
    Snd.sfx('ground'); b.shake = 0.5; b.burst([to[0], to[1] + 12], ['#3f8a3d', '#8a5a34', '#5fae46', '#b8874a'], 24, 80, 70);
    await wait(250);
  },
  // Bellwether: a spinning drill of steel
  async hornspiral(b, side, from, to) {
    Snd.sfx('iron'); tones([[600, 0, 0.5, 2], [900, 0.1, 0.4, 2]], 'square', 0.05);
    await b.lunge(side);
    const dx = to[0] - from[0], dy = to[1] - from[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    await fxOverlay(b, 650, t => {
      const u = Math.min(1, t * 1.5), hx0 = from[0] + dx * u, hy0 = from[1] - 6 + (dy + 6) * u;
      for (let k = 12; k >= 0; k--) {
        const r = 1 + k * 0.75, cx = hx0 - ux * k * 2.2, cy = hy0 - uy * k * 2.2;
        ctx.fillStyle = (Math.floor(k / 2 + t * 40) % 2) ? '#e8ecf4' : '#6a7488'; ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.75, Math.atan2(uy, ux), 0, 7); ctx.fill();
      }
      ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(hx0), Math.round(hy0), 2, 2);
      for (let k = 0; k < 4; k++) { const q = (t * 7 + k * 0.25) % 1; ctx.fillStyle = 'rgba(232,236,244,.6)'; ctx.fillRect(Math.round(hx0 - ux * (30 + q * 20) + Math.sin(k * 3) * 8), Math.round(hy0 - uy * (30 + q * 20) + Math.cos(k * 3) * 6), 4, 1); }
    });
    b.shake = 0.35; b.burst(to, ['#e8ecf4', '#8a94a8', '#ffe070'], 20, 80);
  },
  // Clankit / Bellwether: the toll of a great bell, in rings of sound
  async belltoll(b, side, from, to) {
    tones([[392, 0, 1.2], [784, 0, 0.9], [1175, 0.02, 0.6]], 'sine', 0.12);
    await fxOverlay(b, 900, t => {
      const sw2 = Math.sin(t * 18) * 0.35 * (1 - t), bx = from[0], by = from[1] - 34;
      ctx.save(); ctx.translate(bx, by); ctx.rotate(sw2); ctx.globalAlpha = t > 0.8 ? (1 - t) * 5 : 1;
      ctx.fillStyle = '#2a1f2a'; ctx.beginPath(); ctx.moveTo(-8, 12); ctx.quadraticCurveTo(-8, -2, 0, -3); ctx.quadraticCurveTo(8, -2, 8, 12); ctx.closePath(); ctx.fill(); ctx.fillRect(-10, 11, 21, 3);
      ctx.fillStyle = '#e8b84a'; ctx.beginPath(); ctx.moveTo(-7, 11); ctx.quadraticCurveTo(-7, -1, 0, -2); ctx.quadraticCurveTo(7, -1, 7, 11); ctx.closePath(); ctx.fill(); ctx.fillRect(-9, 11, 19, 2);
      ctx.fillStyle = '#fff0b0'; ctx.fillRect(-4, 1, 2, 8); ctx.fillStyle = '#8a5a24'; ctx.fillRect(-1, 13, 3, 3);
      ctx.restore(); ctx.globalAlpha = 1;
      for (let i = 0; i < 3; i++) { const u = t * 1.4 - i * 0.2; if (u <= 0 || u > 1) continue; ctx.strokeStyle = `rgba(255,236,160,${1 - u})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u, 8 + u * 22, 6 + u * 14, 0, 0, 7); ctx.stroke(); }
    });
    b.shake = 0.25; b.burst(to, ['#ffe070', '#ffffff'], 12, 60);
  },
  // Basalisk: black basalt columns punch up out of glowing ground
  async basaltcrush(b, side, from, to) {
    Snd.sfx('ground'); Snd.sfx('ember');
    const cols = Array.from({ length: 6 }, (_, i) => ({ x: to[0] - 25 + i * 10, h: 22 + ((i * 7) % 4) * 8, d: i * 0.06 }));
    await fxOverlay(b, 900, t => {
      ctx.fillStyle = `rgba(255,110,40,${0.5 * Math.sin(t * Math.PI)})`; ctx.fillRect(to[0] - 34, to[1] + 22, 68, 6);
      for (const c of cols) { const g = Math.max(0, Math.min(1, (t - c.d) * 4)), h = c.h * g, y = to[1] + 26 - h; ctx.fillStyle = '#1d1626'; ctx.fillRect(c.x - 5, y - 1, 10, h + 1); ctx.fillStyle = '#3a3a4a'; ctx.fillRect(c.x - 4, y, 8, h); ctx.fillStyle = '#5a5a6e'; ctx.fillRect(c.x - 4, y, 3, h); ctx.fillStyle = '#ff8a3a'; ctx.fillRect(c.x - 4, y, 8, 1); }
    });
    b.shake = 0.5; b.burst(to, ['#ff8a3a', '#3a3a4a', '#ffcf5a'], 22, 80, 60);
    await wait(200);
  },
  // Wickfly / Lampyra: a cloud of firefly lights loops through the air and swarms the target
  async lightswarm(b, side, from, to) {
    tones([[1760, 0, 0.08], [2093, 0.1, 0.08], [1760, 0.2, 0.08], [2349, 0.3, 0.1]], 'square', 0.03);
    await fxOverlay(b, 1000, t => {
      for (let i = 0; i < 16; i++) { const u = Math.min(1, Math.max(0, t * 1.3 - i * 0.02)), a = i * 0.7 + t * 9; const x = from[0] + (to[0] - from[0]) * u + Math.cos(a) * 14 * (1 - u * 0.6), y = from[1] + (to[1] - from[1]) * u + Math.sin(a) * 10 * (1 - u * 0.6) - Math.sin(u * Math.PI) * 24; ctx.fillStyle = 'rgba(255,240,150,.35)'; ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 4, 4); ctx.fillStyle = i % 3 ? '#fff3a0' : '#c8ff8a'; ctx.fillRect(Math.round(x), Math.round(y), 2, 2); }
    });
    b.burst(to, ['#fff3a0', '#c8ff8a', '#ffffff'], 18, 60);
  }
};
{
  const mf0 = Battle.prototype.moveFx;
  Battle.prototype.moveFx = async function (side, mv) {
    const fx = SIG_FX[mvId(mv)];
    if (!fx) return mf0.call(this, side, mv);
    const from = this.pos(side), to = this.pos(side === 'me' ? 'foe' : 'me');
    return fx(this, side, from, to);
  };
  // status signatures (no damage) play their scene before their effect
  Battle.prototype.statusFx = async function (side, mv) {
    const fx = SIG_FX[mvId(mv)];
    if (fx) await fx(this, side, this.pos(side), this.pos(side === 'me' ? 'foe' : 'me'));
  };
}
