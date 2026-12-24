// Import: subtitles or notes in, a prompt for any AI out, and its answer turned into cards.
(() => {
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), MAX = 24000;
let api = {}, opt = {n: '10', level: 'B1', pics: true};
// People who used the app before it asked for a level keep the old default
try { if (localStorage.germanlabSeeded && !localStorage.germanlabImport) opt.level = 'C1'; Object.assign(opt, JSON.parse(localStorage.germanlabImport || '{}')); localStorage.germanlabImport = JSON.stringify(opt); } catch (e) {}
const level = v => { if (v) { opt.level = v; try { localStorage.germanlabImport = JSON.stringify(opt); } catch (e) {} } return opt.level; };
const I = {text: '', file: '', lines: [], answer: '', list: null, problem: '', busy: false, note: ''};

/* ---------- subtitles ---------- */
const clean = s => s.replace(/\{[^}]*\}/g, '').replace(/<[^>]*>/g, '').replace(/\\[Nnh]/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\[[^\]]*\]/g, '').replace(/[♪♫#]+/g, '').replace(/^\s*[-–]\s*/, '').replace(/\s+/g, ' ').trim();
function subtitles(raw) {
  const t = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n'), out = [];
  const add = (at, s) => { s = clean(s); if (/\p{L}{2}/u.test(s)) out.push({at, t: s}); };
  if (/^Dialogue:/m.test(t)) for (const l of t.split('\n')) { if (!l.startsWith('Dialogue:')) continue; const p = l.slice(9).split(','); add((p[1] || '').trim().split('.')[0], p.slice(9).join(',')); }
  else if (/-->/.test(t)) for (const b of t.split(/\n{2,}/)) { const ls = b.split('\n'), i = ls.findIndex(l => l.includes('-->')); if (i < 0) continue; const at = (ls[i].match(/(\d+:)?\d+:\d+/) || [''])[0].replace(/^00:/, ''); add(at, ls.slice(i + 1).join(' ')); }
  else for (const l of t.split('\n')) add('', l);
  // A sentence split over two captions is put back together
  const joined = []; for (const x of out) { const p = joined[joined.length - 1]; if (x.at && p && !/[.!?…"“”:]$/.test(p.t) && /^\p{Ll}/u.test(x.t) && p.t.length < 160) p.t += ' ' + x.t; else joined.push({...x}); }
  const seen = new Set(); return joined.filter(x => !seen.has(x.t) && seen.add(x.t));
}
async function readFile(f) {
  if (f.size > 5e6) return api.toast('That file is too large for subtitles.');
  const b = await f.arrayBuffer(); let t; try { t = new TextDecoder(/^\xff\xfe/.test(String.fromCharCode(...new Uint8Array(b.slice(0, 2)))) ? 'utf-16le' : 'utf-8', {fatal: true}).decode(b); } catch (e) { t = new TextDecoder('windows-1252').decode(b); }
  const l = subtitles(t); if (!l.length) return api.toast('No subtitle text found in that file.');
  I.lines = l; I.file = f.name; I.text = l.map(x => x.t).join('\n'); I.list = null; api.redraw(); api.toast(`Read ${l.length} lines.`);
}

/* ---------- the prompt ---------- */
const SAMPLE = {cards: [
  {type: 'phrase', de: 'jemandem etwas in die Schuhe schieben', en: 'to pin the blame on someone', plain: 'jemandem die Schuld geben, obwohl er es nicht war', example: 'Er wollte mir den Fehler in die Schuhe schieben.', gap: 'Schuhe', tone: 'colloquial', memory: 'Picture someone hiding the evidence in your shoe.', picture: {background: 'blue', items: [{thing: 'thief', at: 25, on: 'ground', size: 'medium'}, {thing: 'shoe', at: 72, on: 'ground', size: 'big'}, {text: 'Schuld', at: 72, on: 'middle', size: 'medium'}]}},
  {type: 'word', de: 'der Hauch', en: 'a breath, a hint', example: 'Du hast nicht den Hauch einer Chance.', memory: '', picture: {background: 'grey', items: [{thing: 'cloud', at: 50, on: 'sky', size: 'medium'}]}}]};
function prompt() {
  const cut = I.text.length > MAX, mat = I.text.slice(0, MAX).trim(), have = api.cards().map(c => c.word).slice(0, 150), S = JSON.parse(JSON.stringify(SAMPLE)); if (!opt.pics) S.cards.forEach(c => delete c.picture);
  return `I am learning German (level ${opt.level}) with a flashcard app. Make flashcards I can import.

Choose the ${opt.n} most useful German words and phrases ${mat ? 'from the material at the end. If the material is only a topic, choose words and phrases for that topic.' : 'for everyday life at my level.'} ${/^A/.test(opt.level) ? 'Prefer common everyday words, with a few short fixed phrases. Skip names and idioms.' : 'Prefer idioms, fixed expressions and words that are worth learning at my level. Skip names and easy words.'}
${have.length ? `\nI already have these, so leave them out: ${have.join('; ')}\n` : ''}
Reply with only one JSON object in a code block, no other text. This is the format:

\`\`\`json
${JSON.stringify(S, null, 1)}
\`\`\`

Rules:
- "type" is "phrase" for anything with more than one word, otherwise "word" (one noun, verb or adjective).
- "de" is the dictionary form: nouns with article ("der Hauch"), verbs in the infinitive, idioms with the verb at the end. If it is always said in one fixed way, use the whole line ("Schon gut.").
- The material may contain mistakes. Correct them, and never copy a wrong form.
- "en" is short. For a word with several meanings, give the one used in the example.
- "plain" (phrases only) says the same thing in simple German without the idiom.
- "example" is one natural sentence. If the material has a good line, use that line. For phrases, "gap" is one word copied exactly from "example" that I should fill in.
- "tone" (phrases only) is for example "colloquial", "formal", "rude" or empty. "memory" is one short trick in English, or empty.
- If you are not sure about something, leave it empty. Do not invent words.
- Do not put straight double quotes inside a text. Use „ and “ for German quotes.${opt.pics ? `
- "picture" shows the meaning of the card. For an idiom, show what the words literally say. Use 2 to 5 items.
  "background": ${Compose.backgrounds.join(', ')}.
  "at": 0 (left) to 100 (right). "on": ground, middle or sky. "size": small, medium or big. Keep items apart: at least 25 between two things on the same level.
  An item is either a "thing" or a "text" of at most 12 characters.
  "thing" must be one of these, nothing else: ${Compose.things.join(', ')}.` : ''}
${mat ? `\nMaterial${I.file ? ` (subtitles)` : ''}${cut ? ', first part' : ''}:\n"""\n${mat}\n"""` : ''}`;
}

/* ---------- reading the answer ---------- */
const str = (x, n = 300) => typeof x === 'string' ? x.replace(/\s+/g, ' ').trim().slice(0, n) : '';
// Finds every complete {...} that holds a card, so an answer that was cut off still gives the finished ones
function objects(t) {
  const out = []; const stack = []; let q = false;
  for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '\\') i++; else if (c === '"') q = false; continue; } if (c === '"') q = true; else if (c === '{') stack.push(i); else if (c === '}' && stack.length) { const a = stack.pop(); try { const o = JSON.parse(t.slice(a, i + 1).replace(/,(\s*[}\]])/g, '$1')); if (o && typeof o.de === 'string') out.push(o); } catch (e) {} } }
  return out;
}
function parse(text) {
  const t = text.trim(); let raw = [];
  const a = t.search(/[[{]/), z = Math.max(t.lastIndexOf('}'), t.lastIndexOf(']'));
  if (a >= 0 && z > a) { try { const j = JSON.parse(t.slice(a, z + 1).replace(/,(\s*[}\]])/g, '$1')); raw = Array.isArray(j) ? j : Array.isArray(j.cards) ? j.cards : j.de ? [j] : []; } catch (e) { raw = objects(t); } }
  const seen = new Set(), list = [];
  for (const r of raw.slice(0, 80)) {
    if (!r || typeof r !== 'object') continue; const de = str(r.de, 160); if (!/\p{L}/u.test(de) || seen.has(de.toLowerCase())) continue; seen.add(de.toLowerCase());
    const bare = de.replace(/^(der|die|das|sich)\s+/i, ''), word = !/\s/.test(bare) && !/[.!?…]$/.test(bare) && r.type !== 'phrase';
    const ex = str(r.example), gap = str(r.gap, 60), ok = gap && new RegExp(`(?<!\\p{L})${gap.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\p{L})`, 'u').test(ex || de);
    list.push({type: word ? 'word' : 'phrase', de, en: str(r.en, 160), plain: str(r.plain), example: ex, gap: ok ? gap : '', tone: str(r.tone, 80), memory: str(r.memory), scene: Compose.tidy(r.picture), on: true, state: ''});
  }
  return list;
}
const flat = s => s.toLowerCase().replace(/^(der|die|das|sich)\s+/, '').replace(/[.!?…]+$/, '').trim();
const owned = x => api.cards().find(c => flat(c.word) === flat(x.de));

