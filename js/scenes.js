// A tiny stage: pictures are listed as "sprite x y size turn motion", separated by ";".
(() => {
const K = '#26282d', SK = '#e0a47c', R = '#d8344a', G = '#1f7a4a', Y = '#f4b63f', B = '#3f7fd0', W = '#fff', BR = '#8a5636';
const body = (legs, c, arms) => `<path d="${legs}" stroke="#2f4a78" stroke-width="9" stroke-linecap="round" fill="none"/><rect x="-12" y="-42" width="24" height="34" rx="10" fill="${c}"/><path d="${arms}" stroke="${SK}" stroke-width="6" stroke-linecap="round" fill="none"/><circle cy="-56" r="13" fill="${SK}"/><path d="M-13-56q0-15 14-15 13 0 12 13-8 0-12-6-4 7-14 8z" fill="#3a241c"/><circle cx="4" cy="-55" r="1.6" fill="${K}"/>`;
const SP = {
  man: body('M-5-8V16M6-8V16', R, 'M-10-34L-17-14M10-34L17-14'), pal: body('M-5-8V16M6-8V16', G, 'M-10-34L-17-14M10-34L17-14'), up: body('M-5-8V16M6-8V16', R, 'M-10-34L-20-52M10-34L20-52'),
  run: body('M-3-8L-20 8M4-8L18 2 14 16', R, 'M-8-34L-22-26M8-34L20-22'), thief: body('M-3-8L-20 8M4-8L18 2 14 16', K, 'M-8-34L-22-26M8-34L20-22') + `<path d="M-8-60h22v7h-22z" fill="${K}"/>`,
  ears: `<circle cx="-27" r="13" fill="${SK}"/><circle cx="27" r="13" fill="${SK}"/><circle r="25" fill="${SK}"/><path d="M-25-3q0-28 26-26 25 0 24 24-18 0-26-10-8 11-24 12z" fill="#3a241c"/><circle cx="-8" cy="3" r="2.5"/><circle cx="8" cy="3" r="2.5"/><path d="M-7 13q7 6 14 0" stroke="${K}" stroke-width="2.5" fill="none"/>`,
  cat: `<path d="M-20 14v-16q0-12 14-12h16l12 4v24h-7V4H-13v10z" fill="${Y}"/><path d="M-20-2q-16-2-14-20" stroke="${Y}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M8-30l6 7h8l6-7v18q-2 8-10 8T8-12z" fill="${Y}"/><circle cx="15" cy="-15" r="1.8"/><circle cx="23" cy="-15" r="1.8"/>`,
  bug: `<ellipse rx="11" ry="8" fill="${K}"/><circle cx="12" r="5" fill="${K}"/><path d="M-6-7l-4-6M2-8l0-7M-6 7l-4 6M2 8v7" stroke="${K}" stroke-width="2.5"/><path d="M-10 0H8" stroke="${R}" stroke-width="2"/>`,
  house: `<path d="M-30-10h60v44h-60z" fill="#f3d9b5"/><path d="M-38-8L0-40 38-8z" fill="${R}"/><path d="M-8 8H8v26H-8z" fill="${BR}"/><path d="M14 2h11v11H14zM-25 2h11v11h-11z" fill="#a9d3ef"/>`,
  tree: `<path d="M-6 0H6l3 44H-9z" fill="${BR}"/><circle cy="-18" r="30" fill="${G}"/><circle cx="-22" cy="-2" r="18" fill="#2a9159"/><circle cx="22" cy="-2" r="18" fill="#2a9159"/>`,
  leaf: `<path d="M0-12q12 10 0 24-12-14 0-24z" fill="#e08a2e"/><path d="M0-8v24" stroke="${BR}" stroke-width="2"/>`,
  sun: `<g stroke="${Y}" stroke-width="5" stroke-linecap="round"><path d="M0-34v-9M0 34v9M-34 0h-9M34 0h9M-24-24l-6-6M24 24l6 6M-24 24l-6 6M24-24l6-6"/></g><circle r="25" fill="${Y}"/>`,
  sea: `<path d="M-170 0q17-10 34 0t34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0V70h-340z" fill="${B}"/>`, hill: `<path d="M-170 50V10Q-60-34 20 4T170-4v60z" fill="${G}"/>`,
  ship: `<path d="M-34 0h68l-12 24h-44z" fill="${R}"/><path d="M-3-44H3V0h-6z" fill="${BR}"/><path d="M5-42L32-6H5z" fill="${W}" stroke="#ccd"/><path d="M-5-34L-24-6h19z" fill="#e8eef5"/>`,
  rock: `<path d="M-32 18l8-28 18-14 20 6 18 36z" fill="#8a8f98"/><path d="M-24-10l18-14 6 20z" fill="#aeb3bb"/>`,
  sweater: `<path d="M-18-28q18 10 36 0l22 14-8 18-10-5v32h-44V-1l-10 5-8-18z" fill="${R}"/><path d="M-22 6h44M-22 16h44" stroke="${W}" stroke-width="4"/>`,
  clock: `<circle r="26" fill="${K}"/><circle r="21" fill="${W}"/><path class="hand" d="M0 0V-16" stroke="${R}" stroke-width="4" stroke-linecap="round"/><path d="M0 0l9 5" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`,
  card: `<rect x="-22" y="-30" width="44" height="60" rx="5" fill="#7a1f33"/><circle cy="-6" r="10" fill="none" stroke="${Y}" stroke-width="3"/><path d="M-11 14h22" stroke="${Y}" stroke-width="3"/>`,
  coupon: `<path d="M-38-20h76v12q-8 8 0 16v12h-76V8q8-8 0-16z" fill="${Y}"/><path d="M12-20v40" stroke="${W}" stroke-width="3" stroke-dasharray="5 4"/><path d="M-26 0h26" stroke="${K}" stroke-width="5"/>`,
  coin: `<circle r="15" fill="${Y}"/><circle r="10" fill="none" stroke="#b97f14" stroke-width="2.5"/><path d="M5-5q-9-4-9 5t9 5M-8-2h9M-8 2h9" stroke="#b97f14" stroke-width="2.2" fill="none"/>`,
  gear: `<g fill="#717783">${[0,45,90,135].map(a => `<rect x="-6" y="-30" width="12" height="60" rx="2" transform="rotate(${a})"/>`).join('')}<circle r="22"/></g><circle r="9" fill="${W}"/>`,
  bottle: `<path d="M-7-38H7v14l8 12v40q0 6-6 6H-9q-6 0-6-6v-40l8-12z" fill="#dfeaf2" stroke="#9fb3c2" stroke-width="2"/><path d="M-13 0h26v26q0 5-5 5H-8q-5 0-5-5z" fill="${W}"/><rect x="-9" y="-44" width="18" height="8" rx="2" fill="${B}"/>`,
  wine: `<path d="M-6-40H6v16l8 10v42h-28v-42l8-10z" fill="#2c5a3c"/><rect x="-14" y="-4" width="28" height="18" fill="#f3e6c8"/>`,
  puddle: `<ellipse rx="44" ry="9" fill="#e9eef3"/>`, glass: `<path d="M-20-32h40l-6 62h-28z" fill="#cfe3f0" opacity=".55" stroke="#8fa9bb" stroke-width="2"/>`, juice: `<path d="M-17-16h34l-5 44h-24z" fill="#f0883a"/>`,
  butter: `<path d="M-26-12l10-8h38l-8 8zM-26-12h40v22h-40zM14-12l8-8v22l-8 8z" fill="#ffd95a"/><path d="M14-12l8-8v22l-8 8z" fill="#e6b52e"/>`, pan: `<path d="M-48 0h96q-4 16-20 16h-56q-16 0-20-16zM46 1h46v8H44z" fill="${K}"/>`,
  fire: `<path d="M0-34q24 20 20 42-4 20-20 20t-20-20Q-20-4-8-12-4-24 0-34z" fill="#f0712c"/><path d="M0-8q12 10 9 22-3 12-9 12t-9-12Q-10 2 0-8z" fill="${Y}"/>`,
  brick: `<path d="M-26-30h52v60h-52z" fill="#c05a3e"/><path d="M-26-10h52M-26 10h52M0-30v20M-13-10v20M13-10v20M0 10v20" stroke="#f0d6c4" stroke-width="3"/>`,
  shard: `<path d="M-9 8L0-16 11 4z" fill="#a9cfe6" stroke="#7fa9c4"/>`, stick: `<rect x="-34" y="-6" width="68" height="12" rx="4" fill="${BR}"/>`,
  cal: `<rect x="-28" y="-26" width="56" height="56" rx="7" fill="${W}" stroke="#c3c8d0" stroke-width="2"/><path d="M-28-19q0-7 7-7h42q7 0 7 7v8h-56z" fill="${R}"/><path d="M-16-2h8M-3-2h8M10-2h8M-16 9h8M10 9h8M-16 20h8M-3 20h8" stroke="#b5bcc7" stroke-width="7"/>`, cross: `<path d="M-15-15l30 30M15-15l-30 30" stroke="${R}" stroke-width="8" stroke-linecap="round"/>`,
  bulb: `<path d="M-8 10q-10-8-10-18a18 18 0 0 1 36 0q0 10-10 18z" fill="#ffd95a"/><path d="M-7 14H7M-5 20H5" stroke="${K}" stroke-width="4"/><path d="M0-34v-7M24-22l6-4M-24-22l-6-4" stroke="${Y}" stroke-width="4" stroke-linecap="round"/>`,
  heart: `<path d="M0 20Q-30-2-22-16-12-28 0-12 12-28 22-16 30-2 0 20z" fill="${R}"/>`, star: `<path d="M0-20l6 13 14 2-10 10 3 15L0 13l-13 7 3-15-10-10 14-2z" fill="${Y}"/>`,
  bubble: `<path d="M-32-24h64q8 0 8 8V8q0 8-8 8h-44l-14 14V16h-6q-8 0-8-8v-24q0-8 8-8z" fill="${W}" stroke="#aab0ba" stroke-width="2"/><path d="M-24-10h48M-24 2h34" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`,
  dream: `<g fill="${W}" stroke="#aab0ba" stroke-width="2"><path d="M-30 6q-12-14 4-20 4-16 22-12 16-8 24 6 18 0 14 16-2 12-18 10H-20q-8 2-10 0z"/><circle cx="-30" cy="20" r="5"/><circle cx="-39" cy="30" r="3"/></g>`,
  paper: `<path d="M-22-28h44v56h-44z" fill="${W}" stroke="#b5bcc7" stroke-width="2"/><path d="M-14-16h28M-14-5h28M-14 6h18" stroke="#9aa2ae" stroke-width="3.5"/>`, book: `<path d="M0-18q-16-10-34-4v38q18-6 34 4 16-10 34-4v-38q-18-6-34 4z" fill="${W}" stroke="${BR}" stroke-width="4"/><path d="M0-18v38M-26-10q10-3 18 2M-26 0q10-3 18 2M26-10q-10-3-18 2M26 0q-10-3-18 2" stroke="${BR}" stroke-width="2.5" fill="none"/>`,
  box: `<path d="M-26-16h52v40h-52z" fill="${B}"/><path d="M-30-24h60v12h-60z" fill="#2f66ad"/><path d="M-5-24H5v48H-5z" fill="${Y}"/><path d="M0-24q-20-18-18-2 6 4 18 2 20-18 18-2-6 4-18 2z" fill="${Y}"/>`,
  atm: `<path d="M-30-40h60v72h-60z" fill="#717783"/><path d="M-20-30h40v20h-40z" fill="#a9d3ef"/><path d="M-18 8h36v6h-36z" fill="${K}"/>`, pill: `<g transform="rotate(-30)"><rect x="-22" y="-9" width="44" height="18" rx="9" fill="${W}" stroke="#c3c8d0"/><path d="M0-9h13a9 9 0 0 1 0 18H0z" fill="${R}"/></g>`,
  scale: `<rect x="-34" y="0" width="68" height="16" rx="6" fill="#717783"/><path d="M-13 0a13 13 0 0 1 26 0z" fill="${W}" stroke="#717783" stroke-width="3"/>`, mic: `<rect x="-10" y="-32" width="20" height="34" rx="10" fill="${K}"/><path d="M-17-10q0 20 17 20t17-20M0 10v16M-12 27h24" stroke="${K}" stroke-width="4" fill="none"/>`,
  bed: `<path d="M-60-20h8v40h-8zM52-2h8v22h-8z" fill="${BR}"/><path d="M-54 0H54v12H-54z" fill="${W}" stroke="#c3c8d0"/><rect x="-50" y="-11" width="28" height="12" rx="6" fill="#e6ebf2"/><path d="M-16-7h68v12h-68z" fill="${B}"/>`,
  sign: `<path d="M-3-20h6v54h-6z" fill="${BR}"/><path d="M-30-34h50l12 9-12 9h-50z" fill="${Y}"/>`, desk: `<path d="M-40-8h80v8h-80zM-34 0h6v30h-6zM28 0h6v30h-6z" fill="${BR}"/>`
};
window.scene = (list, label) => `<svg viewBox="0 0 320 190" role="img" aria-label="${label}"><rect y="166" width="320" height="24" class="floor"/>${(list || '').split(';').filter(s => s.trim()).map(s => {
  const [n, x, y, k = 1, r = 0, m = ''] = s.trim().split(' ');
  const inner = n.startsWith('t:') ? `<text text-anchor="middle" y="7">${n.slice(2).replace(/_/g, ' ')}</text>` : SP[n] || '';
  return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><g class="${m ? 'mv ' + m : ''}">${inner}</g></g>`;
}).join('')}</svg>`;
window.SPRITES = SP;
})();
