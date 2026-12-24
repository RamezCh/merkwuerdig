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
const spline = p => { let d = 'M' + p[0]; for (let i = 0; i < p.length - 1; i++) { const a = p[i-1] || p[i], b = p[i], c = p[i+1], e = p[i+2] || c; d += `C${b[0]+(c[0]-a[0])/6},${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6},${c[1]-(e[1]-b[1])/6} ${c}`; } return d; };
function side(p, at) {
  const t = p.t, pts = [[t[0],t[1]],[t[2],t[3]],[t[4],t[5]],[t[6],t[7]]], x = -p.p, j = p.j, gap = p.h * .9, ly = 106 + gap - p.b * 7, lx = x + p.b * 9, v = p.v, mix = (a, b) => a + (b - a) * v;
  return `<svg viewBox="0 0 250 224" role="img" aria-label="Side view: tongue, lips and soft palate"><g class="skin"><path d="M62 0Q52 38 28 64q-8 10 9 14 6 1 9 4l-1 10 16 12 18-12Q100 74 140 73l62 9V0z"/><path d="M212 62q-6 82-2 162h40V62z"/><path d="M52 ${112+j}q-9 10-5 20-8 6-2 22 6 20 32 30l24 24v16h112v-22L110 178 78 156 70 ${120+j}z"/></g>
<path class="nose" d="M74 58q52-28 136-6v22q-40-14-70-12-34 0-60 12-14-6-6-16z"/>
<path class="palate" d="M142 73q24-1 ${mix(44,34)} ${mix(9,16)}l${mix(22,10)} ${mix(3,18)}q${mix(0,2)} ${mix(8,16)}-${mix(8,6)} ${mix(8,18)}-3 ${mix(10,8)}-${mix(10,9)} ${mix(8,6)}-6-4-${mix(8,5)}-${mix(12,16)}Q${mix(166,160)} ${mix(87,86)} 140 83z"/>
<path class="tooth" d="M60 97h11l-3 17h-5z"/><path class="tooth" d="M61 ${136+j*.9-p.b*4}l2-17h6l3 18z"/>
<path class="tongue" d="${spline([[84,170],...pts,[190,166],[196,214]])}L112 204Z"/>
<ellipse class="lip" cx="${49+x}" cy="99" rx="${11+p.p*.35}" ry="7"/><ellipse class="lip" cx="${50+lx}" cy="${ly+7}" rx="${11+p.p*.35}" ry="7.5"/>
${at ? `<circle class="at" cx="${at[0]}" cy="${at[1]}" r="11"/>` : ''}</svg>`;
}
let uid = 0;
function front(p) {
  const {w, h, b} = p, rnd = p.p / 9, W = w + 15 - rnd * 1, up = 15 + rnd * 2, lo = 19 + rnd * 2, cy = 92, bow = 6 * (1 - rnd * .5), k = .45 + rnd * .13, top = cy - h, bot = cy + h - b * 4, tg = Math.max(0, p.t[3] - 88);
  const inner = `M${125-w} ${cy}C${125-w+w*(.62-k*.9)} ${top-h*rnd*.15} ${125-w*k} ${top} 125 ${top}S${125+w-w*(.62-k*.9)} ${top-h*rnd*.15} ${125+w} ${cy}C${125+w-w*(.62-k*.9)} ${bot+h*rnd*.15} ${125+w*k} ${bot} 125 ${bot}S${125-w+w*(.62-k*.9)} ${bot+h*rnd*.15} ${125-w} ${cy}z`;
  return `<svg viewBox="0 0 250 224" role="img" aria-label="Front view: shape of the lips"><path class="skin" d="M20 0h210q4 92-30 146-34 60-75 ${62+p.j*.5}-41-${2+p.j*.5}-75-62Q16 92 20 0z"/><path class="crease" d="M103 38q-8 12 4 14 6-4 18 2 12-6 18-2 12-2 4-14M118 60l-2 9M132 60l2 9M96 ${152+p.j*.6}q29 12 58 0"/>
<path class="lip" d="M${125-W} ${cy}Q${125-w*.62} ${top-up-2} ${125-9} ${top-up}Q125 ${top-up+bow} ${125+9} ${top-up}Q${125+w*.62} ${top-up-2} ${125+W} ${cy}Q${125+w*.66} ${bot+lo} 125 ${bot+lo}Q${125-w*.66} ${bot+lo} ${125-W} ${cy}z"/>
<clipPath id="mo${++uid}"><path d="${inner}"/></clipPath><g clip-path="url(#mo${uid})"><rect class="dark" width="250" height="224"/>
<ellipse class="tongue" cx="125" cy="${bot + 8 + tg*.18 - (p.t[1] < 105 ? 4 : 0)}" rx="${w*.72}" ry="${10 + h*.45}"/>
<path class="tooth" d="M${125-w} ${top-8}h${2*w}v${8+Math.min(h*.62,8)+b*6}q-${w} 5-${2*w} 0z"/>${p.j < 4 && !b ? `<path class="tooth" d="M${125-w} ${bot+8}h${2*w}v-${8+h*.5}q-${w}-4-${2*w} 0z"/>` : ''}<path class="gap" d="M125 ${top-8}v${14+Math.min(h*.62,8)}M108 ${top-8}v${14+Math.min(h*.6,7)}M142 ${top-8}v${14+Math.min(h*.6,7)}"/></g>
${h < 1 ? `<path class="line" d="M${125-w} ${cy}q${w*.5}-3 ${w} 0 ${w*.5}-3 ${w} 0"/>` : ''}</svg>`;
}
const lerp = (a, b, k) => { const o = {}; for (const f in b) o[f] = Array.isArray(b[f]) ? b[f].map((y, i) => a[f][i] + (y - a[f][i]) * k) : a[f] + (b[f] - a[f]) * k; return o; };
window.Mouth = {sounds, side, front, lerp, info: s => ({...S[s.key], ...(s.syllabic ? {tip: syl.tip + ' ' + S[s.key].tip} : {})}), all: S};
})();