/* ---------- turning them into cards ---------- */
function best(entries, x) {
  const art = (x.de.match(/^(der|die|das)\s/i) || [''])[0].trim().toLowerCase(), ws = s => new Set((s || '').toLowerCase().match(/[a-z]{3,}/g) || []), mine = ws(x.en);
  const score = e => (art && e.article === art ? 4 : 0) + (art && e.pos === 'noun' ? 2 : 0) + (!art && /^\p{Ll}/u.test(x.de) && e.pos !== 'noun' ? 3 : 0) + (e.en || []).some(m => [...ws(m)].some(w => mine.has(w))) * 3;
  return [...entries].sort((a, b) => score(b) - score(a))[0];
}
async function make(x, i) {
  const due = api.today(), ex = x.example ? [{t: x.example, ai: true}] : [], memory = x.memory ? 'Memory trick (AI): ' + x.memory : '';
  if (x.type === 'phrase') return {...api.phrase(x.de), en: x.en ? [x.en] : [], means: x.plain ? [x.plain] : [], examples: ex, gap: x.gap, tone: x.tone, note: memory, ai: true, due, ...(x.scene ? {pic: {scene: x.scene}} : {})};
  const {entries} = await api.lookup(x.de), e = entries.length && best(entries, x); if (!e) return null;
  // Grammar, sound and meaning come from Wiktionary. The AI only adds the example, the trick and, if there is no photo, the drawing.
  const c = await api.build(e, x.scene); c.examples = [...ex, ...(c.examples || [])]; c.note = memory; c.due = due; c.ai = true; if (x.en && !(c.en || []).length) c.en = [x.en]; return c;
}
async function addAll() {
  const todo = I.list.filter(x => x.on && !x.state); if (!todo.length) return api.toast('Nothing is selected.');
  I.busy = true; let n = 0; const start = api.dueToday();
  for (const x of todo) {
    I.note = `Adding ${todo.indexOf(x) + 1} of ${todo.length}`; api.redraw();
    if (owned(x)) { x.state = 'have'; continue; }
    try { const c = await make(x, start + n); if (!c) x.state = 'unknown'; else if (api.cards().some(k => k.id === c.id)) x.state = 'have'; else { await api.add(c); x.state = 'added'; x.id = c.id; n++; } } catch (e) { x.state = ''; x.fail = true; }
  }
  I.busy = false; I.note = ''; api.redraw(); api.toast(n ? `Added ${n} ${n === 1 ? 'card' : 'cards'}.` : 'No cards were added. See the list for why.');
}

