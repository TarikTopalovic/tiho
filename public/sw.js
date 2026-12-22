// Keeps the site usable without a connection: files come from the cache when the network is gone, and pages fall
// back to the last copy of the start page. Same-origin GET requests only; nothing here is specific to any one page.
// ponytail: runtime caching with no clean-up; old hashed files stay until the browser evicts them (fine at this size).
const CACHE = 'v2'

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))

self.addEventListener('fetch', (e) => {
  const req = e.request
  const url = new URL(req.url)
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return // answers of the server are never saved
  if (req.mode === 'navigate') {
    // Pages: the network first, so a new version arrives at once; the saved copy of the page (or of the start page) when offline.
    e.respondWith(fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(req, copy))) }
      return res
    }).catch(() => caches.match(req).then((hit) => hit || caches.match('/'))))
    return
  }
  // Files have content hashes in their names, so a saved copy is always right (ignoreVary: the page saves its first files
  // itself, src/main.tsx, without the Origin header a module script sends, and a Vary: Origin answer would not match).
  e.respondWith(caches.match(req, { ignoreVary: true }).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(req, copy))) }
    return res
  })))
})
