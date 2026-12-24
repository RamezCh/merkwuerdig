// Opens the app from this device at once. A new version is fetched as a whole in the background and waits until you take it.
importScripts('js/version.js');
const CACHE = 'merkwuerdig-' + VERSION;
const FILES = ["./", "style.css", "icon.svg", "manifest.webmanifest", "icon-192.png", "js/mouth.js", "js/wiktionary.js", "js/samples.js", "js/phrases.js", "js/sets.js", "js/situations.js", "js/situation-scenes.js", "js/scenes.js", "js/lab.js", "js/pictures.js", "js/compose.js", "js/idiom-art.js", "js/grammar.js", "js/import.js", "js/bench.js", "js/base.js", "js/pairs.js", "js/voice.js", "js/trainer.js", "js/base/1.js", "js/base/2.js", "js/base/3.js", "js/base/4.js", "js/base/life.js", "js/lessons-de.js", "js/lessons.js", "js/learn.js", "js/version.js", "js/i18n.js", "js/de.js", "js/folder.js", "js/home.js", "js/store.js", "js/app.js"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))));
self.addEventListener('message', e => { if (e.data === 'update') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('merkwuerdig-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  const keep = r => { if (r.ok && !u.search) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request, c))); } return r; }, here = key => caches.open(CACHE).then(c => c.match(key, {ignoreSearch: true}));
  if (u.origin === location.origin && u.href.startsWith(self.registration.scope)) e.respondWith(here(e.request.mode === 'navigate' ? './' : e.request).then(r => r || fetch(e.request).then(keep)));
  else if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(x => { if (x.ok || x.type === 'opaque') { const c = x.clone(); e.waitUntil(caches.open(CACHE).then(y => y.put(e.request, c))); } return x; })));
});
