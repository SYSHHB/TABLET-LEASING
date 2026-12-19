// Always fetch the newest files; the saved copy is used only when there is no internet.
// Microsoft sign-in and booking data are on other domains and are never saved here.
const CACHE = 'ipad-syshhb-v27';
const FILES = ['./', 'index.html', 'app.css', 'syshhb-ui.js?v=1', 'syshhb-ui.css?v=1', 'app.js', 'config.js', 'crest.png', 'jawi.png', 'icon.png', 'manifest.webmanifest', 'app-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith('ipad-syshhb-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  url.search = ''; url.hash = '';
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(res => { // ask the server every time, so updates show at once
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(url.href, copy)); }
    return res;
  }).catch(() => caches.match(url.href).then(hit => hit || Response.error())));
});
