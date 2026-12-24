// Sounds: single sounds with mouth and recording, and word pairs that differ in one sound.
// The app does not judge what you say: a microphone cannot tell what lips and tongue did. You compare by ear.
(() => {
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), $ = s => document.querySelector(s);
let redraw = () => {}, api = {}, T = {};
const mem = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage['germanlab' + k] || 'null'); localStorage['germanlab' + k] = JSON.stringify(v); } catch (e) { return null; } };
const NAME = {'iː': ['long i, ie', 'Liebe'], 'ɪ': ['short i', 'Kind'], 'eː': ['long e', 'See'], 'ɛ': ['short e, ä', 'Bett'], 'aː': ['long a', 'Name'], 'a': ['short a', 'Mann'], 'oː': ['long o', 'rot'], 'ɔ': ['short o', 'kommen'], 'uː': ['long u', 'gut'], 'ʊ': ['short u', 'Mutter'], 'yː': ['long ü', 'über'], 'ʏ': ['short ü', 'fünf'], 'øː': ['long ö', 'schön'], 'œ': ['short ö', 'können'], 'ə': ['weak e', 'bitte'], 'ɐ': ['ending -er', 'Mutter'],
'ç': ['ch after e, i, ü', 'ich'], 'x': ['ch after u, o', 'Buch'], 'χ': ['ch after a', 'Bach'], 'ʃ': ['sch, st-, sp-', 'schön'], 'ʒ': ['soft sch', 'Garage'], 's': ['sharp s, ß', 'Straße'], 'z': ['humming s', 'Sonne'], 'f': ['f, v', 'Vater'], 'v': ['w', 'Wasser'], 'ʁ': ['r', 'rot'], 'h': ['h', 'Haus'], 'l': ['l', 'Licht'], 'm': ['m', 'Mann'], 'n': ['n', 'nein'], 'ŋ': ['ng', 'singen'], 'j': ['j', 'ja'], 'p': ['p, final b', 'Papier'], 'b': ['b', 'Buch'], 't': ['t, final d', 'Tee'], 'd': ['d', 'du'], 'k': ['k, final g', 'Kaffee'], 'ɡ': ['g', 'gut'], 'ʔ': ['catch before a vowel', 'Apfel']};
const VOW = ['iː', 'ɪ', 'yː', 'ʏ', 'eː', 'ɛ', 'øː', 'œ', 'aː', 'a', 'oː', 'ɔ', 'uː', 'ʊ', 'ə', 'ɐ'], HISS = ['ç', 'x', 'χ', 'ʃ', 'ʒ', 's', 'z', 'f', 'v'], REST = ['ʁ', 'h', 'l', 'm', 'n', 'ŋ', 'j'], STOP = ['p', 'b', 't', 'd', 'k', 'ɡ', 'ʔ'];
const MAIN = {ts: 't', pf: 'p', 'aɪ': 'a', 'ɔɪ': 'ɔ', 'aʊ': 'a'}, pairOf = id => PAIRS.find(p => p[0] === id);
const link = h => 'https://upload.wikimedia.org/wikipedia/commons/transcoded/' + h.split('/').map(encodeURIComponent).join('/') + '/' + encodeURIComponent(h.split('/')[2]) + '.mp3', page = h => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(h.split('/')[2]);
/* ---------- playing and recording ---------- */
const audio = new Audio();
const play = src => new Promise(done => { audio.onended = audio.onerror = e => { if (e.type === 'error' && audio.src) api.toast('This recording needs an internet connection.'); done(); }; audio.src = src; const p = audio.play(); if (p) p.catch(() => done()); });
const playSeq = async l => { for (const s of l) { await play(s); await new Promise(f => setTimeout(f, 220)); } };
const word = w => { if (!PAIRWORDS[w]) return; const [, , , h] = PAIRWORDS[w]; return play(link(h)); };
try { localStorage.removeItem('germanlabVoice'); } catch (e) {} // from the time when the app measured vowels
let ctx; const decode = async buf => { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); const b = await ctx.decodeAudioData(buf), a = new Float32Array(b.length); for (let c = 0; c < b.numberOfChannels; c++) { const d = b.getChannelData(c); for (let i = 0; i < a.length; i++) a[i] += d[i] / b.numberOfChannels; } return [a, b.sampleRate]; };
// Records for a fixed time, so one tap is enough. Kept in memory only.
let busy = null;
async function record(ms) {
  if (busy) return null; let st; if (!window.MediaRecorder || !navigator.mediaDevices) { api.toast('This browser cannot record.'); return null; }
  try { st = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: false, noiseSuppression: false, autoGainControl: false}}); } catch (e) { api.toast('No microphone access. Allow it in your browser to record yourself.'); return null; }
  audio.pause(); const m = busy = new MediaRecorder(st), parts = []; m.ondataavailable = e => parts.push(e.data); const end = new Promise(f => { m.onstop = f; }); await new Promise(f => setTimeout(f, 120)); if (m.state === 'inactive') m.start(); T.live = true; T.ms = ms; redraw();
  setTimeout(() => m.state === 'recording' && m.stop(), ms); await end; st.getTracks().forEach(t => t.stop()); busy = null; T.live = false; if (m.cancel) return null;
  const blob = new Blob(parts, {type: m.mimeType}); if (T.mine) URL.revokeObjectURL(T.mine); T.mine = URL.createObjectURL(blob);
  try { const [x, sr] = await decode(await blob.arrayBuffer()); const n = Math.floor(sr * .05); let top = 0; for (let i = 0; i + n <= x.length; i += n) { let e = 0; for (let j = i; j < i + n; j++) e += x[j] * x[j]; top = Math.max(top, Math.sqrt(e / n)); } return {quiet: top < .004}; } catch (e) { return {quiet: true}; }
}
/* ---------- comparing by ear ---------- */
// What people often say instead, and what helps. You decide which one you hear.
const HEAR = {
  'yː': [['ie', 'Round your lips more.'], ['u', 'Say English “ee” again and move only your lips.'], ['ö', 'Close your mouth a little.']],
  'ʏ': [['i', 'Round your lips.'], ['u', 'Bring the tongue forward, as for the i in „Kind“.']],
  'øː': [['e', 'Round your lips more.'], ['o', 'Say the e in „See“ again and move only your lips.'], ['ü', 'Open your mouth a little.']],
  'œ': [['e', 'Round your lips.'], ['o', 'Bring the tongue forward, as for the e in „Bett“.']],
  'uː': [['ü', 'Pull the tongue back.'], ['o', 'Make the lip opening smaller.']],
  'iː': [['e', 'Close your mouth a little and smile.']],
  'eː': [['ay', 'Keep tongue and lips still until the end.'], ['ie', 'Open your mouth a little.']],
  'oː': [['oh-oo', 'Keep your lips still until the end.'], ['u', 'Open your mouth a little.']],
  'ç': [['sch', 'Smile and keep your lips flat.'], ['k', 'Leave a gap, so the air can flow.']],
  'x': [['k', 'Leave a gap, so the air can flow.'], ['h', 'Raise the back of the tongue more.']],
  'χ': [['k', 'Leave a gap, so the air can flow.'], ['h', 'Raise the back of the tongue more.']],
  'ʃ': [['ch', 'Push your lips forward.'], ['s', 'Pull the tongue tip back a little.']],
  's': [['z', 'Use only air, without your voice.']], 'z': [['ss', 'Hum while you say it.']], 'v': [['f', 'Hum while you say it.'], ['English w', 'Touch your lower lip with the upper teeth.']],
  'ʁ': [['English r', 'Keep the tongue tip down and make the sound at the back.']]
};
/* ---------- drawings ---------- */
const mouths = (p, at, cap) => `<div class="mpair"><figure>${Mouth.side(p, at)}</figure><figure>${Mouth.front(p)}</figure>${cap ? `<p class="small soft">${cap}</p>` : ''}</div>`;
const facts = p => `<dl class="facts"><dt>Lips</dt><dd>${esc(p.lips)}</dd><dt>Voice</dt><dd>${p.voice ? 'On (your throat hums)' : 'Off'}</dd><dt>Air</dt><dd>${esc(p.air)}</dd></dl>`;
/* ---------- pages ---------- */
const ear = () => mem('Ear') || {}, score = id => { const e = ear()[id]; return e && e[1] ? Math.round(e[0] / e[1] * 100) : null; };
function home() {
  const tile = k => `<a class="snd" href="#sounds=${encodeURIComponent(k)}"><b class="ipa">${k}</b><span>${NAME[k][0]}</span><span class="soft" lang="de">${NAME[k][1]}</span></a>`, weak = PAIRS.some(p => score(p[0]) !== null);
  return `<div class="in imp"><div><a class="crumb" href="#practise">Practise</a><h1>Pronunciation</h1><p class="lead">One sound can change the word: <span lang="de">Kirche</span> is a church, <span lang="de">Kirsche</span> is a cherry. Train your ear first, then your mouth.</p></div>
  <section class="stack"><div class="parthead"><div><h2>Word pairs</h2><p class="soft small">Real words, one sound apart, spoken by native speakers.</p></div><button type="button" class="main" data-a="earmix">${weak ? 'Practise my weak pairs' : 'Start the listening challenge'}</button></div>
  <div class="contrasts">${PAIRS.map(p => { const s = score(p[0]); return `<a href="#sounds=~${encodeURIComponent(p[0])}"><b>${p[3]}</b><span class="soft" lang="de">${p[5][0].join(' · ')}</span>${s === null ? '' : `<span class="small ${s >= 85 ? 'okc' : ''}">${s}% heard right</span>`}</a>`; }).join('')}</div></section>
  <section class="stack"><h2>Single sounds</h2><p class="soft">Hear a sound on its own, see the mouth, then record yourself and compare.</p>
  ${[['Vowels', VOW], ['Hissing and scraping sounds', HISS], ['Humming and flowing sounds', REST], ['Short stops', STOP]].map(([n, l]) => `<h3>${n}</h3><div class="snds">${l.map(tile).join('')}</div>`).join('')}</section>
  <p class="small soft">Recordings from Wikimedia Commons. The single sounds are spoken by phoneticians, not all of them German. Your own recordings stay on this device.</p></div>`;
}
const recBtn = (a, t, ms) => T.live ? `<button type="button" class="live" disabled style="--ms:${T.ms || ms}ms"><span>Speak now</span></button>` : `<button type="button" class="main" data-a="${a}">${t}</button>`;
function result(k) {
  const r = T.res; if (!r || r.k !== k) return ''; if (r.quiet) return `<section class="stack result" aria-live="polite"><h2>That was too quiet.</h2><p>Go closer to the microphone and try again.</p></section>`;
  const l = HEAR[k] || []; return `<section class="stack result" aria-live="polite"><h2>Now compare by ear</h2><div class="row"><button type="button" class="main" data-a="cmp" data-v="${k}">Hear both</button><button type="button" data-a="minep">Hear me</button></div>${l.length ? `<dl class="hear">${l.map(([x, t]) => `<div><dt>Sounds more like <1>?</dt><dd>${esc(t)}</dd></div>`.replace('<1>', `<b lang="de">${x}</b>`)).join('')}</dl>` : ''}</section>`;
}
function soundPage(k) {
  const p = Mouth.all[k], [name, ex] = NAME[k], rel = PAIRS.filter(q => [q[1], q[2]].includes(k));
  return `<div class="in imp"><div><a class="crumb" href="#sounds">Pronunciation</a><h1><span class="ipa">${k}</span> <span class="soft">${name}</span></h1><p>As in <b lang="de">${ex}</b></p></div>
  <div class="row">${recBtn('sayit', T.res && T.res.k === k ? 'Record again' : 'Record yourself', 1800)}<button type="button" data-a="refplay" data-v="${k}">Hear the sound</button><button type="button" data-a="exword" data-v="${ex}">Hear „${ex}“</button></div>
  ${result(k)}
  <section class="stack"><h2>How to make it</h2><div class="twoup"><div>${mouths(p.pose, p.at, 'Target, from the side and from the front. Blue dots: the air. Dashed: tongue and chin at rest. Green waves: your voice is on.')}</div><div class="stack"><p style="font-size:19px">${esc(p.tip)}</p>${facts(p)}</div></div></section>
  ${rel.length ? `<section class="stack"><h2>Don’t mix it up</h2><div class="contrasts">${rel.map(q => `<a href="#sounds=~${encodeURIComponent(q[0])}"><b>${q[3]}</b><span class="soft" lang="de">${q[5][0].join(' · ')}</span></a>`).join('')}</div></section>` : ''}
  <p class="small soft"><a href="${page(SOUNDFILES[k])}" target="_blank" rel="noopener">Source and licence of this recording</a></p></div>`;
}
const wcard = (w, id) => { const [a, en, ipa, h] = PAIRWORDS[w], art = {r: 'der', e: 'die', s: 'das'}[a] || '', r = T.said && T.said.w === w ? T.said : null; return `<div class="pw ${art}"><button type="button" class="sayit" data-a="pword" data-v="${esc(w)}"><span lang="de"><b>${art ? `<i>${art}</i> ` : ''}${esc(w)}</b></span> <span class="ipa soft">[${esc(ipa)}]</span>${I18n.on() ? '' : `<span class="soft">${esc(en)}</span>`}</button><div class="row">${T.live && T.on === w ? recBtn('', '', 1900) : `<button type="button" class="small" data-a="sayword" data-v="${esc(w)}" ${T.live ? 'disabled' : ''}>Say it</button>`}${r ? `<button type="button" class="small" data-a="cmpword" data-v="${esc(w)}">Hear both</button>` : ''}${SR ? `<button type="button" class="small quiet" data-a="srword" data-v="${esc(w)}/${esc(id)}">${T.sr === w ? 'Listening' : 'Does the browser get it?'}</button>` : ''}</div>${T.got && T.got.w === w ? `<p class="small ${T.got.ok ? 'okc' : ''}" role="status">${esc(T.got.t)}</p>` : ''}</div>`; };
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function pairPage(id) {
  const [, a, b, title, note, l] = pairOf(id), side = k => { const m = MAIN[k] || k, p = Mouth.all[m]; return `<div class="stack"><h3><span class="ipa" style="font-size:26px">${k}</span>${MAIN[k] ? ` <span class="soft small">starts like this</span>` : ''}</h3>${mouths(p.pose, p.at)}${NAME[k] ? `<a href="#sounds=${encodeURIComponent(k)}">Practise ${k} on its own</a>` : ''}</div>`; };
  return `<div class="in imp"><div><a class="crumb" href="#sounds">Pronunciation</a><h1>${title}</h1><p style="font-size:20px">${esc(note)}</p></div><div class="row"><button type="button" class="main" data-a="earstart" data-v="${esc(id)}">Can you hear it?</button>${score(id) === null ? '' : `<span class="soft">${score(id)}% heard right so far</span>`}</div>
  <div class="twoup">${side(a)}${side(b)}</div>
  <section class="stack"><h2>Say both</h2><p class="soft">Tap a word to hear it, then record yourself.${SR ? ' The browser check uses your browser’s speech service, which may send the sound to its maker.' : ''}</p><ul class="pairlist">${l.map(([x, y]) => `<li>${wcard(x, id)}${wcard(y, id)}</li>`).join('')}</ul></section></div>`;
}
/* ---------- listening challenge ---------- */
function start(id) {
  const e = ear(), pool = []; if (id) pool.push(...pairOf(id)[5].map(p => [id, p])); else { const w = PAIRS.map(p => { const s = e[p[0]]; return [p, s && s[1] ? 1.15 - s[0] / s[1] + 1 / (s[1] + 2) : .8]; }).sort((a, b) => b[1] * (.6 + Math.random() * .4) - a[1] * (.6 + Math.random() * .4)); for (const [p] of w.slice(0, 10)) pool.push([p[0], p[5][Math.floor(Math.random() * p[5].length)]]); }
  const r = []; while (r.length < 10) r.push(...pool.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1])); T.game = {id, i: 0, right: 0, miss: [], q: r.slice(0, 10).map(([k, p]) => ({k, p, w: p[Math.random() < .5 ? 0 : 1]}))}; redraw(); scrollTo(0, 0); word(T.game.q[0].w);
}
function gameView() {
  const g = T.game, q = g.q[g.i]; if (!q) return `<div class="rev"><h1>${g.right} of 10 heard right</h1><p>${g.right > 8 ? 'Your ear is sharp. Now say them yourself.' : 'Listen to the ones you missed, back to back.'}</p>${g.miss.length ? `<ul class="book">${g.miss.map(p => `<li><span lang="de"><b>${p.join(' · ')}</b></span><button type="button" class="small" data-a="both" data-v="${p.join('/')}">Hear both</button></li>`).join('')}</ul>` : ''}<div class="row"><button type="button" class="main" data-a="earstart" data-v="${g.id || ''}">Again</button><button type="button" data-a="earend">Done</button></div></div>`;
  const a = g.said, [x, y] = q.p, opt = w => { const d = PAIRWORDS[w], art = {r: 'der ', e: 'die ', s: 'das '}[d[0]] || ''; return `<button type="button" data-a="earpick" data-v="${esc(w)}" class="${a && w === q.w ? 'yes' : a === w ? 'no' : ''}" ${a ? 'disabled' : ''}><span class="hw" lang="de">${art}${esc(w)}</span>${a ? `<span class="soft"><span class="ipa">[${esc(d[2])}]</span>${I18n.on() ? '' : ' ' + esc(d[1])}</span>` : ''}</button>`; };
  return `<div class="rev"><div class="bar"><div class="meter" role="img" aria-label="${g.i} of 10 done"><span style="width:${g.i * 10}%"></span></div><span class="soft small">${g.i} of 10</span><button type="button" class="quiet small" data-a="earend">Stop</button></div><h1>Which word do you hear?</h1><div class="row"><button type="button" data-a="earplay">Play again</button></div><div class="heard">${opt(x)}${opt(y)}</div>${a ? `<div role="status"><p><b>${a === q.w ? 'Right.' : `It was „${esc(q.w)}“.`}</b> ${esc(pairOf(q.k)[4])}</p></div><div class="row"><button type="button" class="main" data-a="earnext">Next</button><button type="button" data-a="both" data-v="${x}/${y}">Hear both</button></div>` : ''}</div>`;
}
const view = () => { if (T.game) return gameView(); const v = T.at || ''; return v[0] === '~' && pairOf(v.slice(1)) ? pairPage(v.slice(1)) : NAME[v] && SOUNDFILES[v] ? soundPage(v) : home(); };
const act = {
  refplay: k => play(link(SOUNDFILES[k])), exword: w => PAIRWORDS[w] ? word(w) : api.speak(w), pword: word, minep: () => T.mine && play(T.mine),
  cmp: k => playSeq([link(SOUNDFILES[k]), T.mine]), cmpword: w => playSeq([link(PAIRWORDS[w][3]), T.mine]), both: v => playSeq(v.split('/').map(w => link(PAIRWORDS[w][3]))),
  sayit: async () => { const k = T.at, m = await record(1800); if (T.at !== k) return; T.res = m ? {k, quiet: m.quiet} : null; redraw(); const e = $('.result h2'); if (e && m) e.scrollIntoView({block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); if (m && !m.quiet) act.cmp(k); },
  sayword: async w => { T.on = w; T.got = null; const m = await record(1900); T.on = ''; T.said = m ? {w} : null; redraw(); if (m) playSeq([link(PAIRWORDS[w][3]), T.mine]); },
  srword: v => { if (T.sr) return; const [w, id] = v.split('/'), r = new SR(); r.lang = 'de-DE'; r.maxAlternatives = 5; T.sr = w; T.got = null; audio.pause(); redraw(); const p = pairOf(id)[5].find(p => p.includes(w)), o = p.find(x => x !== w), done = (t, ok) => { if (T.sr !== w) return; T.sr = ''; T.got = {w, t, ok}; redraw(); };
    r.onresult = e => { const l = [...e.results[0]].map(a => a.transcript.trim().toLowerCase()), iw = l.findIndex(t => t.split(' ').pop() === w.toLowerCase()), io = l.findIndex(t => t.split(' ').pop() === o.toLowerCase()); done(iw >= 0 && (io < 0 || iw < io) ? `Yes, it understood „${w}“.` : io >= 0 ? `It understood „${o}“.` : `It understood „${l[0]}“. Single short words are hard for it, so try again.`, iw >= 0 && (io < 0 || iw < io)); }; r.onerror = e => done(e.error === 'not-allowed' ? 'No microphone access.' : 'It did not catch that. Try again.'); r.onend = () => done('It did not catch that. Try again.'); r.start(); },
  earmix: () => start(''), earstart: start, earend: () => { if (T.solo) { location.hash = '#practise'; return; } T.game = null; redraw(); }, earplay: () => { const q = T.game.q[T.game.i]; if (q) word(q.w); },
  earpick: w => { const g = T.game, q = g.q[g.i]; if (g.said) return; g.said = w; const e = ear(), s = e[q.k] || [0, 0], ok = w === q.w; if (ok) g.right++; else if (!g.miss.includes(q.p)) g.miss.push(q.p); e[q.k] = s[1] >= 30 ? [s[0] * .9 + ok, s[1] * .9 + 1] : [s[0] + ok, s[1] + 1]; mem('Ear', e); redraw(); const n = $('[data-a=earnext]'); if (n) n.focus(); },
  earnext: () => { const g = T.game; g.said = ''; g.i++; redraw(); if (g.q[g.i]) word(g.q[g.i].w); }
};
const open = at => { if (busy) { busy.cancel = true; busy.stop(); } audio.pause(); if (T.mine) URL.revokeObjectURL(T.mine); T = {at}; if (at === '!') { T.solo = 1; start(''); } };
window.Trainer = {view, act, open, has: k => !!(NAME[k] && SOUNDFILES[k]), start: (r, a) => { redraw = r; api = a; }, keys: e => { const g = T.game; if (!g || !g.q[g.i] || g.said) return false; if (e.key === '1' || e.key === '2') { act.earpick(g.q[g.i].p[e.key - 1]); return true; } return false; }};
})();
