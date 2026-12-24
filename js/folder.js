// Keeps your words in a folder you choose on your own computer. Chrome, Edge and other Chromium browsers on Windows, Mac and Linux.
(() => {
const FILE = 'merkwuerdig.json', LIST = 'merkwuerdig-words.csv';
let api = {}, dir = null, seen = 0, timer = 0, busy = null, again = false;
const F = {state: 'off', name: '', at: 0};
// The browser remembers the folder itself, not only its name
const kv = (mode, f) => new Promise((ok, no) => { const r = indexedDB.open('merkwuerdig-folder', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onerror = () => no(r.error); r.onsuccess = () => { let t, q; try { t = r.result.transaction('kv', mode); q = f(t.objectStore('kv')); } catch (e) { return no(e); } t.oncomplete = () => { r.result.close(); ok(q && q.result); }; t.onerror = () => no(t.error); }; });
const can = () => typeof window.showDirectoryPicker === 'function';
const set = (state, x) => { const was = F.state; Object.assign(F, {state, ...x}); if (was !== state) api.redraw(); };
async function put(name, text) { const h = await dir.getFileHandle(name, {create: true}), w = await h.createWritable(); await w.write(text); await w.close(); return (await h.getFile()).lastModified; }
// Takes in what another computer or a copy has written since we last looked. A file that cannot be read is never overwritten.
async function pull() {
  let f; try { f = await (await dir.getFileHandle(FILE)).getFile(); } catch (e) { if (e.name === 'NotFoundError') return; throw e; }
  if (f.lastModified === seen) return; let j; try { j = JSON.parse(await f.text()); if (j.app !== 'germanlab' || !Array.isArray(j.cards)) throw 0; } catch (e) { throw Object.assign(new Error('unreadable'), {name: 'Unreadable'}); }
  await api.absorb(j); seen = f.lastModified;
}
async function sync() {
  if (!dir || !['on', 'saving'].includes(F.state)) return; if (busy) { again = true; return busy; }
  busy = (async () => { try { await pull(); seen = await put(FILE, api.dump()); await put(LIST, api.csv()).catch(() => {}); F.at = Date.now(); api.saved(); } catch (e) { set(e.name === 'NotAllowedError' ? 'ask' : e.name === 'Unreadable' ? 'unreadable' : 'lost'); } })();
  await busy; busy = null; if (again) { again = false; touch(); }
}
function touch() { if (F.state !== 'on' || !dir) return; clearTimeout(timer); timer = setTimeout(sync, 2500); }
async function pick() {
  let d; try { d = await window.showDirectoryPicker({id: 'merkwuerdig', mode: 'readwrite', startIn: 'documents'}); } catch (e) { return; }
  dir = d; seen = 0; await kv('readwrite', s => s.put(d, 'dir')).catch(() => {}); F.name = d.name; set('on'); await sync(); if (F.state === 'on') api.toast(`Your words are now saved in the folder „${d.name}“.`); api.redraw();
}
async function resume() { if (!dir) return pick(); let p; try { p = await dir.requestPermission({mode: 'readwrite'}); } catch (e) { p = 'denied'; } if (p === 'granted') { set('on'); await sync(); api.redraw(); } else api.toast('The browser did not get access to the folder.'); }
async function stop() { clearTimeout(timer); dir = null; await kv('readwrite', s => s.delete('dir')).catch(() => {}); set('off', {name: ''}); }
async function start(a) {
  api = a; if (!can()) { F.state = 'no'; return; }
  try { dir = await kv('readonly', s => s.get('dir')); } catch (e) {} if (!dir) return; F.name = dir.name;
  const p = await dir.queryPermission({mode: 'readwrite'}).catch(() => 'denied'); if (p === 'granted') { set('on'); sync(); } else set('ask');
  document.addEventListener('visibilitychange', () => { if (F.state === 'on') sync(); });
}
window.Folder = {F, FILE, start, touch, can, act: {folderpick: pick, folderresume: resume, folderstop: stop, foldernow: () => sync().then(() => { if (F.state === 'on') api.toast('Saved in your folder.'); })}};
})();
