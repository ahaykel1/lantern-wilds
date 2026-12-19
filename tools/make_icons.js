// Draws the home-screen icons from the game's own sprites: node tools/make_icons.js docs/icons
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const dir = process.argv[2] || 'docs/icons'; fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch(); const pg = await b.newPage();
  await pg.goto('file://' + path.resolve(__dirname, '..', 'index.html')); await pg.waitForTimeout(800);
  for (const [name, n] of [['icon-512.png', 512], ['icon-192.png', 192], ['apple-touch-icon.png', 180]]) {
    const url = await pg.evaluate(n => {
      const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
      const g = x.createRadialGradient(n / 2, n * 0.42, n * 0.05, n / 2, n * 0.5, n * 0.75); g.addColorStop(0, '#3f7a62'); g.addColorStop(0.55, '#1d4a3e'); g.addColorStop(1, '#0d211d');
      x.fillStyle = g; x.fillRect(0, 0, n, n);
      const glow = x.createRadialGradient(n / 2, n * 0.5, 0, n / 2, n * 0.5, n * 0.36); glow.addColorStop(0, 'rgba(255,200,110,.55)'); glow.addColorStop(1, 'rgba(255,200,110,0)');
      x.fillStyle = glow; x.fillRect(0, 0, n, n);
      const s = Math.floor(n * 0.7 / 48); const w = 48 * s;
      x.fillStyle = 'rgba(10,25,20,.45)'; x.beginPath(); x.ellipse(n / 2, n / 2 + w * 0.44, w * 0.3, w * 0.06, 0, 0, 7); x.fill();
      x.drawImage(monSprite('emberkit', 48), Math.round((n - w) / 2), Math.round((n - w) / 2), w, w);
      return c.toDataURL('image/png');
    }, n);
    fs.writeFileSync(path.join(dir, name), Buffer.from(url.split(',')[1], 'base64'));
  }
  console.log('icons written to', dir); await b.close();
})();
