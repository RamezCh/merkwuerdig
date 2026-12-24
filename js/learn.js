// Grammar lessons, idioms and level checks: the pages and the exercise that all of them share.
(() => {
let api = {}, Q = null, view = {k: 'grammar', id: ''};
const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const mix = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const read = k => { try { return JSON.parse(api.mem(k) || '{}'); } catch (e) { return {}; } };
const done = () => read('Lessons'), passed = () => read('Levels');
const plain = p => p.replace(/[*_]/g, ''), marks = t => esc(t).replace(/\*([^*]+)\*/g, '<b class="v">$1</b>').replace(/_([^_]+)_/g, '<b class="n">$1</b>');
const ofLevel = l => LESSONS.filter(x => x.level === l).map(x => byId(x.id)), byId = id => { const l = LESSONS.find(l => l.id === id); return l && inGerman() ? l.de : l; };
// Lessons follow the language chosen for explanations, unless it is switched on the page
const inGerman = () => I18n.on() || (view.lang ? view.lang === 'de' : api.explain && api.explain() !== 'en');
// Finished lessons come back after 1, 3, 7, 16, 35 and 90 days: [step, day it is due]
const WAIT = [1, 3, 7, 16, 35, 90], plan = () => read('LessonPlan');
const due = () => { const d = done(), p = plan(), t = api.today(); return LESSONS.filter(l => d[l.id] && !(p[l.id] && p[l.id][1] > t)).sort((a, b) => (p[a.id] || [0, 0])[1] - (p[b.id] || [0, 0])[1]); };
function replan(id, ok) { const p = plan(), t = api.today(), [step, day] = p[id] || [-1, 0]; if (ok && day > t) return; const n = ok ? Math.min(step + 1, WAIT.length - 1) : Math.max(0, step - 2); p[id] = [n, t + (ok ? WAIT[n] : 1)]; api.mem('LessonPlan', JSON.stringify(p)); }
const next = () => { const d = done(), i = Math.max(0, CEFR.indexOf(api.level())); return [...CEFR.slice(i), ...CEFR.slice(0, i).reverse()].flatMap(ofLevel).find(l => !d[l.id]); };
const art = l => api.drawn(l.bg, ...l.art);

/* ---------- the exercise ---------- */
// kind: lesson, mix, idioms, check, place
function start(kind, tasks, extra) { Q = {kind, list: tasks, queue: tasks.map((_, i) => i), at: 0, right: 0, missed: [], said: null, built: [], of: tasks.length, ...extra}; api.redraw(); scrollTo(0, 0); if (Q.ready) Q.ready.then(() => api.redraw()); }
const cur = () => Q && !Q.end && Q.list[Q.queue[0]];
function answer(v) {
  const t = cur(); if (!t || Q.said) return; const ok = v === t.right; Q.said = {v, ok};
  const i = Q.queue.shift(), again = Q.missed.includes(i); if (ok && !again) Q.right++; if (!ok && !again) Q.missed.push(i);
  if (!ok && !Q.test) Q.queue.push(i); Q.last = t; if (t.level) { const g = Q.levels[t.level] = Q.levels[t.level] || [0, 0]; g[1]++; if (ok) g[0]++; }
  api.count(); api.redraw(); const b = document.querySelector('[data-a=qnext]'); if (b) b.focus({preventScroll: true});
}
function go() {
  Q.said = null; Q.built = [];
  if (Q.kind === 'place' && !(Q.queue.length && Q.list[Q.queue[0]].level === Q.last.level)) { const [r, n] = Q.levels[Q.last.level]; if (r / n < .7) Q.queue = []; }
  if (!Q.queue.length) finish(); api.redraw(); scrollTo(0, 0);
}
function finish() {
  Q.end = true;
  if (Q.kind === 'lesson') { const d = done(); d[Q.id] = Math.max(d[Q.id] || 0, Q.right || .1); api.mem('Lessons', JSON.stringify(d)); replan(Q.id, Q.right >= Q.of - 1); }
  if (Q.kind === 'mix') for (const id of new Set(Q.list.map(t => t.lesson))) replan(id, !Q.missed.some(i => Q.list[i].lesson === id));
  if (Q.kind === 'check' && Q.right / Q.of >= .8) { const p = passed(); p[Q.level] = new Date().toISOString().slice(0, 10); api.mem('Levels', JSON.stringify(p)); Q.up = true; const n = CEFR[CEFR.indexOf(Q.level) + 1]; if (n && CEFR.indexOf(api.level()) < CEFR.indexOf(n)) api.setLevel(n); }
  if (Q.kind === 'place') { Q.found = CEFR.find(l => { const g = Q.levels[l]; return !g || g[0] / g[1] < .7; }) || 'C2'; api.setLevel(Q.found); }
}
// Options are drawn once per question, so they do not move or change language half way
function options(t) {
  if (t.shown) return t.shown; if (!t.word) return t.shown = mix(t.opts);
  const all = [t.word, ...t.others], de = all.every(w => api.german(w)), say = w => de ? api.german(w) : w.en; t.right = say(t.word); return t.shown = mix(all.map(say));
}
const bar = () => { const n = Q.of, at = n - new Set(Q.queue).size; return `<div class="bar"><div class="meter" role="img" aria-label="${at} of ${n} done"><span style="width:${at / n * 100}%"></span></div><span class="soft small">${Q.kind === 'place' && cur() ? cur().level : `${at} of ${n}`}</span></div>`; };
function quiz(back) {
  if (Q.wait) return `<div class="rev">${back}<p role="status">Getting your questions ready</p></div>`; if (Q.end) return result(back);
  const a = Q.said, t = a ? Q.last : cur(), o = t.order ? null : options(t);
  if (t.order && !t.tiles) { let m = mix(t.order.slice(1)); if (m.length > 1 && m.join() === t.order.slice(1).join()) m.reverse(); t.tiles = m; }
  return `<div class="rev">${back}${bar()}${t.scene ? `<div class="pic">${api.scene(t.scene)}</div>` : ''}<div><p class="ask">${t.qde ? `<span lang="de">${esc(t.q)}</span>` : esc(t.q)}</p>${t.hint ? `<p class="soft">${t.hintde ? `<span lang="de">${esc(t.hint)}</span>` : esc(t.hint)}</p>` : t.order ? '<p class="soft">Tap the blocks in the right order</p>' : ''}</div>
  ${o ? `<div class="opts">${o.map((x, n) => `<button type="button" data-a="qpick" data-v="${esc(x)}" data-n="${n + 1}" ${a ? 'disabled' : ''} class="${a && x === t.right ? 'right' : a && x === a.v ? 'wrong' : ''}">${esc(x)}</button>`).join('')}</div>${a || !Q.test ? '' : '<div class="row"><button type="button" class="quiet" data-a="qpick" data-v="">I don’t know</button></div>'}`
    : a ? '' : `<div class="stack"><p class="built" lang="de"><b>${esc(t.order[0])}</b>${Q.built.map((i, n) => `<button type="button" data-a="qback" data-v="${n}" aria-label="Take back ${esc(t.tiles[i])}">${esc(t.tiles[i])}</button>`).join('')}</p><div class="row pool" lang="de">${t.tiles.map((w, i) => `<button type="button" data-a="qtile" data-v="${i}" ${Q.built.includes(i) ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div><div class="row"><button type="button" class="main" data-a="qcheck" ${Q.built.length < t.tiles.length ? 'disabled' : ''}>Check</button></div></div>`}
  <div role="status">${a ? `<div class="say"><b>${a.ok ? 'Correct' : 'Not yet'}${a.ok && o ? '' : `: <span>${esc(t.right)}</span>`}</b>${t.why ? `<p${t.german || t.whyde ? ' lang="de"' : ''}>${esc(t.why)}</p>` : ''}${t.en ? api.trans(t.en) : ''}${t.word ? `<p class="soft"><span lang="de">${esc((t.word.article ? t.word.article + ' ' : '') + t.word.word)}</span>: ${api.glossH(t.word)}</p>` : ''}${a.ok || Q.test ? '' : '<p class="soft small">It comes back in a moment.</p>'}</div>` : ''}</div>
  ${a ? `<div class="row"><button type="button" class="main" data-a="qnext">Next</button>${t.lesson && Q.kind !== 'lesson' ? `<span class="soft small">From the lesson “${esc(byId(t.lesson).name)}”</span>` : ''}</div>` : ''}</div>`;
}
function result(back) {
  const all = Q.right === Q.of, wrong = Q.missed.map(i => Q.list[i]), words = wrong.filter(t => t.word).map(t => t.word), less = [...new Set(wrong.map(t => t.lesson).filter(Boolean))].map(byId);
  const see = `${words.length ? `<div class="stack"><h2>Words to learn</h2><ul class="book">${words.map(w => `<li class="${w.article || w.pos}"><div class="sayit"><span lang="de"><b>${w.article ? `<i>${w.article}</i> ` : ''}${esc(w.word)}</b></span><span class="soft">${api.glossH(w)}</span></div></li>`).join('')}</ul><div><button type="button" data-a="qwords" ${Q.added ? 'disabled' : ''}>${Q.added ? 'Added to your cards' : `Add ${words.length === 1 ? 'it' : `these ${words.length}`} to my cards`}</button></div></div>` : ''}${less.length ? `<div class="stack"><h2>Lessons that help</h2><div class="row">${less.map(l => `<a class="btn" href="#grammar=${l.id}">${esc(l.name)}</a>`).join('')}</div></div>` : ''}`;
  if (Q.kind === 'check') { const n = CEFR[CEFR.indexOf(Q.level) + 1]; return `<div class="rev">${back}<div class="pic">${Q.up ? api.drawn('yellow', 'trophy', 'happy person', 'star') : api.drawn('blue', 'book', 'person', 'lightbulb')}</div><h1>${Q.up ? n ? `Level up! Welcome to ${n}` : 'You passed C2' : `Not quite ${Q.level} yet`}</h1><p>${Q.right} of ${Q.of} right.${Q.up ? '' : ` You need ${Math.ceil(Q.of * .8)}. Have a look at what was missing, then try again. The questions change each time.`}</p>${see}<div class="row"><a class="btn main" href="#base${Q.up && n ? '=' + n : '=' + Q.level}">${Q.up && n ? `See your ${n} words` : 'Back to the words'}</a>${Q.up ? '' : '<button type="button" data-a="qagain">Try again</button>'}</div></div>`; }
  if (Q.kind === 'place') { const i = CEFR.indexOf(Q.found); return `<div class="rev">${back}<div class="pic">${api.drawn('green', 'happy person', 'sign', 'star')}</div><h1>${Q.found} is a good place to start</h1><p>An estimate from ${Object.values(Q.levels).reduce((s, g) => s + g[1], 0)} questions, not an official result. You can change it at any time.</p>${i ? `<div class="note est"><p>Skip the easy words? This marks the words of ${CEFR.slice(0, i).join(', ')} as known, except those in your cards and the ones you missed.</p><button type="button" data-a="qskip" ${Q.skipped ? 'disabled' : ''}>${Q.skipped ? 'Done' : 'Mark as known'}</button></div>` : ''}<div class="row"><a class="btn main" href="#base=${Q.found}">See your ${Q.found} words</a><a class="btn" href="#grammar=${Q.found}">See ${Q.found} grammar</a></div></div>`; }
  if (Q.kind === 'idioms') return `<div class="rev">${back}<h1>${all ? 'You have a feel for this' : 'Round done'}</h1><p>${Q.right} of ${Q.of} right the first time.</p>${wrong.length ? `<ul class="book">${wrong.map(t => `<li class="phrase"><div class="sayit"><span lang="de"><b>${esc(t.idiom.de)}</b></span><span class="soft">${api.glossH(t.idiom)}</span></div></li>`).join('')}</ul>` : ''}<div class="row"><button type="button" class="main" data-a="idiomstart">Another round</button>${wrong.length ? `<button type="button" data-a="qidioms" ${Q.added ? 'disabled' : ''}>${Q.added ? 'Added to your cards' : 'Add the missed ones to my cards'}</button>` : ''}<button type="button" data-a="qend">See all idioms</button></div></div>`;
  const l = Q.id && byId(Q.id), n = next();
  return `<div class="rev">${back}<div class="pic">${l ? art(l) : api.drawn('yellow', 'trophy', 'star')}</div><h1>${all ? 'All right the first time' : 'Lesson done'.replace('Lesson', l ? 'Lesson' : 'Round')}</h1><p>${Q.right} of ${Q.of} right the first time.${l ? ' It comes back for a refresh later.' : ''}</p>${l ? '' : see}<div class="row">${l && n ? `<a class="btn main" href="#grammar=${n.id}">Next: ${esc(n.name)}</a>` : ''}${l ? '<button type="button" data-a="qend">Read it again</button>' : '<button type="button" class="main" data-a="mixstart">Another round</button>'}<a class="btn" href="#grammar=${l ? l.level : ''}">All lessons</a></div></div>`;
}

/* ---------- grammar ---------- */
const german = q => /____/.test(q) && !/[a-z]+ing\b|\b(the|is|you|are|to|of)\b/i.test(q);
const taskOf = l => l.tasks.map(t => ({...t, lesson: l.id, german: l.german, qde: l.german || (!t.order && german(t.q))}));
const levels = (now, href) => `<div class="cefr" role="navigation" aria-label="Level">${CEFR.map(l => `<a href="#${href}=${l}" ${l === now ? 'aria-current="page"' : ''}><b>${l}</b><span>${l === api.level() ? 'your level' : api.NAMES[l]}</span></a>`).join('')}</div>`;
function index() {
  const lv = CEFR.includes(view.id) ? view.id : api.level(), d = done(), l = ofLevel(lv), have = LESSONS.filter(x => d[x.id]);
  return `<div class="in imp"><div>${api.crumb('practise', 'Practise')}<h1>Grammar</h1><p class="lead">Short lessons that show the idea behind a rule, so it starts to feel right. Read for a minute, then try six questions.</p></div>${levels(lv, 'grammar')}
  <div class="places">${l.map(x => `<a href="#grammar=${x.id}"><div class="pic">${art(x)}</div><b>${esc(x.name)}${d[x.id] ? ' <span class="tick" role="img" aria-label="done">✓</span>' : ''}</b><span class="soft small">${esc(x.about)}</span></a>`).join('')}</div>
  ${have.length ? `<div class="note est"><p><b>Mixed practice.</b> ${due().length ? `${due().length === 1 ? 'One lesson is' : `${due().length} lessons are`} due again. ` : 'Nothing is due, but you can practise anyway. '}${Math.min(5, have.length) * 2} questions from lessons you have done.</p><button type="button" class="main" data-a="mixstart">Start</button></div>` : ''}
  <p class="small soft">Written for this app and not checked by a teacher. The level of a lesson follows where courses usually teach it.</p></div>`;
}
function lesson(l) {
  const say = !['gender', 'kompos'].includes(l.id), nx0 = LESSONS[LESSONS.findIndex(x => x.id === l.id) + 1], nx = nx0 && byId(nx0.id), g = l.german, lang = g ? ' lang="de"' : '';
  const block = p => { const m = p.match(/^\*([^*]+)\*([,.!?]?)$/), n = p.match(/^_([^_]+)_([,.!?]?)$/); return `<span class="blk ${m ? 'v' : n ? 'n' : ''}">${m ? esc(m[1] + m[2]) : n ? esc(n[1] + n[2]) : marks(p)}</span>`; };
  const part = b => b.t === 'p' ? `<p${lang}>${esc(b.text)}</p>` : b.t === 'feel' ? `<div class="feel"${lang}><b>${g ? 'Das Gefühl dahinter' : 'Get the feeling'}</b><p>${esc(b.text)}</p></div>` : b.t === 'table' ? `<div class="scroll"><table class="gram">${b.rows.map(r => `<tr>${r.map((x, i) => i ? `<td ${g || i === r.length - 1 ? 'lang="de"' : ''}>${esc(x)}</td>` : `<th scope="row">${esc(x)}</th>`).join('')}</tr>`).join('')}</table></div>`
    : `<ul class="exs">${b.list.map(e => `<li>${say ? `<button type="button" class="blks" lang="de" data-a="saybook" data-v="${esc(plain(e.parts.join(' ')))}">${e.parts.map(block).join(' ')}</button>` : `<p class="blks" lang="de">${e.parts.map(block).join(' ')}</p>`}<div class="exn">${api.trans(e.en)}<p${lang}>${esc(e.note)}</p></div></li>`).join('')}</ul>`;
  return `<div class="in imp less"><div>${api.crumb('grammar=' + l.level, `Grammar ${l.level}`)}<h1${lang}>${esc(l.name)}</h1><p class="lead"${lang}>${esc(l.about)}</p>${I18n.on() ? '' : `<button type="button" class="quiet small" data-a="lessonlang" data-v="${g ? 'en' : 'de'}">${g ? 'Read in English' : 'Auf Deutsch lesen'}</button>`}</div>${l.body.map(part).join('')}
  <div class="row"><button type="button" class="main" data-a="lessonstart" data-v="${l.id}">Try it: ${l.tasks.length} questions</button>${nx ? `<a class="btn" href="#grammar=${nx.id}">Skip to: ${esc(nx.name)}</a>` : ''}</div></div>`;
}
// Two questions each from five lessons, the ones that are due first
function mixed() { const d = done(), first = due(), l = [...first, ...mix(LESSONS.filter(l => d[l.id] && !first.includes(l)))].slice(0, 5); start('mix', mix(l.flatMap(l => mix(taskOf(byId(l.id))).slice(0, 2)))); }

/* ---------- idioms ---------- */
const idioms = () => SITUATIONS.flatMap(s => s.idioms);
function idiomRound() {
  const seen = read('Idioms'), all = idioms(), l = mix(all).sort((a, b) => (seen[a.de] || 0) - (seen[b.de] || 0)).slice(0, 10), means = i => api.german(i) || i.en, de = api.explain() !== 'en', say = i => de ? i.plain : i.en;
  start('idioms', l.map((i, n) => { const o = mix(all.filter(x => x !== i)), gap = n % 3 === 2 && i.gap && i.de.includes(i.gap);
    if (gap) { const others = [...new Set(o.filter(x => x.gap && x.gap !== i.gap && /^\p{Lu}/u.test(x.gap) === /^\p{Lu}/u.test(i.gap)).map(x => x.gap))].slice(0, 2); if (others.length === 2) return {idiom: i, scene: i.scene, q: i.de.replace(i.gap, '____'), qde: 1, hint: say(i), hintde: de, right: i.gap, opts: [i.gap, ...others], why: `${i.plain}.${I18n.on() ? '' : ' ' + i.en}`.replace('..', '.')}; }
    return {idiom: i, scene: i.scene, q: i.de, qde: 1, hint: i.example, hintde: 1, right: say(i), opts: [say(i), ...o.slice(0, 2).map(say)], why: I18n.on() ? '' : de ? i.en : i.plain}; }));
  for (const i of l) seen[i.de] = (seen[i.de] || 0) + 1; api.mem('Idioms', JSON.stringify(seen));
}
function gallery() {
  const open = view.open || (view.open = new Set());
  return `<div class="in imp"><div>${api.crumb('practise', 'Practise')}<h1>Idioms</h1><p class="lead">The pictures show what the words say. Guess what people mean, then tap to see.</p></div>
  <div class="note est"><p><b>Ten at a time.</b> Guess the meaning or the missing word from the picture and an example.</p><button type="button" class="main" data-a="idiomstart">Start</button></div>
  <div class="places">${idioms().map((i, n) => `<button type="button" class="idm" data-a="idflip" data-v="${n}" aria-expanded="${open.has(n)}"><span class="pic">${api.scene(i.scene)}</span><b lang="de">${esc(i.de)}</b><span class="soft small">${open.has(n) ? api.glossH(i) : 'What could it mean?'}</span></button>`).join('')}</div>
  <section class="stack"><h2>How idioms work</h2><div class="row">${['koerper', 'tiere', 'ironie'].map(byId).map(l => `<a class="btn" href="#grammar=${l.id}">${esc(l.name)}</a>`).join('')}</div></section></div>`;
}

/* ---------- level check and finding your level ---------- */
function wordTasks(lv, n) {
  const [, a, b] = Base.BANDS[CEFR.indexOf(lv)], pool = Base.all().slice(a, b).filter(w => w.en && w.en.length < 60 && w.pos !== 'other'), parts = w => new Set(w.en.toLowerCase().split(/[;,] ?/).map(x => x.replace(/^to |\(.*?\)/g, '').trim()));
  return mix(pool).slice(0, n).map(w => { const p = parts(w), others = []; for (const o of mix(pool)) { if (o === w || o.pos !== w.pos || [...parts(o)].some(x => p.has(x))) continue; others.push(o); if (others.length === 2) break; }
    return {level: lv, word: w, others, q: (w.article ? w.article + ' ' : '') + w.word, qde: 1, hint: 'What does it mean?'}; });
}
const gramTasks = (lv, n) => mix(ofLevel(lv).flatMap(taskOf).filter(t => !t.order)).slice(0, n).map(t => ({...t, level: lv}));
function test(kind, tasks, extra) { const ws = tasks.filter(t => t.word).flatMap(t => [t.word, ...t.others]), wait = api.explain() !== 'en'; start(kind, tasks, {test: true, levels: {}, wait, ...extra}); if (wait) { const q = Q; Promise.race([api.fetchDefs(ws), new Promise(f => setTimeout(f, 12000))]).catch(() => {}).then(() => { q.wait = false; if (Q === q) api.redraw(); }); } }
const check = lv => test('check', mix([...wordTasks(lv, 12), ...gramTasks(lv, 8)]), {level: lv});
const place = () => test('place', CEFR.flatMap(l => mix([...wordTasks(l, 5), ...gramTasks(l, 2)])), {});
function checkView() {
  const find = view.id === 'find', lv = view.id, back = api.crumb(find ? 'base' : 'base=' + lv, find ? 'By level and topic' : `${lv} words`);
  if (Q) return quiz(back); if (!Base.all()) return `<div class="rev">${back}<p>Loading</p></div>`;
  return `<div class="rev">${back}<div class="pic">${find ? api.drawn('green', 'person', 'sign', 'mountain') : api.drawn('yellow', 'person', 'ladder', 'star')}</div><h1>${find ? 'Find my level' : `Ready to finish ${lv}?`}</h1><p>${find ? 'Seven questions per level, words and grammar, starting with the easy ones. It stops where it gets hard. Don’t guess: “I don’t know” gives the better result.' : `Twelve words and eight grammar questions from ${lv}. With 16 right you move up${lv === 'C2' ? '' : ` to ${CEFR[CEFR.indexOf(lv) + 1]}`}.`}</p><div><button type="button" class="main" data-a="teststart">Start</button></div><p class="small soft">This is not an official exam. It tests reading only, not speaking, listening or writing.</p></div>`;
}

const act = {
  lessonlang: v => { view.lang = v; const y = scrollY; api.redraw(); scrollTo(0, y); },
  qpick: v => answer(v), qnext: go, qend: () => { Q = null; api.redraw(); scrollTo(0, 0); }, qtile: v => { Q.built.push(+v); api.redraw(); }, qback: v => { Q.built.splice(+v, 1); api.redraw(); },
  qcheck: () => { const t = cur(); answer([t.order[0], ...Q.built.map(i => t.tiles[i])].join(' ')); }, lessonstart: v => { const l = byId(v); start('lesson', taskOf(l), {id: v}); }, mixstart: mixed, idiomstart: idiomRound,
  idflip: v => { const o = view.open; o.has(+v) ? o.delete(+v) : o.add(+v); const y = scrollY; api.redraw(); scrollTo(0, y); }, teststart: () => view.id === 'find' ? place() : check(view.id), qagain: () => check(Q.level),
  qwords: () => { api.addWords(Q.missed.map(i => Q.list[i].word).filter(Boolean)); Q.added = true; api.redraw(); }, qidioms: () => { Q.added = true; api.addPhrases(Q.missed.map(i => Q.list[i].idiom)); api.redraw(); },
  qskip: () => { Q.skipped = true; api.skipTo(Q.found, Q.missed.map(i => Q.list[i].word).filter(Boolean)); api.redraw(); }
};
window.Learn = {CEFR, act, next, done, passed, levels, count: l => [ofLevel(l).filter(x => done()[x.id]).length, ofLevel(l).length], art,
  start: a => { api = a; }, lang: () => { view.lang = ''; }, ok: (k, id) => k !== 'grammar' || !id || id === 'mix' || CEFR.includes(id) || !!byId(id),
  open: (k, id) => { view = {k, id, lang: k === 'grammar' ? view.lang : ''}; Q = null; if (id === 'mix' && Object.keys(done()).length) mixed(); }, due,
  mergePlan: x => { const p = plan(); for (const l of LESSONS) { const a = x[l.id], b = p[l.id]; if (Array.isArray(a) && a.length === 2 && a.every(Number.isFinite) && a[0] >= 0 && a[0] < WAIT.length && (!b || a[1] > b[1])) p[l.id] = a; } api.mem('LessonPlan', JSON.stringify(p)); },
  view: () => view.k === 'level' ? checkView() : view.k === 'idioms' ? Q ? quiz(api.crumb('idioms', 'Idioms').replace('<a', '<a data-a="qend"')) : gallery() : Q ? quiz(api.crumb('grammar' + (Q.id ? '=' + Q.id : ''), Q.id ? esc(byId(Q.id).name) : 'Grammar').replace('<a', '<a data-a="qend"')) : byId(view.id) ? lesson(byId(view.id)) : index()};
})();
