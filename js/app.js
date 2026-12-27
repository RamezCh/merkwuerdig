(() => {
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const web = u => /^https?:\/\//i.test(u || '') ? u : '';
const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
const WAIT = [0, 1, 3, 7, 16, 35, 90];
// Storage keys and the backup format keep the project's first name, "germanlab", so older cards still open.
let cards = [], S = {snd: 0, tense: 'Präsens', idi: 0, pick: null, found: null, busy: ''}, saves = {};
const card = () => cards.find(c => c.id === S.id);
const kind = c => c.pos === 'noun' ? c.article : ['verb', 'adj', 'phrase'].includes(c.pos) ? c.pos : '';
const isDue = c => (c.due ?? 0) <= today();
const mem = (k, v) => { try { if (v === undefined) return localStorage['germanlab' + k]; localStorage['germanlab' + k] = v; if (!/^(Backup|Start|Import|Seen)$/.test(k)) Folder.touch(); } catch (e) {} };
// Never shown in a review yet
const isNew = c => !(c.reps || c.box || c.first);
const starter = c => c.sample || PHRASES.some(p => p.id === c.id);
const beginner = () => /^A/.test(Importer.level());
let bonus = 0;
const waiting = () => cards.filter(c => isDue(c) && isNew(c) && !(beginner() && starter(c) && c.pos === 'phrase')).sort((a, b) => !!starter(a) - !!starter(b) || a.due - b.due || (b.added || 0) - (a.added || 0));
// Today's review: everything that is due, plus a limited number of new cards
const todo = () => [...cards.filter(c => isDue(c) && !isNew(c)), ...waiting().slice(0, Math.max(0, +(mem('New') || 10) + bonus - cards.filter(c => c.first === today()).length))];
let tt; let undo = null; let toastAt = 0; const toast = (m, back) => { toastAt = Date.now(); const t = $('#toast'); t.textContent = m; undo = back || null; if (back) { const b = document.createElement('button'); b.type = 'button'; b.dataset.a = 'undo'; b.textContent = 'Undo'; t.append(' ', b); } t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => { t.classList.remove('on'); undo = null; }, back ? 8000 : 3800); };
// "mod" is the last change to a card's content, "rev" the last answer. Restoring a backup uses them to keep the newer half of each.
const save = (c, how) => { if (how === 'rev') c.rev = Date.now(); else if (how !== 'quiet') c.mod = Date.now(); Folder.touch(); return Store.put(c).catch(() => toast('Could not save. Your browser storage may be full or blocked.')); };
const saveSoon = c => { clearTimeout(saves[c.id]); saves[c.id] = setTimeout(() => { delete saves[c.id]; save(c); }, 400); };
addEventListener('pagehide', () => { for (const id in saves) { const c = cards.find(c => c.id === id); if (c) Store.put(c); } });
const offline = 'Could not reach Wiktionary. Check your connection and try again.';

/* ---------- small pieces ---------- */
const pic = (p, alt) => !p ? '' : p.scene ? Compose.svg(p.scene, alt) : p.art ? ART[p.art] || '' : `<img src="${esc(/^data:image\//.test(p.src) ? p.src : web(p.src))}" alt="${esc(alt)}">`;
const credit = p => p && p.credit ? `<p class="credit">Photo: ${web(p.link) ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.credit)}</a>` : esc(p.credit)}</p>` : '';
const shot = (p, slot, alt) => `<div class="shot"><div class="pic">${pic(p, alt) || `<div class="none"><p>${slot === 'card' ? 'No picture yet. One that means something to you works best.' : 'Add a picture'}</p><button type="button" data-a="pick" data-v="${slot}">Choose a picture</button></div>`}</div>${p ? `<button type="button" data-a="pick" data-v="${slot}">Change</button>` : ''}</div>${credit(p)}`;
const chips = (list, on, a, label = x => x) => list.map(x => `<button type="button" data-a="${a}" data-v="${esc(x)}" aria-pressed="${x === on}">${esc(label(x))}</button>`).join('');
const title = c => `${c.pos === 'noun' && c.article ? `<i>${c.article}</i> ` : ''}${esc(c.word)}`;
const allForms = c => { const s = new Set([c.word]); Object.entries(c.forms || {}).forEach(([t, f]) => f.forEach(x => { const w = x.split(' '); if (/^(Perfekt|Plusq|Futur)/.test(t)) s.add(w[w.length - 1]); else if (!/^würde/.test(w[0])) s.add(w[0]); })); (c.cases || []).forEach(r => { s.add(r[1]); s.add(r[2]); }); if (c.pos === 'adj') (c.parts || []).forEach(p => s.add(p.replace(/^am /, ''))); s.delete(''); s.delete(undefined); return s; };
// Finds the word (in any of its forms) inside a sentence: [before, match, after]
function spot(c, text) {
  const f = new Set([...allForms(c)].map(x => x.toLowerCase())), re = /[\p{L}]+/gu; let m;
  while ((m = re.exec(text || ''))) { const w = m[0].toLowerCase(); if (f.has(w) || (c.pos === 'adj' && w.startsWith(c.word.toLowerCase()) && w.length <= c.word.length + 2)) return [text.slice(0, m.index), m[0], text.slice(m.index + m[0].length)]; }
  return null;
}
// Every word of a sentence can be tapped to look it up
const words = (t, own) => String(t || '').split(/([\p{L}]+(?:-[\p{L}]+)*)/u).map((x, i) => i % 2 ? `<button type="button" class="w${x === own ? ' own' : ''}" data-a="peek" data-v="${esc(x)}">${esc(x)}</button>` : esc(x)).join('');
const marked = (c, t) => { const s = spot(c, t); return words(t, s && s[1]); };

/* ---------- explanations in English, German or both ---------- */
const explain = () => I18n.on() ? 'de' : mem('Explain') || 'en', EXPLAIN = [['en', 'English'], ['de', 'German'], ['both', 'Both']];
const brief = m => { m = String(m || '').replace(/\[\d+[a-z]?\]/g, '').replace(/^(\([^)]*\)\s*)+/, '').split(';')[0].trim(); return m.length > 130 ? m.slice(0, 126).replace(/\s+\S*$/, '') + ' …' : m; };
// German meanings of words that are not cards yet, read from Wiktionary a page at a time
const defs = new Map(); let defT, defOn = false;
const keyOf = w => w.key || (/^(der|die|das) /.test(w.de) ? {der: 'r ', die: 'e ', das: 's '}[w.de.slice(0, 3)] + w.de.slice(4) : w.de);
const bare = k => k.replace(/^[res] (?=[A-ZÄÖÜ])/, '');
const enOf = c => Array.isArray(c.en) ? c.en.join(', ') : c.en || '';
// Wiktionary often starts with the scientific or the old sense. Take the first everyday one, if there is one.
const SPECIAL = /^\(?(?:[^):]*, )?(Physik|Mathematik|Informatik|Philosophie|Astronomie|Geologie|Linguistik|Logik|Statistik|Heraldik|Jägersprache|Seemannssprache|Seefahrt|Geometrie|veraltet|veraltend|historisch)\b/;
const everyday = l => (l || []).find(m => m && !SPECIAL.test(m)) || (l || [])[0];
const deOf = c => c.means ? brief(c.pos === 'phrase' ? c.means[0] : everyday(c.means)) : c.phrase ? c.plain || '' : defs.get(keyOf(c)) || '';
// Plain text, for quiz answers and hints
const gloss = c => { const m = explain(), d = deOf(c), e = enOf(c); return m === 'en' ? e || d : !d ? e : m === 'de' || !e ? d : `${d} (${e})`; };
// The same as HTML: German carries its language for screen readers
const glossH = c => { const m = explain(), d = deOf(c), e = enOf(c); return m === 'en' && e || !d ? `<span lang="en">${esc(e)}</span>` : `<span lang="de">${esc(d)}</span>${m === 'both' && e ? `<span class="en" lang="en"> ${esc(e)}</span>` : ''}`; };
// An English translation: open, or behind a tap when you learn German through German
const trans = t => !t || I18n.on() ? '' : explain() === 'de' ? `<details class="tr"><summary>English</summary><p class="small soft" lang="en">${esc(t)}</p></details>` : `<p class="small soft" lang="en">${esc(t)}</p>`;
const without = (c, t) => { const w = c.word || ''; return w.length < 3 ? t : t.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '____'); };
function needDefs(list, then) {
  if (explain() === 'en') return; const l = list.filter(w => !w.phrase && !w.means && !defs.has(keyOf(w))); if (!l.length) return;
  clearTimeout(defT); defT = setTimeout(async () => {
    if (defOn) return needDefs(list, then); defOn = true;
    try { const by = await Wikt.many(l.map(w => bare(keyOf(w))));
      for (const w of l) { const k = keyOf(w), es = by[bare(k)] || [], art = {r: 'der', e: 'die', s: 'das'}[(k.match(/^([res]) /) || [])[1]], match = es.filter(e => art ? e.article === art : e.pos !== 'noun'), fit = match.length || !art ? match : es.filter(e => e.pos === 'noun' && !e.article || e.pluralOnly), e = fit.length > 1 ? Importer.best(fit, {de: w.de || (art ? art + ' ' : '') + w.word, en: w.en}) || fit[0] : fit[0]; defs.set(k, brief(e && everyday(e.means))); }
      then(); } catch (x) {} defOn = false; }, 60);
}
const again = v => () => { if (S.view !== v || document.activeElement.tagName === 'INPUT' && v !== 'base') return; if (v === 'base' && document.activeElement.id === 'basefind') return listOnly(); const y = scrollY; render(); scrollTo(0, y); };

/* ---------- views ---------- */
const cardLink = c => `<a class="${kind(c)}" data-id="${esc(c.id)}" href="#word=${encodeURIComponent(c.id)}"><div class="thumb ${c.pos === 'phrase' && !c.pic ? 'text' : ''}" lang="de">${pic(c.pic, '') || esc(c.pos === 'phrase' ? c.word : c.word.slice(0, 2))}</div><div>${c.pos === 'phrase' && !c.pic ? '' : `<p class="name" lang="de">${title(c)}</p>`}<p class="soft gl">${glossH(c)}</p></div></a>`;
const deck = (list, name) => !list.length ? '' : `<section class="shelfset"><div class="head"><h2>${name}</h2><p class="soft">${list.length}</p></div><div class="deck ${name === 'Phrases' ? 'lines' : ''}">${list.map(cardLink).join('')}</div></section>`;
// The four tabs: Today, Find words, Practise, My words. Every page below them says where it belongs.
const crumb = (to, name) => `<a class="crumb" href="#${to}">${name}</a>`;
const starterOnly = () => cards.every(c => isNew(c) && starter(c));
const HUB = () => ['today', 'find', 'words'].includes(S.view);
const searchBox = label => `<div class="searchbox"><form class="line find" data-f="find"><input id="find" type="search" aria-label="${label}" aria-describedby="findhelp" placeholder="German or English" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(S.q || '')}"><button class="main" ${S.busy ? 'disabled' : ''}>${S.busy ? 'Looking up' : 'Add'}</button></form>
  <p id="findhelp" class="soft small">${label}</p><div id="sugg" class="row" aria-live="polite"></div><div id="book"></div>
  ${S.found ? `<div class="pickword"><p>${S.english ? `German for “${esc(S.english)}”:` : 'Which one do you mean?'}</p>${S.found.map((e, i) => `<button type="button" class="${kind(e)}" data-a="take" data-v="${i}"><span><b>${title(e)}</b> <span class="soft">${esc(e.kind)}</span><br>${esc((S.english && explain() === 'en' && e.en.join(', ')) || e.means[0] || e.en.join(', '))}</span></button>`).join('')}</div>` : ''}
  ${S.asphrase ? `<div class="pickword"><p class="long" lang="de">${words(S.asphrase)}</p><div class="row"><span class="soft">Tap a word to look it up, or</span><button type="button" data-a="savephrase">Save the whole line</button></div></div>` : ''}</div>`;
const reviewCard = () => { const n = todo().length; return n ? `<section class="todo"><p class="count">${n}</p><div><h2>${n === 1 ? 'card is' : 'cards are'} ready for you</h2><p>A short quiz, so the words stay in your head.</p></div><a class="btn main" href="#review">Start review</a></section>` : `<section class="todo none-due"><div><h2>${cards.length ? 'No cards to review right now' : 'No cards yet'}</h2><p>${cards.length ? 'Good time to find new words or train your ear.' : 'Find your first words, then come back here.'}</p></div><a class="btn main" href="#find">Find words</a></section>`; };
const tile = (href, art, name, about, extra) => `<a class="tile2" href="${href}"><div class="pic">${art}</div><div><b>${name}</b><span class="soft">${about}</span>${extra ? `<span class="small stat">${extra}</span>` : ''}</div></a>`;
const drawn = (bg, ...items) => Compose.svg({background: bg, items: items.map((x, i) => typeof x === 'string' ? {thing: x, size: 'medium', on: 'ground', at: (i + .5) / items.length * 100} : x)}, '');
const TILES = {
  sets: () => { const n = SITUATIONS.reduce((t, s) => t + bookOf(s).filter(owned).length, 0); return tile('#sets', drawn('green', 'person', 'bag', 'apple'), 'By place', 'What to say at the supermarket, the doctor, the gym, work or an office.', n ? `${n} added` : ''); },
  base: () => tile('#base', drawn('orange', 'dog', 'apple', 'train'), 'By level and topic', 'Pick A1 to C2, tap a picture, learn the words you don’t know.', known.size ? `${num(known.size)} known` : ''),
  grammar: () => { const n = Object.keys(Learn.done()).length; return tile('#grammar', drawn('blue', 'book', 'lightbulb', 'person'), 'Grammar', 'The idea behind each rule, then six questions.', n ? `${n} of ${LESSONS.length} lessons done` : ''); },
  idioms: () => tile('#idioms', Compose.svg(SITUATIONS.flatMap(s => s.idioms).find(i => /Tomaten/.test(i.de)).scene, ''), 'Idioms', 'Tomatoes on your eyes? Guess the meaning from the picture.'),
  import: () => tile('#import', drawn('purple', 'tv', 'arrow right', 'paper'), 'From your own text', 'Turn subtitles, notes or any topic into cards with the AI you already use.'),
  ear: () => tile('#sounds=!', drawn('yellow', 'face with big ears', 'bell'), 'Listening challenge', 'Kirche or Kirsche? Ten quick rounds to sharpen your ear.'),
  sounds: () => tile('#sounds', drawn('red', 'person', 'speech bubble', 'microphone'), 'Pronunciation', 'See the mouth for every sound, record yourself and compare.'),
  lab: () => tile('#lab', drawn('orange', 'gear', 'person', 'gear'), 'Word lab', 'Build words from parts and get a feel for der, die, das.')
};
const tiles = (...k) => `<div class="tiles">${k.map(x => TILES[x]()).join('')}</div>`;
// First visit: say what this is, ask one question, show the way
const welcome = () => `<section class="welcome"><h1>Set it up, then start</h1><p class="lead">You can change all of this at any time in Settings.</p>
  <div class="stack"><h2>App language</h2>${langRow()}</div>${I18n.on() ? '' : `<div class="stack"><h2>Explain words in</h2>${explainRow()}</div>`}
  <div class="stack"><h2>What is your level?</h2>${levelRow()}<p class="soft">Not sure? <a href="#level=find">Find my level</a> in a few minutes.</p></div></section>`;
const levelRow = () => `<div class="cefr" role="group" aria-label="My level">${LEVELS.map(([v, t]) => `<button type="button" data-a="level" data-v="${v}" aria-pressed="${(S.view === 'settings' || !!mem('Level')) && v === Importer.level()}"><b>${v}</b><span>${t}</span></button>`).join('')}</div>`;
const langRow = () => `<div class="row" role="group" aria-label="App language"><button type="button" lang="en" data-a="ui" data-v="en" aria-pressed="${!I18n.on()}">English</button><button type="button" lang="de" data-a="ui" data-v="de" aria-pressed="${I18n.on()}">Nur Deutsch</button></div>`;
const explainRow = () => `<div class="row" role="group" aria-label="Explain words in">${EXPLAIN.map(([v, t]) => `<button type="button" data-a="explain" data-v="${v}" aria-pressed="${explain() === v}">${t}</button>`).join('')}</div>`;
const guide = () => `<section class="guide" aria-label="How it works"><h2>How it works</h2><ol><li><a href="#find"><b>Find words</b><span class="soft">By level and topic, by place, or look something up.</span></a></li><li><a href="#practise"><b>Practise</b><span class="soft">Review a few minutes a day. Learn grammar, idioms and pronunciation.</span></a></li><li><a href="#words"><b>My words</b><span class="soft">All your cards. Open one to add your own sentence, picture or note.</span></a></li></ol></section>`;
const nextUp = () => { const l = Learn.next(), lv = Importer.level(), due = Learn.due().length; return `<section class="stack"><h2>Next for you</h2><div class="tiles two">${due ? tile('#grammar=mix', drawn('green', 'clock', 'book', 'star'), 'Refresh your grammar', `${due === 1 ? 'One lesson is' : `${due} lessons are`} due again. ${Math.min(5, Object.keys(Learn.done()).length) * 2} short questions.`, 'Grammar') : ''}${l ? tile('#grammar=' + l.id, Learn.art(l), esc(l.name), esc(l.about), `Grammar ${l.level}`) : ''}${tile('#base=' + lv, drawn('orange', 'dog', 'apple', 'train'), `New ${lv} words`, 'Pick a topic and sort twenty words.', 'Words')}</div></section>`; };
function todayView() {
  const fresh = (starterOnly() && !mem('Help')) || S.help, bk = backupAge(), last = cards.filter(c => !starter(c)).slice(0, 4);
  return `<div class="in page">${fresh ? welcome() : `<h1>Today</h1>${reviewCard()}`}
  ${fresh ? guide() : `<section class="stack"><h2>Look up a word</h2>${searchBox('Type a word in German or English to add it to your cards.')}</section>`}
  ${['ask', 'lost', 'unreadable'].includes(Folder.F.state) ? `<div class="note"><p>Your folder <b>${esc(Folder.F.name)}</b> is not connected, so changes are only kept in this browser.</p><button type="button" data-a="${Folder.F.state === 'unreadable' ? 'folderpick' : 'folderresume'}">Connect again</button></div>` : ''}
  ${!fresh && bk >= 7 && cards.length > 5 ? `<div class="note"><p>Your cards exist only in this browser, and you have not saved a copy ${mem('Backup') ? `for ${bk} days` : 'yet'}.</p><button type="button" data-a="backup">Back up now</button></div>` : ''}
  ${fresh || !last.length ? '' : nextUp()}${fresh ? '' : last.length ? `<section class="stack"><div class="parthead"><h2>Added lately</h2><a href="#words">See all ${cards.length}</a></div><div class="deck">${last.map(cardLink).join('')}</div></section>` : `<section class="stack"><h2>Find your first words</h2>${tiles('base', 'sets', 'import')}</section>`}${fresh || !last.length ? '' : week()}</div>`;
}
const findView = () => `<div class="in page"><div><h1>Find words</h1><p class="lead">Choose the way that suits you. Everything you add becomes a card in My words.</p></div>${tiles('base', 'sets', 'import')}<section class="stack"><h2>Looking for one word?</h2>${searchBox('Type it in German or English, then pick it or press Add.')}</section></div>`;
const practiseView = () => `<div class="in page"><div><h1>Practise</h1><p class="lead">Start with your review. The rest is for when you want more.</p></div>${reviewCard()}${tiles('grammar', 'idioms', 'ear', 'sounds', 'lab')}</div>`;
function wordsView() {
  return `<div class="in page"><div><h1>My words</h1><p class="lead">${cards.length ? 'Your cards. Open one to see how it is said and used, and to add your own sentence.' : 'Nothing here yet.'}</p></div>
  ${cards.length ? searchBox('Search your cards, or type a new word to add it.') : `<div><a class="btn main" href="#find">Find words</a></div>`}
  ${cards.length > 8 ? `<div class="filter"><div class="row">${chips(['All', 'Due', ...(cards.some(hard) ? ['Difficult'] : []), 'Nouns', 'Verbs', 'Adjectives', 'Phrases'], S.show || 'All', 'show')}</div></div>` : ''}<p id="nohit" class="soft" hidden></p>
  ${deck(cards.filter(c => c.pos !== 'phrase'), 'Words')}${deck(cards.filter(c => c.pos === 'phrase'), 'Phrases')}</div>`;
}
const news = () => `<details class="news" ${S.news ? 'open' : ''}><summary>What’s new</summary>${CHANGES.map(c => `<h3>${c.v} <span class="soft small">${new Date(c.date).toLocaleDateString(I18n.on() ? 'de' : 'en', {day: 'numeric', month: 'long', year: 'numeric'})}</span></h3><ul ${I18n.on() ? 'lang="de"' : ''}>${(I18n.on() ? c.de : c.en).map(x => `<li>${x}</li>`).join('')}</ul>`).join('')}</details>`;
const when = t => new Date(t).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
const folderLine = line => { const f = Folder.F, b = (a, t, k) => `<button type="button" ${k ? `class="${k}"` : ''} data-a="${a}">${t}</button>`;
  return f.state === 'no' ? line('Your own folder', 'This browser can’t save to a folder. Chrome and Edge on Windows, Mac and Linux can. Use Back up below instead.', '')
    : f.state === 'on' ? line('Your own folder', `<b>${esc(f.name)}</b>. ${f.at ? `Saved at ${when(f.at)}.` : 'Saving.'} Every change is saved by itself.`, b('foldernow', 'Save now') + b('folderstop', 'Stop using it', 'quiet'))
    : f.state === 'ask' ? line('Your own folder', `<b>${esc(f.name)}</b>. The browser asks for your permission again after a restart.`, b('folderresume', 'Connect again', 'main') + b('folderstop', 'Stop using it', 'quiet'))
    : f.state === 'unreadable' ? line('Your own folder', `The file merkwuerdig.json in <b>${esc(f.name)}</b> can’t be read, so nothing was changed there. Rename it or choose another folder.`, b('folderpick', 'Choose a folder', 'main') + b('folderstop', 'Stop using it', 'quiet'))
    : f.state === 'lost' ? line('Your own folder', `The folder <b>${esc(f.name)}</b> can’t be reached. Your cards are still safe in this browser.`, b('folderresume', 'Try again', 'main') + b('folderpick', 'Choose another'))
    : line('Your own folder', 'Choose a folder on this computer. Your words are saved there after every change and loaded from there.', b('folderpick', 'Choose a folder')); };
function settingsView() {
  const line = (name, about, ctl) => `<li><div><b>${name}</b><span class="soft">${about}</span></div><div class="row">${ctl}</div></li>`, bk = backupAge();
  return `<div class="in page"><h1>Settings</h1><section class="stack"><h2>Learning</h2><ul class="setlist">
  ${line('My level', 'Decides which words and lessons you see first. <a href="#level=find">Find my level</a>', '')}<li class="wide">${levelRow()}</li>
  ${line('App language', 'German switches everything to German: menus, meanings and lessons.', langRow())}
  ${I18n.on() ? '' : line('Explain words in', 'With German or Both, meanings and grammar lessons are in German. English fills in where there is no German meaning.', explainRow())}
  ${line('New cards a day', 'More are waiting until tomorrow, so reviews stay short.', `<select id="newcards" aria-label="New cards a day">${[5, 10, 20, 50].map(x => `<option ${x === +(mem('New') || 10) ? 'selected' : ''}>${x}</option>`).join('')}</select>`)}
  ${line('Say the word after each answer', 'Helps you connect spelling and sound.', `<button type="button" data-a="mute">${muted() ? 'Turn on' : 'Turn off'}</button>`)}</ul></section>
  <section class="stack"><h2>Your cards</h2><p class="soft">They live only in this browser. There is no account, and nobody else can see them.</p><ul class="setlist">
  ${folderLine(line)}
  ${line('Back up', mem('Backup') ? `Last saved ${bk ? `${bk} ${bk === 1 ? 'day' : 'days'} ago` : 'today'}.` : 'You have not saved a copy yet.', `<button type="button" data-a="backup">Save a file</button>${canSend() ? '<button type="button" data-a="send">Send to another device</button>' : ''}`)}
  ${line('Bring cards in', 'From a backup or another device. The newer version of each card is kept.', '<button type="button" data-a="restore">Open a file</button>')}</ul></section>
  <section class="stack"><h2>The app</h2><ul class="setlist">${S.install ? line('Install as an app', 'Opens from your home screen and works offline.', '<button type="button" data-a="install">Install</button>') : ''}${line('What this app can do', 'The home page: install it, save to a folder, use your own AI.', '<a class="btn" href="#home">Open</a>')}${line('Version ' + VERSION, 'What changed is listed below.', '')}</ul>${news()}</section></div>`;
}
const LEVELS = [['A1', 'First words'], ['A2', 'The basics'], ['B1', 'I get by'], ['B2', 'Comfortable'], ['C1', 'Fluent'], ['C2', 'Near native']];
const setLevel = v => { Importer.level(v); mem('Level', 1); mem('Help', 1); S.help = false; };
const hard = c => (c.miss || 0) >= 3 && (c.box || 0) < 4;
// Ready-made words by topic
const inSet = w => { const [a, b] = w.de.includes(' ') ? w.de.split(' ') : ['', w.de]; return cards.some(c => c.word === b && (!a || c.article === a)); };
const parts = w => !w.phrase && /^(der|die|das) /.test(w.de) ? [w.de.slice(0, 3), w.de.slice(4)] : ['', w.de];
const owned = w => w.phrase ? cards.some(c => c.id === 'phrase|' + w.de) : inSet(w);
const bookOf = s => [...s.words, ...(s.say || []), ...(s.idioms || []), ...(s.more || []).flatMap(g => g.lines)];
const bookList = s => s[0] === '~' ? SETS[+s.slice(1)] : SITUATIONS.find(x => x.id === s);
const ask3 = l => { const left = l.filter(w => !owned(w)).length; return left ? l.length - left ? `Add the other ${left}` : `Add all ${left}` : ''; };
// One line of the phrasebook: tap the text to hear it, tap Add to learn it
const line = (key, w, i) => { const [a, b] = parts(w), have = owned(w), me = S.busy === 'set' && S.adding === w; return `<li class="${w.phrase ? 'phrase' : a || (/^to /.test(w.en) ? 'verb' : 'adj')}"><button type="button" class="sayit" data-a="saybook" data-v="${esc(w.de)}"><span lang="de"><b>${a ? `<i>${a}</i> ` : ''}${esc(b)}</b></span> <span class="soft">${glossH(w)}</span>${(w.phrase ? explain() === 'en' && w.plain || w.example : w.example) ? `<span class="small soft" lang="de">${esc(w.phrase ? explain() === 'en' && w.plain || w.example : w.example)}</span>` : ''}</button><button type="button" class="small ${have ? 'quiet' : ''}" data-a="addone" data-v="${esc(key)}/${i}" ${have || S.busy === 'set' ? 'disabled' : ''} aria-label="${have ? 'In your cards' : 'Add'}: ${esc(w.de)}">${have ? 'Added' : me ? 'Adding' : 'Add'}</button></li>`; };
const places = () => `<div class="places">${SITUATIONS.map(s => { const l = bookOf(s), n = l.filter(owned).length; return `<a href="#sets=${s.id}"><div class="pic">${Compose.svg(s.scene, '')}</div><b>${s.name}</b><span class="soft small">${s.about}</span><span class="small">${n ? `${n} of ${l.length} added` : `${l.length} words and phrases`}</span></a>`; }).join('')}</div>`;
const first = () => `<div><h2>First words</h2><p class="soft">New to German? Start here. Ten basic words at a time.</p></div><div class="row">${SETS.map((s, i) => `<a class="btn" href="#sets=~${i}">${s.name}${s.words.every(owned) ? ' ✓' : ''}</a>`).join('')}</div>`;
function setsView() {
  const key = S.book, s = key && bookList(key), lim = +(mem('New') || 10);
  if (!s) return `<div class="in imp"><div>${crumb('find', 'Find words')}<h1>Choose by place</h1><p class="lead">Words and ready-made sentences for where you are. Open one, tap a line to hear it, add what you want to learn.</p></div>${ways('sets')}
  ${beginner() ? first() + places() : places() + first()}
  <section class="stack"><div><h2>Living here</h2><p class="soft">Rent, taxes, rubbish, doctors, and what is different in Austria and Switzerland.</p></div>${Base.all() ? `<div class="row">${Base.topics().map((t, i) => `<a class="btn" href="#base=t${i}">${t.name}${left('t' + i) ? '' : ' ✓'}</a>`).join('')}</div>` : `<p class="soft">${S.baseFail ? 'These words could not be loaded. Check your connection.' : 'Loading'}</p>`}</section></div>`;
  needDefs(s.words, again('sets'));
  const part = (name, about, l, from) => { if (!l || !l.length) return ''; const t = ask3(l), run = S.busy === 'set' && S.part === from; return `<section class="stack"><div class="parthead"><div><h2>${name}</h2>${about ? `<p class="soft small">${about}</p>` : ''}</div>${run ? `<span class="soft" role="status">Adding ${S.at} of ${S.of}</span>` : t ? `<button type="button" data-a="addset" data-v="${esc(key)}/${from}" ${S.busy === 'set' ? 'disabled' : ''}>${t}</button>` : '<span class="soft small">All added</span>'}</div><ul class="book">${l.map((w, i) => line(key, w, from + i)).join('')}</ul></section>`; };
  // Many lines by topic: a section draws its lines only when it is open
  let at = s.words.length + (s.say || []).length + (s.idioms || []).length; const opened = S.groups || (S.groups = new Set());
  const more = (s.more || []).map((g, n) => { const from = at, l = g.lines, have = l.filter(owned).length, run = S.busy === 'set' && S.part === from, left = l.length - have; at += l.length;
    return `<details id="group-${n}" ${opened.has(n) ? 'open' : ''}><summary data-a="group" data-v="${n}"><b>${g.name}</b><span>${have ? `${have} of ${l.length} added` : `${l.length} lines`}</span></summary>${opened.has(n) ? `<div class="hbody"><p class="soft">${I18n.on() ? g.de : g.about}</p><div class="row">${run ? `<span class="soft" role="status">Adding ${S.at} of ${S.of}</span>` : left ? `<button type="button" class="main" data-a="addset" data-v="${esc(key)}/${from}/10" ${S.busy === 'set' ? 'disabled' : ''}>${left > 10 ? 'Add 10' : ask3(l)}</button>${left > 10 ? `<button type="button" data-a="addset" data-v="${esc(key)}/${from}" ${S.busy === 'set' ? 'disabled' : ''}>${ask3(l)}</button>` : ''}` : '<span class="soft small">All added</span>'}</div><ul class="book">${l.map((w, i) => line(key, w, from + i)).join('')}</ul></div>` : ''}</details>`; }).join('');
  const w = s.words.length, y = (s.say || []).length, mine = bookOf(s).some(owned);
  return `<div class="in imp"><div>${crumb('sets', 'By place')}<h1>${s.name}</h1>${s.about ? `<p class="soft">${s.about}</p>` : ''}<p class="soft small">Tap a line to hear it. Added cards are spread out for you, up to ${lim} new ones a day.</p></div>
  ${part('Say it', 'Ready to use as they are.', s.say, w)}${part('Words', '', s.words, 0)}${part('Redewendungen', 'Not to be taken literally. The line below says what is meant.', s.idioms, w + y)}${more ? `<section class="stack"><div><h2>500 more, by what they train</h2><p class="soft">Written for this app in the style of dubbed anime. They are not quotes from real shows.</p></div><div class="hmore">${more}</div></section>` : ''}
  ${mine ? '<div class="row"><a class="btn main" href="#review">Start review</a><a class="btn" href="#words">See your cards</a></div>' : ''}</div>`;
}
// Makes the card. Sentences are ready as they are, words get their grammar, sound and photo from Wiktionary.
async function bring(w, added) {
  if (owned(w)) return true; let c;
  if (w.phrase) c = {...newPhrase(w.de, w.example), en: [w.en], means: w.plain ? [w.plain] : [], gap: w.gap || '', tone: w.tone || '', ...(w.scene ? {pic: {scene: w.scene}} : {})};
  else {
    const {entries} = await Wikt.lookup(w.de), e = entries.length && Importer.best(entries, w); if (!e) return false;
    c = await build(e); c.en = w.en.replace(/^to /, '').replace(/, to /g, ', ').split(/, (?![^(]*\))/); c.examples = [{t: w.example, en: w.exen}, ...(c.examples || [])];
    if (!c.pic && c.pos === 'noun') try { const l = await Wikt.lead(c.word); c.tried = true; if (l) c.pic = await keep(l); } catch (x) {}
  }
  c.added = added; if (!cards.some(k => k.id === c.id)) { cards.unshift(c); await save(c); } return true;
}
async function addBook(list, part) {
  if (S.busy) return; list = list.filter(w => !owned(w)); Object.assign(S, {busy: 'set', part, at: 1, of: list.length}); const t = Date.now(); let n = 0, bad = 0;
  const show = () => { if (S.view === 'sets') { const y = scrollY; render(); scrollTo(0, y); } };
  for (const w of list) { S.adding = w; if (!w.phrase && n) await new Promise(f => setTimeout(f, 250)); if (!w.phrase || !n) show(); try { if (await bring(w, t - n)) n++; else bad++; } catch (x) { bad++; } S.at++; }
  S.busy = ''; S.adding = null; cards.sort((a, b) => (b.added || 0) - (a.added || 0)); if (S.view === 'sets') show(); else if (HUB() && document.activeElement.id !== 'find') render(); else { const d = $('#due'); if (d) d.textContent = todo().length || ''; }
  try { navigator.storage.persist(); } catch (x) {}
  toast(bad ? `Added ${n}. ${bad} could not be loaded. Check your connection and try again.` : n === 1 ? `Added „${list[0].de}“.` : `Added ${n}. They come up in your next reviews.`);
}
const addSet = v => { const [key, from, max] = v.split('/'), s = bookList(key), w = s.words.length, y = (s.say || []).length, all = bookOf(s), g = (s.more || []).find(g => all.indexOf(g.lines[0]) === +from); if (g) return addBook(g.lines.filter(x => !owned(x)).slice(0, +max || undefined), +from); return addBook(+from === 0 ? s.words : +from === w ? s.say : s.idioms, +from); };
const addOne = v => { const [key, i] = v.split('/'); return addBook([bookOf(bookList(key))[+i]], -1); };
// Lines from the situations that fit what is typed in the search box
function bookHits(q) {
  const box = $('#book'); if (!box) return; const f = x => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/[’']/g, ''), t = f(q.trim()), hits = [];
  if (t.length > 2) for (const s of SITUATIONS) { const l = bookOf(s); for (let i = s.words.length; i < l.length && hits.length < 40; i++) { const at = (' ' + f(l[i].de + ' | ' + l[i].en)).search(new RegExp('[^a-z]' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))); if (at >= 0) hits.push([s, l[i], i]); } }
  let own = ''; if (t.length > 1 && S.view !== 'words') { const m = cards.filter(c => (' ' + f([c.word, ...(c.en || [])].join(' '))).includes(' ' + t)).slice(0, 3); if (m.length) own = `<p class="small soft">Already in your words</p><ul class="book">${m.map(c => `<li class="${kind(c)}"><a class="sayit" href="#word=${encodeURIComponent(c.id)}"><span lang="de"><b>${title(c)}</b></span><span class="soft">${glossH(c)}</span></a></li>`).join('')}</ul>`; }
  if (t.length > 1) { if (Base.all()) { const have = cardKeys(), l = Base.search(q, 12).filter(w => !have.has(w.key)).slice(0, 4); needDefs(l, () => S.q === q && bookHits(q)); if (l.length) own += `<p class="small soft">Add a new word</p><ul class="book">${l.map(baseRow).join('')}</ul>`; } else loadBase().then(ok => ok && S.q === q && bookHits(q)); }
  box.innerHTML = own + (hits.length ? `<p class="small soft" style="margin-top:14px">Ready-made sentences</p><ul class="book">${hits.slice(0, 3).map(([s, w, i]) => line(s.id, w, i)).join('')}</ul>` : '');
}
// The three ways to choose, on each of their pages
const ways = cur => `<div class="ways" role="navigation" aria-label="Choose words by">${[['base', 'Level and topic'], ['sets', 'Place']].map(([h, t]) => `<a href="#${h}" ${h === cur ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</div>`;
/* ---------- the word base ---------- */
let known = new Set((mem('Known') || '').split('|').filter(Boolean)); const saveKnown = () => mem('Known', [...known].join('|'));
const cardKeys = () => new Set(cards.filter(c => c.pos !== 'phrase').map(c => (c.pos === 'noun' && c.article ? {der: 'r ', die: 'e ', das: 's '}[c.article] : '') + c.word));
const num = n => n.toLocaleString(I18n.on() ? 'de' : 'en');
const loadBase = async () => { if (Base.all()) return true; try { await Base.load(); return true; } catch (e) { S.baseFail = true; return false; } };
// Ready at once from the word base. Sound, forms, examples and a photo follow from Wiktionary in the background.
function addBase(l) {
  const have = cardKeys(), t = Date.now(); let n = 0;
  for (const w of l) { known.delete(w.key); if (have.has(w.key)) continue; have.add(w.key); const c = {id: `${w.word}|${w.pos}|${w.key}`, word: w.word, pos: w.pos, kind: w.kind, article: w.article, plural: w.plural, ipa: w.ipa, en: w.en.split(/[;,] (?![^(]*\))/).slice(0, 4), means: defs.get(w.key) ? [defs.get(w.key)] : [], examples: [], idioms: [], family: [], sent: '', note: '', links: [], box: 0, due: today(), added: t - n++, lite: true}; cards.unshift(c); save(c); }
  saveKnown(); cards.sort((a, b) => (b.added || 0) - (a.added || 0)); try { navigator.storage.persist(); } catch (x) {} fillLater(); return n;
}
const KEEP = ['id', 'en', 'sent', 'note', 'links', 'box', 'due', 'reps', 'rev', 'first', 'miss', 'added', 'mod', 'word', 'article'];
async function enrich(c) {
  if (!c || !c.lite || c === S.filling) return; S.filling = c;
  try { const w = {de: (c.article ? c.article + ' ' : '') + c.word, en: c.en.join(', ')}, {entries} = await Wikt.lookup(w.de), e = entries.length && Importer.best(entries.filter(x => x.pos === c.pos || c.pos === 'other'), w);
    if (e && (!c.article || e.article === c.article)) { const b = await build(e); for (const k in b) if (!KEEP.includes(k) && (k !== 'ipa' || b[k])) c[k] = b[k]; if (!c.pic && c.pos === 'noun') try { const l = await Wikt.lead(c.word); c.tried = true; if (l) c.pic = await keep(l); } catch (x) {} }
    delete c.lite; await save(c, 'quiet'); if (S.view === 'word' && card() === c && !/TEXTAREA|INPUT/.test(document.activeElement.tagName)) render();
  } catch (x) {} S.filling = null;
}
let filler = 0; async function fillLater() { if (filler) return; filler = 1; await new Promise(f => setTimeout(f, 1200)); const l = [...new Set([...todo(), ...cards])].filter(c => c.lite).slice(0, 60); for (const c of l) { if (!navigator.onLine) break; await enrich(c); if (c.lite) break; await new Promise(f => setTimeout(f, 700)); } filler = 0; }
// What a choice stands for: 2 the level B1, 2m its animal words, xm animals of all levels, t3 a topic of living here
const PAGE = 20, tagged = (l, t) => t ? l.filter(w => w.tags.includes(t)) : l;
const bandWords = v => v[0] === 't' ? (Base.topics()[+v.slice(1)] || {words: []}).words : v[0] === 'x' ? tagged(Base.all(), v[1]) : tagged(Base.all().slice(Base.BANDS[+v[0]][1], Base.BANDS[+v[0]][2]), v[1]);
const topicName = t => Base.TOPICS.find(x => x.id === t).name;
const bandName = v => v[0] === 't' ? Base.topics()[+v.slice(1)].name : v[1] ? topicName(v[1]) : `The most common ${Base.BANDS[+v][0]} words`;
const isBand = v => /^t\d+$/.test(v) ? +v.slice(1) < 13 : /^([0-5]|x[a-z]|[0-5][a-z])$/.test(v) && (!v[1] || Base.TOPICS.some(t => t.id === v[1]));
const homeOf = v => v[0] === 't' ? ['sets', 'By place'] : v[0] === 'x' ? ['base', 'By level and topic'] : ['base=' + Base.BANDS[+v[0]][0], `${Base.BANDS[+v[0]][0]} topics`];
const left = v => { const have = cardKeys(); return bandWords(v).filter(w => !known.has(w.key) && !have.has(w.key)).length; };
const wordChip = w => `<button type="button" class="wchip ${w.article || w.pos}" data-a="flip" data-v="${w.i}" aria-pressed="${S.flip.has(w.i)}"><b lang="de">${w.article ? `<i>${w.article}</i> ` : ''}${esc(w.word)}</b>${S.flip.has(w.i) ? `<span>${glossH(w)}</span>` : ''}</button>`;
function baseView() {
  const lv = Learn.CEFR.includes(S.by) ? S.by : Importer.level(), li = Learn.CEFR.indexOf(lv), head = `${crumb('find', 'Find words')}<h1>Choose by level and topic</h1>`;
  if (!Base.all()) return `<div class="in imp"><div>${head}</div>${ways('base')}<p>${S.baseFail ? 'The words could not be loaded. Check your connection.' : 'Loading 20,000 words'}</p>${S.baseFail ? '<div><button type="button" data-a="baseretry">Try again</button></div>' : ''}</div>`;
  if (S.sort) { const s = S.sort, l = s.list, un = l.filter(w => S.flip.has(w.i)).length, up = homeOf(s.v), t = s.v[0] !== 't' && s.v[1]; needDefs(l, again('base'));
    return `<div class="in imp"><div>${crumb(up[0], up[1])}<h1>${s.name}</h1><p>Tap every word you <b>don’t</b> know. Its meaning appears, and it becomes a card.</p></div>${t ? `<div class="lvls" role="navigation" aria-label="Level">${[...Learn.CEFR.map((n, i) => [n, i + t]), ['All levels', 'x' + t]].map(([n, v]) => `<a href="#base=${v}" ${v === s.v ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</div>` : ''}${l.length ? `<div class="wgrid">${l.map(wordChip).join('')}</div>
    <div class="row sticky"><button type="button" class="main" data-a="sortnext">${un ? `Learn ${un}, I know the other ${l.length - un}` : `I know all ${l.length}`}</button><button type="button" data-a="sortskip">Decide later</button><span class="soft small">${num(s.left)} left here</span></div>` : `<div class="note est"><p><b>All sorted.</b> ${t ? 'Try another level or topic.' : 'Pick what comes next.'}</p><a class="btn main" href="#${up[0]}">${t ? 'Choose a topic' : 'Go back'}</a></div>`}</div>`; }
  const have = cardKeys(), stat = l => { let k = 0, c = 0; for (const w of l) if (known.has(w.key)) k++; else if (have.has(w.key)) c++; return [k, c, l.length]; };
  const all = bandWords(String(li)), [k, c, n] = stat(all), [gd, gn] = Learn.count(lv), share = (k + c) / n, ok = Learn.passed()[lv];
  const card = (v, pic, name) => { const [a, b, m] = stat(bandWords(v)), d = a + b; return m ? `<a href="#base=${v}"><div class="pic">${pic}</div><b>${name}${d === m ? ' <span class="tick" role="img" aria-label="done">✓</span>' : ''}</b><div class="meter two" role="img" aria-label="${d} of ${m} sorted"><span style="width:${a / m * 100}%"></span><span class="lrn" style="width:${b / m * 100}%"></span></div><span class="small soft">${d ? `${num(d)} of ${num(m)}` : `${num(m)} words`}</span></a>` : ''; };
  return `<div class="in imp"><div>${head}</div>${ways('base')}${Learn.levels(lv, 'base')}
  <section class="lvl"><div><h2>${lv}${ok ? ' <span class="tick" role="img" aria-label="passed">✓</span>' : ''}</h2><p class="soft">Words ${num(Base.BANDS[li][1] + 1)} to ${num(Base.BANDS[li][2])} by how common they are</p></div>
  <div class="stack2"><div class="meter two" role="img" aria-label="${k} known, ${c} learning, of ${n}"><span style="width:${k / n * 100}%"></span><span class="lrn" style="width:${c / n * 100}%"></span></div><p><b>${num(k)}</b> known, <b>${num(c)}</b> in your cards, <span class="soft">${num(n - k - c)} to go</span></p><p><a href="#grammar=${lv}">Grammar: ${gd} of ${gn} lessons</a></p></div>
  <div><a class="btn ${share >= .6 && !ok ? 'main' : ''}" href="#level=${lv}">${ok ? 'Take the check again' : lv === 'C2' ? 'Take the C2 check' : `Level up to ${Learn.CEFR[li + 1]}`}</a></div></section>
  <div class="places">${card(String(li), drawn('blue', 'book', 'star', 'book'), 'Most common first')}${Base.TOPICS.map(t => card(li + t.id, drawn(t.colour, ...t.art), t.name)).join('')}</div>
  <section class="stack"><h2>Search all 20,000 words</h2><input id="basefind" type="search" aria-label="Search the word base" placeholder="German or English" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(S.bq || '')}"><div id="baselist">${baseList()}</div></section>
  <p class="small soft">Levels are an estimate from how common a word is, not an official list. Topics cover the words that clearly belong to one; “Most common first” has them all. Words from Wiktionary and open frequency lists, CC BY-SA. <a href="https://github.com/RamezCh/merkwuerdig/blob/main/js/base/README.md" target="_blank" rel="noopener">Sources</a>.</p></div>`;
}
function baseList() {
  const q = S.bq || '', have = cardKeys(); if (q.trim().length < 2) return ''; const pool = Base.search(q, 200);
  const show = pool.slice(0, S.bn || 40); needDefs(show, again('base'));
  const row = w => { const k = known.has(w.key), c = have.has(w.key); return `<li class="${w.article || w.pos}"><button type="button" class="sayit" data-a="saybook" data-v="${esc((w.article ? w.article + ' ' : '') + w.word)}"><span lang="de"><b>${w.article ? `<i>${w.article}</i> ` : ''}${esc(w.word)}</b>${w.plural ? ` <span class="soft small">die ${esc(w.plural)}</span>` : ''}</span><span class="soft">${glossH(w)}</span></button><span class="row tight">${c ? '<span class="soft small">In your cards</span>' : `<button type="button" class="small" data-a="baselearn" data-v="${w.i}">Learn</button><button type="button" class="small quiet" data-a="baseknow" data-v="${w.i}" aria-pressed="${k}">${k ? 'Known' : 'I know it'}</button>`}</span></li>`; };
  return show.length ? `<ul class="book">${show.map(row).join('')}</ul>${pool.length > show.length ? '<div class="row" style="margin-top:16px"><button type="button" data-a="basemore">Show more</button></div>' : ''}` : '<p class="soft">Nothing found here. The search under Find words also asks Wiktionary.</p>';
}
const listOnly = () => { const l = $('#baselist'); if (l) l.innerHTML = baseList(); };
function sortBand(v) { const have = cardKeys(), l = bandWords(v).filter(w => !known.has(w.key) && !have.has(w.key) && !S.later.has(w.key)); S.flip = new Set(); S.sort = {v, left: l.length, list: l.slice(0, PAGE), name: bandName(v)}; render(); scrollTo(0, 0); }
function sortNext() {
  const s = S.sort; if (!s) return;
  const no = s.list.filter(w => S.flip.has(w.i)), yes = s.list.filter(w => !S.flip.has(w.i)); yes.forEach(w => known.add(w.key)); saveKnown(); addBase(no); const v = s.v; sortBand(v);
  toast(`${yes.length} known${no.length ? `, ${no.length} added to your cards` : ''}.`, () => { yes.forEach(w => known.delete(w.key)); saveKnown(); const k = new Set(no.map(w => `${w.word}|${w.pos}|${w.key}`)); for (const c of cards.filter(c => k.has(c.id))) Store.del(c.id); cards = cards.filter(c => !k.has(c.id)); sortBand(v); });
}
Object.assign(S, {flip: new Set(), later: new Set(), by: ''});
const baseAct = {
  flip: v => { const i = +v; S.flip.has(i) ? S.flip.delete(i) : S.flip.add(i); const y = scrollY; render(); scrollTo(0, y); const b = $(`[data-a=flip][data-v="${i}"]`); if (b) b.focus({preventScroll: true}); },
  sortnext: sortNext, sortskip: () => { S.sort.list.forEach(w => S.later.add(w.key)); sortBand(S.sort.v); }, baselearn: v => { const w = Base.all()[+v], y = scrollY; addBase([w]); render(); scrollTo(0, y); toast(`Added „${w.word}“.`); }, baseknow: v => { const w = Base.all()[+v], y = scrollY; known.has(w.key) ? known.delete(w.key) : known.add(w.key); saveKnown(); render(); scrollTo(0, y); },
  basemore: () => { S.bn = (S.bn || 40) + 60; const y = scrollY; render(); scrollTo(0, y); }, baseretry: () => { S.baseFail = false; render(); loadBase().then(render); }
};
const baseRow = w => `<li class="${w.article || w.pos}"><button type="button" class="sayit" data-a="saybook" data-v="${esc((w.article ? w.article + ' ' : '') + w.word)}"><span lang="de"><b>${w.article ? `<i>${w.article}</i> ` : ''}${esc(w.word)}</b></span> <span class="soft">${glossH(w)}</span></button><button type="button" class="small" data-a="homelearn" data-v="${w.i}">Add</button></li>`;

// Suggestions while typing
let hintT, hintN = 0;
function hint() {
  clearTimeout(hintT); bookHits(S.q || ''); const q = (S.q || '').trim(), n = ++hintN, box = $('#sugg'); if (!box) return; if (q.length < 2) { box.innerHTML = ''; return; }
  hintT = setTimeout(async () => {
    let l = []; try { l = await Wikt.suggest(q.replace(/^(der|die|das|sich) /i, '')); } catch (e) {} if (n !== hintN || !$('#sugg')) return;
    const en = /^[a-z][a-z' -]{2,}$/i.test(q) && !/^(der|die|das|sich) /i.test(q);
    $('#sugg').innerHTML = l.map(w => `<button type="button" data-a="sugg" data-v="${esc(w)}" lang="de">${esc(w)}</button>`).join('') + (en ? `<button type="button" class="quiet" data-a="english" data-v="${esc(q)}">German for “${esc(q)}”</button>` : '');
  }, 260);
}
async function english(q) {
  S.q = q; S.found = S.asphrase = null; S.busy = 'find'; hintN++; render();
  try { const l = await Wikt.fromEnglish(q); S.busy = ''; if (l.length) { S.found = l; S.english = q; } else toast(`No German word found for “${q}”.`); } catch (e) { S.busy = ''; toast(offline); }
  render(); return !!S.found;
}
function filterDeck() {
  const box = $('.deck') && app; if (!box || S.view !== 'words') return; const flat = x => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
  const q = flat(S.q).replace(/^(der|die|das|to) /, '').trim(), k = S.show || 'All', want = {Nouns: 'noun', Verbs: 'verb', Adjectives: 'adj', Phrases: 'phrase'}[k], due = new Set(k === 'Due' ? todo() : []); let hits = 0;
  app.querySelectorAll('.shelfset').forEach(sec => { let n = 0; sec.querySelectorAll('.deck a').forEach(a => { const c = cards.find(c => c.id === a.dataset.id), ok = c && (k === 'All' || (k === 'Due' ? due.has(c) : k === 'Difficult' ? hard(c) : c.pos === want)) && (!q || flat([c.article, c.word, ...(c.en || []), ...(c.means || []), c.sent, c.note].join(' ')).includes(q)); a.hidden = !ok; if (ok) n++; }); sec.hidden = !n; sec.querySelector('.head .soft').textContent = n; hits += n; });
  const hp = $('.help'); if (hp) hp.hidden = !!q; const e = $('#nohit'); if (e) { e.hidden = hits > 0 || !!S.found; e.textContent = q ? `Not in your cards yet. Press Add to look up “${S.q.trim()}”.` : k === 'Due' ? 'Nothing is due today.' : 'No cards of this kind yet.'; }
}
function backupAge() { try { const t = +(localStorage.germanlabBackup || localStorage.germanlabStart || (localStorage.germanlabStart = Date.now())); return Math.floor((Date.now() - t) / 864e5); } catch (e) { return 0; } }
// The look of the app's own drawings in words, so that pictures from an image AI fit in
const picPrompt = slot => { const c = card(), i = (c.idioms || [])[S.idi]; if (I18n.on()) { const look = `Stil: flache Vektorillustration wie in einem modernen Kinderbuch. Einfache, runde Formen, einfarbige Flächen, keine Umrisse, keine Schatten, keine Verläufe, keine Texturen. Menschen sind schlicht: runder Kopf, kurze dunkelbraune Haare (#3a241c), Punkt als Auge, kein Mund, rotes T-Shirt, blaue Hose. Farben: Rot #d8344a, Grün #1f7a4a, Gelb #f4b63f, Blau #3f7fd0, Braun #8a5636, Dunkelgrau #26282d. Hintergrund: eine einzige helle Pastellfarbe, darunter ein etwas dunklerer Streifen als Boden. Zwei bis vier große Gegenstände nebeneinander, viel freier Raum. Querformat 3:2. Kein Text und keine Buchstaben im Bild.`; return slot === 'lit' ? `Zeichne genau das, was die Wörter der Redewendung „${i.text}“ sagen, ganz wörtlich. ${look}` : slot === 'real' ? `Zeichne, was die Redewendung „${i.text}“ wirklich bedeutet${i.mean ? `: ${i.mean}` : ''}. Zeig die Situation, nicht die wörtlichen Dinge. ${look}` : `Zeichne ein Bild, das die Bedeutung von „${c.article ? c.article + ' ' : ''}${c.word}“ zeigt${deOf(c) ? ` (${deOf(c)})` : ''}.${c.sent ? ` Es soll zu meinem Satz passen: „${c.sent}“` : ''} ${look}`; }
  const look = `Style: flat vector illustration like in a modern picture book. Simple rounded shapes, solid fills, no outlines, no shadows, no gradients, no textures. People are plain: round head, short dark brown hair (#3a241c), a dot for the eye, no mouth, red T-shirt, blue trousers. Colours: red #d8344a, green #1f7a4a, yellow #f4b63f, blue #3f7fd0, brown #8a5636, dark grey #26282d. Background: one single light pastel colour with a slightly darker strip as the ground. Two to four large objects side by side, a lot of empty space. Landscape, 3:2. No text or letters in the picture.`, w = `${c.article ? c.article + ' ' : ''}${c.word}`, en = (c.en || []).join(', ');
  return slot === 'lit' ? `Draw exactly what the words of the German idiom "${i.text}" say, taken literally. ${look}` : slot === 'real' ? `Draw what the German idiom "${i.text}" really means${i.mean ? `: ${i.mean}` : ''}. Show the situation, not the literal words. ${look}` : `Draw a picture that shows the meaning of the German ${c.pos === 'phrase' ? 'phrase' : 'word'} "${w}"${en ? ` (${en})` : ''}.${c.sent ? ` It should fit my sentence: "${c.sent}"` : ''} ${look}`; };
async function ownPicture(f) { if (!f || !S.pick) return; try { const src = await shrink(f), c = card(); slotSet(c, S.pick.slot, {src}); S.pick = null; save(c); render(); } catch (x) { toast('This picture could not be read. Try a JPG or PNG.'); } }
function picker(slot) {
  const p = S.pick; if (!p || p.slot !== slot) return '';
  return `<div class="panel"><div class="in stack"><form class="line" data-f="photos"><input id="photos" aria-label="Search free photos" value="${esc(p.q)}"><button>Search free photos</button></form>
  ${p.busy ? '<p>Searching Wikimedia Commons…</p>' : p.list.length ? `<div class="results">${p.list.map((x, i) => `<button type="button" data-a="usepic" data-v="${i}" title="${esc(x.name)}"><img src="${esc(x.src)}" alt="${esc(x.name)}" loading="lazy"></button>`).join('')}</div>` : '<p>No photos found. Try a more general word, in English too.</p>'}
  <div class="row"><button type="button" data-a="upload">Use my own picture</button>${p.has ? '<button type="button" class="quiet" data-a="nopic">Remove picture</button>' : ''}<button type="button" class="quiet" data-a="closepick">Close</button></div>
  <details><summary>Make one with an image AI</summary><div class="stack"><p>Copy this into ChatGPT, Gemini or any AI that makes pictures.</p><textarea id="picprompt" readonly rows="4">${esc(picPrompt(slot))}</textarea><div class="row"><button type="button" data-a="copypic">Copy</button><button type="button" data-a="samplepic">Save a sample picture</button></div><p class="small soft">For the closest match, send the sample picture along and say: draw it in this style.</p><p>Then copy the finished picture and press Ctrl+V (⌘V on a Mac) here, or save it and choose <b>Use my own picture</b>.</p></div></details></div></div>`;
}
const tapHint = '<p class="small soft">Tap any word to look it up.</p>';
const exText = e => typeof e === 'string' ? e : e.t;
const exList = c => `<ul class="quotes ex">${c.examples.map((e, i) => { const bad = S.exbad && S.exbad[i]; return `<li><div><p lang="de">${c.pos === 'phrase' ? words(exText(e)) : marked(c, exText(e))}${e.ai ? ' <span class="small soft">(AI, unchecked)</span>' : ''}</p>${trans(e.en)}${bad ? `<p class="small warn">${esc(bad.map(m => `“${m.part}”: ${m.why}${m.fix.length ? ' Try: ' + m.fix.join(', ') : ''}`).join(' '))}</p>` : ''}</div><button type="button" class="quiet small" data-a="dropex" data-v="${i}" aria-label="Remove this example">Remove</button></li>`; }).join('')}</ul><div class="row"><button type="button" data-a="checkex" ${S.busy ? 'disabled' : ''}>${S.busy === 'ex' ? 'Checking' : 'Check these examples'}</button>${S.exbad && !Object.keys(S.exbad).length ? '<span class="small soft">Nothing found.</span>' : ''}</div>${c.src && c.pos !== 'phrase' ? '<p class="small soft">Volunteers write the Wiktionary examples, so a few contain mistakes.</p>' : ''}`;
// Result of the last grammar check on your own sentence
const gram = () => !S.gram ? '' : `<div class="say gram" role="status">${S.gram.busy ? '<p>Checking…</p>' : S.gram.list.length ? S.gram.list.map((m, i) => `<div><p><b lang="de">${esc(m.part)}</b> <span lang="de">${esc(m.long)}</span></p>${m.fix.length ? `<div class="row" lang="de">${m.fix.map((f, n) => `<button type="button" data-a="fix" data-v="${i}:${n}">${esc(f)}</button>`).join('')}</div>` : ''}</div>`).join('') : '<p>No mistakes found. A checker can miss things, especially the right preposition.</p>'}</div>`;
const aiNote = c => c.ai ? `<div class="in"><div class="note"><p>An AI wrote ${c.pos === 'phrase' ? 'this card' : 'the first example on this card'}, and nobody has checked it yet.</p><button type="button" data-a="checked">I checked it</button></div></div>` : '';
function phraseView(c) {
  const e = c.examples || [];
  return `<article class="phrase"><section class="hero"><div class="in"><div>${shot(c.pic, 'card', c.word)}</div>
  <div class="stack"><div><h1 class="long" lang="de">${words(c.word)}</h1><div class="mean">${explain() === 'de' && deOf(c) ? trans(enOf(c)) : `<p class="soft">${esc(enOf(c))}</p>`}</div>${c.tone ? `<p class="small soft">Tone: ${esc(c.tone)}</p>` : ''}</div>
  <div class="row"><button type="button" class="main" data-a="hear">Listen</button><button type="button" data-a="slow">Slowly</button><span id="rec" class="row">${recView()}</span></div>
  <div><label class="small soft" for="sent">Your sentence</label><textarea id="sent" class="mine" data-k="sent" lang="de" rows="1" placeholder="When would you say it?">${esc(c.sent)}</textarea></div><div><div class="row"><button type="button" data-a="grammar">Check my grammar</button><button type="button" class="quiet" data-a="saysent">Hear my sentence</button></div>${gram()}</div></div></div></section>${picker('card')}${aiNote(c)}
  <section class="sec" id="s-use"><div class="in cols"><div class="stack"><h2>In use</h2>${tapHint}${e.length ? exList(c) : '<p class="soft">No example yet.</p>'}</div>
  <div class="stack"><h2>Said plainly</h2><textarea data-k="plain0" lang="de" rows="1" aria-label="The same thing in plain German" placeholder="The same thing in simple German">${esc((c.means || [])[0])}</textarea>${I18n.on() ? '' : `<label class="small soft" for="en0">In English</label><textarea id="en0" data-k="en0" rows="1">${esc((c.en || [])[0])}</textarea>`}</div></div></section>${extras(c)}</article>`;
}
function wordView(c) {
  if (c.pos === 'phrase') return phraseView(c);
  const snds = Mouth.sounds(c.ipa || ''), sx = snds[Math.min(S.snd, snds.length - 1)];
  return `<article class="${kind(c)}"><div class="in crumbs">${crumb('words', 'My words')}</div><section class="hero"><div class="in"><div>${shot(c.pic, 'card', c.word)}</div>
  <div class="stack"><div><h1 lang="de">${title(c)}</h1><div class="mean">${explain() === 'en' || !deOf(c) ? `<p class="soft">${glossH(c)}</p>` : `<p lang="de">${esc(deOf(c))}</p>${trans(enOf(c))}`}</div></div>
  <div class="row">${c.ipa ? `<span class="ipa">[${esc(c.ipa)}]</span>` : ''}<button type="button" class="main" data-a="hear">Listen</button><button type="button" data-a="slow">Slowly</button><span id="rec" class="row">${recView()}</span></div>
  <div><label class="small soft" for="sent">Your sentence${c.sample && !c.touched ? ' (sample, make it yours)' : ''}</label><textarea id="sent" class="mine" data-k="sent" lang="de" rows="1" placeholder="Write one about yourself">${esc(c.sent)}</textarea></div>
  <div><div class="row"><button type="button" data-a="grammar">Check my grammar</button><button type="button" class="quiet" data-a="saysent">Hear my sentence</button></div>${gram()}</div></div></div></section>${picker('card')}${aiNote(c)}
  <div class="jump"><div class="in">${[['say', 'Say it', sx], ['forms', 'Forms', c.pos === 'verb' || c.pos === 'noun' || (c.pos === 'adj' && c.parts && c.parts.length > 1)], ['use', 'In use', 1], ['idioms', 'Redewendungen', (c.idioms || []).length], ['family', 'Word family', (c.family || []).length], ['notes', 'Notes', 1]].filter(x => x[2]).map(x => `<button type="button" data-a="jump" data-v="s-${x[0]}">${x[1]}</button>`).join('')}</div></div>
  ${sx ? `<section class="sec" id="s-say"><div class="in"><div class="head"><h2>Say it</h2><button type="button" data-a="playmouth">Watch the whole word</button></div>
   <div class="row" id="tiles">${snds.map((s, i) => `<button type="button" class="tile" data-a="snd" data-v="${i}" aria-pressed="${s === sx}">${esc(s.label)}</button>`).join('')}</div>
   <div class="mouth"><figure><div id="mside"></div><figcaption>From the side</figcaption></figure><figure><div id="mfront"></div><figcaption>From the front</figcaption></figure><div class="how" id="mhow"></div></div>
   <p class="small soft">Blue dots: the air. Dashed: tongue and chin at rest. Green waves: your voice is on. Simplified drawings based on published descriptions of Standard German. Consonants borrow their lip shape from the sounds around them.</p></div></section>` : ''}
  ${formsView(c)}
  <section class="sec" id="s-use"><div class="in cols"><div class="stack"><h2>In use</h2>${tapHint}${c.examples && c.examples.length ? `${exList(c)}` : `<p class="soft">${c.lite ? 'Getting examples from Wiktionary.' : 'No short examples in the source. Your own sentence is worth more anyway.'}</p>`}</div>
  <div class="stack"><h2>What it means</h2><ul class="quotes" lang="de">${(c.means || []).slice(0, 4).map(m => `<li>${words(m)}</li>`).join('')}</ul>${web(c.src) ? `<p class="small soft">From <a href="${esc(c.src)}" target="_blank" rel="noopener">Wiktionary</a>, CC BY-SA. Compare in <a href="https://www.duden.de/suchen/dudenonline/${encodeURIComponent(c.word)}" target="_blank" rel="noopener">Duden</a>.</p>` : ''}</div></div></section>
  ${idiomView(c)}
  ${c.family && c.family.length ? `<section class="sec" id="s-family"><div class="in"><h2>Word family</h2><p class="soft">Same verb, new beginning. Guess the meaning first, then open it.</p><div class="row fam" lang="de">${c.family.map(f => `<button type="button" data-a="family" data-v="${esc(f)}"><span><b>${esc(f.slice(0, -c.word.length))}</b>${esc(c.word)}</span></button>`).join('')}</div></div></section>` : ''}
  ${extras(c)}</article>`;
}
const extras = c => `<section class="sec" id="s-notes"><div class="in cols"><div class="stack"><h2>Notes</h2><textarea data-k="note" aria-label="Notes" rows="4" placeholder="A trick to remember it, where you heard it">${esc(c.note)}</textarea></div>
  <div class="stack"><h2>Videos</h2><form class="line" data-f="link"><input id="link" aria-label="Video link" placeholder="Paste a YouTube link"><button>Add</button></form>${c.pos !== 'phrase' || c.word.length < 40 ? `<p><a href="https://youglish.com/pronounce/${encodeURIComponent(c.word.replace(/[.!?…]+/g, '').trim())}/german" target="_blank" rel="noopener">Hear it in real videos</a> <span class="soft small">on YouGlish</span></p>` : ''}<ul class="links">${(c.links || []).map((u, i) => `<li><a href="${esc(web(u))}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\/(www\.)?/, ''))}</a><button type="button" class="quiet" data-a="unlink" data-v="${i}">Remove</button></li>`).join('')}</ul></div></div></section>
  <section class="sec"><div class="in"><details><summary>Get more examples from your own AI</summary><div class="cols"><div class="stack"><p>Copy this into Claude, ChatGPT or any other assistant you already use. No key or login needed here.</p><textarea id="prompt" readonly rows="6">${esc(prompt(c))}</textarea><div><button type="button" data-a="copyprompt">Copy</button></div></div>
  <form class="stack" data-f="ai"><label for="ai">Then paste its answer</label><textarea id="ai" rows="6"></textarea><div><button class="main">Add to card</button></div></form></div></details>
  <div class="head"><div class="row">${beside(c)}</div><button type="button" class="quiet" data-a="delete">Delete this card</button></div></div></section>`;
const beside = c => { const l = cards.filter(k => (k.pos === 'phrase') === (c.pos === 'phrase')), i = l.indexOf(c), a = (k, t) => k ? `<a class="btn" href="#word=${encodeURIComponent(k.id)}"><span class="soft">${t}</span> <span lang="de">${esc(k.word.length > 24 ? k.word.slice(0, 22) + '…' : k.word)}</span></a>` : ''; return a(l[i - 1], 'Previous') + a(l[i + 1], 'Next'); };
function formsView(c) {
  let body = '';
  if (c.pos === 'verb') {
    const names = ['Infinitiv', 'er, sie, es', 'Präteritum', 'Perfekt'], P = ['ich', 'du', 'er, sie, es', 'wir', 'ihr', 'sie, Sie'], ts = Object.keys(c.forms || {}), t = ts.includes(S.tense) ? S.tense : ts[0];
    body = `<div class="steps" lang="de">${(c.parts || []).map((p, i) => `<span><small>${names[i]}</small>${esc(p)}</span>`).join('')}</div>` + (t ? `<div class="row">${chips(['Präsens', 'Präteritum', 'Perfekt', 'Plusquamperfekt', 'Futur I', 'Konjunktiv II'].filter(x => ts.includes(x)), t, 'tense')}</div><dl class="six" lang="de">${[0, 3, 1, 4, 2, 5].map(i => `<dt style="--o:${i}">${P[i]}</dt><dd style="--o:${i}">${esc(c.forms[t][i])}</dd>`).join('')}</dl>` : `<p class="soft">${c.lite ? 'Getting the forms from Wiktionary.' : 'Wiktionary has no full table for this verb.'}</p>`);
  } else if (c.pos === 'noun') {
    const A = {der: ['der', 'den', 'dem', 'des'], die: ['die', 'die', 'der', 'der'], das: ['das', 'das', 'dem', 'des']}[c.article] || ['', '', '', ''], pl = ['die', 'die', 'den', 'der'];
    const one = (c.cases || []).some(r => r[1]), many = (c.cases || []).some(r => r[2]);
    body = `<table lang="de"><tr><th></th>${one ? '<th>Singular</th>' : ''}${many ? '<th>Plural</th>' : ''}</tr>${(c.cases || []).map((r, i) => `<tr><th>${r[0]}</th>${one ? `<td>${r[1] ? A[i] + ' ' + esc(r[1]) : ''}</td>` : ''}${many ? `<td>${r[2] ? pl[i] + ' ' + esc(r[2]) : ''}</td>` : ''}</tr>`).join('')}</table>${one && many ? '' : `<p class="soft">Only used in the ${one ? 'singular' : 'plural'}.</p>`}`;
  } else if (c.pos === 'adj' && c.parts && c.parts.length > 1) body = `<div class="steps" lang="de">${c.parts.map((p, i) => `<span><small>${['', 'more', 'most'][i]}</small>${esc(p)}</span>`).join('')}</div>`;
  return body ? `<section class="sec" id="s-forms"><div class="in"><h2>Forms</h2>${body}</div></section>` : '';
}
function idiomView(c) {
  const list = c.idioms || []; if (!list.length) return '';
  const i = Math.min(S.idi, list.length - 1), x = list[i];
  return `<section class="sec" id="s-idioms"><div class="in"><h2>Redewendungen</h2><div class="row" lang="de">${list.slice(0, S.more ? 99 : 6).map((d, n) => `<button type="button" data-a="idi" data-v="${n}" aria-pressed="${n === i}">${esc(d.text)}</button>`).join('')}${list.length > 6 && !S.more ? `<button type="button" class="quiet" data-a="more">${list.length - 6} more</button>` : ''}</div>
  ${x.loaded ? `<div>${x.mean ? `<p style="font-size:20px" lang="de">${esc(x.mean)}</p>` : '<p>Wiktionary has no page for this one yet. Look it up, then write the meaning in your own words below.</p>'}${x.en && x.en.length ? trans(x.en.join(', ')) : ''}</div>
  <div class="pair"><div class="stack"><h3>What the words say</h3>${shot(x.lit, 'lit', x.text)}<textarea data-k="ex" lang="de" rows="1" aria-label="Sentence with the idiom" placeholder="A sentence with the idiom">${esc(x.ex)}</textarea></div>
  <div class="stack"><h3>What it means</h3>${shot(x.real, 'real', x.mean || x.text)}<textarea data-k="plain" lang="de" rows="1" aria-label="The same sentence without the idiom" placeholder="The same thing without the idiom">${esc(x.plain)}</textarea></div></div>` : `<div><button type="button" class="main" data-a="loadidiom" ${S.busy ? 'disabled' : ''}>${S.busy ? 'Looking up' : 'Show what it means'}</button></div>`}</div></section>${picker('lit')}${picker('real')}`;
}

/* ---------- mouth ---------- */
let pose, raf, playing; const TRAIN = {'ʀ': 'ʁ', 'r': 'ʁ', 'g': 'ɡ', 'ɑ': 'a', 'ɑː': 'aː', 'ɛː': 'ɛ', i: 'iː', e: 'eː', y: 'yː', 'ø': 'øː', u: 'uː', o: 'oː'};
function drawMouth(p, at) { const a = $('#mside'), b = $('#mfront'); if (!a) return; a.innerHTML = Mouth.side(p, at); b.innerHTML = Mouth.front(p); }
function showSound(i, quick) {
  const c = card(); if (!c) return; const s = Mouth.sounds(c.ipa || '')[i]; if (!s || !$('#mhow')) return;
  S.snd = i; const m = Mouth.info(s);
  document.querySelectorAll('#tiles button').forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  $('#mhow').innerHTML = `<p>${esc(m.tip)}</p><dl class="facts"><dt>Lips</dt><dd>${esc(m.lips)}</dd><dt>Voice</dt><dd>${m.voice ? 'On (your throat hums)' : 'Off'}</dd><dt>Air</dt><dd>${esc(m.air)}</dd></dl>${Trainer.has(TRAIN[s.key] || s.key) ? `<p><a href="#sounds=${encodeURIComponent(TRAIN[s.key] || s.key)}">Train this sound</a></p>` : ''}`;
  cancelAnimationFrame(raf); const from = pose || m.pose, t0 = performance.now(), ms = quick || matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 240;
  const step = t => { const k = ms ? Math.min(1, (t - t0) / ms) : 1; pose = Mouth.lerp(from, m.pose, k * k * (3 - 2 * k)); drawMouth(pose, k === 1 ? m.at : null); if (k < 1) raf = requestAnimationFrame(step); };
  step(t0);
}
function playMouth() { clearInterval(playing); const n = Mouth.sounds(card().ipa).length; let i = 0; showSound(0); playing = setInterval(() => { if (++i >= n || !$('#mhow')) return clearInterval(playing); showSound(i); }, 620); }

/* ---------- sound ---------- */
const audio = new Audio(); audio.preservesPitch = true;
// Your own voice: kept in memory only, gone when you leave the card
let rec = null, mine = '';
const recView = () => !window.MediaRecorder || !navigator.mediaDevices ? '' : rec ? '<button type="button" class="live" data-a="record">Stop recording</button>' : `<button type="button" data-a="record">${mine ? 'Record again' : 'Record yourself'}</button>${mine ? '<button type="button" data-a="mine">Hear me</button><button type="button" data-a="compare">Compare</button>' : ''}`;
const drawRec = () => { const e = $('#rec'); if (e) e.innerHTML = recView(); };
const mineAudio = new Audio(); const playMine = () => { if (mine) { mineAudio.src = mine; mineAudio.play().catch(() => {}); } };
function dropMine() { if (rec) { rec.cancel = true; rec.stop(); } if (mine) URL.revokeObjectURL(mine); mine = ''; }
async function record() {
  if (rec) return rec.stop(); let st; try { st = await navigator.mediaDevices.getUserMedia({audio: true}); } catch (e) { return toast('No microphone access. Allow it in your browser to record yourself.'); }
  audio.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); const m = rec = new MediaRecorder(st), parts = [], end = setTimeout(() => m.state === 'recording' && m.stop(), 15000);
  m.ondataavailable = e => parts.push(e.data);
  m.onstop = () => { clearTimeout(end); st.getTracks().forEach(t => t.stop()); rec = null; if (!m.cancel) { if (mine) URL.revokeObjectURL(mine); mine = URL.createObjectURL(new Blob(parts, {type: m.mimeType})); playMine(); } drawRec(); };
  m.start(); drawRec();
}
function speak(text, rate, then) {
  const y = window.speechSynthesis; if (!y) return toast('This browser has no built-in voice.');
  y.cancel(); const u = new SpeechSynthesisUtterance(text), vs = y.getVoices(), v = vs.find(v => /^de/i.test(v.lang)); u.lang = 'de-DE'; u.rate = rate; if (v) u.voice = v; if (then) u.onend = then;
  if (vs.length && !v) toast('No German voice is installed on this device, so this may sound wrong.'); y.speak(u);
}
function hear(c, rate, then) {
  if (!c.audio) return speak(c.word.replace(/ …|…/g, ''), rate, then);
  let fell = false; const back = () => { if (!fell) { fell = true; speak(c.word, rate, then); } }; audio.onended = then || null;
  audio.onerror = back; audio.src = Wikt.audioUrl(c.audio); audio.defaultPlaybackRate = audio.playbackRate = rate; const p = audio.play(); if (p) p.catch(e => e.name !== 'AbortError' && back());
}
if (window.speechSynthesis) speechSynthesis.getVoices();

/* ---------- pictures ---------- */
const slotGet = (c, s) => s === 'card' ? c.pic : c.idioms[S.idi][s];
const slotSet = (c, s, v) => { if (s === 'card') c.pic = v; else c.idioms[S.idi][s] = v; };
async function shrink(blob) {
  const url = URL.createObjectURL(blob);
  try { const im = new Image(); im.src = url; await im.decode(); const k = Math.min(1, 960 / Math.max(im.naturalWidth, im.naturalHeight)), cv = document.createElement('canvas'); cv.width = Math.max(1, im.naturalWidth * k); cv.height = Math.max(1, im.naturalHeight * k); const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height); return cv.toDataURL('image/jpeg', .82); }
  finally { URL.revokeObjectURL(url); }
}
async function keep(x) { let src = x.src; try { const r = await fetch(x.src); if (r.ok) src = await shrink(await r.blob()); } catch (e) {} return {src, credit: x.credit, link: x.page}; }
async function openPicker(slot) {
  const c = card(), i = c.idioms && c.idioms[S.idi], q = slot === 'card' ? c.word : slot === 'lit' ? i.text : (i.en && i.en[0]) || i.text;
  S.pick = {slot, q, list: [], busy: true, has: !!slotGet(c, slot)}; render();
  await findPics(slot === 'card' && c.pictures && c.pictures.length ? {files: c.pictures.slice(0, 12)} : {search: q});
}
async function findPics(q) {
  const p = S.pick; p.busy = true; render();
  try { const l = await Wikt.pictures(q); if (S.pick === p) p.list = l; } catch (e) { toast('Could not reach Wikimedia Commons.'); }
  p.busy = false; if (S.pick === p) render();
}

// Fills in a picture where a card has none: a drawing if there is one, otherwise the lead photo of the noun's Wikipedia article.
function fillArt(c) { if (c.pic || c.nopic) return false; const a = defaultArt(c); if (a && ART[a]) c.pic = {art: a}; return !!c.pic; }
async function leadPic(c) {
  if (c && c.lite) return enrich(c); if (!c || c.pic || c.nopic || c.tried || c.pos !== 'noun') return;
  try { const l = await Wikt.lead(c.word); c.tried = true; if (l && !c.pic) c.pic = await keep(l); await save(c, 'quiet'); if (c.pic && card() === c && S.view === 'word' && !/TEXTAREA|INPUT/.test(document.activeElement.tagName)) render(); } catch (e) {}
}

/* ---------- looking up a word inside a sentence ---------- */
let peek = null, peekFrom = null; const seen = {};
function drawPeek() {
  const el = $('#peek'); el.hidden = !peek; if (!peek) return;
  const p = peek;
  el.innerHTML = `<div class="peekin"><div class="head"><p class="small soft">Looking up „${esc(p.word)}“</p><button type="button" class="quiet" data-a="unpeek">Close</button></div>${p.busy ? '<p>Asking Wiktionary…</p>' : p.err ? `<p>${esc(p.err)}</p>` : p.list.length ? `<ul>${p.list.map((e, i) => { const old = cards.find(c => c.word === e.word && c.pos === e.pos && (c.sample || (c.means || [])[0] === e.means[0])); return `<li class="${kind(e)}"><div><p class="name" lang="de">${title(e)}</p>${explain() === 'de' && e.means[0] ? '' : `<p>${esc((e.en || []).join(', '))}</p>`}<p class="soft" lang="de">${esc((e.means[0] || '').slice(0, 150))}</p></div><div class="row"><button type="button" data-a="peekhear" data-v="${i}">Listen</button>${old ? `<a class="btn" href="#word=${encodeURIComponent(old.id)}">Open card</a>` : `<button type="button" class="main" data-a="peektake" data-v="${i}">Make a card</button>`}</div></li>`; }).join('')}</ul>${p.split ? `<p class="small soft">If the sentence also ends in a small word like auf, an or aus, the verb may be longer: try ${p.split.map(w => `<button type="button" class="w" data-a="peek" data-v="${esc(w)}">${esc(w)}</button>`).join(', ')}.</p>` : ''}` : '<p>Wiktionary has no entry for this form.</p>'}${p.sentence.trim().split(/\s+/).length > 2 ? `<p class="small"><a href="https://translate.google.com/?sl=de&tl=en&op=translate&text=${encodeURIComponent(p.sentence.trim())}" target="_blank" rel="noopener">Translate the whole sentence</a> <span class="soft">in Google Translate</span></p>` : ''}</div>`;
}
async function openPeek(word, sentence, from, start) {
  const mine = peek = {word, sentence, busy: true, list: []}; if (from) peekFrom = from; drawPeek();
  try {
    const l = seen[word + start] || (seen[word + start] = (await Wikt.inSentence(word, start)).slice(0, 4)); mine.list = l;
    // „Hör auf!“: the sentence may hold the other half of a separable verb
    const v = l.find(e => e.pos === 'verb'), end = [...sentence.matchAll(/(?<!\p{L})(ab|an|auf|aus|bei|ein|her|hin|los|mit|nach|vor|weg|zu|zurück)(?=\s*(?:[,.!?;:“]|$))/giu)].map(m => m[1].toLowerCase());
    if (v && end.length) mine.split = [...new Set(end)].map(x => x + v.word).filter(w => w !== word);
    if (mine.split && !mine.split.length) mine.split = null;
  } catch (e) { mine.err = offline; }
  mine.busy = false; if (peek === mine) { drawPeek(); if (from) { const b = $('#peek .main, #peek .btn, #peek button'); if (b) b.focus({preventScroll: true}); } }
}
function closePeek() { if (!peek) return; peek = null; drawPeek(); if (peekFrom && peekFrom.isConnected) peekFrom.focus({preventScroll: true}); }

/* ---------- adding words ---------- */
async function find(q) {
  q = q.trim(); if (!q) return toast('Type a German word first.');
  const bare = q.replace(/^(der|die|das|sich)\s+/i, '').toLowerCase();
  S.q = q; S.found = S.asphrase = S.english = null; S.busy = 'find'; hintN++; render();
  try {
    const {entries} = await Wikt.lookup(q); S.busy = '';
    const mineToo = cards.find(c => c.word.toLowerCase() === bare); if (!entries.length && mineToo) return go(mineToo);
    if (!entries.length) { if (/^[a-z][a-z' -]+$/i.test(q)) { const l = await Wikt.fromEnglish(q).catch(() => []); if (l.length) { S.found = l; S.english = q; return render(); } } if (/\s/.test(q)) S.asphrase = q; else toast(`Wiktionary has no German entry for “${q}”. Check the spelling.`); return render(); }
    if (entries.length === 1) return take(entries[0]);
    const have = cards.filter(c => c.word.toLowerCase() === bare); if (have.length && have.length >= entries.length) return go(have[0]);
    S.found = entries.slice(0, 6); render();
  } catch (e) { S.busy = ''; const m = cards.find(c => c.word.toLowerCase() === bare); if (m) return go(m); toast(offline); render(); }
}
async function take(e) {
  const id = `${e.word}|${e.pos}|${e.means[0] || ''}`, old = cards.find(c => c.id === id || (c.sample && c.word === e.word && c.pos === e.pos));
  if (old) return go(old);
  S.busy = 'find'; render(); const c = await build(e);
  cards.unshift(c); S.busy = ''; S.found = null; S.q = ''; await save(c); try { navigator.storage.persist(); } catch (x) {} go(c);
}
// Completes a Wiktionary entry with its verb table and a picture: a photo if there is one, then the given drawing, then one of ours
async function build(e, scene) {
  const c = {...e, id: `${e.word}|${e.pos}|${e.means[0] || ''}`, sent: '', note: '', links: [], box: 0, due: today(), added: Date.now()}, jobs = [];
  if (c.pos === 'verb') jobs.push(Wikt.forms(c.word).then(f => { if (f) c.forms = f; }));
  if (c.pictures && c.pictures.length) jobs.push(Wikt.pictures({files: c.pictures.slice(0, 1)}).then(async l => { if (l[0]) c.pic = await keep(l[0]); }));
  await Promise.allSettled(jobs); if (!c.pic && scene) c.pic = {scene}; fillArt(c); return c;
}
const newPhrase = (word, ex) => ({id: 'phrase|' + word, word, pos: 'phrase', kind: 'Phrase', en: [], means: [], examples: ex ? [ex] : [], sent: '', note: '', links: [], box: 0, due: today(), added: Date.now()});
function addMany(text) {
  let n = 0, last; for (const l of text.split('\n')) {
    const [w, ex] = l.replace(/\([^()]*\)/g, ' ').split(/->|→/).map(x => x.replace(/\s+/g, ' ').trim()); if (!w) continue;
    const c = newPhrase(w, ex); if (cards.some(k => k.id === c.id)) continue; c.added -= n; cards.push(c); save(c); last = c; n++;
  }
  cards.sort((a, b) => (b.added || 0) - (a.added || 0)); render(); toast(n ? `Added ${n} ${n === 1 ? 'phrase' : 'phrases'}. Open one to write what it means.` : 'Nothing new to add.');
}
const go = c => { S.busy = ''; S.found = null; S.q = ''; const h = '#word=' + encodeURIComponent(c.id); if (location.hash === h) route(); else location.hash = h; };

/* ---------- optional AI help, by copy and paste ---------- */
const prompt = c => { const i = (c.idioms || [])[S.idi]; return `I am learning German at level ${Importer.level()}. The ${c.pos === 'phrase' ? 'phrase' : 'word'} is "${c.pos === 'noun' && c.article ? c.article + ' ' : ''}${c.word}"${c.en && c.en.length ? ` (${c.en.join(', ')})` : ''}.${c.sent ? `\nMy own sentence: "${c.sent}"` : ''}${i ? `\nThe idiom: "${i.text}"` : ''}
Reply with only this JSON, nothing else:
{"examples": ["three short, natural sentences in different situations"], "correction": "my sentence corrected, or empty if it is already right", "memory": "one short trick to remember it"${c.pos === 'phrase' ? ', "english": "what the phrase means in English", "plain": "the same thing in simple German"' : ''}${i ? ', "idiom_example": "a sentence using the idiom", "idiom_plain": "the same sentence without the idiom"' : ''}${c.pic ? '' : ', "picture": {"background": "blue", "items": [{"thing": "dog", "at": 30, "on": "ground", "size": "big"}, {"text": "Hallo", "at": 70, "on": "sky"}]}'}}${c.pic ? '' : `\nThe picture shows the meaning with 2 to 5 items. "at" is 0 to 100 from left to right, "on" is ground, middle or sky, "size" is small, medium or big, "background" is ${Compose.backgrounds.join(', ')}. "thing" must be one of: ${Compose.things.join(', ')}.`}`; };
function addAI(text) {
  const c = card(); let j; try { j = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)); } catch (e) { return toast('That is not the expected answer. Paste everything from the first { to the last }.'); }
  const str = x => typeof x === 'string' ? x.trim().slice(0, 300) : '';
  c.examples = [...(c.examples || []), ...(Array.isArray(j.examples) ? j.examples : []).map(str).filter(Boolean).slice(0, 5).map(t => ({t, ai: true}))];
  if (c.pos === 'phrase') { if (!(c.en || [])[0] && str(j.english)) c.en = [str(j.english)]; if (!(c.means || [])[0] && str(j.plain)) c.means = [str(j.plain)]; }
  const add = [str(j.correction) && str(j.correction) !== c.sent && 'Suggested sentence (AI): ' + str(j.correction), str(j.memory) && 'Memory trick (AI): ' + str(j.memory)].filter(Boolean);
  const sc = Compose.tidy(j.picture); if (sc && !c.pic) { c.pic = {scene: sc}; c.nopic = false; }
  if (add.length) c.note = [c.note, ...add].filter(Boolean).join('\n');
  const i = (c.idioms || [])[S.idi]; if (i && i.loaded) { if (!i.ex) i.ex = str(j.idiom_example); if (!i.plain) i.plain = str(j.idiom_plain); }
  save(c); render(); toast('Added. AI text is marked, so check it before you learn it.');
}

/* ---------- review ---------- */
let R = null;
const FALL = ['etwas sehr schnell tun', 'jemanden anlügen', 'viel Geld ausgeben'];
const cut = s => s.replace(/^\([^)]*\)\s*/, '').split(';')[0].slice(0, 110);
// A short sentence to put back in order, or nothing if none fits
function orderQ(lines, c) {
  const e = lines.find(e => { const w = e.t.trim().split(/\s+/); return w.length > 3 && w.length < 10 && !/[.!?:;–„“"…].+/.test(e.t.trim().slice(0, -1)) && !e.t.includes('…') && new Set(w).size === w.length; }); if (!e) return null;
  const w = e.t.trim().replace(/[.!?]+$/, '').split(/\s+/), m = mix(w.slice(1)); if (m.join() === w.slice(1).join()) m.reverse();
  return {ask: (explain() !== 'de' && e.en) || (c.pos === 'phrase' && deOf(c)) || `Make a sentence with „${c.word}“`, hint: 'Tap the words in the right order', ans: w.join(' '), tiles: m, first: w[0], full: e.t};
}
function question(c) {
  if (c.pos === 'phrase') {
    const n = c.reps || 0, en = (c.en || [])[0], ex = [c.sent, ...(c.examples || []).map(e => e.t || e), c.word].filter(Boolean), gap = c.gap || (c.word.match(/\p{L}+/gu) || []).sort((a, b) => b.length - a.length)[0] || c.word;
    const t = ex.find(t => new RegExp(`(?<!\\p{L})${gap}(?!\\p{L})`, 'u').test(t));
    const ge = explain() !== 'en' && deOf(c), pickOf = f => [...new Set(mix(cards.filter(k => k.pos === 'phrase' && k.id !== c.id && f(k))).map(f))].slice(0, 2); let say = ge ? deOf : k => (k.en || [])[0], others = pickOf(say); if (ge && others.length < 2) { say = k => (k.en || [])[0]; others = pickOf(say); } const right = say(c);
    if (right && others.length === 2 && (n % 2 === 0 || !t)) return {pic: c.pic, ask: c.word, hint: 'What does it mean?', ans: right, opts: [right, ...others].sort(), de: 1};
    const o = n % 4 === 3 && en && /[.!?]$/.test(c.word) && orderQ([{t: c.word, en}], c); if (o) return o;
    if (t) return {pic: c.pic, ask: t.replace(new RegExp(`(?<!\\p{L})${gap}(?!\\p{L})`, 'u'), '____'), hint: gloss(c) || 'Fill the gap', ans: gap, de: 1};
    return {ask: gloss(c) || c.word, hint: 'Type the phrase', ans: c.word};
  }
  const T = [], n = c.reps || 0, en = enOf(c), mode = explain(), ge = mode === 'en' ? '' : without(c, deOf(c)), said = ge ? mode === 'both' && en ? `${ge} (${en})` : ge : en;
  // The first question on a new word only asks you to recognise it
  if (!n && ge) { const o = [...new Set(mix(cards.filter(k => k !== c && k.pos === c.pos)).concat(mix(cards.filter(k => k.pos !== c.pos && k.pos !== 'phrase'))).map(k => without(k, deOf(k))))].filter(x => x && x !== ge).slice(0, 2); if (o.length === 2) return {ask: `${c.article ? c.article + ' ' : ''}${c.word}`, hint: 'What does it mean?', ans: ge, opts: [ge, ...o].sort(), de: 1, plain: 1}; }
  if (!n && en) { const o = [...new Set(mix(cards.filter(k => k !== c && k.pos === c.pos && k.en && k.en.length)).concat(mix(cards.filter(k => k.pos !== c.pos && k.pos !== 'phrase' && k.en && k.en.length))).map(k => k.en.join(', ')))].filter(x => !x.split(', ').some(w => en.split(', ').includes(w))).slice(0, 2); if (o.length === 2) return {ask: `${c.article ? c.article + ' ' : ''}${c.word}`, hint: 'What does it mean?', ans: en, opts: [en, ...o].sort(), de: 1, plain: 1}; }
  const lines = [c.sent && {t: c.sent}, ...(c.examples || []).map(e => typeof e === 'string' ? {t: e} : e)].filter(e => e && e.t.length < 90), line = lines.find(e => spot(c, e.t)), s = line && spot(c, line.t);
  if (s) T.push({ask: `${s[0]}____${s[2]}`, hint: ge && mode === 'de' ? `${c.word}: ${ge}` : `${line.en ? line.en + ' ' : ''}(${c.word}${said && !line.en ? ', ' + said : ''})`, ans: s[1], de: 1, full: line.t});
  if (c.pos === 'noun' && c.article && !c.pluralOnly) T.push({ask: `____ ${c.word}`, hint: 'Pick the article', ans: c.article, opts: ['der', 'die', 'das'], de: 1});
  const ord = orderQ(lines, c); if (ord) T.push(ord);
  if (c.pic || (c.en && c.en.length)) T.push({pic: c.pic, ask: said || 'Which word is this?', hint: 'Type the German word', ans: c.word});
  if (c.forms && c.forms['Präteritum']) T.push({ask: `Gestern: ich ____`, hint: `${c.word}, Präteritum`, ans: c.forms['Präteritum'][0], de: 1});
  if (c.forms && c.forms.Perfekt) T.push({ask: `Heute: sie ${I18n.on() ? '(eine Person)' : '(she)'} ____`, hint: `${c.word}, Perfekt (two words)`, ans: c.forms.Perfekt[2], de: 1});
  if (c.audio) T.push({ear: 1, ask: 'Listen, then type what you hear', hint: 'Recording from Wiktionary', ans: c.word});
  const id = (c.idioms || []).find(i => i.loaded && i.mean);
  if (id) { const o = cards.flatMap(k => k.idioms || []).filter(i => i.loaded && i.mean && i.text !== id.text).map(i => cut(i.mean)); T.push({ask: `„${id.text}“`, hint: 'What does it mean?', ans: cut(id.mean), opts: [...new Set([...o, ...FALL])].slice(0, 2).concat(cut(id.mean)).sort(), de: 1}); }
  return T.length ? T[Math.max(0, n - 1) % T.length] : {ask: c.means && c.means[0] ? without(c, cut(c.means[0])) : c.word, hint: 'Type the German word', ans: c.word, de: 1};
}
const mix = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function startReview(all) { const ids = mix(all ? cards.filter(c => !isNew(c) || !starter(c)) : todo()).slice(0, 20).map(c => c.id); R = {ids, total: ids.length, done: 0, missed: new Set()}; ask(); }
function ask() { const c = cards.find(c => c.id === R.ids[0]); R.said = null; R.order = []; R.intro = c && isNew(c) ? c : null; R.q = c && !R.intro ? question(c) : null; if (R.intro && !muted()) hear(c, 1); }
const muted = () => mem('Mute') === '1';
// A new card is shown first and asked a few cards later
function met() { const c = R.intro; if (!c) return; c.first = today(); save(c, 'rev'); R.ids.shift(); R.ids.splice(Math.min(3, R.ids.length), 0, c.id); nextCard(); }
function nextCard() { ask(); render(); scrollTo(0, 0); const i = $('#ans') || $('[data-a=met]'); if (i) i.focus({preventScroll: true}); if (R.q && R.q.ear) act.ear(); }
const norm = x => x.trim().toLowerCase().replace(/[’‘´`]/g, "'").replace(/[.!?…]+$/, '').replace(/\s+/g, ' ');
const loose = x => norm(x).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
// Number of single-letter changes between two words, a swap of neighbours counting as one
function apart(a, b) { const d = Array.from({length: a.length + 1}, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] !== b[j-1])); if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1); } return d[a.length][b.length]; }
function answer(v, skip) {
  if ((!v.trim() && !skip) || R.said) return; const c = cards.find(c => c.id === R.ids[0]), goals = [R.q.ans, ...(c.pos === 'noun' && R.q.ans === c.word ? [c.article + ' ' + c.word] : [])];
  let ok = goals.some(g => norm(v) === norm(g)); const spelled = ok || !goals.some(g => loose(v) === loose(g)); if (!spelled) ok = true;
  // One slip in a longer word gets a second try before it counts as wrong
  if (!ok && !skip && !R.q.opts && !R.q.tiles && !R.q.near && goals.some(g => g.length > 4 && apart(loose(v), loose(g)) === 1)) { R.q.near = v; render(); const i = $('#ans'); if (i) { i.value = v; i.focus(); } return; }
  R.undo = {id: c.id, box: c.box, due: c.due, reps: c.reps, missed: R.missed.has(c.id), miss: c.miss}; R.said = {v, ok, spelled};
  R.ids.shift(); c.reps = (c.reps || 0) + 1;
  if (ok) pass(c); else { R.missed.add(c.id); c.box = Math.max(1, (c.box || 0) - 2); c.due = today() + 1; c.reps--; c.miss = (c.miss || 0) + 1; R.ids.push(c.id); }
  R.last = c; save(c, 'rev'); if (!muted()) hear(c, 1); countDay(); render(); const n = $('[data-a=revnext]'); if (n) n.focus();
}
// How many cards you answered on each day
const days = () => { try { return JSON.parse(localStorage.germanlabDays || '{}'); } catch (e) { return {}; } };
function countDay() { const d = days(), t = today(); d[t] = (d[t] || 0) + 1; for (const k in d) if (k < t - 60) delete d[k]; try { localStorage.germanlabDays = JSON.stringify(d); } catch (e) {} }
function week() { const d = days(), t = today(), l = [6, 5, 4, 3, 2, 1, 0].map(n => ({n: d[t - n] || 0, day: new Date(Date.now() - n * 864e5).toLocaleDateString(I18n.on() ? 'de' : 'en', {weekday: 'short'})})), max = Math.max(...l.map(x => x.n)); return max ? `<div class="week" role="img" aria-label="Answers in the last seven days: ${l.map(x => x.day + ' ' + x.n).join(', ')}">${l.map(x => `<div><b>${x.n || ''}</b><i style="height:${Math.max(4, x.n / max * 64)}px"></i><span>${x.day}</span></div>`).join('')}</div>` : ''; }
function pass(c) { R.done++; if (!R.missed.has(c.id) && isDue(c)) { c.box = Math.min((c.box || 0) + 1, WAIT.length - 1); c.due = today() + WAIT[c.box]; } }
// "I was right": puts the card back as it was and counts the answer
function overrule() { const u = R.undo, c = R.last; if (!u || !R.said || R.said.ok) return; Object.assign(c, {box: u.box, due: u.due, reps: (u.reps || 0) + 1, miss: u.miss}); if (!u.missed) R.missed.delete(c.id); R.ids.splice(R.ids.lastIndexOf(c.id), 1); R.said = {...R.said, ok: true, spelled: true, mine: true}; pass(c); save(c, 'rev'); render(); const n = $('[data-a=revnext]'); if (n) n.focus(); }
const back = c => { const d = c.due - today(); return d < 1 ? '' : d === 1 ? 'Back tomorrow.' : `Back in ${d} days.`; };
function reviewView() {
  if (!cards.length) return '<div class="rev"><h1>Nothing to review yet</h1><p>Add your first word, then come back.</p><div><a class="btn main" href="#find">Find words</a></div></div>';
  if (!R) startReview(false);
  const left = todo().length, more = left ? `<button type="button" class="main" data-a="goon">Keep going, ${left} left</button>` : waiting().length ? '<button type="button" data-a="moreNew">Meet 5 more new cards</button>' : '';
  if (!R.total) { const l = cards.filter(c => !isNew(c)).map(c => c.due), d = l.length ? Math.max(1, Math.min(...l) - today()) : 0; return `<div class="rev"><h1>All caught up</h1><p>${more ? 'You have met your new cards for today.' : ''} ${d ? `Your next review is ${d === 1 ? 'tomorrow' : `in ${d} days`}.` : ''}</p><div class="row">${more || '<a class="btn main" href="#find">Find new words</a>'}${l.length ? '<button type="button" data-a="extra">Practise anyway</button>' : ''}</div>${week()}</div>`; }
  const bar = `<div class="bar"><div class="meter" role="img" aria-label="${R.done} of ${R.total} done"><span style="width:${R.done / R.total * 100}%"></span></div><span class="soft small">${R.done} of ${R.total}</span><button type="button" class="quiet small" data-a="mute" aria-pressed="false">${muted() ? 'Turn sound on' : 'Turn sound off'}</button></div>`.replace(' aria-pressed="false"', '');
  if (R.intro) { const c = R.intro, e = (c.examples || []).map(x => typeof x === 'string' ? {t: x} : x).find(x => x.t.length < 110); return `<div class="rev ${kind(c)}">${bar}<p class="soft"><b>New card.</b> Have a look and a listen. It comes back as a question in a moment.</p>${c.pic ? `<div class="pic">${pic(c.pic, '')}</div>` : ''}<div><h1 class="newword" lang="de">${title(c)}</h1><p style="font-size:20px;margin-top:6px">${glossH(c)}</p></div>${e ? `<div><p lang="de" style="font-size:20px">${c.pos === 'phrase' ? words(e.t) : marked(c, e.t)}</p>${trans(e.en)}</div>` : ''}
  <div><label class="small soft" for="rsent">Your own sentence, if one comes to mind</label><textarea id="rsent" data-r="sent" lang="de" rows="1">${esc(c.sent)}</textarea></div><div class="row"><button type="button" class="main" data-a="met">Got it</button><button type="button" data-a="introhear">Listen again</button><a class="btn" href="#word=${encodeURIComponent(c.id)}">Open card</a></div></div>`; }
  if (!R.q) return `<div class="rev">${bar}<h1>Done for now</h1><p>${R.total} ${R.total === 1 ? 'card' : 'cards'} reviewed${R.missed.size ? `, ${R.missed.size} coming back tomorrow` : ', all right the first time'}.</p>${R.missed.size ? `<div><h2>Worth another look</h2><ul class="quotes">${[...R.missed].map(id => cards.find(c => c.id === id)).filter(Boolean).map(c => `<li><a href="#word=${encodeURIComponent(c.id)}" lang="de">${esc((c.article ? c.article + ' ' : '') + c.word)}</a> <span class="soft">${glossH(c)}</span></li>`).join('')}</ul></div>` : ''}<div class="row"><a class="btn ${left ? '' : 'main'}" href="#today">Finish</a>${more || '<button type="button" data-a="extra">Another round</button>'}</div>${week()}</div>`;
  const q = R.q, a = R.said, c = a ? R.last : null;
  return `<div class="rev">${bar}${q.pic ? `<div class="pic">${pic(q.pic, '')}</div>` : ''}<div><p class="ask" ${q.de ? 'lang="de"' : ''}>${esc(q.ask)}</p><p class="soft">${esc(q.hint)}</p>${q.ear && !a ? '<div class="row" style="margin-top:14px"><button type="button" class="main" data-a="ear">Play</button><button type="button" data-a="earslow">Slowly</button></div>' : ''}</div>
  ${q.near && !a ? '<p role="status"><b>Almost.</b> One letter is off. Try once more.</p>' : ''}${q.opts ? `<div class="opts" lang="de">${q.opts.map((o, n) => `<button type="button" data-a="choose" data-v="${esc(o)}" data-n="${n + 1}" ${a ? 'disabled' : ''} class="${/^(der|die|das)$/.test(o) ? o + ' art ' : ''}${a && o === q.ans ? 'right' : a && o === a.v ? 'wrong' : ''}">${esc(o)}</button>`).join('')}</div>` : q.tiles ? (a ? '' : `<div class="stack"><p class="built" lang="de"><b>${esc(q.first)}</b>${R.order.map((i, n) => `<button type="button" data-a="untile" data-v="${n}" aria-label="Take back ${esc(q.tiles[i])}">${esc(q.tiles[i])}</button>`).join('')}</p><div class="row pool" lang="de">${q.tiles.map((w, i) => `<button type="button" data-a="tile" data-v="${i}" ${R.order.includes(i) ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div><div class="row"><button type="button" class="main" data-a="order" ${R.order.length < q.tiles.length ? 'disabled' : ''}>Check</button><button type="button" class="quiet" data-a="giveup">I don’t know</button></div></div>`) : a ? '' : `<form class="stack" data-f="answer"><div class="line"><input id="ans" lang="de" aria-label="Your answer" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="main">Check</button></div><div class="row umlaut">${['ä', 'ö', 'ü', 'ß'].map(k => `<button type="button" data-a="key" data-v="${k}">${k}</button>`).join('')}<button type="button" class="quiet" data-a="giveup">I don’t know</button></div></form>`}
  <div role="status">${a ? `<div class="say"><b>${a.ok ? 'Correct' : 'Not yet'}: <span lang="de">${esc(q.ans === c.word && c.article ? c.article + ' ' + c.word : q.ans)}</span></b>${a.ok ? `<p class="soft">${a.spelled ? '' : 'Mind the spelling with ä, ö, ü or ß. '}${R.missed.has(c.id) ? 'Back tomorrow.' : back(c)}</p>` : `<p>${a.v ? `You ${q.opts ? 'chose' : 'wrote'} “${esc(a.v)}”. ` : ''}This card comes back in a moment.</p>`}${q.full && !q.tiles ? `<p lang="de">${esc(q.full)}</p>` : ''}${q.plain || (q.ans === c.word && !q.ear) ? '' : `<p class="soft"><span lang="de">${esc((c.article ? c.article + ' ' : '') + c.word)}</span>: ${glossH(c)}</p>`}</div>${!a.ok && c.miss >= 3 ? `<div class="trick"><label for="rnote"><b>This one keeps slipping.</b> What could help you remember it?</label><textarea id="rnote" data-r="note" rows="2" placeholder="A silly picture, a word that sounds like it">${esc(c.note)}</textarea></div>` : ''}` : ''}</div>
  ${a ? `<div class="row"><button type="button" class="main" data-a="revnext">Next</button><button type="button" data-a="revhear">Listen</button>${a.ok || q.opts || !a.v ? '' : '<button type="button" data-a="overrule">I was right</button>'}<a class="btn" href="#word=${encodeURIComponent(c.id)}">Open card</a></div>` : ''}</div>`;
}

/* ---------- backup ---------- */
const dump = () => JSON.stringify({app: 'germanlab', version: 2, days: days(), known: [...known].join('|'), ear: JSON.parse(mem('Ear') || '{}'), lessons: JSON.parse(mem('Lessons') || '{}'), plan: JSON.parse(mem('LessonPlan') || '{}'), levels: JSON.parse(mem('Levels') || '{}'), level: mem('Level') ? Importer.level() : '', cards});
const stamp = () => `merkwuerdig-${new Date().toLocaleDateString('sv')}`;
const again3 = () => { if (!/TEXTAREA|INPUT/.test(document.activeElement.tagName) && S.view !== 'review' && S.view !== 'learn') { const y = scrollY; render(); scrollTo(0, y); } };
const saved = () => { mem('Backup', Date.now()); if (HUB() || S.view === 'settings') render(); };
// The same words as a table for Excel, LibreOffice or Anki. A leading = + - or @ would be run as a formula, so it gets a quote.
const csv = () => { const cell = x => { x = String(x || '').replace(/\s+/g, ' ').trim(); if (/^[=+\-@]/.test(x)) x = "'" + x; return /[",;]/.test(x) ? `"${x.replace(/"/g, '""')}"` : x; }; return '\ufeff' + [['Article', 'German', 'Plural', 'English', 'Explanation', 'Your sentence', 'Note', 'Next review'], ...cards.map(c => [c.article, c.word, c.plural || ((c.cases || [])[0] || [])[2], (c.en || []).join(', '), (c.means || [])[0], c.sent, c.note, isNew(c) ? 'new' : new Date(c.due * 864e5).toISOString().slice(0, 10)])].map(r => r.map(cell).join(',')).join('\r\n') + '\r\n'; };
function backup() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([dump()], {type: 'application/json'})); a.download = stamp() + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); toast(`Saved a backup of ${cards.length} cards to your downloads.`); saved(); }
// Phones can hand the file straight to a messenger, mail or AirDrop. Browsers only allow plain text files here.
const shareFile = () => new File([dump()], stamp() + '.txt', {type: 'text/plain'});
const canSend = () => { try { return navigator.maxTouchPoints > 0 && navigator.canShare({files: [new File(['x'], 'x.txt', {type: 'text/plain'})]}); } catch (e) { return false; } };
async function send() { try { await navigator.share({files: [shareFile()], title: 'Merkwürdig cards'}); saved(); toast('Open the file on the other device in Settings, under “Bring cards in”.'); } catch (e) { if (e.name !== 'AbortError') backup(); } }
const PROG = ['box', 'due', 'reps', 'rev', 'first', 'miss'];
// Same card on both sides: the newer text and the newer review progress win, each on its own
function merge(a, b) {
  const edited = c => c.mod || (c.touched ? 1 : 0), text = edited(b) > edited(a) ? b : a, prog = (b.rev || 0) > (a.rev || 0) || ((b.rev || 0) === (a.rev || 0) && (b.reps || 0) > (a.reps || 0)) ? b : a;
  if (text === a && prog === a) return null; const m = {...text}; for (const k of PROG) if (prog[k] === undefined) delete m[k]; else m[k] = prog[k]; return m;
}
async function restore(file) {
  let j; try { j = JSON.parse(await file.text()); if (j.app !== 'germanlab' || !Array.isArray(j.cards)) throw 0; } catch (e) { return toast('This is not a Merkwürdig backup file.'); }
  const {n, u, k} = await absorb(j); render(); toast(k ? `${n} new, ${u} brought up to date, ${num(k)} more known words.` : n || u ? `${n} new, ${u} brought up to date.` : 'Nothing new in this file. You already have the latest.');
}
// Adds what a backup or the folder holds to what is here. The newer half of each card wins.
async function absorb(j) {
  const arr = x => Array.isArray(x) ? x : [], good = j.cards.filter(c => c && typeof c.id === 'string' && typeof c.word === 'string'); let n = 0, u = 0;
  for (const c of good) {
    for (const k of ['en', 'means', 'examples', 'idioms', 'links', 'family', 'pictures']) c[k] = arr(c[k]); if (!['der', 'die', 'das'].includes(c.article)) c.article = ''; if (!Number.isFinite(c.due)) c.due = today();
    const i = cards.findIndex(k => k.id === c.id); if (i < 0) { cards.push(c); await save(c, 'quiet'); n++; } else { const m = merge(cards[i], c); if (m) { cards[i] = m; await save(m, 'quiet'); u++; } }
  }
  if (j.days && typeof j.days === 'object') { const d = days(); for (const k in j.days) if (/^\d+$/.test(k) && +j.days[k] > 0) d[k] = Math.max(d[k] || 0, +j.days[k]); mem('Days', JSON.stringify(d)); }
  const k0 = known.size; if (typeof j.known === 'string') { const have = cardKeys(); for (const k of j.known.split('|')) if (k && k.length < 80 && !have.has(k)) known.add(k); saveKnown(); } if (j.ear && typeof j.ear === 'object' && !mem('Ear')) mem('Ear', JSON.stringify(j.ear));
  if (j.lessons && typeof j.lessons === 'object') { const d = Learn.done(); for (const l of LESSONS) if (+j.lessons[l.id] > 0) d[l.id] = Math.max(d[l.id] || 0, +j.lessons[l.id]); mem('Lessons', JSON.stringify(d)); }
  if (j.plan && typeof j.plan === 'object') Learn.mergePlan(j.plan);
  if (j.levels && typeof j.levels === 'object') { const d = Learn.passed(); for (const l of Learn.CEFR) if (/^\d{4}-\d\d-\d\d$/.test(j.levels[l])) d[l] = d[l] || j.levels[l]; mem('Levels', JSON.stringify(d)); } if (!mem('Level') && Learn.CEFR.includes(j.level)) setLevel(j.level);
  cards.sort((a, b) => (b.added || 0) - (a.added || 0)); return {n, u, k: known.size - k0};
}

