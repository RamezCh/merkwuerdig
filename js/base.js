// The word base: 20,000 words by frequency plus words for living here. Loaded only when needed.
(() => {
const P = [], D = {n: 'noun', v: 'verb', a: 'adj', d: 'other', o: 'other'}, K = {n: 'Noun', v: 'Verb', a: 'Adjective', d: 'Adverb', o: 'Small word'}, ART = {r: 'der', e: 'die', s: 'das'};
let life = [], list = null, ready = null, dir = 'js/base/';
const flat = x => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
const one = (l, i) => { const [word, a, plural, k, en, ipa] = l.split('|'); return {i, word, article: ART[a[0]] || '', plural, pos: D[k], kind: K[k], en, ipa, key: (a ? a[0] + ' ' : '') + word}; };
// Bands by how common a word is.
const BANDS = [['First 1,000', 0, 1000], ['1,000 to 3,000', 1000, 3000], ['3,000 to 5,000', 3000, 5000], ['5,000 to 10,000', 5000, 10000], ['10,000 to 20,000', 10000, 20000]];
function load() {
  return ready || (ready = Promise.all(['1', '2', '3', '4', 'life'].map(f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = dir + f + '.js'; s.onload = ok; s.onerror = no; document.head.append(s); }))).then(() => { list = P.flat().map(one); for (const w of list) w.find = ' ' + flat(w.word) + ' | ' + flat(w.en.replace(/\([^)]*\)/g, '')).replace(/[;,/]/g, ' |').replace(/ to /g, ' ') + ' '; const by = new Map(list.map(w => [w.key, w])); life = life.map(([name, l]) => ({name, words: l.map(k => by.get(k)).filter(Boolean)})); return list; }).catch(e => { ready = null; throw e; }));
}
// Best matches first: the word itself, then an exact meaning, then the start of a word, always the more common first
function search(q, max = 6) {
  if (!list) return []; const t = flat(q.trim()).replace(/^(der|die|das|to|a|the) (?=\S)/, ''); if (t.length < 2) return []; const hit = [[], [], [], []];
  for (const w of list) { if (!w.find.includes(' ' + t)) continue; const d = flat(w.word); (d === t ? hit[0] : w.find.includes('| ' + t + ' |') || w.find.endsWith('| ' + t + ' ') ? hit[1] : d.startsWith(t) ? hit[2] : hit[3]).push(w); }
  return hit.flat().slice(0, max);
}
window.Base = {part: (n, t) => { P[n] = t.split('\n'); }, life: l => { life = l; }, topics: () => life, load, search, all: () => list, BANDS, flat};
})();
