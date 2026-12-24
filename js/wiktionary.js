// Reads the German Wiktionary (CC BY-SA) and turns an entry into card data. No key, no server.
(() => {
const API = 'https://de.wiktionary.org/w/api.php?origin=*&format=json&formatversion=2&';
const COMMONS = 'https://commons.wikimedia.org/w/api.php?origin=*&format=json&formatversion=2&';
const get = async (base, q) => {
  // Wiktionary asks to slow down with a 429 when many words are added at once: wait and try again
  let r; for (const wait of [3, 8, 20, 30, 0]) { r = await fetch(base + new URLSearchParams(q)); if (r.status !== 429 || !wait) break; Wikt.waiting = true; await new Promise(f => setTimeout(f, 1000 * wait)); } Wikt.waiting = false;
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
};
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const uniq = a => [...new Set(a.filter(Boolean))];

const LABEL = {'ugs.': 'umgangssprachlich', 'trans.': 'mit Objekt', 'intrans.': 'ohne Objekt', 'refl.': 'reflexiv', 'va.': 'veraltet', 'übertr.': 'übertragen'};
function clean(s) {
  s = s.replace(/<ref[^>]*\/>/g, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/g, '').replace(/<!--[\s\S]*?-->/g, '');
  for (let i = 0; i < 5 && s.includes('{{'); i++)
    s = s.replace(/\{\{([^{}]*)\}\}/g, (_, t) => {
      const [name, ...a] = t.split('|');
      if (name === 'K') { const l = a.filter(x => !/=/.test(x) && x).map(x => LABEL[x] || x); return l.length ? `(${l.join(', ')}) ` : ''; }
      return LABEL[name] ? `(${LABEL[name]}) ` : '';
    });
  return s.replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/\[https?:\S+ ([^\]]*)\]/g, '$1').replace(/'{2,}/g, '')
    .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,;:!?])/g, '$1').trim();
}
// Lines under a heading such as {{Bedeutungen}}
function section(text, name) {
  const m = text.match(new RegExp('\\{\\{' + name + '\\}\\}[^\\n]*\\n([\\s\\S]*?)(?=\\n\\n\\{\\{|\\n\\{\\{[A-ZÄÖÜ][^|}]*\\}\\}\\s*\\n|\\n==|$)'));
  return m ? m[1].split('\n').filter(l => /^[:*]/.test(l)) : [];
}
function template(text, name) {
  const at = text.search(new RegExp('\\{\\{' + name));
  if (at < 0) return null;
  let depth = 0, end = at;
  for (; end < text.length; end++) {
    if (text.startsWith('{{', end)) { depth++; end++; }
    else if (text.startsWith('}}', end)) { depth--; end++; if (!depth) break; }
  }
  const out = {};
  for (const l of text.slice(at, end - 1).split('\n')) { const m = l.match(/^\|([^=]+)=(.*)$/); if (m) out[m[1].trim()] = m[2].trim(); }
  return out;
}
const num = l => l.replace(/^[:*]+\s*/, '').replace(/^\[[^\]]*\]\s*/, '');

