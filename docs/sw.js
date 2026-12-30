// Keeps Lantern Wilds on the device so it plays with no connection.
// Cache first: the game opens instantly offline; a new version is fetched in the background and
// takes over from the next launch (or at once, if you are still on the title screen).
const VER = '2a622f3073c6', CACHE = 'lantern-wilds-' + VER;
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"];
// every file is fetched fresh, past the phone's own cache and the servers' (the ?v= makes it a new address
// to them), and the page must carry this build's stamp, or the update is abandoned and tried again next launch
const fresh = f => fetch(new Request(f + '?v=' + VER, { cache: 'reload' })).then(async r => {
  if (!r.ok) throw new Error(f + ' ' + r.status);
  if ((f === './' || f === './index.html') && !(await r.clone().text()).includes(VER)) throw new Error('stale ' + f);
  return r;
});
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => fresh(f).then(r => c.put(f, r))))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).catch(() => caches.match('./index.html'))));
});