/* ---------- events ---------- */
const act = {
  take: v => take(S.found[v]), savephrase: async () => { const c = newPhrase(S.asphrase); S.asphrase = null; const old = cards.find(k => k.id === c.id); if (!old) { cards.unshift(c); await save(c); } go(old || c); }, hear: () => hear(card(), 1), slow: () => hear(card(), .6), saysent: () => card().sent.trim() ? speak(card().sent, .9) : toast('Write your sentence first.'),
  snd: v => { clearInterval(playing); showSound(+v); }, playmouth: playMouth, tense: v => { S.tense = v; render(); },
  idi: v => { S.idi = +v; S.pick = null; render(); }, more: () => { S.more = true; render(); },
  loadidiom: async () => { const c = card(), i = c.idioms[S.idi]; S.busy = 'idiom'; render(); try { const r = await Wikt.idiom(i.text); Object.assign(i, r || {}, {loaded: true}); i.lit = i.lit || idiomArt(i.text, 0); i.real = i.real || idiomArt(i.text, 1); save(c); } catch (e) { toast(offline); } S.busy = ''; render(); },
  family: v => { S.q = v; location.hash = '#find'; find(v); },
  pick: v => openPicker(v), closepick: () => { S.pick = null; render(); }, upload: () => $('#file').click(),
  usepic: async v => { const c = card(), p = S.pick, x = p.list[v]; toast('Saving the picture…'); slotSet(c, p.slot, await keep(x)); S.pick = null; save(c); render(); toast('Picture added.'); },
  nopic: () => { const c = card(), slotEmpty = S.pick.slot === 'card'; slotSet(c, S.pick.slot, null); S.pick = null; if (slotEmpty) c.nopic = true; save(c); render(); },
  unlink: v => { const c = card(); c.links.splice(v, 1); save(c); render(); },
  samplepic: async () => {
    const im = new Image(), url = URL.createObjectURL(new Blob([Compose.svg({background: 'blue', items: [{thing: 'person', at: 20, on: 'ground', size: 'big'}, {thing: 'dog', at: 52, on: 'ground', size: 'medium'}, {thing: 'tree', at: 82, on: 'ground', size: 'big'}]}, '').replace(/<svg /, '<svg xmlns="http://www.w3.org/2000/svg" width="1536" height="1024" ')], {type: 'image/svg+xml'}));
    try { im.src = url; await im.decode(); const cv = document.createElement('canvas'); cv.width = 1536; cv.height = 1024; const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 1536, 1024); g.drawImage(im, 0, 0, 1536, 1024); const a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'merkwuerdig-style.png'; a.click(); toast('Saved the sample picture to your downloads.'); } catch (e) { toast('The sample picture could not be made in this browser.'); } URL.revokeObjectURL(url); }, copypic: async () => { const t = $('#picprompt'); try { await navigator.clipboard.writeText(t.value); } catch (e) { t.select(); document.execCommand('copy'); } toast('Copied. Paste it into your image AI.'); }, copyprompt: async () => { const t = $('#prompt'); try { await navigator.clipboard.writeText(t.value); toast('Copied.'); } catch (e) { t.select(); toast('Press Ctrl+C to copy.'); } },
  grammar: async () => { const c = card(), t = (c.sent || '').trim(); if (!t) return toast('Write your sentence first.'); const mine = S.gram = {busy: true, text: c.sent}; render(); try { mine.list = await checkGrammar(c.sent); mine.busy = false; } catch (e) { if (S.gram === mine) S.gram = null; toast(e.message === 'busy' ? 'The checker is busy. Try again in a minute.' : 'Could not reach the grammar checker.'); } if (S.view === 'word' && card() === c) render(); },
  fix: v => { const [i, n] = v.split(':'), c = card(), m = S.gram.list[i]; if (c.sent !== S.gram.text) { S.gram = null; render(); return toast('The sentence changed. Check it again.'); } c.sent = c.sent.slice(0, m.at) + m.fix[n] + c.sent.slice(m.at + m.len); c.touched = true; save(c); act.grammar(); },
  checkex: async () => { const c = card(), ts = c.examples.map(exText), t = ts.join('\n\n'); S.busy = 'ex'; render(); try { const l = await checkGrammar(t), bad = {}; for (const m of l) { let i = 0, at = 0; while (i < ts.length - 1 && m.at >= at + ts[i].length + 2) { at += ts[i].length + 2; i++; } (bad[i] = bad[i] || []).push(m); } if (card() === c) S.exbad = bad; } catch (e) { toast(e.message === 'busy' ? 'The checker is busy. Try again in a minute.' : 'Could not reach the grammar checker.'); } S.busy = ''; render(); },
  dropex: v => { const c = card(); c.examples.splice(v, 1); S.exbad = null; save(c); render(); },
  peek: (v, b) => { const line = b.closest('#peek') ? peek.sentence : b.parentElement.textContent; const gap = b.previousSibling; openPeek(v, line, b.closest('#peek') ? null : b, !!b.closest('#peek') || !b.previousElementSibling || /[.!?:„“]/.test(gap ? gap.textContent : '')); }, unpeek: closePeek,
  peekhear: v => hear(peek.list[v], 1),
  peektake: v => { const e = peek.list[v], t = peek.sentence.trim(), known = (e.examples || []).some(x => exText(x) === t); peek = null; drawPeek(); take({...e, examples: known || t.split(/\s+/).length < 3 ? e.examples : [t, ...(e.examples || [])]}); },
  delete: async () => { const c = card(), at = cards.indexOf(c); clearTimeout(saves[c.id]); delete saves[c.id]; cards = cards.filter(x => x !== c); await Store.del(c.id); location.hash = '#words'; toast(`Deleted ${c.word.length > 30 ? 'the card' : '„' + c.word + '“'}.`, async () => { cards.splice(at, 0, c); await save(c); go(c); }); },
  undo: () => { const f = undo; undo = null; $('#toast').classList.remove('on'); if (f) f(); },
  show: v => { S.show = v; render(); }, sugg: v => find(v), english, help: () => { S.help = true; location.hash = '#today'; }, helpoff: () => { S.help = false; try { localStorage.germanlabHelp = 1; } catch (e) {} render(); },
  install: async () => { const p = S.install; S.install = null; render(); if (p) p.prompt(); }, jump: v => { const e = $('#' + v); if (e) e.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); }, record, mine: () => playMine(), compare: () => hear(card(), 1, playMine), backup, restore: () => $('#restore').click(),
  extra: () => { startReview(true); render(); }, choose: v => answer(v), overrule, ear: () => hear(cards.find(c => c.id === R.ids[0]), 1), earslow: () => hear(cards.find(c => c.id === R.ids[0]), .6),
  revnext: nextCard, met, introhear: () => hear(R.intro, 1), giveup: () => answer('', true), tile: v => { R.order.push(+v); render(); const n = $('.pool button:not(:disabled)') || $('[data-a=order]'); if (n && document.activeElement === document.body) n.focus(); }, untile: v => { R.order.splice(+v, 1); render(); }, order: () => answer([R.q.first, ...R.order.map(i => R.q.tiles[i])].join(' ')),
  mute: () => { mem('Mute', muted() ? '0' : '1'); if (muted()) { audio.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); } render(); }, goon: () => { startReview(false); render(); }, moreNew: () => { bonus += 5; startReview(false); render(); }, level: v => { setLevel(v); if (S.view === 'settings') return render(); location.hash = '#base'; }, addset: addSet, addone: addOne, group: v => { const o = S.groups; o.has(+v) ? o.delete(+v) : o.add(+v); const y = scrollY; render(); scrollTo(0, y); const e = $(`#group-${v} > summary`); if (e) e.focus({preventScroll: true}); }, saybook: v => speak(v.replace(/ …|…/g, ''), .95), send, revhear: () => hear(R.last, 1),
  key: v => { const i = $('#ans'); i.setRangeText(v, i.selectionStart, i.selectionEnd, 'end'); i.focus(); }
};
Object.assign(act, Bench.act, Importer.act, Trainer.act, Learn.act, Folder.act, Home.act, baseAct, {ui: v => { if ((v === 'de') !== I18n.on()) I18n.set(v); }, explain: v => { mem('Explain', v); Learn.lang(); render(); }, homelearn: v => { const w = Base.all()[+v]; addBase([w]); toast(`Added „${w.word}“.`); render(); const i = $('#find'); if (i) { i.focus(); hint(); } }}, {checked: () => { const c = card(); delete c.ai; c.examples = (c.examples || []).map(exText); save(c); render(); toast('Marked as checked.'); }});
Importer.start({cards: () => cards, today, toast, words, build, lookup: Wikt.lookup, phrase: newPhrase, many: addMany, dueToday: () => 0, add: async c => { cards.unshift(c); await save(c); }, redraw: () => S.view === 'import' && render()});
Trainer.start(() => S.view === 'sounds' && render(), {toast, speak: w => speak(w, .9)});
const newHere = () => starterOnly() && !mem('Help');
Home.start({drawn, esc, scene: s => Compose.svg(s, ''), redraw: () => S.view === 'home' && render(), fresh: newHere, install: () => !!S.install}); Home.first = newHere;
Learn.start({mem, today, level: Importer.level, setLevel, NAMES: Object.fromEntries(LEVELS), drawn, crumb, trans, glossH, explain, scene: s => Compose.svg(s, ''), redraw: () => S.view === 'learn' && render(), count: countDay,
  german: w => explain() === 'en' ? '' : w.phrase ? w.plain : without(w, deOf(w)), fetchDefs: l => new Promise(ok => { needDefs(l, ok); setTimeout(() => l.every(w => defs.has(keyOf(w))) && ok(), 80); }),
  addWords: l => addBase(l), addPhrases: l => addBook(l, -1), skipTo: (lv, miss) => { const have = cardKeys(), not = new Set(miss.map(w => w.key)), l = Base.all().slice(0, Base.BANDS[Learn.CEFR.indexOf(lv)][1]).filter(w => !have.has(w.key) && !not.has(w.key) && !known.has(w.key)); l.forEach(w => known.add(w.key)); saveKnown(); toast(`${num(l.length)} words marked as known.`, () => { l.forEach(w => known.delete(w.key)); saveKnown(); render(); }); }});
