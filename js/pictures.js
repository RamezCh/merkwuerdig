// Pictures for phrases, idioms and lab words, built from the same pieces as the word lab.
(() => {
const K = '#26282d', SK = '#e0a47c', HAIR = '#3a241c', R = '#d8344a', G = '#1f7a4a', Y = '#f4b63f';
const who = (c, arms, extra = '') => `<path d="M-5-8V16M6-8V16" stroke="#2f4a78" stroke-width="9" stroke-linecap="round"/><rect x="-12" y="-42" width="24" height="34" rx="10" fill="${c}"/><path d="${arms}" stroke="${SK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cy="-56" r="13" fill="${SK}"/><path d="M-13-56q0-15 14-15 13 0 12 13-8 0-12-6-4 7-14 8z" fill="${HAIR}"/><circle cx="4" cy="-55" r="1.6" fill="${K}"/>${extra}`;
Object.assign(SPRITES, {
  shrug: who(R, 'M-10-34L-22-26-30-38M10-34L22-26 30-38'), point: who(R, 'M-10-34L-17-14M10-34L32-38'), plead: who(R, 'M-10-34L-2-20 14-34M10-34L16-24 14-34'), hug: who(R, 'M-10-34L-14-20 8-18M10-34L20-22 8-14'),
  chase: `<path d="M-3-8L-20 8M4-8L18 2 14 16" stroke="#2f4a78" stroke-width="9" stroke-linecap="round" fill="none"/><rect x="-12" y="-42" width="24" height="34" rx="10" fill="${G}"/><path d="M-8-34L-20-24M8-34L30-40" stroke="${SK}" stroke-width="6" stroke-linecap="round"/><circle cy="-56" r="13" fill="${SK}"/><path d="M-13-56q0-15 14-15 13 0 12 13-8 0-12-6-4 7-14 8z" fill="${HAIR}"/><circle cx="4" cy="-55" r="1.6"/>`,
  sheet: `<path d="M-24-32h48v64h-48z" fill="#fff" stroke="#b5bcc7" stroke-width="2"/><path d="M-16-22h32M-16-13h22" stroke="#c3c8d0" stroke-width="3.5"/>`, check: `<path d="M-16 0l12 13 22-28" stroke="${G}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  trophy: `<path d="M-18-30h36v14q0 20-18 22-18-2-18-22z" fill="${Y}"/><path d="M-18-24h-10q0 18 13 20M18-24h10q0 18-13 20" stroke="${Y}" stroke-width="5" fill="none"/><path d="M-4 4h8v14h-8zM-15 18h30v9h-30z" fill="#b97f14"/>`,
  rocket: `<path d="M0-52q20 18 18 52h-36q-2-34 18-52z" fill="#fff" stroke="#c3c8d0" stroke-width="2"/><path d="M0-52q9 8 13 20h-26q4-12 13-20z" fill="${R}"/><circle cy="-16" r="7" fill="#3f7fd0"/><path d="M-18-14l-13 20 13-4zM18-14l13 20-13-4z" fill="${R}"/><path d="M-10 2h20L0 36z" fill="${Y}"/>`, puff: `<g fill="#fff"><circle r="18"/><circle cx="22" cy="5" r="14"/><circle cx="-22" cy="5" r="14"/></g>`,
  heartl: `<path d="M0 20Q-30-2-22-16-12-28 0-12L-6-2 4 6z" fill="${R}"/>`, heartr: `<path d="M0 20Q30-2 22-16 12-28 0-12L-6-2 4 6z" fill="${R}"/>`, drop: `<path d="M0-10q9 12 0 17-9-5 0-17z" fill="#6db3e8"/>`,
  duck: `<path d="M-24 0q4 18 24 18 24 0 24-22l-14 4q-2-8 0-14 2-14-10-14t-12 12q0 10-6 14-4 4-6 2z" fill="${Y}"/><path d="M-12-18l-11 4 11 4z" fill="#e8762c"/><circle cx="-5" cy="-19" r="2" fill="${K}"/>`,
  candle: `<path d="M-10-14h20v44h-20z" fill="#f7ead0"/><path d="M0-14v-6" stroke="${K}" stroke-width="2.5"/><path d="M0-46q12 16 0 26-12-10 0-26z" fill="${Y}"/><path d="M-22 30h44v6h-44z" fill="#b97f14"/>`, dot: `<circle r="3" fill="#fff"/>`,
  blush: `<circle r="34" fill="${SK}"/><path d="M-34-4q0-38 36-36 34 0 32 34-24 0-34-14-10 14-34 16z" fill="${HAIR}"/><circle cx="-20" cy="12" r="9" fill="${R}" opacity=".55"/><circle cx="20" cy="12" r="9" fill="${R}" opacity=".55"/><path d="M-17 1q5-5 10 0M7 1q5-5 10 0M-7 20q4-5 7 0t7 0" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-46 40l18-20M46 40L30 24" stroke="${SK}" stroke-width="13" stroke-linecap="round"/>`,
  door: `<path d="M-28-46h56v78h-56z" fill="#ffe9a8"/><path d="M-28-46l-24 10v86l24-18z" fill="#8a5636"/><circle cx="-46" cy="8" r="3" fill="${Y}"/><path d="M-28-46h56v78h-56z" fill="none" stroke="#8a5636" stroke-width="5"/>`, arrow: `<path d="M-24 0h36M2-14l16 14L2 14" stroke="${G}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  train: `<path d="M-60-34h104q22 6 24 34v14H-60z" fill="${R}"/><path d="M-50-24h22v16h-22zM-20-24h22v16H-20zM10-24h22v16H10zM40-24h8q8 4 10 16H40z" fill="#cfe3f0"/><path d="M-60 2H68" stroke="#fff" stroke-width="4"/><circle cx="-40" cy="16" r="8" fill="${K}"/><circle cx="-8" cy="16" r="8" fill="${K}"/><circle cx="40" cy="16" r="8" fill="${K}"/>`,
  necklace: `<path d="M-26-26q0 44 26 48 26-4 26-48" fill="none" stroke="${Y}" stroke-width="5" stroke-dasharray="1 7" stroke-linecap="round"/><path d="M0 16l10 11L0 40-10 27z" fill="#3f7fd0"/>`, dome: `<path d="M-44 44v-48a44 44 0 0 1 88 0v48z" fill="#fff" opacity=".45" stroke="#9fb3c2" stroke-width="3"/><path d="M-52 44H52v12H-52z" fill="#8a5636"/>`,
  lines: `<path d="M0-12h26M-8 0h34M0 12h26" stroke="#aab0ba" stroke-width="5" stroke-linecap="round"/>`
});
const draw = (bg, floor, list, label, dy = 0) => scene(list, label).replace('viewBox="0 0 320 190"', 'viewBox="0 0 320 250" preserveAspectRatio="xMidYMid slice"').replace(/<rect y="166"[^>]*>/, `<rect width="320" height="250" fill="${bg}"/><rect y="${dy ? 214 : 200}" width="320" height="50" fill="${floor}"/><g transform="translate(0 ${dy})">`).replace('</svg>', '</g></svg>');
const P = {
'Wenn es hart auf hart kommt': ['#e7e9ee', '#c5cad4', 'rock 88 168 1.9;rock 232 168 1.9;star 160 96 1.7;star 128 58 .7;star 196 54 .8', 'Two rocks crash into each other'],
'mit Ach und Krach': ['#fff0cf', '#ecd294', 'up 105 176 1.7;drop 78 62 1.2;drop 134 56 1.2;sheet 222 118 2.1;t:4,0 222 140 1.9', 'Someone sweating with joy beside an exam graded 4,0, the lowest pass'],
'Was denn sonst?': ['#dfeaf8', '#b9cde6', 'shrug 120 176 1.8;trophy 232 140 2', 'A shrug beside a trophy, as if winning were obvious'],
'Was du heute kannst besorgen, das verschiebe nicht auf morgen': ['#e2f3e8', '#b4d9c2', 't:heute 98 58 1.2;cal 98 126 1.8;check 100 136 1.7;t:morgen 232 72 1;cal 232 126 1.2;cross 232 132 1', 'Today is ticked, tomorrow is crossed out'],
'Man sagte mir, dass …': ['#efe8fa', '#cfc0ea', 'pal 78 176 1.6;bubble 160 40 1.3;point 246 176 1.6', 'One person passes something on to another'],
'Schon gut.': ['#fdeedd', '#eccfa8', 'puddle 160 202 1.4;glass 158 184 1.1 82;shrug 72 176 1.5;up 250 176 1.5;heart 250 40 .7', 'A spilled glass, and nobody minds'],
'Eben!': ['#e2f3e8', '#b4d9c2', 'pal 84 176 1.6;point 206 176 1.6;check 145 44 1.6;t:! 252 72 2.6', 'Someone points and agrees completely'],
'Schieß los!': ['#dfeaf8', '#b9cde6', 'puff 160 196 1.5;puff 112 204 1;puff 210 204 1;rocket 160 124 2.1', 'A rocket takes off'],
'Hör auf, mir nachzulaufen!': ['#fde6e8', '#f0bcc3', 'chase 88 176 1.6;lines 32 130 1;run 222 176 1.6;t:! 222 32 2', 'One person runs away from another'],
'Wende dich ruhig wieder an mich.': ['#fff0cf', '#ecd294', 'man 84 176 1.6;t:? 84 32 2.2;up 236 170 1.6;desk 236 186 1.5', 'Someone with a question is welcomed at a desk'],
'Ich löse unsere Beziehung auf.': ['#e7e9ee', '#c5cad4', 'heartl 140 60 1.7 -10;heartr 180 60 1.7 10;man 66 176 1.5;pal 256 176 1.5', 'Two people and a broken heart'],
'sich ins Zeug legen': ['#fdeedd', '#eccfa8', 'rock 222 164 2.1;chase 122 176 1.7;drop 86 66 1.3;drop 104 44 1;lines 50 130 1', 'Someone pushes a huge rock with all their strength'],
'Ich kümmere mich um den Rest.': ['#dfeaf8', '#b9cde6', 'paper 66 172 1.1;paper 72 158 1.1 6;paper 62 144 1.1 -5;up 136 176 1.7;house 250 156 1.5', 'One person takes the pile of work so the other can go home'],
'Ich zähle auf dich.': ['#efe8fa', '#cfc0ea', 'point 100 176 1.7;pal 232 176 1.7;t:1_2_3 166 32 1.8', 'Counting on someone, quite literally'],
'etwas auf die Reihe kriegen': ['#d9eef8', '#8cc3e0', 'duck 62 184 1.2;duck 128 184 1.2;duck 194 184 1.2;duck 262 184 1.2;check 160 84 2', 'Ducks in a tidy row'],
'nicht den Hauch einer Chance haben': ['#e7e9ee', '#c5cad4', 'man 66 186 .9;pal 212 168 2.7', 'A tiny person faces a giant'],
'Jemand ist von uns gegangen.': ['#23304a', '#18223a', 'dot 60 50 1;dot 104 92 .7;dot 250 60 1;dot 214 34 .7;dot 276 118 .8;dot 40 126 .7;candle 160 142 1.8', 'A candle burns under a night sky'],
'Irgendwie macht mich das verlegen.': ['#fde6e8', '#f0bcc3', 'blush 160 128 2', 'A blushing face with hands on the cheeks'],
'Nur zu!': ['#e2f3e8', '#b4d9c2', 'door 250 138 1.7;arrow 122 126 1.2;man 58 176 1.5', 'An open door and an arrow inviting you in'],
'Das lässt sich nicht ändern.': ['#dfeaf8', '#b9cde6', 'train 228 172 1.4;lines 104 150 1;shrug 60 176 1.5', 'The train leaves and someone shrugs'],
'Ich gebe meins nicht her.': ['#fff0cf', '#ecd294', 'box 140 160 1.5;hug 120 176 1.8;chase 246 176 1.5;t:! 118 24 1.8', 'Someone clings to their present'],
'Ich war von Anfang an nicht auf deins aus.': ['#fdeedd', '#eccfa8', 'pal 72 176 1.6;box 128 172 1.2;shrug 238 176 1.6;cross 186 78 1.6', 'Someone waves off another person’s present'],
'etwas in Ehren halten': ['#efe8fa', '#cfc0ea', 'necklace 160 110 1.4;dome 160 126 1.8', 'A necklace kept under a glass dome'],
'Ich hätte da eine Bitte.': ['#e2f3e8', '#b4d9c2', 'plead 104 176 1.8;pal 236 176 1.8;t:? 170 66 2.4', 'Someone asks politely with folded hands']
};
for (const k in P) ART['phrase:' + k] = draw(...P[k]);
// Idioms: [what the words say, what it means]
const I = {
'auf ex trinken': [['#fff0cf', '#ecd294', 'man 90 176 1.6;glass 214 130 2;t:ex! 90 40 1.3', 'An empty glass'], ['#fff0cf', '#ecd294', 'glass 90 130 1.6;juice 90 130 1.6;arrow 160 126 1;glass 232 130 1.6', 'A full glass, then an empty one, in one go']],
'Wasser predigen und Wein trinken': [['#dfeaf8', '#b9cde6', 'pal 84 176 1.6;bubble 158 42 1.3;drop 158 38 1.8;wine 246 164 1.7', 'Someone talks about water with wine beside them'], ['#e7e9ee', '#c5cad4', 'point 84 176 1.6;man 158 176 1.2;cross 158 56 1;thief 252 176 1.5;check 252 42 1.1', 'One rule for others, another for yourself']],
'auf die Beine fallen': [['#dfeaf8', '#b9cde6', 'lines 160 70 1.2 90;cat 160 184 2', 'A cat lands on its feet'], ['#e2f3e8', '#b4d9c2', 'rock 78 180 1.3;up 200 176 1.8;star 250 66 1', 'Someone comes out of trouble well']]
};
for (const k in I) I[k].forEach((x, i) => ART['idiom:' + k + ':' + i] = draw(...x));
const LABPIC = {};
for (const t of ['verbs', 'stems']) for (const r in LAB[t]) for (const p in LAB[t][r]) {
  const x = LAB[t][r][p], base = p === 'base', w = base ? r : x[0].replace(/^\(nicht\) | können$|^sich (Mut )?| auf$| für$/g, ''); if (w === 'les' || w === 'Sonn') continue;
  LABPIC[w] = 'lab:' + w; ART['lab:' + w] = draw('#e9f1fa', '#c9d8ea', base ? x[1] : x[4], (base ? x[0] : x[1]).replace(/"/g, ''), 48);
}
window.defaultArt = c => c.pos === 'phrase' ? (ART['phrase:' + c.word] ? 'phrase:' + c.word : (PHRASES.find(p => p.word === c.word && p.pic) || {pic: {}}).pic.art) : LABPIC[c.word];
window.idiomArt = (text, i) => ART['idiom:' + text + ':' + i] ? {art: 'idiom:' + text + ':' + i} : null;
})();
