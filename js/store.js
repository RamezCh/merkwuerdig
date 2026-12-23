// Cards live in this browser (IndexedDB). Nothing is sent anywhere.
(() => {
let db = null;
const open = new Promise(res => {
  try { const r = indexedDB.open('germanlab', 1); r.onupgradeneeded = () => r.result.createObjectStore('cards', {keyPath: 'id'}); r.onsuccess = () => { db = r.result; res(); }; r.onerror = () => res(); } catch (e) { res(); }
});
const run = (mode, f) => open.then(() => new Promise((res, rej) => {
  if (!db) return res(null);
  const t = db.transaction('cards', mode), q = f(t.objectStore('cards'));
  t.oncomplete = () => res(q && q.result); t.onerror = t.onabort = () => rej(t.error || new Error('Storage failed'));
}));
window.Store = {ready: () => open.then(() => !!db), all: () => run('readonly', s => s.getAll()).then(x => x || []), put: c => run('readwrite', s => s.put(c)), del: id => run('readwrite', s => s.delete(id))};
})();
