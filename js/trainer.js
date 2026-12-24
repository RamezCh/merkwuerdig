// Sounds: single sounds with mouth, recording and measurement, and word pairs that differ in one sound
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
let ctx; const decode = async buf => { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); const b = await ctx.decodeAudioData(buf), a = new Float32Array(b.length); for (let c = 0; c < b.numberOfChannels; c++) { const d = b.getChannelData(c); for (let i = 0; i < a.length; i++) a[i] += d[i] / b.numberOfChannels; } return [a, b.sampleRate]; };
const wants = k => HISS.includes(k) || k === 'h' ? Mouth.all[k].voice ? 'hum' : 'air' : undefined, refs = {}; const refOf = k => refs[k] || (refs[k] = fetch(link(SOUNDFILES[k])).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(decode).then(([x, sr]) => Voice.analyse(x, sr, wants(k))).catch(() => { delete refs[k]; return null; }));
// Records for a fixed time, so one tap is enough. Kept in memory only.
let busy = null;
async function record(ms, want) {
  if (busy) return null; let st; if (!window.MediaRecorder || !navigator.mediaDevices) { api.toast('This browser cannot record.'); return null; }
  try { st = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: false, noiseSuppression: false, autoGainControl: false}}); } catch (e) { api.toast('No microphone access. Allow it in your browser to record yourself.'); return null; }
  audio.pause(); const m = busy = new MediaRecorder(st), parts = []; m.ondataavailable = e => parts.push(e.data); const end = new Promise(f => { m.onstop = f; }); await new Promise(f => setTimeout(f, 120)); if (m.state === 'inactive') m.start(); T.live = true; T.ms = ms; redraw();
  setTimeout(() => m.state === 'recording' && m.stop(), ms); await end; st.getTracks().forEach(t => t.stop()); busy = null; T.live = false; if (m.cancel) return null;
  const blob = new Blob(parts, {type: m.mimeType}); if (T.mine) URL.revokeObjectURL(T.mine); T.mine = URL.createObjectURL(blob);
  try { const [x, sr] = await decode(await blob.arrayBuffer()); return Voice.analyse(x, sr, want) || {quiet: true}; } catch (e) { return {quiet: true}; }
}
/* ---------- judging ---------- */
const FRONT = /^(iː|ɪ|eː|ɛ)$/, FROUND = /^(yː|ʏ|øː|œ)$/, BROUND = /^(uː|ʊ|oː|ɔ)$/;
function vowelTips(k, v) {
  const t = []; if (Math.abs(v.open) > .13) t.push(v.open > 0 ? 'Your mouth is a little too open. Raise the tongue and close the jaw slightly.' : 'Your mouth is a little too closed. Let the jaw drop slightly.');
  if (Math.abs(v.front) > .1) t.push(v.front > 0 ? (FROUND.test(k) ? 'Round your lips more and push them forward. Keep the tongue where it is.' : BROUND.test(k) ? 'Pull the tongue further back and round your lips more.' : 'Your tongue is a little too far forward.') : FROUND.test(k) ? 'Push the tongue further forward, as for ie, and keep the lips round.' : FRONT.test(k) ? 'Push the tongue further forward and spread your lips.' : 'Your tongue is a little too far back.');
  return t;
}
const BRIGHT = {'ç': ['Smile and press the middle of the tongue higher and further forward.', 'Let the air pass over the middle of the tongue, not over the tip.'], 'ʃ': ['Bring the tongue slightly forward.', 'Push your lips forward and pull the tongue back a little.'], 's': ['Bring the tongue tip closer to the teeth and make the gap narrower.', 'Let the tongue tip relax a little.'], 'z': ['Bring the tongue tip closer to the teeth.', 'Let the tongue tip relax a little.'], 'x': ['Raise the back of the tongue slightly further forward.', 'Make the sound further back in the mouth, with the tongue tip down.'], 'χ': ['Make it slightly further forward.', 'Make the sound further back, near the throat.']};
async function judge(k, m) {
  const p = Mouth.all[k], r = {k, m, tips: []}; if (!m) return null; if (m.quiet) return {...r, head: 'I could not hear enough.', tips: ['Go closer to the microphone and hold the sound for a second.'], grade: 0, none: 1};
  if (VOW.includes(k)) {
    if (m.voiced < .35 || !m.F1) return {...r, head: 'I could not hear a clear vowel.', tips: ['Hold the vowel for a full second, with your normal speaking voice.'], grade: 0, none: 1};
    const v = Voice.vowel(m, k, mem('Voice')); r.v = v; r.grade = v.grade; if (v.grade < 2) r.tips = vowelTips(k, v); const n = v.near[0][0], pair = n !== k && NAME[n] && v.grade < 2;
    r.head = v.grade === 2 ? 'Very close to the target.' : v.grade ? 'Close.' : 'Not there yet.'; if (pair) r.head += ` It sounded more like the ${NAME[n][0]} in „${NAME[n][1]}“.`; if (!r.tips.length && v.grade < 2) r.tips = [p.tip];
    const w = v.near.slice(0, 3).map(([x, d]) => [Mouth.all[x].pose, 1 / (d + .03) ** 2]); let q = w[0][0], s = w[0][1]; for (const [y, g] of w.slice(1)) { s += g; q = Mouth.lerp(q, y, g / s); } r.pose = q; return r;
  }
  const on = m.voiced > .45; r.voice = on; const vb = p.voice && !on && k !== 'ʒ' ? 'Your voice was off. Hum while you say it: your throat should vibrate.' : !p.voice && on && !STOP.includes(k) ? 'Your voice was on. Use only air: your throat should not vibrate.' : '';
  if (vb) r.tips.push(vb); r.grade = vb ? 0 : 2; r.head = vb ? 'Not there yet.' : 'Your voice is right.';
  if (HISS.includes(k)) { const f = await refOf(k); if (f) { r.ref = f; const d = Math.log(m.bright / f.bright), g = Math.abs(d) < .2 ? 2 : Math.abs(d) < .42 ? 1 : 0; r.grade = Math.min(r.grade, g); if (g < 2) r.tips.push(`Yours sounds ${d < 0 ? 'darker' : 'sharper'} than the recording. ${(BRIGHT[k] || ['', ''])[d < 0 ? 0 : 1]}`.trim()); if (!vb) r.head = ['Not there yet.', 'Close.', 'Very close to the recording.'][g]; } }
  else if (!vb) { r.head = 'Now compare by ear.'; r.ear = 1; } return r;
}
/* ---------- drawings ---------- */
function map(k, v) {
  const t = v ? v.map : Voice.space(mem('Voice')) || Voice.table(false), pts = Object.keys(t).filter(x => x !== 'ə' && x !== 'ɐ' || x === k), A = pts.map(x => Math.log(t[x][0])), B = pts.map(x => Math.log(t[x][1])); if (v) { A.push(Math.log(v.me[0])); B.push(Math.log(v.me[1])); }
  const a0 = Math.min(...A), a1 = Math.max(...A), b0 = Math.min(...B), b1 = Math.max(...B), X = f => 40 + (b1 - Math.log(f)) / (b1 - b0) * 300, Y = f => 34 + (Math.log(f) - a0) / (a1 - a0) * 190, [tx, ty] = [X(t[k][1]), Y(t[k][0])];
  return `<svg class="vmap" viewBox="0 0 380 268" role="img" aria-label="Map of the German vowels. ${v ? 'Your sound is marked next to the target.' : 'The target is marked.'}"><text class="ax" x="8" y="14">tongue forward</text><text class="ax" x="372" y="14" text-anchor="end">tongue back</text><text class="ax" x="372" y="260" text-anchor="end">mouth open</text>
  ${pts.map(x => x === k ? '' : `<text class="vw" x="${X(t[x][1]).toFixed(1)}" y="${(Y(t[x][0]) + 6).toFixed(1)}" text-anchor="middle">${x}</text>`).join('')}<circle class="tg" cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="19"/><text class="vw on" x="${tx.toFixed(1)}" y="${(ty + 7).toFixed(1)}" text-anchor="middle">${k}</text>
  ${v ? `<path class="go" d="M${X(v.me[1]).toFixed(1)} ${Y(v.me[0]).toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}"/><circle class="me" cx="${X(v.me[1]).toFixed(1)}" cy="${Y(v.me[0]).toFixed(1)}" r="8"/>` : ''}</svg>`;
}
const curve = (s, c) => `<path class="${c}" d="M${s.map((v, i) => `${(14 + i * 352 / (Voice.BANDS - 1)).toFixed(1)} ${(176 - (v + 40) * 3.7).toFixed(1)}`).join('L')}"/>`;
const spec = (me, ref) => `<svg class="vmap" viewBox="0 0 380 214" role="img" aria-label="Where the energy of the sound sits, yours and the recording">${ref ? curve(ref.spec, 'ref') : ''}${curve(me.spec, 'mee')}<text class="ax" x="8" y="206">dark</text><text class="ax" x="372" y="206" text-anchor="end">sharp</text></svg>`;
const mouths = (p, at, cap) => `<div class="mpair"><figure>${Mouth.side(p, at)}</figure><figure>${Mouth.front(p)}</figure>${cap ? `<p class="small soft">${cap}</p>` : ''}</div>`;
const facts = p => `<dl class="facts"><dt>Lips</dt><dd>${esc(p.lips)}</dd><dt>Voice</dt><dd>${p.voice ? 'On (your throat hums)' : 'Off'}</dd><dt>Air</dt><dd>${esc(p.air)}</dd></dl>`;
/* ---------- pages ---------- */
const ear = () => mem('Ear') || {}, score = id => { const e = ear()[id]; return e && e[1] ? Math.round(e[0] / e[1] * 100) : null; };
function home() {
  const tile = k => `<a class="snd" href="#sounds=${encodeURIComponent(k)}"><b class="ipa">${k}</b><span>${NAME[k][0]}</span><span class="soft" lang="de">${NAME[k][1]}</span></a>`, weak = PAIRS.some(p => score(p[0]) !== null);
  return `<div class="in imp"><div><a class="crumb" href="#practise">Practise</a><h1>Pronunciation</h1><p class="lead">One sound can change the word: <span lang="de">Kirche</span> is a church, <span lang="de">Kirsche</span> is a cherry. Train your ear first, then your mouth.</p></div>
  <section class="stack"><div class="parthead"><div><h2>Word pairs</h2><p class="soft small">Real words, one sound apart, spoken by native speakers.</p></div><button type="button" class="main" data-a="earmix">${weak ? 'Practise my weak pairs' : 'Start the listening challenge'}</button></div>
  <div class="contrasts">${PAIRS.map(p => { const s = score(p[0]); return `<a href="#sounds=~${encodeURIComponent(p[0])}"><b>${p[3]}</b><span class="soft" lang="de">${p[5][0].join(' · ')}</span>${s === null ? '' : `<span class="small ${s >= 85 ? 'okc' : ''}">${s}% heard right</span>`}</a>`; }).join('')}</div></section>
  <section class="stack"><h2>Single sounds</h2><p class="soft">Hear a sound on its own, see the mouth, record yourself and see what to change.</p>${calView()}
  ${[['Vowels', VOW], ['Hissing and scraping sounds', HISS], ['Humming and flowing sounds', REST], ['Short stops', STOP]].map(([n, l]) => `<h3>${n}</h3><div class="snds">${l.map(tile).join('')}</div>`).join('')}</section>
  <p class="small soft">Recordings from Wikimedia Commons. The single sounds are spoken by phoneticians, not all of them German. Your own recordings are measured on this device and never uploaded.</p></div>`;
}
const CAL = ['iː', 'aː', 'uː'];
function calView() {
  const c = mem('Voice'), n = T.cal; if (n) { const k = CAL[n.i]; return `<div class="panel calib"><p class="soft">Set up your voice, ${n.i + 1} of 3</p><p class="big">Say a long <b class="ipa">${k}</b> as in „${NAME[k][1]}“</p>${n.msg ? `<p>${esc(n.msg)}</p>` : ''}<div class="row">${recBtn('calrec', 'Record', 1800)}<button type="button" data-a="refplay" data-v="${k}">Hear it first</button><button type="button" class="quiet" data-a="calstop">Cancel</button></div></div>`; }
  return `<div class="row"><button type="button" data-a="calstart">${c ? 'Set up my voice again' : 'Set up my voice'}</button><span class="soft small">${c ? 'Your voice is set up, so vowels are measured against your own mouth.' : 'Three vowels, ten seconds. Every mouth is different, so this makes the feedback much more accurate.'}</span></div>`;
}
const recBtn = (a, t, ms) => T.live ? `<button type="button" class="live" disabled style="--ms:${T.ms || ms}ms"><span>Speak now</span></button>` : `<button type="button" class="main" data-a="${a}">${t}</button>`;
function result(k) {
  const r = T.res; if (!r || r.k !== k) return ''; const col = ['no', 'mid', 'yes'][r.grade];
  return `<section class="stack result" aria-live="polite"><h2 class="${r.ear || r.none ? '' : col}">${esc(r.head)}</h2>${r.tips.map(t => `<p>${esc(t)}</p>`).join('')}<div class="row"><button type="button" data-a="minep">Hear me</button><button type="button" data-a="cmp" data-v="${k}">Hear both</button></div>
  ${r.v ? `<div class="twoup"><div><h3>Your sound on the vowel map</h3>${map(k, r.v)}<p class="small soft">The ring is the target, the dot is you.${r.v.own ? '' : ' This is a rough guess until you set up your voice.'}</p></div><div><h3>Your mouth, estimated from the sound</h3>${mouths(r.pose, null, 'Worked out from your recording, not seen. Compare it with the target above.')}</div></div>` : r.ref || HISS.includes(k) ? `<div class="twoup"><div><h3>Where the sound sits</h3>${spec(r.m, r.ref)}<p class="small soft"><span class="key mee"></span>You ${r.ref ? '<span class="key ref"></span>Recording' : ''}. Similar hills in the same place mean a similar sound. Your microphone also plays a part.</p></div></div>` : ''}</section>`;
}
function soundPage(k) {
  const p = Mouth.all[k], [name, ex] = NAME[k], rel = PAIRS.filter(q => [q[1], q[2]].includes(k));
  return `<div class="in imp"><div><a class="crumb" href="#sounds">Pronunciation</a><h1><span class="ipa">${k}</span> <span class="soft">${name}</span></h1><p>As in <b lang="de">${ex}</b></p></div>
  <div class="row">${T.cal ? '' : recBtn('sayit', T.res && T.res.k === k ? 'Record again' : 'Record yourself', 1800)}<button type="button" data-a="refplay" data-v="${k}">Hear the sound</button><button type="button" data-a="exword" data-v="${ex}">Hear „${ex}“</button></div>
  ${T.cal ? calView() : VOW.includes(k) && !mem('Voice') ? `<div class="note est"><p><b>Set up your voice first.</b> Three vowels, ten seconds. Without it, the result for vowels is only a rough guess.</p><button type="button" class="main" data-a="calstart">Set up my voice</button></div>` : ''}${result(k)}
  <section class="stack"><h2>How to make it</h2><div class="twoup"><div>${mouths(p.pose, p.at, 'Target, from the side and from the front. Blue dots: the air. Dashed: tongue and chin at rest. Green waves: your voice is on.')}</div><div class="stack"><p style="font-size:19px">${esc(p.tip)}</p>${facts(p)}${STOP.includes(k) ? '<p class="small soft">This sound is too short to measure well, so compare it by ear.</p>' : ''}</div></div></section>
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
  sayit: async () => { const k = T.at, m = await record(1800, wants(k)); if (T.at !== k) return; T.res = m ? await judge(k, m) : null; redraw(); const e = $('.result h2'); if (e && m) e.scrollIntoView({block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); },
  sayword: async w => { T.on = w; T.got = null; const m = await record(1900); T.on = ''; T.said = m ? {w} : null; redraw(); if (m) playSeq([link(PAIRWORDS[w][3]), T.mine]); },
  srword: v => { if (T.sr) return; const [w, id] = v.split('/'), r = new SR(); r.lang = 'de-DE'; r.maxAlternatives = 5; T.sr = w; T.got = null; audio.pause(); redraw(); const p = pairOf(id)[5].find(p => p.includes(w)), o = p.find(x => x !== w), done = (t, ok) => { if (T.sr !== w) return; T.sr = ''; T.got = {w, t, ok}; redraw(); };
    r.onresult = e => { const l = [...e.results[0]].map(a => a.transcript.trim().toLowerCase()), iw = l.findIndex(t => t.split(' ').pop() === w.toLowerCase()), io = l.findIndex(t => t.split(' ').pop() === o.toLowerCase()); done(iw >= 0 && (io < 0 || iw < io) ? `Yes, it understood „${w}“.` : io >= 0 ? `It understood „${o}“.` : `It understood „${l[0]}“. Single short words are hard for it, so try again.`, iw >= 0 && (io < 0 || iw < io)); }; r.onerror = e => done(e.error === 'not-allowed' ? 'No microphone access.' : 'It did not catch that. Try again.'); r.onend = () => done('It did not catch that. Try again.'); r.start(); },
  calstart: () => { T.cal = {i: 0, got: {}}; redraw(); const e = $('.calib'); if (e) e.scrollIntoView({block: 'center'}); }, calstop: () => { T.cal = null; redraw(); },
  calrec: async () => { const c = T.cal, k = CAL[c.i], m = await record(1800); if (!T.cal || !m) return redraw(); if (m.quiet || m.voiced < .35 || !m.F1) { c.msg = 'That was too quiet or too short. Hold the vowel for a full second.'; return redraw(); } c.got[k] = [m.F1, m.F2]; c.f0 = (c.f0 || []).concat(m.f0); c.msg = ''; if (++c.i < 3) return redraw();
    const g = {...c.got, f0: c.f0.sort((a, b) => a - b)[1]}; if (!Voice.okCal(g)) { T.cal = {i: 0, got: {}, msg: 'These three were too close together. Try again with clear, different vowels: ie, ah, oo.'}; return redraw(); } mem('Voice', g); T.cal = null; api.toast('Your voice is set up.'); redraw(); },
  earmix: () => start(''), earstart: start, earend: () => { if (T.solo) { location.hash = '#practise'; return; } T.game = null; redraw(); }, earplay: () => { const q = T.game.q[T.game.i]; if (q) word(q.w); },
  earpick: w => { const g = T.game, q = g.q[g.i]; if (g.said) return; g.said = w; const e = ear(), s = e[q.k] || [0, 0], ok = w === q.w; if (ok) g.right++; else if (!g.miss.includes(q.p)) g.miss.push(q.p); e[q.k] = s[1] >= 30 ? [s[0] * .9 + ok, s[1] * .9 + 1] : [s[0] + ok, s[1] + 1]; mem('Ear', e); redraw(); const n = $('[data-a=earnext]'); if (n) n.focus(); },
  earnext: () => { const g = T.game; g.said = ''; g.i++; redraw(); if (g.q[g.i]) word(g.q[g.i].w); }
};
const open = at => { if (busy) { busy.cancel = true; busy.stop(); } audio.pause(); if (T.mine) URL.revokeObjectURL(T.mine); T = {at}; if (at === '!') { T.solo = 1; start(''); } };
window.Trainer = {view, act, open, has: k => !!(NAME[k] && SOUNDFILES[k]), start: (r, a) => { redraw = r; api = a; }, keys: e => { const g = T.game; if (!g || !g.q[g.i] || g.said) return false; if (e.key === '1' || e.key === '2') { act.earpick(g.q[g.i].p[e.key - 1]); return true; } return false; }, _judge: judge};
})();