Bench.start(() => S.view === 'lab' && render(), {lookup: Wikt.lookup, offline: () => toast(offline), find: v => act.family(v)});
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && act[b.dataset.a]) act[b.dataset.a](b.dataset.v, b); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePeek(); if (S.view === 'sounds' && !e.ctrlKey && !e.metaKey && !e.altKey) Trainer.keys(e); if (/^(review|learn)$/.test(S.view) && /^[1-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { const b = $(`.opts [data-n="${e.key}"]:not(:disabled)`); if (b) b.click(); } });
document.addEventListener('input', e => {
  const k = e.target.dataset.k, c = card(); if (e.target.id === 'basefind') { S.bq = e.target.value; S.bn = 40; clearTimeout(S.bt); S.bt = setTimeout(() => { if (S.view !== 'base') return; listOnly(); }, 140); return; } if (e.target.id === 'find') { S.q = e.target.value; if (S.found || S.asphrase) { S.found = S.asphrase = null; document.querySelectorAll('.pickword').forEach(x => x.remove()); } filterDeck(); hint(); } const rk = e.target.dataset.r; if (rk) { const x = R && (R.intro || R.last); if (x) { x[rk] = e.target.value; x.touched = true; saveSoon(x); } return; } if (!k || !c) return;
  if (k === 'ex' || k === 'plain') c.idioms[S.idi][k] = e.target.value; else if (k === 'plain0') c.means = [e.target.value]; else if (k === 'en0') c.en = [e.target.value]; else c[k] = e.target.value;
  c.touched = true; saveSoon(c); if (k === 'sent' && S.gram) { S.gram = null; const g = $('.gram'); if (g) g.remove(); }
});
document.addEventListener('submit', e => {
  const f = e.target.dataset.f; if (!f) return; e.preventDefault();
  if (f === 'find') find($('#find').value); if (f === 'answer') answer($('#ans').value); if (f === 'ai') addAI($('#ai').value); 
  if (f === 'photos') { S.pick.q = $('#photos').value; findPics({search: S.pick.q}); }
  if (f === 'link') { const u = $('#link').value.trim(), c = card(); if (!web(u)) return toast('Paste the full link, starting with https://'); (c.links = c.links || []).push(u); save(c); render(); }
});
document.addEventListener('change', e => { if (e.target.id === 'newcards') { mem('New', e.target.value); render(); } });
$('#file').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; ownPicture(f); };
document.addEventListener('paste', e => { const f = S.pick && S.view === 'word' && [...(e.clipboardData || {files: []}).files].find(f => f.type.startsWith('image/')); if (f) { e.preventDefault(); ownPicture(f); } });
$('#subs').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) Importer.readFile(f); };
$('#restore').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) restore(f); };