function parseEntry(title, t) {
  const kind = (t.match(/\{\{Wortart\|([^|}]+)/) || [])[1] || '';
  const verb = template(t, 'Deutsch Verb Übersicht'), noun = template(t, 'Deutsch (?:Substantiv|Nachname|Toponym) Übersicht'), adj = template(t, 'Deutsch (?:Adjektiv|Adverb) Übersicht');
  const c = {word: title, pos: verb ? 'verb' : noun ? 'noun' : adj ? 'adj' : 'other', kind, src: 'https://de.wiktionary.org/wiki/' + encodeURIComponent(title)};
  const ipa = (t.match(/\{\{IPA\}\}([^\n]*)/) || [])[1] || '';
  c.ipa = ((ipa.match(/\{\{Lautschrift\|([^|}]+)/) || [])[1] || '').trim();
  const au = [...t.matchAll(/\{\{Audio\|([^|}]+)((?:\|[^}]*)?)\}\}/g)].filter(m => !/\|Audio/.test(m[2]));
  const best = au.find(m => !/spr=/.test(m[2])) || au[0];
  c.audio = best ? best[1].trim() : '';
  c.means = section(t, 'Bedeutungen').filter(l => /^:+\s*\[/.test(l)).map(l => clean(num(l))).filter(Boolean).slice(0, 6);
  c.examples = section(t, 'Beispiele').map(l => clean(num(l)).replace(/^„(.*)“\.?$/, '$1')).filter(x => x && x.length < 150 && !/Beispiele fehlen/.test(x)).slice(0, 4);
  const en = [...t.matchAll(/^\*?\s*\{\{en\}\}:?(.*)$/gm)].map(m => [...m[1].matchAll(/\{\{Ü\|en\|([^|}]+)/g)].map(x => x[1].trim()));
  c.en = uniq(en.slice(0, 2).flat()).slice(0, 3);
  c.idioms = uniq(section(t, 'Redewendungen').map(l => (l.match(/\[\[([^\]|#]+)/) || [])[1])).filter(x => /\s/.test(x)).slice(0, 20).map(text => ({text}));
  const fam = section(t, 'Wortbildungen').join('\n');
  const vl = fam.split('\n').filter(l => /Verb/.test(l)).join(' ') + section(t, 'Unterbegriffe').join(' ');
  if (verb) c.family = uniq([...vl.matchAll(/\[\[([^\]|]+)/g)].map(m => m[1])).filter(w => w !== title && w.endsWith(title)).slice(0, 24);
  const box = verb || noun || adj || {};
  c.pictures = Object.keys(box).filter(k => /^Bild/.test(k)).map(k => box[k].split('|')[0].trim()).filter(f => /\.(jpe?g|png|gif|webp|svg|tiff?)$/i.test(f)).map(f => f.replace(/_/g, ' '));
  if (verb) {
    const v = k => clean(verb[k] || '').replace(/^—$/, '');
    const aux = /sein/.test(verb.Hilfsverb || '') ? 'ist' : 'hat';
    c.parts = [title, v('Präsens_er, sie, es'), v('Präteritum_ich'), v('Partizip II') && aux + ' ' + v('Partizip II')].filter(Boolean);
  }
  if (noun) {
    const n = (k, s) => clean(noun[`${k} ${s}`] || noun[`${k} ${s} 1`] || '').replace(/^—$/, '');
    const g = (noun.Genus || noun['Genus 1'] || '').trim();
    c.article = {m: 'der', f: 'die', n: 'das'}[g] || (n('Nominativ', 'Plural') ? 'die' : '');
    c.pluralOnly = !n('Nominativ', 'Singular');
    c.cases = ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'].map(k => [k, n(k, 'Singular'), n(k, 'Plural')]);
  }
  if (adj) c.parts = [adj.Positiv || title, clean(adj.Komparativ || ''), adj.Superlativ && adj.Superlativ !== '—' ? 'am ' + clean(adj.Superlativ) : ''].filter(x => x && x !== '—');
  return c;
}
function parse(title, wikitext) {
  const de = wikitext.split(/^(?=== [^=])/m).filter(s => /\{\{Sprache\|Deutsch\}\}/.test(s.split('\n')[0]));
  const parts = de.flatMap(s => s.split(/^(?==== \{\{Wortart)/m).filter(x => x.startsWith('=== {{Wortart')));
  const isForm = p => /\{\{Wortart\|(Deklinierte Form|Konjugierte Form|Partizip II|Erweiterter Infinitiv|Komparativ|Superlativ)/.test(p.split('\n')[0]) && !/Übersicht/.test(p);
  const bases = uniq(parts.map(p => (p.match(/\{\{Grundformverweis[^|}]*\|(?:[^|}=]*=[^|}]*\|)*([^|}=]+)/) || [])[1]).map(b => b && b.split('#')[0].trim())), base = bases[0];
  return {bases, entries: parts.filter(p => !isForm(p)).map(p => parseEntry(title, p)), base};
}

// The conjugation tables live on a separate page, so forms come from the source and are never guessed.
function parseForms(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const want = {'Präsens': 1, 'Präteritum': 1, 'Perfekt': 1, 'Plusquamperfekt': 1, 'Futur I': 1}, out = {};
  let cur = '';
  const take = (k, i, cells) => { const v = (cells[i] || '').split(/,(?=\S)/)[0].replace(/^(ich|du|er\/sie\/es|wir|ihr|sie|es)\s+/, ''); if (v && v !== '—' && !(out[k] && out[k].length > 5)) (out[k] = out[k] || []).push(v); };
  for (const row of doc.querySelectorAll('tr')) {
    if (row.querySelector('table')) continue;
    const cells = [...row.cells].map(c => c.textContent.trim().replace(/\s+/g, ' '));
    const filled = cells.filter(Boolean);
    if (filled.length === 1 && /^[A-ZF]/.test(filled[0]) && !/^\d/.test(filled[0])) { cur = want[filled[0]] ? filled[0] : ''; continue; }
    if (!cur || !/^(?:[123]\. Person|(?:Sg|Pl)\. [123]\. Pers)/.test(cells[0] || '')) continue;
    take(cur, 1, cells);
    if (cur === 'Präteritum') take('Konjunktiv II', 2, cells);
  }
  for (const k in out) if (out[k].length !== 6) delete out[k];
  return Object.keys(out).length ? out : null;
}
async function page(titles) {
  const j = await get(API, {action: 'query', prop: 'revisions', rvprop: 'content', rvslots: 'main', redirects: 1, titles: titles.join('|')});
  const by = {};
  for (const p of (j.query && j.query.pages) || []) if (!p.missing && p.revisions) by[p.title] = p.revisions[0].slots.main.content;
  return by;
}
// The entries of many words with few requests, by word
async function many(list) {
  const out = {}; list = uniq(list);
  for (let i = 0; i < list.length; i += 40) { const by = await page(list.slice(i, i + 40)); for (const w in by) out[w] = parse(w, by[w]).entries; }
  return out;
}
async function lookup(input, depth = 0) {
  const w = input.trim().replace(/\s+/g, ' ').replace(/^(der|die|das|ein|eine|sich)\s+(?=\S)/i, '');
  if (!w) return {entries: []};
  const names = uniq([w, cap(w), w.charAt(0).toLowerCase() + w.slice(1)]), by = await page(names);
  let entries = [], base;
  for (const n of names) if (by[n]) { const p = parse(n, by[n]); entries.push(...p.entries); base = base || p.base; }
  const real = entries.filter(e => e.pos !== 'other' && !(e.pos === 'noun' && !e.article));
  if (real.length) entries = real;
  // An inflected form (trank, Häuser) also offers the word it belongs to.
  if (base && !depth && !entries.some(e => e.word === base)) {
    const more = await lookup(base, 1);
    return {entries: by[w] && parse(w, by[w]).entries.length ? [...entries, ...more.entries] : [...more.entries, ...entries]};
  }
  return {entries};
}
// Looks up a word as it stands in a sentence. Capital letters matter in German, so they decide what comes first:
// "Schuhe" in the middle can only be a noun, "Wende" at the start is more likely the verb.
async function inSentence(word, atStart) {
  const low = word.charAt(0).toLowerCase() + word.slice(1);
  let names = atStart ? uniq([low, word]) : [word], by = await page(names);
  if (!Object.keys(by).length) { names = uniq([low, cap(word)]); by = await page(names); }
  const out = [], bases = [];
  const pages = names.filter(n => by[n]).map(n => parse(n, by[n]));
  for (const p of pages) for (const b of p.bases) if (!names.some(n => n === b && by[n]) && !bases.includes(b)) bases.push(b);
  const more = bases.length ? await page(bases.slice(0, 6)) : {};
  for (const p of pages) { for (const b of p.bases) if (more[b]) out.push(...parse(b, more[b]).entries); out.push(...p.entries); }
  const seen = new Set(), list = out.filter(e => { const k = e.word + '|' + e.pos + '|' + e.kind + '|' + e.means[0]; if (seen.has(k)) return false; seen.add(k); return true; });
  const good = list.filter(e => e.pos !== 'noun' || e.article);
  return good.length ? good : list;
}
const GERMAN = ['Substantiv', 'Verb', 'Adjektiv', 'Adverb', 'Redewendung', 'Sprichwort', 'Konjunktion', 'Präposition', 'Interjektion'].map(x => `Kategorie:${x} (Deutsch)`).join('|');
// German words that start with what was typed
async function suggest(q) {
  const j = await get(API, {action: 'query', generator: 'prefixsearch', gpssearch: q, gpslimit: 25, prop: 'categories', cllimit: 'max', clcategories: GERMAN});
  return ((j.query && j.query.pages) || []).sort((a, b) => a.index - b.index).filter(p => p.categories).map(p => p.title).slice(0, 7);
}
// German entries that list this English word as a translation, closest match first
async function fromEnglish(word) {
  const e = word.trim().toLowerCase().replace(/^(to|a|an|the) (?=\S)/, '').replace(/["|{}\\]/g, ''); if (!e) return [];
  const j = await get(API, {action: 'query', generator: 'search', gsrsearch: `insource:"Ü|en|${e}"`, gsrlimit: 20, prop: 'categories|revisions', cllimit: 'max', clcategories: GERMAN, rvprop: 'content', rvslots: 'main'});
  const l = ((j.query && j.query.pages) || []).filter(p => p.categories && p.revisions).map(p => { const t = p.revisions[0].slots.main.content, at = [...t.matchAll(/\{\{Ü\|en\|([^|}]+)/g)].map(m => m[1].trim().toLowerCase()).indexOf(e); return {p, t, at}; }).filter(x => x.at >= 0).sort((a, b) => a.at - b.at || b.t.length - a.t.length).slice(0, 6);
  return l.map(x => { const es = parse(x.p.title, x.t).entries; return es.find(k => k.en.some(m => m.toLowerCase() === e)) || es[0]; }).filter(Boolean);
}
async function forms(verb) {
  const j = await get(API, {action: 'parse', prop: 'text', page: 'Flexion:' + verb});
  return j.parse ? parseForms(j.parse.text) : null;
}
async function idiom(text) {
  const by = await page([text]), t = Object.values(by)[0];
  if (!t) return null;
  const e = parse(text, t).entries[0];
  return e && {mean: e.means[0] || '', ex: e.examples[0] || '', en: e.en, src: e.src};
}
const strip = h => new DOMParser().parseFromString(h || '', 'text/html').body.textContent.trim();
async function pictures(q) {
  const base = {action: 'query', prop: 'imageinfo', iiprop: 'url|extmetadata|mime', iiurlwidth: 640, iiextmetadatafilter: 'Artist|LicenseShortName'};
  const j = await get(COMMONS, q.files ? {...base, titles: q.files.map(f => 'File:' + f).join('|')} : {...base, generator: 'search', gsrnamespace: 6, gsrlimit: 12, gsrsearch: q.search + ' filetype:bitmap'});
  return ((j.query && j.query.pages) || []).filter(p => p.imageinfo).sort((a, b) => (a.index || 0) - (b.index || 0)).map(p => {
    const i = p.imageinfo[0], m = i.extmetadata || {};
    return {src: (i.thumburl || i.url).split('?')[0], page: i.descriptionurl, name: p.title.replace(/^File:|\.\w+$/g, ''), credit: [strip(m.Artist && m.Artist.value).slice(0, 60), m.LicenseShortName && m.LicenseShortName.value].filter(Boolean).join(', ')};
  });
}
// The lead image of the matching Wikipedia article, if it is free to use
async function lead(word) {
  const j = await get('https://de.wikipedia.org/w/api.php?origin=*&format=json&formatversion=2&', {action: 'query', prop: 'pageimages', piprop: 'name', redirects: 1, titles: word});
  const p = ((j.query && j.query.pages) || [])[0]; if (!p || !p.pageimage) return null;
  return (await pictures({files: [p.pageimage]}))[0] || null;
}
const audioUrl = f => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f);
window.Wikt = {lookup, many, suggest, fromEnglish, inSentence, forms, idiom, pictures, lead, audioUrl, parse, parseForms, clean};
})();
