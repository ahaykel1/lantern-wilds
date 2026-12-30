#!/usr/bin/env python3
"""Build a single-file, fully offline copy of Lantern Wilds.

  python3 tools/build_offline.py OUT.html [--seed SAVE.json] [--pwa]

- inlines every script from index.html, in order
- swaps the Google Fonts link for the pixel font embedded as base64
- saves only on the device (the cloud save needs Claude, so it is skipped)
- --seed: a save to start from, used when it is newer than the device's own save
- --pwa: also writes manifest.webmanifest and sw.js beside OUT.html, so the page
  can be added to a phone's Home Screen and keeps working with no connection
"""
import argparse, base64, hashlib, json, re
from pathlib import Path

root = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser()
ap.add_argument('out')
ap.add_argument('--seed')
ap.add_argument('--pwa', action='store_true')
ap.add_argument('--font', default=str(root / 'tools' / 'press-start-2p-latin-400-normal.woff2'))
a = ap.parse_args()
out, seed = Path(a.out), (json.loads(Path(a.seed).read_text()) if a.seed else None)

html = (root / 'index.html').read_text()

# 1. font: drop the three Google Fonts tags, embed the face instead
html, n = re.subn(r'<link rel="preconnect"[^>]*>\n|<link href="https://fonts\.googleapis\.com[^>]*>\n', '', html)
assert n == 3, n
face = "@font-face{font-family:'Press Start 2P';font-style:normal;font-weight:400;font-display:block;src:url(data:font/woff2;base64,%s) format('woff2')}\n" % base64.b64encode(Path(a.font).read_bytes()).decode()
html = html.replace('<style>\n', '<style>\n' + face, 1)

# 2. scripts: inline each one
def inline(m):
    src = (root / m.group(1)).read_text()
    if m.group(1) == 'js/main.js':
        old = "try { const s = localStorage.getItem(SAVE_KEY); this.local = s ? JSON.parse(s) : null; } catch (e) { this.local = null; }"
        new = ("try { const s = localStorage.getItem(SAVE_KEY); this.local = s ? JSON.parse(s) : null; } catch (e) { this.local = null; }\n"
               "    const seed = window.LW_SEED; if (seed && (!this.local || (seed.t || 0) > (this.local.t || 0))) { this.local = seed; try { localStorage.setItem(SAVE_KEY, JSON.stringify(seed)); } catch (e) {} }")
        assert src.count(old) == 1
        src = src.replace(old, new)
    assert '</script' not in src
    return '<script>\n' + src + '\n</script>'
html, n = re.subn(r'<script src="([^"]+)"></script>', inline, html)
assert n >= 14, n

# 3. the seed save, ahead of the game scripts
if seed is not None:
    blob = json.dumps(seed, separators=(',', ':')).replace('</', '<\\/')
    html = html.replace('<script>\n', '<script>window.LW_SEED = %s;</script>\n<script>\n' % blob, 1)

# 4. home-screen app: manifest, icon, and a service worker that keeps every file on the device
if a.pwa:
    head = ('<link rel="manifest" href="manifest.webmanifest">\n'
            '<link rel="icon" type="image/png" href="icons/icon-192.png">\n'
            '<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n'
            '<meta name="theme-color" content="#14302b">\n'
            '<meta name="mobile-web-app-capable" content="yes">\n'
            '<meta name="apple-mobile-web-app-capable" content="yes">\n'
            '<meta name="apple-mobile-web-app-title" content="Lantern Wilds">\n'
            '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n')
    html = html.replace('<style>\n', head + '<style>\n', 1)
    # register the offline helper; when a new version takes over while you are still on the title screen,
    # reload straight into it (mid-game it waits for the next launch, so no unsaved progress is lost)
    reg = ("<script>if ('serviceWorker' in navigator && window.isSecureContext && location.protocol !== 'file:') {"
           " addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => {}));"
           " let had = !!navigator.serviceWorker.controller;"
           " navigator.serviceWorker.addEventListener('controllerchange', () => { if (!had) { had = true; return; }"
           " try { if (G.scenes.length === 1 && G.scenes[0] instanceof Title) location.reload(); } catch (e) {} }); }</script>\n")
    html = html.replace('</body>', reg + '</body>', 1)
else:
    html = html.replace('<title>Lantern Wilds</title>', '<title>Lantern Wilds (offline)</title>', 1)

assert 'https://' not in html and 'http://' not in html, 'external link left in page'
if a.pwa:
    # the build's own stamp: the offline helper checks the page it downloads carries it, so a stale copy
    # from a cache along the way can never be stored as the new version
    ver = hashlib.sha256(html.encode()).hexdigest()[:12]
    html = html.replace('<meta name="theme-color"', '<meta name="lw-build" content="%s">\n<meta name="theme-color"' % ver, 1)
    assert ver in html
out.write_text(html)

if a.pwa:
    d = out.parent
    (d / 'manifest.webmanifest').write_text(json.dumps({
        'name': 'Lantern Wilds', 'short_name': 'Lantern Wilds', 'description': 'A pixel-art creature-catching adventure.',
        'start_url': './', 'scope': './', 'display': 'standalone', 'orientation': 'portrait',
        'background_color': '#14302b', 'theme_color': '#14302b',
        'icons': [{'src': 'icons/icon-192.png', 'sizes': '192x192', 'type': 'image/png', 'purpose': 'any maskable'},
                  {'src': 'icons/icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any maskable'}]}, indent=2) + '\n')
    files = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png']
    (d / 'sw.js').write_text(f"""// Keeps Lantern Wilds on the device so it plays with no connection.
// Cache first: the game opens instantly offline; a new version is fetched in the background and
// takes over from the next launch (or at once, if you are still on the title screen).
const VER = '{ver}', CACHE = 'lantern-wilds-' + VER;
const FILES = {json.dumps(files)};
// every file is fetched fresh, past the phone's own cache and the servers' (the ?v= makes it a new address
// to them), and the page must carry this build's stamp, or the update is abandoned and tried again next launch
const fresh = f => fetch(new Request(f + '?v=' + VER, {{ cache: 'reload' }})).then(async r => {{
  if (!r.ok) throw new Error(f + ' ' + r.status);
  if ((f === './' || f === './index.html') && !(await r.clone().text()).includes(VER)) throw new Error('stale ' + f);
  return r;
}});
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => fresh(f).then(r => c.put(f, r))))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {{
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, {{ ignoreSearch: true }}).then(hit => hit || fetch(e.request).catch(() => caches.match('./index.html'))));
}});
""")
print(out, len(html), 'bytes;', n, 'scripts inlined;', 'with seed save;' if seed else 'no seed save;', 'home-screen app' if a.pwa else 'single file')