const R0 = () => S.view === 'review';
function render() {
  const f = document.activeElement, key = f && f.dataset && f.dataset.a ? `[data-a="${f.dataset.a}"][data-v="${CSS.escape(f.dataset.v || '')}"]` : f && f.id ? '#' + f.id : '';
  app.innerHTML = S.view === 'word' && card() ? wordView(card()) : S.view === 'home' ? Home.view() : S.view === 'learn' ? Learn.view() : S.view === 'lab' ? Bench.view() : S.view === 'sounds' ? Trainer.view() : S.view === 'base' ? baseView() : S.view === 'sets' ? setsView() : S.view === 'import' ? Importer.view() : S.view === 'review' ? reviewView() : S.view === 'find' ? findView() : S.view === 'practise' ? practiseView() : S.view === 'words' ? wordsView() : S.view === 'settings' ? settingsView() : todayView();
  const tab = {word: 'words', sets: 'find', base: 'find', import: 'find', review: 'practise', sounds: 'practise', lab: 'practise', learn: S.tab}[S.view] || S.view;
  document.querySelectorAll('nav a, .gear').forEach(a => a.getAttribute('href') === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const h1 = app.querySelector('h1'); document.title = (h1 && !/^(today|home)$/.test(S.view) && !R0() ? I18n.t(h1.textContent.trim().replace(/\s+/g, ' ')) + ' | ' : '') + 'Merkwürdig';
  if (I18n.on() && h1) setTimeout(() => { const h = app.querySelector('h1'); if (h && !/^(today|home|review)$/.test(S.view)) document.title = h.textContent.trim().replace(/\s+/g, ' ') + ' | Merkwürdig'; });
  $('#due').textContent = todo().length || '';
  if (S.view === 'word') showSound(S.snd, true); if (S.view === 'words') filterDeck();
  if (key && f !== document.body) { const n = app.querySelector(key); if (n) n.focus({preventScroll: true}); }
}
function route() {
  if (peek) { peek = null; drawPeek(); }
  const h = decodeURIComponent(location.hash.slice(1)); clearInterval(playing); S.pick = null; S.sure = false; S.gram = S.exbad = null; pose = null; dropMine();
  if (h.startsWith('word=')) { const id = h.slice(5); if (!cards.some(c => c.id === id)) { location.replace('#words'); return; } Object.assign(S, {view: 'word', id, snd: 0, idi: 0, more: false}); }
  else if (h === 'sounds' || h.startsWith('sounds=')) { S.view = 'sounds'; Trainer.open(h.slice(7)); }
  else if (/^(grammar|idioms|level)(=|$)/.test(h) && Learn.ok(...h.split('='))) { const [k, id = ''] = h.split('='); if (k === 'level' && id !== 'find' && !Learn.CEFR.includes(id)) { location.replace('#level=find'); return; } S.view = 'learn'; S.tab = k === 'level' ? 'find' : 'practise'; Learn.open(k, id); if (k === 'level') loadBase().then(() => S.view === 'learn' && render()); }
  else if (h === 'base' || h.startsWith('base=')) { const v = h.slice(5), sort = isBand(v); Object.assign(S, {view: 'base', sort: null, by: v}); loadBase().then(ok => { if (decodeURIComponent(location.hash.slice(1)) !== h || S.view !== 'base') return; if (ok && sort) sortBand(v); else render(); }); if (Base.all() && sort) return; }
  else if (h.startsWith('sets=') && bookList(h.slice(5))) { S.view = 'sets'; S.book = h.slice(5); }
  else if (/^home(=|$)/.test(h) || !h) { S.view = 'home'; render(); const at = h.slice(5) && $('#home-' + CSS.escape(h.slice(5))); if (at) { at.open = true; at.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); } else scrollTo(0, 0); return; }
  else { S.book = ''; S.view = ['lab', 'review', 'import', 'sets', 'find', 'practise', 'words', 'settings'].includes(h) ? h : 'today'; if (h && h !== 'today') S.help = false; if (h === 'review') R = null; if (h === 'sets' && !Base.all()) loadBase().then(() => S.view === 'sets' && !S.book && render()); }
  render(); scrollTo(0, 0); if (S.view === 'word') leadPic(card());
}
// A message belongs to the page it appeared on
addEventListener('hashchange', () => { if (Date.now() - toastAt > 700) $('#toast').classList.remove('on'); route(); });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.install = e; if (/^(settings|home)$/.test(S.view) && document.activeElement.id !== 'find') render(); });
// A new version loads in the background. It starts when you say so, or the next time the app is opened.
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js', {updateViaCache: 'none'}).then(reg => {
  const offer = w => { if (!w || !navigator.serviceWorker.controller) return; $('#update').hidden = false; $('#update button').onclick = () => { navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), {once: true}); w.postMessage('update'); }; };
  offer(reg.waiting); reg.addEventListener('updatefound', () => { const w = reg.installing; if (w) w.addEventListener('statechange', () => { if (w.state === 'installed') offer(w); }); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - looked > 36e5) { looked = Date.now(); reg.update().catch(() => {}); } });
}).catch(() => {}); let looked = Date.now();
(async () => {
  try { cards = (await Store.all()).sort((a, b) => (b.added || 0) - (a.added || 0)); } catch (e) {}
  let seeded; try { seeded = localStorage.germanlabSeeded; } catch (e) {}
  if (!cards.length && !seeded) {
    let old = {}; try { old = JSON.parse(localStorage.germanlab || '{}'); } catch (e) {}
    cards = SAMPLES.map((c, i) => { const o = old[c.word] || {}; return {note: '', links: [], box: 0, due: today(), added: 2 - i, ...c, ...(o.sent ? {sent: o.sent, touched: true} : {}), ...(o.note ? {note: o.note} : {}), ...(Array.isArray(o.links) ? {links: o.links} : {})}; });
    for (const c of cards) save(c, 'quiet'); try { localStorage.germanlabSeeded = 1; } catch (e) {}
  }
  let ph; try { ph = localStorage.germanlabPhrases; } catch (e) {}
  if (!ph) {
    PHRASES.forEach((p, i) => { if (cards.some(c => c.id === p.id)) return; const c = {sent: '', note: '', links: [], box: 0, due: today() + Math.floor(i / 6), added: 1 - i, ...p}; cards.push(c); save(c, 'quiet'); });
    try { localStorage.germanlabPhrases = 1; } catch (e) {}
  }
  // Cards saved by an earlier version: add missing drawings and the reworded explanations.
  const REWORD = {'Erledige es lieber gleich.': 'Was du heute besorgen kannst, solltest du nicht auf morgen verschieben.', 'etwas sehr ernst nehmen, sich davon treffen lassen': 'etwas sehr ernst nehmen und darunter leiden', 'etwas mit Respekt gut bewahren': 'etwas mit Respekt behandeln und gut aufbewahren'};
  for (const c of cards) { let ch = fillArt(c); if (c.pic && c.pic.scene && !c.pic.scene.idiom && c.pos === 'phrase' && !c.ai && IDIOM_ART[c.word]) { c.pic = {scene: {idiom: c.word}}; ch = true; } const m = REWORD[(c.means || [])[0]]; if (m) { c.means[0] = m; const p = PHRASES.find(p => p.id === c.id); if (p) c.tone = p.tone; ch = true; } if (ch) save(c, 'quiet'); }
  // Text shared from another app, or a link ending in ?text=
  try { const q = new URLSearchParams(location.search), t = (q.get('text') || q.get('title') || '').replace(/https?:\/\/\S+/g, '').replace(/^[\s„“"”]+|[\s„“"”]+$/g, '').replace(/\s+/g, ' ').slice(0, 300); if (location.search) history.replaceState(null, '', location.pathname + (q.get('text') || q.get('title') ? '#find' : location.hash)); if (t) { if (t.split(' ').length > 3) S.asphrase = t; else S.q = t; } } catch (e) {}
  I18n.start();
  // After an update, say so once
  const was = mem('Seen'); if (was !== VERSION) { mem('Seen', VERSION); if (was) setTimeout(() => toast(I18n.t(`Updated to version ${VERSION}. What’s new is in Settings.`)), 900); }
  route(); if (S.q) hint(); setTimeout(fillLater, 4000); Folder.start({dump, csv, absorb: async j => { const r = await absorb(j); if (r.n || r.u || r.k) again3(); }, toast, saved: () => { mem('Backup', Date.now()); if (S.view === 'settings') render(); }, redraw: () => ['today', 'settings', 'home'].includes(S.view) && render()}); if (!await Store.ready()) toast('This browser blocks storage here, so changes will not be kept.');
})();
})();
