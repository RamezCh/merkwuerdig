// The word lab: drag pieces together, watch what the word does.
(() => {
const L = LAB, PRE = [...L.splits, ...L.stays], ENDS = Object.keys(L.endForce), pick = a => a[Math.floor(Math.random() * a.length)];
const label = r => r === 'les' || r === 'Sonn' ? r + '-' : r, esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
let found = {}; try { found = JSON.parse(localStorage.germanlabFound || '{}'); } catch (e) {}
const B = {tab: 'pre', root: {pre: 'laufen', end: 'Kind'}, piece: {pre: '', end: ''}, goal: {pre: null, end: null}, won: false, hint: false, live: null, n: 0, spot: '', bin: ''};
let redraw = () => {}, api = {};
const set = t => t === 'pre' ? L.verbs : L.stems, cell = (t, r, p) => p && set(t)[r][p], key = (t, r, p) => `${t}:${r}:${p}`;
const all = t => Object.keys(set(t)).flatMap(r => Object.keys(set(t)[r]).filter(p => p !== 'base').map(p => [r, p]));
const total = t => all(t).length, have = t => all(t).filter(([r, p]) => found[key(t, r, p)]).length;
function mission(t) {
  const old = B.goal[t], open = all(t).filter(([r, p]) => !found[key(t, r, p)] && !(old && old[0] === r && old[1] === p)), g = pick(open.length ? open : all(t));
  B.goal[t] = g; B.root[t] = g[0]; B.piece[t] = ''; B.won = B.hint = false; B.live = null;
}
function react() {
  const t = B.tab, r = B.root[t], p = B.piece[t], g = B.goal[t]; B.live = null;
  if (!cell(t, r, p)) return;
  found[key(t, r, p)] = 1; try { localStorage.germanlabFound = JSON.stringify(found); } catch (e) {}
  if (g && g[0] === r && g[1] === p) B.won = true;
}
const block = (kind, v, label, on, extra = '') => `<button type="button" class="block ${kind}" data-a="put" data-v="${kind.split(" ")[0]}:${v}" data-drag="${kind.split(" ")[0]}:${v}" aria-pressed="${!!on}" ${extra}>${label}</button>`;

function workbench(t) {
  const r = B.root[t], p = B.piece[t], g = B.goal[t], x = cell(t, r, p), pre = t === 'pre', base = set(t)[r].base, plain = label(r), art = x && !pre ? x[3] : '';
  const raw = pre ? p + r : r + p, sc = x ? (pre ? x[4] : x[4]) : p ? 't:? 160 105 5 0 pulse' : base[1];
  const slot = `<div class="slot ${p ? 'full' : ''}" data-drop="piece">${p ? `<button type="button" class="block ${pre ? 'pre' : 'end'} ${L.splits.includes(p) ? 'loose' : ''}" data-a="unput" data-drag="off:" aria-label="Take ${p} off">${pre ? p + '-' : '-' + p}</button>` : `<span>${pre ? 'beginning' : 'ending'}</span>`}</div>`;
  const root = `<div class="slot full" data-drop="root"><span class="block root" lang="de">${plain}</span></div>`;
  const G = g && cell(t, g[0], g[1]);
  const read = x ? `<p class="made ${art}" lang="de">${art ? `<i>${art}</i> ` : ''}${esc(x[0])}</p><p class="mean">${esc(x[1])}</p><p lang="de">${esc(x[2])}</p>${pre && x[3] ? `<p class="soft small">Perfekt: <span lang="de">${esc(x[3])}</span>. ${L.splits.includes(p) ? `${p}- is stressed, so it can come off.` : `${p}- is not stressed, so it stays on.`}</p>` : ''}${!pre && x[5] ? `<p class="soft small">${x[5]}</p>` : ''}<div class="row"><button type="button" data-a="keepword" data-v="${esc(x[0].replace(/^\(nicht\) | können$|^sich (Mut )?| auf$| für$/g, ''))}">Make a card</button></div>`
    : p ? (B.live ? `<p class="made" lang="de">${esc(raw)}</p><p class="mean">${B.live.busy ? 'Asking Wiktionary…' : B.live.text ? 'It exists, though it is less common.' : 'Wiktionary has no entry for this. You may have just invented a word.'}</p>${B.live.text ? `<p lang="de">${esc(B.live.text)}</p>` : ''}` : `<p class="made" lang="de">${esc(raw)}</p><p class="mean">No reaction on this bench. It may be rare, or not a word at all.</p><div class="row"><button type="button" data-a="ask" data-v="${esc(raw)}">Ask Wiktionary</button></div>`)
    : `<p class="made" lang="de">${plain}</p><p class="mean">${base[0]}</p><p class="soft">${pre ? 'Drag a beginning onto it, or tap one.' : 'Drag an ending onto it, or tap one.'}</p>`;
  const roots = Object.keys(set(t));
  return `<div class="mission ${B.won ? 'done' : ''}" role="status">${g ? (B.won ? `<p><b>You made it: ${esc(G[1])}.</b></p><button type="button" class="main" data-a="mission">Next mission</button>` : `<p>Build a word that means <b>${esc(G[1])}</b>${B.hint ? `<br><span class="small">Hint: you need “${esc((pre ? L.force : L.endForce)[g[1]])}”, added to ${label(g[0])}.</span>` : p && x ? `<br><span class="small">You made ${esc(x[0])} instead: ${esc(x[1])}. Swap a piece.</span>` : ''}</p><div class="row">${B.hint ? '' : '<button type="button" data-a="hint">Hint</button>'}<button type="button" data-a="mission">Skip</button><button type="button" data-a="free">Just play</button></div>`) : `<p>Free play. Mix anything with anything.</p><button type="button" data-a="mission">Give me a mission</button>`}</div>
  <div class="benchgrid"><div class="stack"><div class="stage ${x ? 'live' : ''}">${scene(sc, esc(x ? x[0] + ': ' + x[1] : p ? raw + ': unknown' : base[0]))}</div>
   <div class="sockets">${pre ? slot + root : root + slot}</div><div class="read" aria-live="polite">${read}</div></div>
  <div class="stack shelf">${pre ? `<div><h3>Beginnings that can come off</h3><div class="row" lang="de">${L.splits.map(k => block('pre loose', k, k + '-', k === p, `title="${L.force[k]}"`)).join('')}</div></div><div><h3>Beginnings that hold on</h3><div class="row" lang="de">${L.stays.map(k => block('pre', k, k + '-', k === p, `title="${L.force[k]}"`)).join('')}</div></div>` : `<div><h3>Endings</h3><div class="row" lang="de">${ENDS.map(k => block('end', k, '-' + k, k === p, `title="${L.endForce[k]}"`)).join('')}</div></div>`}
   <div><h3>${pre ? 'Verbs' : 'Words'}</h3><div class="row" lang="de">${roots.map(k => block('root', k, label(k), k === r)).join('')}</div></div>
   ${p ? `<div class="force"><p><b lang="de">${pre ? p + '-' : '-' + p}</b> ${(pre ? L.force : L.endForce)[p]}</p><p class="soft small">${all(t).filter(([a, b]) => b === p && found[key(t, a, b)]).map(([a, b]) => `${esc(cell(t, a, b)[0])}: ${esc(cell(t, a, b)[1])}`).join('<br>') || 'Try it on other words to feel the pattern.'}</p></div>` : ''}</div></div>
  <section class="finds ${t}"><div class="head"><h2>Your discoveries</h2><p class="soft">${have(t)} of ${total(t)}</p></div><div class="scroll"><table lang="de"><tr><th></th>${(pre ? PRE : ENDS).map(k => `<th>${pre ? k + '-' : '-' + k}</th>`).join('')}</tr>${roots.map(a => `<tr><th>${label(a)}</th>${(pre ? PRE : ENDS).map(k => { const c = cell(t, a, k), f = found[key(t, a, k)]; return `<td>${!c ? '' : `<button type="button" data-a="revisit" data-v="${a}:${k}" class="${f ? 'got' : ''}" aria-label="${f ? esc(c[0] + ': ' + c[1]) : a + ' plus ' + k + ', not discovered yet'}">${f ? esc(c[1].split(/[,(]/)[0].replace(/^to /, '')) : '?'}</button>`}</td>`; }).join('')}</tr>`).join('')}</table></div></section>`;
}
function holdView() {
  const [p, v, a, m, splits, en, why] = L.split[B.n % L.split.length], s = B.spot, ok = s && (s === 'end') === !!splits, end = /[?!]$/.test(m) ? '' : '.';
  const blk = `<span class="block pre ${ok && splits ? 'loose' : ''}">${p}${s === 'end' ? '' : '-'}</span>`, hole = (id, label) => `<button type="button" class="hole" data-a="spot" data-v="${id}" data-drop="${id}" aria-label="${label}">${s === id ? blk : ''}</button>`;
  return `<div class="mission ${ok ? 'done' : ''}"><p>Where does <b lang="de">${p}-</b> belong? <span class="soft">${en}</span></p>${ok ? '<button type="button" class="main" data-a="nextone">Next sentence</button>' : ''}</div>
  <div class="track ${s ? (ok ? 'yes' : 'no') : ''}" lang="de"><span>${a}</span><span class="glue">${hole('front', 'Attach it to the verb')}<span class="block root">${v}</span></span><span>${m}</span>${hole('end', 'Put it at the end')}<span>${end}</span></div>
  <div class="row center">${s ? '<button type="button" data-a="spot" data-v="">Take it back</button>' : `<span class="block pre big" data-drag="spot:" tabindex="-1" lang="de">${p}-</span><p class="soft">Drag it into a gap, or tap the gap.</p>`}</div>
  <div class="read center" role="status">${s ? `<p class="mean">${ok ? 'It holds.' : 'That does not hold.'}</p><p>${ok ? why : splits ? 'Say it aloud: which part do you stress? A stressed beginning lets go of the verb.' : 'Say it aloud: the stress is on the verb, so the beginning does not let go.'}</p>` : ''}</div>`;
}
function binsView() {
  const n = L.articles.nouns[B.n % L.articles.nouns.length], b = B.bin, ok = b === n[2];
  return `<div class="mission ${ok ? 'done' : ''}"><p>${ok ? `<b lang="de">${n[2]} ${n[0]}${n[1]}.</b> ${n[3]}` : b ? `Not ${b}. Look at the end of the word.` : 'Sort the word into its colour.'}</p>${ok ? '<button type="button" class="main" data-a="nextone">Next word</button>' : ''}</div>
  <div class="nounrow">${ok ? '' : `<span class="block noun ${b ? 'nope' : ''}" data-drag="noun:" lang="de">${n[0]}<b>${n[1]}</b></span>`}</div>
  <div class="bins">${['der', 'die', 'das'].map(a => `<button type="button" class="bin ${a} ${ok && a === b ? 'hit' : ''}" data-a="bin" data-v="${a}" data-drop="${a}"><b lang="de">${a}</b>${ok && a === b ? `<span class="block noun in" lang="de">${n[0]}<b>${n[1]}</b></span>` : ''}<span class="rules">${L.articles.rules[a].map(x => `<span>${x}</span>`).join('')}</span></button>`).join('')}</div>`;
}
const TABS = {pre: 'Beginnings', end: 'Endings', hold: 'Hold or let go', bins: 'der, die, das'};
function view() {
  if ((B.tab === 'pre' || B.tab === 'end') && B.goal[B.tab] === null) mission(B.tab);
  return `<div class="in lab"><div class="labhead"><a class="crumb" href="#practise">Practise</a><h1>Word lab</h1><p class="lead">German builds words from small parts. Put parts together and see what the word means.</p></div><div class="head"><div class="row">${Object.keys(TABS).map(k => `<button type="button" data-a="labtab" data-v="${k}" aria-pressed="${k === B.tab}">${TABS[k]}</button>`).join('')}</div></div>${B.tab === 'hold' ? holdView() : B.tab === 'bins' ? binsView() : workbench(B.tab)}</div>`;
}
function put(v) {
  const i = v.indexOf(':'), k = v.slice(0, i), x = v.slice(i + 1), t = B.tab;
  if (B.won && B.goal[t]) { B.goal[t] = false; B.won = false; }
  if (k === 'root') B.root[t] = x; else B.piece[t] = B.piece[t] === x ? '' : x;
  react(); redraw();
  const g = document.querySelector('.stage'); if (g && innerWidth <= 760) g.scrollIntoView({block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'});
}
const act = {
  labtab: v => { B.tab = v; B.n = 0; B.spot = B.bin = ''; B.live = null; B.won = false; if (B.goal[v] === undefined) B.goal[v] = null; redraw(); },
  put, unput: () => { B.piece[B.tab] = ''; B.live = null; redraw(); }, mission: () => { mission(B.tab); redraw(); }, free: () => { B.goal[B.tab] = false; B.won = false; redraw(); }, hint: () => { B.hint = true; redraw(); },
  revisit: v => { const [r, p] = v.split(':'), t = B.tab; if (!found[key(t, r, p)]) { B.goal[t] = [r, p]; B.piece[t] = ''; B.won = B.hint = false; } else { if (!B.goal[t] || B.won) B.goal[t] = false; B.won = false; B.piece[t] = p; } B.root[t] = r; B.live = null; redraw(); document.querySelector('.lab').scrollIntoView(); },
  spot: v => { B.spot = v; redraw(); }, bin: v => { if (B.bin !== L.articles.nouns[B.n % L.articles.nouns.length][2]) { B.bin = v; redraw(); } }, nextone: () => { B.n++; B.spot = B.bin = ''; redraw(); },
  ask: async w => { const mine = B.live = {busy: true}; redraw(); try { const r = await api.lookup(w), e = r.entries.find(e => e.word.toLowerCase() === w.toLowerCase()); mine.busy = false; mine.text = e ? e.means[0] || 'Wiktionary lists it without a meaning.' : ''; } catch (e) { if (B.live === mine) B.live = null; api.offline(); } if (B.live === mine || !B.live) redraw(); },
  keepword: v => api.find(v)
};
function drop(what, where) {
  if (what.startsWith('off')) { if (where !== 'piece') act.unput(); }
  else if (what.startsWith('spot')) { if (where === 'front' || where === 'end') act.spot(where); }
  else if (what.startsWith('noun')) { if (['der', 'die', 'das'].includes(where)) act.bin(where); }
  else if (where === 'piece' || where === 'root') { const x = what.slice(what.indexOf(':') + 1), isRoot = what.startsWith('root'); if (isRoot ? B.root[B.tab] !== x : B.piece[B.tab] !== x) put(what); }
}
// Dragging with mouse, pen or finger. A short press still counts as a tap.
let d = null, block1 = 0;
document.addEventListener('pointerdown', e => { const el = e.target.closest('[data-drag]'); if (el && e.button === 0) d = {el, v: el.dataset.drag, x: e.clientX, y: e.clientY, id: e.pointerId}; });
document.addEventListener('pointermove', e => {
  if (!d || e.pointerId !== d.id) return; const dx = e.clientX - d.x, dy = e.clientY - d.y;
  if (!d.g) { if (Math.hypot(dx, dy) < 7) return; const r = d.el.getBoundingClientRect(); d.g = d.el.cloneNode(true); d.g.removeAttribute('data-a'); d.g.classList.add('ghost'); d.g.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; document.body.append(d.g); d.el.classList.add('lifted'); document.body.classList.add('dragging'); }
  d.g.style.transform = `translate(${dx}px,${dy}px) rotate(${Math.max(-6, Math.min(6, dx / 20))}deg)`;
  const t = under(e); document.querySelectorAll('[data-drop].over').forEach(n => n !== t && n.classList.remove('over')); if (t) t.classList.add('over');
});
const under = e => { const n = document.elementFromPoint(e.clientX, e.clientY); return n && (n.closest('[data-drop]') || (n.closest('.stage') && document.querySelector('.sockets [data-drop=piece]'))); };
function end(e) {
  if (!d || e.pointerId !== d.id) return; const o = d; d = null; if (!o.g) return;
  const t = e.type === 'pointerup' && under(e); o.g.remove(); o.el.classList.remove('lifted'); document.body.classList.remove('dragging'); document.querySelectorAll('.over').forEach(n => n.classList.remove('over'));
  block1 = Date.now(); if (t) drop(o.v, t.dataset.drop); else if (o.v.startsWith('off') && e.type === 'pointerup') act.unput();
}
document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end);
document.addEventListener('click', e => { if (Date.now() - block1 < 80) { e.stopPropagation(); e.preventDefault(); } }, true);
window.Bench = {view, act, start: (r, a) => { redraw = r; api = a; }};
})();
