// Keeps the app usable without a connection. The newest version always wins when you are online.
const CACHE = 'merkwuerdig-13';
const FILES = ["./", "style.css", "icon.svg", "manifest.webmanifest", "icon-192.png", "js/mouth.js", "js/wiktionary.js", "js/samples.js", "js/phrases.js", "js/sets.js", "js/situations.js", "js/situation-scenes.js", "js/scenes.js", "js/lab.js", "js/pictures.js", "js/compose.js", "js/grammar.js", "js/import.js", "js/bench.js", "js/base.js", "js/pairs.js", "js/voice.js", "js/trainer.js", "js/base/1.js", "js/base/2.js", "js/base/3.js", "js/base/4.js", "js/base/life.js", "js/lessons-de.js", "js/lessons.js", "js/learn.js", "js/store.js", "js/app.js"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('merkwuerdig-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  const keep = r => { if (r.ok && !u.search) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; };
  if (u.origin === location.origin) e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(keep).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('./'))));
  else if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(keep)));
});