/* ---------- page ---------- */
const sel = (id, list, v) => `<select id="${id}" data-i="${id}">${list.map(o => `<option ${o === v ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
const STATE = {added: 'Added', have: 'You already have this', unknown: 'Not in Wiktionary, so it was not added. Check the spelling.'};
function preview() {
  const l = I.list; if (!l) return ''; const n = l.filter(x => x.on && !x.state && !owned(x)).length, done = l.some(x => x.state === 'added');
  return `<section class="found"><div class="head"><h2>${l.length} ${l.length === 1 ? 'card' : 'cards'} found</h2><div class="row">${n || I.busy ? `<button type="button" class="main" data-a="iadd" ${I.busy ? 'disabled' : ''}>${I.busy ? I.note : `Add ${n} ${n === 1 ? 'card' : 'cards'}`}</button>` : ''}${done && !I.busy ? '<a class="btn" href="#words">See your cards</a>' : ''}</div></div>
  <p class="soft">Untick anything you don’t want. Single words get their grammar, sound and meaning from Wiktionary, not from the AI.</p>
  <ul class="cards">${l.map((x, i) => { const st = x.state || (owned(x) ? 'have' : ''); return `<li class="${st || (x.on ? '' : 'off')}"><div class="thumb">${x.scene ? Compose.svg(x.scene, x.de) : esc(x.type === 'word' ? 'Aa' : '…')}</div><div><label class="tick"><input type="checkbox" id="ic${i}" data-i="tick" data-n="${i}" ${x.on && !st ? 'checked' : ''} ${st || I.busy ? 'disabled' : ''}><b lang="de">${esc(x.de)}</b></label>${I18n.on() ? '' : `<p>${esc(x.en)}</p>`}${x.example ? `<p class="soft" lang="de">${esc(x.example)}</p>` : ''}${st ? `<p class="small st">${STATE[st]}${x.id ? `. <a href="#word=${encodeURIComponent(x.id)}">Open</a>` : ''}</p>` : x.fail ? '<p class="small st">Could not reach Wiktionary. Press Add again.</p>' : ''}</div></li>`; }).join('')}</ul></section>`;
}
function reader() {
  if (!I.lines.length) return '';
  return `<details class="reader"><summary>Read the ${I.lines.length} lines here and pick yourself</summary><p class="small soft">Tap a word to look it up, or save a whole line as a phrase.</p><ul class="quotes" lang="de">${I.lines.slice(0, 600).map((x, i) => `<li><span class="soft small">${esc(x.at)}</span><p>${api.words(x.t)}</p><button type="button" class="quiet small" data-a="iline" data-v="${i}" ${x.saved ? 'disabled' : ''}>${x.saved ? 'Saved' : 'Save'}</button></li>`).join('')}</ul></details>`;
}
function view() {
  return `<div class="in imp"><div><a class="crumb" href="#find">Find words</a><h1>From your own text</h1><p class="lead">Take lines from a series, your notes or just a topic. An AI you already use turns them into cards. Three steps, no account here.</p></div>
  <div class="cols"><section class="stack"><h2>1. What should the cards be about?</h2><textarea id="imat" data-i="text" rows="9" aria-label="Lines, notes or a topic" placeholder="Paste lines you collected, or write a topic, like: at the doctor">${esc(I.text)}</textarea>
   <div class="row"><button type="button" data-a="ifile">Open a subtitle file</button><button type="button" class="quiet" data-a="iplain">Save each line as a phrase, without AI</button></div>${I.file ? `<p class="small soft">${I.lines.length} lines from ${esc(I.file)}${I.text.length > MAX ? '. Only the first part fits into one request.' : ''}</p>` : '<p class="small soft">Works with .srt, .vtt, .ass and .txt. You can also drop the file on this page.</p>'}
   <div class="optrow"><label for="n">Cards</label>${sel('n', ['5', '10', '15', '20', '30'], opt.n)}<label for="level">My level</label>${sel('level', ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], opt.level)}<label class="tick"><input type="checkbox" id="pics" data-i="pics" ${opt.pics ? 'checked' : ''}> With drawings</label></div></section>
  <section class="stack"><h2>2. Ask your AI</h2><p>Copy the request and send it to Claude, ChatGPT or any other assistant. It explains the format, so you don’t have to.</p><div class="row"><button type="button" class="main" data-a="icopy">Copy the request</button><a class="btn" href="https://claude.ai/new" target="_blank" rel="noopener">Open Claude</a><a class="btn" href="https://chatgpt.com/" target="_blank" rel="noopener">Open ChatGPT</a></div><details><summary>See the request</summary><textarea id="iprompt" readonly rows="8" aria-label="The request">${esc(prompt())}</textarea></details>
   <h2 style="margin-top:10px">3. Paste the answer</h2><textarea id="ians" data-i="answer" rows="5" aria-label="The answer from your AI" placeholder="Paste everything it wrote">${esc(I.answer)}</textarea><div><button type="button" class="main" data-a="iread">Find the cards</button></div>${I.problem ? `<p class="small st" role="alert">${esc(I.problem)}</p>` : ''}</section></div>
  ${preview()}${reader()}</div>`;
}
function readAnswer() {
  I.list = null; I.problem = ''; const l = parse(I.answer);
  if (!I.answer.trim()) I.problem = 'Paste the answer first.'; else if (!l.length) I.problem = 'No cards found in that text. Ask your AI: “Please repeat it as valid JSON only, in the format I gave you.”'; else I.list = l;
  api.redraw(); const f = document.querySelector('.found'); if (f) f.scrollIntoView({block: 'start', behavior: 'smooth'});
}
const act = {
  icopy: async () => { const t = prompt(); try { await navigator.clipboard.writeText(t); api.toast('Copied. Paste it into your AI.'); } catch (e) { const d = document.querySelector('#iprompt'); d.closest('details').open = true; d.value = t; d.focus(); d.select(); api.toast('Press Ctrl+C to copy.'); } },
  iread: readAnswer, iadd: addAll, ifile: () => document.querySelector('#subs').click(), iplain: () => { if (!I.text.trim()) return api.toast('Paste some lines first.'); const n = I.text.split('\n').filter(l => l.trim()).length; if (n > 60) return api.toast(`That would make ${n} cards at once. Save single lines below, or let an AI choose.`); api.many(I.text); },
  iline: async v => { const x = I.lines[v], c = api.phrase(x.t); if (I.file) c.note = `From ${I.file}${x.at ? ', ' + x.at : ''}`; if (!api.cards().some(k => k.id === c.id)) await api.add(c); x.saved = true; const b = document.querySelector(`[data-a=iline][data-v="${v}"]`); if (b) { b.textContent = 'Saved'; b.disabled = true; } api.toast('Saved as a phrase.'); }
};
document.addEventListener('input', e => {
  const k = e.target.dataset && e.target.dataset.i; if (!k) return;
  if (k === 'text' || k === 'answer') I[k] = e.target.value; else if (k === 'tick') { I.list[e.target.dataset.n].on = e.target.checked; return api.redraw(); } else { opt[k] = k === 'pics' ? e.target.checked : e.target.value; try { localStorage.germanlabImport = JSON.stringify(opt); } catch (x) {} }
  if (k === 'text' && !I.text.trim()) { I.file = ''; I.lines = []; }
  const p = document.querySelector('#iprompt'); if (p && k !== 'answer') p.value = prompt();
});
document.addEventListener('dragover', e => { if (document.querySelector('.imp') && e.dataTransfer && [...e.dataTransfer.types].includes('Files')) e.preventDefault(); });
document.addEventListener('drop', e => { if (document.querySelector('.imp') && e.dataTransfer && e.dataTransfer.files.length) { e.preventDefault(); readFile(e.dataTransfer.files[0]); } });
window.Importer = {level, best, view, act, readFile, parse, subtitles, prompt, start: a => { api = a; }};
})();
