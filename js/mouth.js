// One pose drives both drawings, so the side view and the front view always agree.
// Proportions and tongue shapes follow tracings from MRI scans of German speech, chiefly Birkholz 2013 (see README). They are drawn by eye, not measured.
(() => {
// t: eight points along the tongue, from the tip over its back down to the root (x,y). v: soft palate lowered (air through the nose). j: jaw drop.
// w,h: half width and half height of the lip opening. p: lips pushed forward. b: lower lip against upper teeth.
const T = {
  i: [80,150, 95,129, 114,109, 138,100, 163,110, 184,140, 197,182, 200,220],
  ih: [82,153, 98,135, 117,117, 140,109, 166,118, 189,147, 202,186, 203,221],
  e: [81,152, 97,132, 116,113, 139,105, 165,114, 188,145, 201,185, 202,220],
  eh: [86,158, 103,144, 123,130, 146,123, 172,128, 197,154, 210,190, 207,223],
  er: [91,162, 109,150, 131,139, 156,132, 184,135, 211,157, 225,194, 214,226],
  a: [94,163, 113,153, 137,143, 164,136, 194,136, 224,156, 239,196, 222,228],
  aa: [97,168, 117,159, 141,149, 168,141, 198,139, 229,159, 245,198, 226,230],
  rest: [87,158, 105,145, 127,135, 151,127, 178,130, 205,154, 217,192, 209,224],
  u: [102,174, 117,161, 134,141, 157,121, 185,111, 212,125, 221,160, 211,223],
  uh: [99,170, 115,158, 134,143, 157,127, 185,118, 212,132, 223,165, 212,224],
  o: [101,174, 117,163, 136,149, 159,134, 187,124, 216,137, 231,174, 216,225],
  oh: [99,172, 117,162, 138,151, 162,138, 190,130, 220,144, 237,182, 219,227],
  ridge: [92,132, 106,128, 124,124, 147,120, 174,125, 200,149, 213,188, 207,222],
  nearRidge: [89,141, 104,129, 122,122, 146,118, 174,124, 200,149, 212,188, 207,222],
  sh: [99,138, 109,122, 125,111, 147,108, 174,117, 200,145, 211,186, 207,222],
  ch: [84,153, 99,133, 117,110, 139,99, 165,109, 188,140, 201,182, 202,220],
  velar: [93,162, 109,150, 129,134, 153,115, 181,102, 208,116, 218,156, 209,223],
  velarN: [93,162, 109,151, 129,137, 153,121, 181,110, 208,121, 219,158, 210,223],
  ach: [94,166, 110,156, 131,142, 155,126, 183,112, 213,121, 225,158, 213,224],
  uv: [93,163, 110,152, 132,142, 160,131, 191,125, 224,133, 236,164, 215,225]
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
  'yː': vowel('i','yL',R + ', small opening','Say English “ee” (German ie), freeze your tongue, then round your lips. That is ü in „über“. Do not start from the German E: with round lips it becomes ö.'),
  'ʏ': vowel('ih','yLax',R,'Say the short i of „Kind“ and round your lips, as in „fünf“.'),
  'øː': vowel('e','oeL',R,'Say eh as in „See“, keep the tongue still and round your lips, as in „schön“.'),
  'œ': vowel('eh','oeLax',R + ', more open','Say the e of „Bett“ and round your lips, as in „können“.'),
  'uː': vowel('u','uL',R + ', small opening','Lips tight and forward, tongue pulled back and high, as in „gut“.'),
  'ʊ': vowel('uh','uLax',R,'Short and looser than uː, as in „Mutter“.'),
  'oː': vowel('o','oL',R,'Lips round and steady. Don’t let it slide into “oh-oo”, as in „rot“.'),
  'ɔ': vowel('oh','oLax',R + ', more open','Short and open, as in „kommen“.'),
  'ə': vowel('rest','schwa',N,'The most relaxed vowel, never stressed: the last e in „bitte“.'),
  'ɐ': vowel('er','erL',N,'The ending -er in „Mutter“ and most r after a vowel. It is a vowel, so don’t roll an r.'),
  'p': cons('rest','shut',0,'Stopped, then released','Closed',[44,144],'Close the lips, then let go with a puff of air.'),
  'b': cons('rest','shut',1,'Stopped, then released','Closed',[44,144],'Like p but softer. At the end of a syllable German b sounds like p.'),
  'm': cons('rest','shut',1,'Nose','Closed',[44,144],'Lips closed, air through the nose.',{v:1}),
  'f': cons('rest','bite',0,'Mouth','Lower lip on upper teeth',[72,148],'Lower lip touches the upper teeth. Blow, with no voice.',{b:1}),
  'v': cons('rest','bite',1,'Mouth','Lower lip on upper teeth',[72,148],'Like f with your voice on. German w is this sound, not the English w.',{b:1}),
  't': cons('ridge','small',0,'Stopped, then released',N,[92,130],'Tongue touches the ridge behind the upper teeth. Release with a small puff of air.'),
  'd': cons('ridge','small',1,'Stopped, then released',N,[92,130],'Like t but softer. At the end of a syllable it sounds like t: „Hund“.'),
  'n': cons('ridge','small',1,'Nose',N,[92,130],'Tongue on the ridge, air through the nose.',{v:1}),
  'l': cons('ridge','small',1,'Around the sides of the tongue',N,[92,130],'Tongue tip on the ridge. Always light in German, never the dark l of English “ball”.'),
  's': cons('nearRidge','close',0,'Mouth','Slightly spread',[92,133],'Teeth nearly closed, a thin stream of air over the tongue.'),
  'z': cons('nearRidge','close',1,'Mouth','Slightly spread',[92,133],'Like s with your voice on: the s in „Sonne“.'),
  'ʃ': cons('sh','shL',0,'Mouth',R + ', pushed forward',[107,116],'Push the lips forward more than for English “sh”, as in „schön“.'),
  'ʒ': cons('sh','shL',1,'Mouth',R + ', pushed forward',[107,116],'Like ʃ with your voice on: the g in „Garage“.'),
  'ç': cons('ch','iLax',0,'Mouth','Slightly spread',[139,95],'The ich sound. Put the tongue where it is for j in „ja“ and only blow.'),
  'j': cons('ch','iLax',1,'Mouth','Slightly spread',[139,95],'As in „ja“, like English y.'),
  'k': cons('velar','open',0,'Stopped, then released',N,[183,101],'The back of the tongue closes against the soft palate, then lets go.'),
  'ɡ': cons('velar','open',1,'Stopped, then released',N,[183,101],'Like k but softer. At the end of a syllable it sounds like k: „Tag“.'),
  'ŋ': cons('velarN','open',1,'Nose',N,[206,118],'Same place as k, but the air leaves through the nose. Don’t add a g: „singen“.',{v:1}),
  'x': cons('ach','open',0,'Mouth',N,[194,107],'The ach sound. Raise the back of the tongue and let the air scrape, as in „Buch“. Close to Arabic خ.'),
  'χ': cons('uv','open',0,'Mouth',N,[232,139],'A little further back than x, near the uvula, as in „Bach“.'),
  'ʁ': cons('uv','open',1,'Mouth',N,[232,139],'The back of the tongue moves towards the uvula. Close to Arabic غ. It loses its voice after p, t, k and f.'),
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
/* ---------- the side view: a cut through the middle of the head, 320 by 300 ---------- */
const n1 = x => +x.toFixed(1), pts = t => { const l = []; for (let i = 0; i < t.length; i += 2) l.push([t[i], t[i + 1]]); return l; };
// The jaw swings from its joint in front of the ear, so the chin goes down and a little back
const swing = j => { const a = j * .0056, c = Math.cos(a), s = Math.sin(a); return (x, y) => { const X = x - 250, Y = y - 88; return [250 + X * c + Y * s, 88 - X * s + Y * c]; }; };
const path = (d, f) => d.replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g, (_, x, y) => f(+x, +y).map(n1).join(' '));
function side(p, at) {
  const J = swing(p.j), f = p.p, v = p.v, q = pts(p.t), n = q.length, tip = q[0];
  // The lips: rounding pushes both forward, f and w lift the lower one to the teeth
  const up = (x, y) => [x - f * 1.5 * (1 - (x - 38) / 45), y + (p.w < 20 ? 1 : 0)], gap = p.h < 1 ? 2.6 : 0;
  const lo = (x, y) => { const [X, Y] = J(x, y), k = 1 - (x - 38) / 45, close = p.j > 0 && p.h < 12 && f > 3 ? (p.j - p.h * .62) * .8 : 0; return [X - f * 1.4 * k + p.b * 17, Y - gap - p.b * 6 - Math.max(0, close)]; };
  const under = [[tip[0] + 1, tip[1] + 7], [tip[0] + 9, tip[1] + 17], [Math.max(112, tip[0] + 16), Math.max(tip[1] + 26, 186 + p.j * .5)]], floor = J(122, 204);
  const body = `M${tip.map(n1).join(' ')}${spline([...q, [206, 238]])}C190 236 160 ${n1(226 + p.j * .2)} ${floor.map(n1).join(' ')}${spline([floor, under[2], under[1], under[0], tip])}z`;
  const mix = (a, b) => a.map((x, i) => n1(x + (b[i] - x) * v)), seg = l => `M${l[0]} ${l[1]}` + Array.from({length: (l.length - 2) / 6}, (_, i) => 'C' + l.slice(2 + i * 6, 8 + i * 6).join(' ')).join('') + 'z';
  const vel = seg(mix([190, 84, 212, 82, 238, 88, 257, 106, 259, 114, 256, 124, 250, 134, 249, 144, 247, 154, 242, 155, 237, 154, 237, 145, 236, 136, 232, 120, 216, 105, 190, 101], [190, 84, 206, 86, 224, 98, 234, 120, 240, 134, 241, 150, 239, 164, 238, 172, 235, 180, 230, 180, 225, 178, 226, 168, 226, 158, 224, 136, 210, 110, 190, 101]));
  // Air: through the nose, or over the tongue and out between the lips
  const lipY = (up(46, 143)[1] + lo(46, 147)[1]) / 2, over = q.slice(1, 6).reverse().map(([x, y], i) => [x + (i < 1 ? 9 : 2), y - 7]), nose = 'M250 268C252 220 256 170 250 112C238 74 190 62 140 62C100 62 70 78 54 96L46 116';
  const air = Math.round(p.a) === 2 ? nose : Math.round(p.a) === 1 ? `M${n1((q[7][0] + 270) / 2)} 268${spline([[(q[7][0] + 270) / 2, 268], [(q[7][0] + 262) / 2, 226], [(q[6][0] + 262) / 2, q[6][1] - 6], ...over, [78, lipY + 1], [44 - f, lipY], [20 - f, lipY]])}` : '';
  const g = path('M66 134L50 142L48 166L66 172z', (x, y) => [x, y]);
  return `<svg viewBox="0 0 320 300" role="img" aria-label="Side view: tongue, lips and soft palate">
<path class="skin" d="M96 0C92 14 80 30 66 48L36 84C28 94 30 101 37 103L49 105C51 110 50 114 48 120L60 140 80 146 200 120 262 112 266 200 270 300H320V0z"/>
<path class="skin" d="${path('M96 178L74 150C62 152 54 156 53 163 54 170 60 172 59 178 55 184 50 192 52 203 55 217 70 224 90 224', J)}C120 ${n1(230 + p.j * .5)} 150 ${n1(236 + p.j * .3)} 164 252C170 268 170 284 168 300H222L212 226 130 190z"/>
<path class="cav" d="M50 138L82 140C90 124 106 103 136 91 156 84 210 88 262 104L266 200 271 300H226L212 238 ${path('122 206L92 190L82 160L50 156', J)}z"/>
<path class="cav" d="M49 107C62 88 88 78 116 78L196 80C224 82 246 90 262 112L266 150 262 60C244 34 196 22 150 24 116 26 90 44 74 66 62 80 48 90 37 103z"/>
<path class="shell" d="M112 46C140 34 190 36 222 52 214 62 196 54 176 53 150 52 130 58 112 46zM104 66C130 58 180 60 214 70 204 78 180 72 160 72 134 72 116 76 104 66z"/>
<path class="gumline" d="M60 120C66 112 84 82 118 80L192 82 192 102C172 92 154 88 138 92 112 100 100 118 94 130 90 136 84 138 80 140L68 140z"/><path class="bone" d="M70 124C80 106 98 90 122 86L186 88"/>
<path class="palate" d="${vel}"/>
<path class="tongue" d="${body}"/><path class="shine2" d="M${q[1].map((x, i) => n1(x + i * 10)).join(' ')}${spline(q.slice(1, 6).map(([x, y], i) => [x + i * -1.2, y + 10]))}"/>
<path class="lid" d="M${n1(q[7][0] + 6)} 240C${n1(q[7][0] + 12)} 226 ${n1(q[7][0] + 14)} 212 ${n1(q[7][0] + 22)} 203 ${n1(q[7][0] + 27)} 206 ${n1(q[7][0] + 24)} 226 ${n1(q[7][0] + 14)} 246z"/>
<path class="skin" d="M196 300C200 276 204 262 210 240L226 246C232 262 236 280 238 300z"/><path class="fold" d="M225 262l14 5M228 272l13 5"/>
<path class="gumline" d="${path('M76 168C84 162 92 166 96 174L104 196C98 204 88 202 82 196z', J)}"/><path class="jaw" d="${path('M84 178C92 176 96 186 100 196 102 208 92 216 82 212 72 206 74 184 84 178z', J)}"/>
<path class="tooth" d="M70 122C76 120 84 122 87 128L82 142C80 149 77 151 75 149 72 142 70 132 70 122z"/><path class="tooth" d="${path('M78 150C80 146 84 146 86 151L93 168C92 174 82 174 80 170z', J)}"/>
<path class="lip" d="${path('M54 116C44 118 37 126 37 134 38 141 45 145 54 144 60 143 65 140 66 136 64 128 60 120 54 116z', up)}"/>
<path class="lip" d="${path('M66 151C60 146 50 145 44 148 38 153 39 162 46 167 54 170 62 168 68 162z', lo)}"/>
<path class="restline" d="M${T.rest.slice(0, 2).join(' ')}${spline(pts(T.rest).slice(0, 7))}"/><path class="top" d="M${tip.map(n1).join(' ')}${spline(q.slice(0, 7))}"/>
${air ? `<path class="flow" d="${air}"/><path class="flowhead" d="${Math.round(p.a) === 2 ? 'M36 114l18 5-12 12z' : `M${n1(6 - f)} ${n1(lipY)}l15-7v14z`}"/>` : ''}${p.s > .5 ? '<path class="hum" d="M282 262q7 9 0 18M291 256q11 15 0 30M300 250q16 21 0 42"/>' : ''}
${at ? `<circle class="at" cx="${at[0]}" cy="${at[1]}" r="13"/>` : ''}</svg>`;
}
/* ---------- the front view: the lower half of a face, so the chin shows how far the mouth is open, 320 by 300 ---------- */
let uid = 0;
// A closed curve through left corner, top, right corner and bottom. q: how round the corners are
const oval = (w, up, down, q, cy, bow = 0, dip = 0) => { const k = .56, cu = up * q, cd = down * q, x = n => n1(160 + n), y = n => n1(cy + n), m = bow ? w * .2 : 0;
  return `M${x(-w)} ${y(dip)}C${x(-w * (1 - .16 * (1 - q)))} ${y(-cu)} ${x(-m - w * k * .75)} ${y(-up)} ${x(-m)} ${y(-up)}${bow ? `Q${x(0)} ${y(-up + bow * 1.9)} ${x(m)} ${y(-up)}` : ''}C${x(m + w * k * .75)} ${y(-up)} ${x(w * (1 - .16 * (1 - q)))} ${y(-cu)} ${x(w)} ${y(dip)}C${x(w * (1 - .1 * (1 - q)))} ${y(cd)} ${x(w * k)} ${y(down)} ${x(0)} ${y(down)}S${x(-w * (1 - .1 * (1 - q)))} ${y(cd)} ${x(-w)} ${y(dip)}z`; };
const TEETH = [[-7, 13.5], [7, 13.5], [-19.5, 11], [19.5, 11], [-30, 10], [30, 10], [-39.5, 9], [39.5, 9]];
const chin = y => `C64 118 72 170 92 ${n1(200 + y * .6)} 108 ${n1(224 + y * .9)} 130 ${n1(243 + y)} 160 ${n1(243 + y)}S212 ${n1(224 + y * .9)} 228 ${n1(200 + y * .6)}C248 170 256 118 260 60`;
function front(p) {
  const r = Math.min(1, p.p / 8), smile = Math.max(0, p.w - 37) / 7, w = p.w * 1.17, open = p.h > 1, D = p.j * 1.35, h = p.h * .5, down = open ? h + p.h * .82 - p.b * 5 : 0, id = ++uid, cy = 142, W = w + 8 - r, up = h + 12 + r * 3, lo = down + 15 + r - p.b * 4, q = Math.min(.57, .12 + r * .45 + p.h / 90), dip = -smile * 5 + (open ? down * .22 : 0);
  const high = p.t[1] < 140, mid = Math.min(p.t[5], p.t[7]), ty = high ? cy - 2 : cy + down - Math.max(Math.min(9, down * .4), Math.min(down * .75, (150 - mid) * .34)), show = p.b ? 12 : Math.min((h + down) * .5, 12 - r * 5), low = p.j < 4 && !p.b;
  return `<svg viewBox="45 64 230 215.6" role="img" aria-label="Front view: shape of the lips"><path class="hair" d="M40 0H280C290 80 292 170 280 236L236 226H84L40 236C28 170 30 80 40 0z"/>
<path class="neck" d="M120 210H200V262C216 276 250 284 270 300H50C70 284 104 276 120 262z"/><path class="neckshade" d="M120 ${n1(222 + D * .4)}C136 ${n1(262 + D)} 184 ${n1(262 + D)} 200 ${n1(222 + D * .4)}L200 ${n1(250 + D * .4)}C184 ${n1(274 + D * .7)} 136 ${n1(274 + D * .7)} 120 ${n1(250 + D * .4)}z"/>
<path class="skin" d="M60 0V60${chin(D)}V0z"/>
${p.j > 4 ? `<path class="restline" d="M108 ${n1(224.5)}C120 236 138 243 160 243S200 236 212 224.5"/>` : ''}
<path class="noseside" d="M150 0C148 30 142 52 138 66M170 0C172 30 178 52 182 66"/><path class="shade" d="M136 66C132 80 138 88 146 86 152 92 168 92 174 86 182 88 188 80 184 66 180 78 172 80 160 80S140 78 136 66z"/><path class="hole" d="M143 80q7-6 13 1-7 4-13-1zM164 81q6-7 13-1-6 5-13 1z"/><path class="crease" d="M136 64q-6 12 2 20M184 64q6 12-2 20M155 96l-2 ${n1(cy - up - 104)}M165 96l2 ${n1(cy - up - 104)}M146 ${n1(cy + lo + 11 + D * .1)}q14 6 28 0"/>${smile > .6 ? `<path class="noseside" d="M${n1(152 - W)} ${n1(cy - 20)}q-9 14-5 26M${n1(168 + W)} ${n1(cy - 20)}q9 14 5 26"/>` : ''}
<path class="lip" d="${oval(W, up, lo, q, cy, 3.4 - r, dip)}"/><path class="liptop" d="${oval(W, up, Math.max(1, down), q, cy, 3.4 - r, dip)}"/>
<ellipse class="shine" cx="160" cy="${n1(cy + (down + lo) / 2 + 1)}" rx="${n1(W * .34)}" ry="2.6"/>${r > .5 ? `<path class="pucker" d="M${[-.5, -.25, 0, .25, .5].map(x => `${n1(160 + W * x)} ${n1(cy + down + 4)}l${n1(x * 5)} 7M${n1(160 + W * x)} ${n1(cy - h - 3)}l${n1(x * 5)} -7`).join('M')}"/>` : ''}
${open ? `<clipPath id="mo${id}"><path d="${oval(w, h, Math.max(1, down), q * .95, cy, 0, dip)}"/></clipPath><g clip-path="url(#mo${id})"><path class="dark" d="M0 0H320V300H0z"/>
<ellipse class="tongue" cx="160" cy="${n1(ty + 22)}" rx="${n1(Math.max(12, w * .74))}" ry="22"/><path class="crease2" d="M160 ${n1(ty + 5)}v30"/>
${TEETH.map(([x, tw]) => `<rect class="tooth" x="${n1(160 + x - tw / 2 + .4)}" y="${n1(cy - h - 14)}" width="${tw - .8}" height="${n1(14 + show - Math.abs(x) * .07)}" rx="3.4"/>`).join('')}
${p.b || r > .5 && !low ? '' : TEETH.map(([x, tw]) => `<rect class="tooth" x="${n1(160 + x * .8 - tw * .4 + .4)}" y="${n1(low ? cy - h + show + 1.5 : cy + down - Math.min(5, down * .3) + Math.abs(x) * .05)}" width="${n1(tw * .8 - .8)}" height="26" rx="3"/>`).join('')}</g>` : `<path class="line" d="M${n1(160 - w)} ${n1(cy + dip)}C${n1(160 - w * .5)} ${cy - 3} ${n1(160 - w * .2)} ${cy} 160 ${cy + 1}S${n1(160 + w * .5)} ${cy - 3} ${n1(160 + w)} ${n1(cy + dip)}"/>`}</svg>`;
}
const lerp = (a, b, k) => { const o = {}; for (const f in b) o[f] = Array.isArray(b[f]) ? b[f].map((y, i) => a[f][i] + (y - a[f][i]) * k) : a[f] + (b[f] - a[f]) * k; return o; };
window.Mouth = {sounds, side, front, lerp, info: s => ({...S[s.key], ...(s.syllabic ? {tip: syl.tip + ' ' + S[s.key].tip} : {})}), all: S};
})();
