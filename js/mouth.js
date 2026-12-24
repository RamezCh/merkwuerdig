// One pose drives both drawings, so the side view and the front view always agree.
// Positions follow published descriptions of Standard German (see README). They are schematic, not measured.
(() => {
// t: tongue tip, front, middle, back (x,y). v: soft palate lowered (air through the nose). j: jaw drop.
// w,h: half width and half height of the lip opening. p: lips pushed forward. b: lower lip against upper teeth.
const T = {
  rest: [72,132, 97,118, 127,110, 161,123], ridge: [79,97, 95,110, 124,116, 160,126], nearRidge: [77,103, 95,107, 124,113, 160,125],
  i: [72,124, 99,88, 127,85, 160,114], ih: [71,126, 98,95, 126,92, 160,117], e: [71,128, 98,99, 126,96, 160,119], eh: [72,133, 98,110, 126,107, 160,122],
  a: [73,141, 98,133, 128,128, 162,131], aa: [74,147, 99,140, 128,134, 162,135], er: [72,137, 98,126, 128,119, 162,127],
  u: [82,134, 107,121, 137,99, 166,94], uh: [80,135, 105,122, 135,105, 165,101], o: [81,139, 106,127, 137,112, 168,107], oh: [79,143, 104,133, 135,120, 168,115],
  sh: [84,107, 102,96, 128,99, 160,118], ch: [73,130, 101,93, 130,84, 162,110], velar: [73,135, 99,122, 133,99, 163,89], velarN: [73,135, 99,122, 137,101, 169,98], ach: [74,136, 100,124, 135,106, 166,97], uv: [73,134, 99,125, 136,113, 177,107]
};
const L = {spread: [44,6,0,2], iLax: [40,9,0,5], eL: [42,9,0,6], ehL: [39,14,0,11], aL: [36,20,0,18], aaL: [37,25,0,23], schwa: [34,9,0,7], erL: [35,15,0,13],
  yL: [14,7,8,3], yLax: [18,9,6,6], oeL: [18,11,7,8], oeLax: [23,16,5,13], uL: [12,7,9,4], uLax: [17,9,6,7], oL: [16,11,8,9], oLax: [23,17,5,15],
  shut: [36,0,0,2], bite: [36,5,0,2], small: [36,7,0,3], close: [37,6,0,1], shL: [22,10,7,2], open: [35,11,0,8]};
const mk = (t, l, x) => ({t: T[t], w: L[l][0], h: L[l][1], p: L[l][2], j: L[l][3], v: 0, b: 0, ...x});
const vowel = (t, l, lips, tip) => ({pose: mk(t, l), voice: 1, air: 'Mouth', lips, tip});
const cons = (t, l, voice, air, lips, at, tip, x) => ({pose: mk(t, l, x), voice, air, lips, at, tip});
const N = 'Relaxed', R = 'Rounded';
const S = {
  'iː': vowel('i','spread','Spread','Smile slightly. The front of the tongue is as high as it goes. Hold it long, as in „Liebe“.'),
  'ɪ': vowel('ih','iLax',N,'Short and looser than ie. The tongue sits a little lower, as in „Kind“.'),
  'eː': vowel('e','eL','Slightly spread','Start from ie and lower the tongue a little. Keep it steady; don’t slide towards “ay”.'),
  'ɛ': vowel('eh','ehL',N,'Short and open, as in „Bett“. The jaw drops a little.'),
  'ɛː': vowel('eh','ehL',N,'Like ɛ but long, as in „Käse“. Many speakers say eː here instead.'),
  'a': vowel('a','aL','Open','Short. Drop the jaw and keep the tongue low, as in „Mann“.'),
  'aː': vowel('aa','aaL','Wide open','Long, with the jaw at its lowest, as in „Name“.'),
  'yː': vowel('i','yL',R + ', small opening','Say ie, freeze your tongue, then round your lips. That is ü in „über“.'),
  'ʏ': vowel('ih','yLax',R,'Say the short i of „Kind“ and round your lips, as in „fünf“.'),
  'øː': vowel('e','oeL',R,'Say eh as in „See“, keep the tongue still and round your lips, as in „schön“.'),
  'œ': vowel('eh','oeLax',R + ', more open','Say the e of „Bett“ and round your lips, as in „können“.'),
  'uː': vowel('u','uL',R + ', small opening','Lips tight and forward, tongue pulled back and high, as in „gut“.'),
  'ʊ': vowel('uh','uLax',R,'Short and looser than uː, as in „Mutter“.'),
  'oː': vowel('o','oL',R,'Lips round and steady. Don’t let it slide into “oh-oo”, as in „rot“.'),
  'ɔ': vowel('oh','oLax',R + ', more open','Short and open, as in „kommen“.'),
  'ə': vowel('rest','schwa',N,'The most relaxed vowel, never stressed: the last e in „bitte“.'),
  'ɐ': vowel('er','erL',N,'The ending -er in „Mutter“ and most r after a vowel. It is a vowel, so don’t roll an r.'),
  'p': cons('rest','shut',0,'Stopped, then released','Closed',[45,104],'Close the lips, then let go with a puff of air.'),
  'b': cons('rest','shut',1,'Stopped, then released','Closed',[45,104],'Like p but softer. At the end of a syllable German b sounds like p.'),
  'm': cons('rest','shut',1,'Nose','Closed',[45,104],'Lips closed, air through the nose.',{v:1}),
  'f': cons('rest','bite',0,'Mouth','Lower lip on upper teeth',[62,113],'Lower lip touches the upper teeth. Blow, with no voice.',{b:1}),
  'v': cons('rest','bite',1,'Mouth','Lower lip on upper teeth',[62,113],'Like f with your voice on. German w is this sound, not the English w.',{b:1}),
  't': cons('ridge','small',0,'Stopped, then released',N,[81,96],'Tongue touches the ridge behind the upper teeth. Release with a small puff of air.'),
  'd': cons('ridge','small',1,'Stopped, then released',N,[81,96],'Like t but softer. At the end of a syllable it sounds like t: „Hund“.'),
  'n': cons('ridge','small',1,'Nose',N,[81,96],'Tongue on the ridge, air through the nose.',{v:1}),
  'l': cons('ridge','small',1,'Around the sides of the tongue',N,[81,96],'Tongue tip on the ridge. Always light in German, never the dark l of English “ball”.'),
  's': cons('nearRidge','close',0,'Mouth','Slightly spread',[82,98],'Teeth nearly closed, a thin stream of air over the tongue.'),
  'z': cons('nearRidge','close',1,'Mouth','Slightly spread',[82,98],'Like s with your voice on: the s in „Sonne“.'),
  'ʃ': cons('sh','shL',0,'Mouth',R + ', pushed forward',[98,91],'Push the lips forward more than for English “sh”, as in „schön“.'),
  'ʒ': cons('sh','shL',1,'Mouth',R + ', pushed forward',[98,91],'Like ʃ with your voice on: the g in „Garage“.'),
  'ç': cons('ch','iLax',0,'Mouth','Slightly spread',[124,79],'The ich sound. Put the tongue where it is for j in „ja“ and only blow.'),
  'j': cons('ch','iLax',1,'Mouth','Slightly spread',[124,79],'As in „ja“, like English y.'),
  'k': cons('velar','open',0,'Stopped, then released',N,[161,87],'The back of the tongue closes against the soft palate, then lets go.'),
  'ɡ': cons('velar','open',1,'Stopped, then released',N,[161,87],'Like k but softer. At the end of a syllable it sounds like k: „Tag“.'),
  'ŋ': cons('velarN','open',1,'Nose',N,[168,97],'Same place as k, but the air leaves through the nose. Don’t add a g: „singen“.',{v:1}),
  'x': cons('ach','open',0,'Mouth',N,[164,90],'The ach sound. Raise the back of the tongue and let the air scrape, as in „Buch“. Close to Arabic خ.'),
  'χ': cons('uv','open',0,'Mouth',N,[180,106],'A little further back than x, near the uvula, as in „Bach“.'),
  'ʁ': cons('uv','open',1,'Mouth',N,[180,106],'The back of the tongue moves towards the uvula. Close to Arabic غ. It loses its voice after p, t, k and f.'),
  'h': cons('rest','schwa',0,'Mouth','Already shaped for the next vowel',null,'Just breath. After a vowel, h is silent and only makes the vowel long: „gehen“.'),
  'ʔ': cons('rest','schwa',0,'Stopped in the throat','Already shaped for the next vowel',null,'A tiny catch in the throat before a word that starts with a vowel.')
};
S['ʀ'] = S['ʁ']; S['r'] = S['ʁ']; S['g'] = S['ɡ']; S['ɑ'] = S['a']; S['ɑː'] = S['aː'];
for (const k of ['i','e','y','ø','u','o']) S[k] = S[k + 'ː'];
const syl = {tip: 'This consonant is a syllable of its own. Leave out the e and go straight to it.'};
const KEYS = Object.keys(S).sort((a, b) => b.length - a.length);
// Splits a transcription into single sounds. A diphthong becomes its two positions.
function sounds(ipa) {
  let s = ipa.normalize('NFD').replace(/c\u0327/g, 'ç').normalize('NFC').replace(/[\u0361\u035c\u032f\u0325\u030a\u031f\u0320\u032a\u033a\u033b\u031e\u031d]/g, ''), out = [];
  while (s) {
    const k = KEYS.find(k => s.startsWith(k));
    if (k) { s = s.slice(k.length); let o = {key: k, label: k}; if (/^[\u0329\u030d]/.test(s)) { o.label += s[0]; o.syllabic = true; s = s.slice(1); } if (s[0] === 'ʰ') s = s.slice(1); out.push(o); }
    else s = s.slice(1);
  }
  return out;
}
const spline = p => { let d = ''; for (let i = 0; i < p.length - 1; i++) { const a = p[i-1] || p[i], b = p[i], c = p[i+1], e = p[i+2] || c; d += `C${(b[0]+(c[0]-a[0])/6).toFixed(1)} ${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)} ${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d; };
// What the drawings add to a pose: where the air goes (0 stopped, 1 mouth, 2 nose) and whether the voice is on
for (const k of new Set(Object.values(S))) { k.pose.a = k.air === 'Nose' ? 2 : /^Stopped/.test(k.air) ? 0 : 1; k.pose.s = k.voice; }
/* ---------- the side view: a cut through the middle of the head, 300 by 280 ---------- */
const at2 = (x, y) => x < 50 ? [40, 148] : x < 70 ? [62, 152] : [82 + (x - 81) * 1.2, 103 + (y - 79) * 1.35], round = l => l.map(n => +n.toFixed(1)).join(' ');
const surface = t => [0, 2, 4, 6].map(i => at2(Math.max(t[i], 70.5), t[i + 1]));
const REST = surface(T.rest);
function side(p, at) {
  const v = p.v, mix = (a, b) => a.map((x, i) => x + (b[i] - x) * v), J = p.j * 1.35, f = p.p, L = p.b ? 3 - p.b * 1 : p.h * 1.15, ly = 149 + L * (1 - p.b), lx = p.b * 17 - f * .9, q = surface(p.t), [a, b, c, d] = q;
  // The body of the tongue: from its root over back, middle and front to the tip and underneath
  const root = Math.min(222, Math.max(d[0] + 13, 203)), low = [[root, Math.max(d[1] + 40, 205)], [208, 240]], tip = [a[0] - 3, a[1] + 5], under = [[a[0] + 5, a[1] + 14], [Math.max(a[0] + 20, 98), Math.min(a[1] + 44, 208)]];
  const body = `M${round(a)}${spline([a, b, c, d, ...low])}Q204 262 172 254Q140 246 118 ${(226 + J * .4).toFixed(1)}${spline([[118, 226 + J * .4], under[1], under[0], tip, a])}Z`;
  const vel = mix([164, 90, 184, 87, 206, 92, 227, 103, 226, 112, 221, 117, 214, 119, 214, 130, 211, 138, 206, 137, 202, 134, 203, 122, 194, 116, 184, 110, 174, 106, 164, 104], [164, 90, 184, 94, 203, 112, 210, 138, 212, 148, 212, 160, 206, 164, 200, 166, 197, 158, 195, 150, 191, 136, 180, 118, 174, 112, 171, 108, 168, 106, 164, 104]);
  const V = `M${round(vel.slice(0, 2))}` + [2, 8, 14, 20, 26].map(i => 'C' + round(vel.slice(i, i + 6))).join('') + 'Z';
  // Air: through the nose, or over the tongue and out between the lips
  const hi = t => [t[0], Math.max(t[1] - 11, t[0] < 95 ? 137 : 106)], air = Math.round(p.a) === 2 ? 'M217 238C220 190 222 150 220 122C214 92 176 78 134 72C100 68 74 84 56 100L36 122' : Math.round(p.a) === 1 ? `M217 238C219 214 ${round([Math.min(217, d[0] + 26), d[1] + 26])} ${round([d[0] + 9, d[1] - 4])}${spline([[d[0] + 9, d[1] - 4], hi(c), hi(b), [78, Math.max(150, Math.min(a[1] - 6, 153 + J / 2))], [50, 149 + Math.max(L, 3) / 2], [18 - f, 150 + Math.max(L, 3) / 2]])}` : '';
  return `<svg viewBox="0 0 300 280" role="img" aria-label="Side view: tongue, lips and soft palate"><path class="cav" d="M58 96H232V280H196L170 268 118 221 84 ${(197 + J).toFixed(1)}L76 ${(180 + J).toFixed(1)}H62z"/>
<path class="skin" d="M206 280V236L170 262 118 214 82 ${(190 + J).toFixed(1)}L76 ${(174 + J).toFixed(1)}H62L${(56 + lx * .5).toFixed(1)} ${(ly + 14).toFixed(1)}L${(46 + lx * .6).toFixed(1)} ${(ly + 20).toFixed(1)}C${round([52, ly + 28, 41, ly + 34, 38, ly + 44])}C${round([35, ly + 62, 54, ly + 74, 80, ly + 78])}C120 ${(ly + 84).toFixed(1)} 144 262 148 280z"/>
<path class="skin" d="M84 0C80 26 68 42 56 60 46 74 24 90 21 99 19 107 29 111 41 111 46 112 47 115 45 121L56 131 60 132 77 132C86 132 84 124 92 116 106 102 126 99 146 100L166 104 166 84 232 74 232 280H300V0z"/>
<path class="air" d="M42 109C52 92 66 78 86 66 122 48 190 52 232 76V104L166 91C132 82 102 86 86 95 72 103 62 111 52 111z"/>
<path class="palate" d="${V}"/><path class="bone" d="M80 126C86 112 104 99 146 97L166 99"/>
<path class="tongue" d="${body}"/><path class="palate" d="M208 238C200 232 199 220 206 213 211 220 213 230 208 238z"/>
<path class="tooth" d="M61 130C66 127 72 127 77 130L72 150Q68 155 65 150z"/><path class="tooth" d="M64 ${round([176 + J])}L67 ${round([157 + J])}Q70 ${round([152 + J])} 74 ${round([157 + J])}L78 ${round([176 + J])}z"/>
<path class="lip" d="M${round([46 - f * .3, 119])}C${round([38 - f, 124, 29 - f * 1.3, 131, 32 - f * 1.3, 140])}C${round([35 - f * 1.2, 149, 48 - f * .6, 150, 59, 143])}L60 131z"/>
<path class="lip" d="M${round([59 + lx * .4, ly + 5])}C${round([50 + lx, ly - 2, 35 + lx * 1.2, ly, 33 + lx * 1.2, ly + 9])}C${round([32 + lx, ly + 17, 39 + lx * .6, ly + 21, 46 + lx * .6, ly + 21])}L62 ${round([ly + 22])}z"/>
<path class="restline" d="M${round(REST[0])}${spline(REST)}"/><path class="top" d="M${round(tip)}${spline([tip, a, b, c, d])}"/>
${air ? `<path class="flow" d="${air}"/><path class="flowhead" d="${Math.round(p.a) === 2 ? 'M27 132l16-4-11-11z' : `M${round([8 - f, 150 + Math.max(L, 3) / 2])}l15-7v14z`}"/>` : ''}${p.s > .5 ? '<path class="hum" d="M240 246q7 9 0 18M249 240q11 15 0 30M258 234q16 21 0 42"/>' : ''}
${at ? `<circle class="at" cx="${round([at2(...at)[0]])}" cy="${round([at2(...at)[1]])}" r="13"/>` : ''}</svg>`;
}
/* ---------- the front view: a close look at the mouth, 300 by 280 ---------- */
let uid = 0;
// A closed curve through left corner, top, right corner and bottom. q: how round the corners are
const oval = (w, up, down, q, cy, bow = 0) => { const k = .56, cu = up * q, cd = down * q, x = n => (150 + n).toFixed(1), y = n => (cy + n).toFixed(1), m = bow ? w * .2 : 0;
  return `M${x(-w)} ${y(0)}C${x(-w * (1 - .16 * (1 - q)))} ${y(-cu)} ${x(-m - w * k * .75)} ${y(-up)} ${x(-m)} ${y(-up)}${bow ? `Q${x(0)} ${y(-up + bow * 1.9)} ${x(m)} ${y(-up)}` : ''}C${x(m + w * k * .75)} ${y(-up)} ${x(w * (1 - .16 * (1 - q)))} ${y(-cu)} ${x(w)} ${y(0)}C${x(w * (1 - .1 * (1 - q)))} ${y(cd)} ${x(w * k)} ${y(down)} ${x(0)} ${y(down)}S${x(-w * (1 - .1 * (1 - q)))} ${y(cd)} ${x(-w)} ${y(0)}z`; };
const TEETH = [[-11, 21], [11, 21], [-31, 17], [31, 17], [-48, 16], [48, 16], [-64, 15], [64, 15]];
function front(p) {
  const r = Math.min(1, p.p / 8), w = p.w * 1.95, h = p.h * 1.85, W = w + 17 - r * 1, up = h + 23 + r * 3, lo = h + 29 + r * 2 - p.b * 8, q = Math.min(.57, .12 + r * .45 + h / 150), cy = 138, id = ++uid, open = h > 1, down = h - p.b * 6;
  const high = p.t[1] < 105, mid = Math.min(p.t[3], p.t[5]), ty = high ? cy - h * .2 + 4 : cy + h * (.42 - Math.max(0, 118 - mid) / 90), teeth = p.j < 4 ? 1 : 1 - r * .55, show = Math.min(h * .95, 17) * teeth + (p.b ? 9 : 0);
  return `<svg viewBox="0 0 300 280" role="img" aria-label="Front view: shape of the lips"><path class="skin" d="M0 0H300V280H0z"/>
<path class="blush" d="M0 60q44 40 26 132L0 214zM300 60q-44 40-26 132l26 22z"/><path class="shade" d="M${(150 - W * .5).toFixed(1)} ${(cy + lo + 13).toFixed(1)}q${(W * .5).toFixed(1)} 15 ${W.toFixed(1)} 0-${(W * .5).toFixed(1)} 26-${W.toFixed(1)} 0z"/>
<path class="shade" d="M112 26q-8 22 12 24 10-8 26-2 16-6 26 2 20-2 12-24-8 8-38 8t-38-8z"/><path class="hole" d="M123 44q8-9 18 0-9 5-18 0zM159 44q10-9 18 0-9 5-18 0z"/><path class="crease" d="M141 60l-4 ${(cy - up - 72).toFixed(1)}M159 60l4 ${(cy - up - 72).toFixed(1)}M112 24q-10 16 2 24M188 24q10 16-2 24"/>
<path class="lip" d="${oval(W, up, lo, q, cy, 5 - r * 1.5)}"/><path class="liptop" d="${oval(W, up, Math.max(2, h), q, cy, 5 - r * 1.5)}"/>
<ellipse class="shine" cx="150" cy="${(cy + (h + lo) / 2 + 1).toFixed(1)}" rx="${(W * .36).toFixed(1)}" ry="${Math.max(3, (lo - h) * .16).toFixed(1)}"/>${r > .5 ? `<path class="pucker" d="M${[-.55, -.28, 0, .28, .55].map(x => `${(150 + W * x).toFixed(1)} ${(cy + h + 5).toFixed(1)}l${(x * 7).toFixed(1)} ${((lo - h) * .55).toFixed(1)}M${(150 + W * x).toFixed(1)} ${(cy - h - 5).toFixed(1)}l${(x * 7).toFixed(1)} ${(-(up - h) * .5).toFixed(1)}`).join('M')}"/>` : ''}
${open ? `<clipPath id="mo${id}"><path d="${oval(w, h, Math.max(1, down), q * .95, cy)}"/></clipPath><g clip-path="url(#mo${id})"><rect class="dark" width="300" height="280"/>
<ellipse class="tongue" cx="150" cy="${(ty + 24).toFixed(1)}" rx="${(w * .8).toFixed(1)}" ry="${high ? 26 : 24}"/><path class="crease2" d="M150 ${(ty + 5).toFixed(1)}v40"/>
${TEETH.map(([x, tw]) => `<rect class="tooth" x="${150 + x - tw / 2 + .6}" y="${(cy - h - 16).toFixed(1)}" width="${tw - 1.2}" height="${(16 + show - Math.abs(x) * .05).toFixed(1)}" rx="5"/>`).join('')}
${p.b || (r > .5 && p.j >= 4) ? '' : TEETH.map(([x, tw]) => `<rect class="tooth" x="${(150 + x * .8 - tw * .4 + .5).toFixed(1)}" y="${(cy + Math.max(h * .55, h - 9) + (p.j > 12 ? 4 : 0) - (p.j < 4 ? h * .42 : 0) + Math.abs(x) * .05).toFixed(1)}" width="${(tw * .8 - 1).toFixed(1)}" height="30" rx="4"/>`).join('')}</g>` : `<path class="line" d="M${(150 - w).toFixed(1)} ${cy}C${(150 - w * .5).toFixed(1)} ${cy - 5} ${(150 - w * .2).toFixed(1)} ${cy + 1} 150 ${cy + 2}S${(150 + w * .5).toFixed(1)} ${cy - 5} ${(150 + w).toFixed(1)} ${cy}"/>`}</svg>`;
}
const lerp = (a, b, k) => { const o = {}; for (const f in b) o[f] = Array.isArray(b[f]) ? b[f].map((y, i) => a[f][i] + (y - a[f][i]) * k) : a[f] + (b[f] - a[f]) * k; return o; };
window.Mouth = {sounds, side, front, lerp, info: s => ({...S[s.key], ...(s.syllabic ? {tip: syl.tip + ' ' + S[s.key].tip} : {})}), all: S};
})();
