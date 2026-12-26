const CACHE = 'rackroll-v21';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
// Network first, but never wait on it for long. Was: plain network-first with no time
// limit, so on a weak garage signal the app sat on a blank screen until the request
// finally failed. Now the network gets NET_TIMEOUT_MS; if it hasn't answered, the cached
// copy is served and the download keeps going in the background (waitUntil), so the next
// open has the fresh version. With nothing cached yet, it waits for the network as before.
const NET_TIMEOUT_MS = 1500;
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const page = e.request.mode === 'navigate' && /^[^?#]*\/(index\.html)?([?#]|$)/.test(e.request.url); // "./?focus=upper" (a shortcut) is the same page as "./"
  const network = fetch(e.request).then(resp => {
    // v52: only a good answer replaces the offline copy (an error page used to be saved as the app)
    // the font stylesheet comes from another site, so its answer is "opaque" (never ok): kept too, or a weak signal holds the screen blank
    if (resp.ok || (resp.type === 'opaque' && !page)) { const cp = resp.clone(); caches.open(CACHE).then(c => c.put(page ? './' : e.request, cp)); }
    return resp;
  });
  e.waitUntil(network.then(() => {}, () => {}));
  e.respondWith((async () => {
    const cached = await caches.match(page ? './' : e.request);
    if (!cached) {
      try { return await network; }
      catch (err) { return (await caches.match('./index.html')) || Response.error(); }
    }
    const fresh = await Promise.race([
      network.then(r => (r.ok ? r : null), () => null),
      new Promise(res => setTimeout(() => res(null), NET_TIMEOUT_MS))
    ]);
    return fresh || cached;
  })());
});
