// Measures a short recording in the browser. Nothing leaves the device.
// Vowels: linear prediction finds the resonances F1 (how open the mouth is) and F2 (how far forward the tongue is).
// Hissing sounds: where the energy sits in the spectrum. For both: whether the voice was on.
(() => {
// Averages for Standard German, women then men, F1/F2 in Hz: Pätzold & Simpson 1997
const REF = {'iː': [329,2316,290,1986], 'ɪ': [391,2136,343,1803], 'yː': [342,1667,310,1505], 'ʏ': [406,1612,374,1431], 'eː': [431,2241,372,1879], 'ɛ': [592,1944,498,1639], 'øː': [434,1646,375,1458], 'œ': [509,1767,437,1504],
  'aː': [779,1347,639,1225], 'a': [751,1460,608,1309], 'oː': [438,953,380,907], 'ɔ': [573,1174,506,1060], 'uː': [350,1048,309,961], 'ʊ': [450,1184,382,1058], 'ɐ': [590,1608,503,1372], 'ə': [420,1746,370,1521]};
// The single-sound recordings in the app, measured with this same code (one man, F1/F2 in Hz). Copying them counts as right too.
const REC = {'iː': [244,2534], 'ɪ': [363,2086], 'eː': [324,2495], 'ɛ': [567,1921], 'aː': [666,1127], 'a': [666,1127], 'yː': [233,2009], 'ʏ': [366,1584], 'øː': [314,1486], 'œ': [558,1465], 'uː': [288,696], 'ʊ': [412,993], 'oː': [360,555], 'ɔ': [585,839]};
const L = Math.log, med = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };
// Linear resampling after a simple low-pass is enough for the vowel range
function resample(x, sr, to) {
  if (sr <= to) return x; const r = sr / to, n = Math.floor(x.length / r), w = Math.ceil(r * 8), y = new Float32Array(n), fc = .46 / r;
  for (let i = 0; i < n; i++) { const c = i * r, a = Math.max(0, Math.ceil(c - w)), b = Math.min(x.length - 1, Math.floor(c + w)); let s = 0, g = 0; for (let j = a; j <= b; j++) { const t = j - c, h = (Math.abs(t) < 1e-9 ? 2 * fc : Math.sin(2 * Math.PI * fc * t) / (Math.PI * t)) * (.5 + .5 * Math.cos(Math.PI * t / w)); s += x[j] * h; g += h; } y[i] = s / (g || 1); }
  return y;
}
function lpc(f, p) {
  const r = new Float64Array(p + 1), n = f.length; for (let k = 0; k <= p; k++) { let s = 0; for (let i = k; i < n; i++) s += f[i] * f[i - k]; r[k] = s; } if (!r[0]) return null; r[0] *= 1.00001;
  let a = new Float64Array(p + 1), e = r[0]; a[0] = 1;
  for (let i = 1; i <= p; i++) { let k = r[i]; for (let j = 1; j < i; j++) k += a[j] * r[i - j]; k = -k / e; const b = Float64Array.from(a); for (let j = 1; j < i; j++) b[j] = a[j] + k * a[i - j]; b[i] = k; a = b; e *= 1 - k * k; if (e <= 0) return null; }
  return a;
}
// All roots of the prediction polynomial (Durand-Kerner)
function roots(a) {
  const n = a.length - 1, re = [], im = []; for (let i = 0; i < n; i++) { const t = 2 * Math.PI * i / n + .4; re.push(.9 * Math.cos(t)); im.push(.9 * Math.sin(t)); }
  for (let it = 0; it < 90; it++) { let d = 0; for (let i = 0; i < n; i++) { let pr = 1, pi = 0; for (let k = 1; k <= n; k++) { const t = pr * re[i] - pi * im[i] + a[k]; pi = pr * im[i] + pi * re[i]; pr = t; } let qr = 1, qi = 0; for (let j = 0; j < n; j++) if (j !== i) { const x = re[i] - re[j], y = im[i] - im[j], t = qr * x - qi * y; qi = qr * y + qi * x; qr = t; } const m = qr * qr + qi * qi || 1e-30, x = (pr * qr + pi * qi) / m, y = (pi * qr - pr * qi) / m; re[i] -= x; im[i] -= y; d += Math.abs(x) + Math.abs(y); } if (d < 1e-9) break; }
  return re.map((x, i) => [x, im[i]]);
}
const formants = (f, sr, p) => { const a = lpc(f, p); if (!a) return []; return roots(a).filter(z => z[1] > 1e-4).map(([x, y]) => [Math.atan2(y, x) * sr / 2 / Math.PI, -Math.log(Math.hypot(x, y)) * sr / Math.PI]).filter(z => z[0] > 170 && z[0] < sr / 2 - 250 && z[1] < 480).sort((a, b) => a[0] - b[0]); };
// Pitch of a frame, 0 when there is no voice
function pitch(f, sr) {
  const lo = Math.floor(sr / 420), hi = Math.min(Math.floor(sr / 65), f.length - Math.min(40, f.length >> 1)); let best = 0, at = 0; const r = k => { let s = 0, a = 0, b = 0; for (let i = k; i < f.length; i++) { s += f[i] * f[i - k]; a += f[i] * f[i]; b += f[i - k] * f[i - k]; } return s / Math.sqrt(a * b || 1e-20); };
  const v = []; for (let k = lo; k <= hi; k++) v[k] = r(k); for (let k = lo + 1; k < hi; k++) if (v[k] > v[k - 1] && v[k] >= v[k + 1] && v[k] > best + .03) { best = v[k]; at = k; } return best > .55 ? sr / at : 0;
}
function fft(re, im) { const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } } for (let l = 2; l <= n; l <<= 1) { const w = -2 * Math.PI / l; for (let i = 0; i < n; i += l) for (let k = 0; k < l / 2; k++) { const c = Math.cos(w * k), s = Math.sin(w * k), a = i + k, b = a + l / 2, x = re[b] * c - im[b] * s, y = re[b] * s + im[b] * c; re[b] = re[a] - x; im[b] = im[a] - y; re[a] += x; im[a] += y; } } }
// The loud, steady part of a recording: [from, to] in samples
function core(x, sr) {
  const h = Math.floor(sr * .01), e = []; for (let i = 0; i + 2 * h <= x.length; i += h) { let s = 0; for (let j = i; j < i + 2 * h; j++) s += x[j] * x[j]; e.push(Math.sqrt(s / 2 / h)); }
  const top = Math.max(0, ...e); if (top < .004) return null; const srt = [...e].sort((a, b) => a - b), floor = srt[Math.floor(srt.length * .1)], lim = Math.max(top * .28, Math.min(floor * 2.5, top * .6)); let best = [0, 0], from = -1, gap = 0;
  for (let i = 0; i <= e.length; i++) { if (i < e.length && e[i] >= lim) { if (from < 0) from = i; gap = 0; } else if (from >= 0 && (++gap > 4 || i === e.length)) { const to = i - gap + 1; if (to - from > best[1] - best[0]) best = [from, to]; from = -1; gap = 0; } }
  return best[1] - best[0] < 5 ? null : [best[0] * h, best[1] * h, (best[1] - best[0]) * .01, top];
}
// The hissing part of a recording: people (and the reference recordings) often add a vowel, as in "scha" or "ascha".
// Sounds without voice: the longest stretch with air but no pitch. Sounds with voice: the stretch with the most high energy.
function hissPart(x, sr, voiced) {
  const h = Math.floor(sr * .01), w = Math.floor(sr * .034), E = [], P = [], H = [], y = resample(x, sr, 8000), k = Math.min(sr, 8000) / sr;
  for (let i = 0; i + w <= x.length; i += h) { let s = 0, d = 0; for (let j = i + 1; j < i + w; j++) { s += x[j] * x[j]; const q = x[j] - x[j - 1]; d += q * q; } E.push(Math.sqrt(s / w)); H.push(d / (s || 1e-12)); P.push(pitch(y.subarray(Math.floor(i * k), Math.floor((i + w) * k)), Math.min(sr, 8000))); }
  if (!E.length) return null; const top = Math.max(...E); if (top < .004) return null; const srt = [...E].sort((a, b) => a - b), floor = srt[Math.floor(srt.length * .08)], lim = Math.max(top * .025, floor * 2.2); let ok;
  if (voiced) { const l = H.filter((v, i) => E[i] > lim).sort((a, b) => a - b); if (l.length < 8) return null; const hi = l[Math.floor(l.length * .92)], lo = l[Math.floor(l.length * .06)]; if (hi < lo * 2.2) return null; ok = i => E[i] > lim && H[i] > Math.sqrt(hi * lo); }
  else ok = i => E[i] > lim && !P[i];
  let best = [0, 0], from = -1, gap = 0; for (let i = 0; i <= E.length; i++) { if (i < E.length && ok(i)) { if (from < 0) from = i; gap = 0; } else if (from >= 0 && (++gap > 2 || i === E.length)) { const to = i - gap + 1; if (to - from > best[1] - best[0]) best = [from, to]; from = -1; gap = 0; } }
  const n = best[1] - best[0]; if (n < 5) return null; let e = 0; for (let i = best[0]; i < best[1]; i++) e = Math.max(e, E[i]); return [best[0] * h, Math.min(x.length, best[1] * h + (n < 12 ? Math.floor(w * .5) : 0)), n * .01, e];
}
const BANDS = 40, F0 = 300, F1 = 10000, bandAt = i => F0 * Math.pow(F1 / F0, (i + .5) / BANDS);
// want: nothing for a vowel, 'air' for a hiss without voice, 'hum' for a hiss with voice
function analyse(x, sr, want) {
  const c = want && hissPart(x, sr, want === 'hum') || core(x, sr); if (!c) return null; const cut = (c[1] - c[0]) * .18, a = Math.floor(c[0] + cut), b = Math.max(a + Math.floor(sr * .04), Math.floor(c[1] - cut)), out = {len: c[2], level: c[3]};
  const y = resample(x.slice(a, b), sr, 11025), rate = sr <= 11025 ? sr : 11025, n = Math.floor(rate * .032), f0 = []; let frames = 0;
  for (let i = 0; i + n <= y.length; i += Math.floor(rate * .016)) { frames++; const p = pitch(y.subarray(i, i + n), rate); if (p) f0.push(p); }
  out.voiced = frames ? f0.length / frames : 0; out.f0 = med(f0);
  // A humming hiss: the noise hides the pitch, so look for it below 500 Hz only, and only if there is real energy there
  if (want === 'hum') { const lw = resample(x.slice(a, b), sr, 1000), k = 90, rms = v => Math.sqrt(v.reduce((t, q) => t + q * q, 0) / v.length), low = rms(lw), all = rms(y); let on = 0, t = 0;
    for (let i = 0; i + k <= lw.length; i += 15) { let best = 0; for (let g = 3; g <= 14; g++) { let s = 0, e = 0, f = 0; for (let j = i + 14; j < i + k; j++) { s += lw[j] * lw[j - g]; e += lw[j] * lw[j]; f += lw[j - g] * lw[j - g]; } best = Math.max(best, s / Math.sqrt(e * f || 1e-20)); } t++; if (best > .82) on++; } if (t) out.voiced = low > all * .2 ? on / t : 0; }
  // Vowel resonances: high voices need a wider range, so the ceiling follows the pitch
  const hi = out.f0 > 165, sr2 = Math.min(rate, hi ? 11025 : 10000), z = resample(x.slice(a, b), sr, sr2), m = Math.floor(sr2 * .03), A = [], B = [], C = [];
  for (let i = 0; i + m <= z.length; i += Math.floor(sr2 * .01)) { const f = new Float64Array(m); for (let j = 0; j < m; j++) f[j] = (z[i + j] - (i + j ? .97 * z[i + j - 1] : 0)) * (.54 - .46 * Math.cos(2 * Math.PI * j / (m - 1))); const r = formants(f, sr2, hi ? 10 : 11), q = formants(f, sr2, hi ? 8 : 9); if (r.length > 1) { A.push(r[0][0]); B.push(r[1][0]); } if (q.length > 1) C.push(q[1][0]); }
  // sure: the resonance stays in one place, and a coarser measurement finds it in the same place
  if (A.length > 2) { out.F1 = med(A); out.F2 = med(B); const at = f => Math.abs(L(f / out.F2)) < .16; out.sure = B.filter(at).length > B.length * .6 && C.length > 2 && Math.abs(L(med(C) / out.F2)) < .2; }
  // Average spectrum in 40 bands on a musical scale, loudest band = 0 dB
  const N = 1024, S = new Float64Array(BANDS); for (let i = a; i + N <= b; i += N / 2) { const re = new Float64Array(N), im = new Float64Array(N); for (let j = 0; j < N; j++) re[j] = x[i + j] * (.5 - .5 * Math.cos(2 * Math.PI * j / N)); fft(re, im); for (let k = 0; k < BANDS; k++) { const lo = bandAt(k - .5), up = bandAt(k + .5), k0 = Math.max(1, Math.round(lo * N / sr)), k1 = Math.min(N / 2 - 1, Math.max(k0, Math.round(up * N / sr))); let s = 0; for (let q = k0; q <= k1; q++) s += re[q] * re[q] + im[q] * im[q]; S[k] += s / (k1 - k0 + 1); } }
  const top = Math.max(...S) || 1; out.spec = [...S].map(v => Math.max(-40, 10 * Math.log10(v / top + 1e-9))); let cs = 0, cg = 0; for (let k = 0; k < BANDS; k++) { const f = bandAt(k), v = S[k] / top * f; if (f > 900) { cs += v * Math.log(f); cg += v; } } out.bright = cg ? Math.exp(cs / cg) : 0;
  return out;
}
/* ---------- your own vowel space ---------- */
const table = high => { const o = {}; for (const k in REF) o[k] = high ? [REF[k][0], REF[k][1]] : [REF[k][2], REF[k][3]]; return o; };
const inv = m => { const [a, b, c, d, e, f, g, h, i] = m, D = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g); return Math.abs(D) < 1e-9 ? null : [e * i - f * h, c * h - b * i, b * f - c * e, f * g - d * i, a * i - c * g, c * d - a * f, d * h - e * g, b * g - a * h, a * e - b * d].map(x => x / D); };
// Three vowels you said (iː, aː, uː) stretch the published averages until their corners sit on yours
function space(cal) {
  if (!cal || !cal['iː'] || !cal['aː'] || !cal['uː']) return null; const t = table((cal.f0 || 0) > 165), K = ['iː', 'aː', 'uː'], P = inv(K.flatMap(k => [L(t[k][0]), L(t[k][1]), 1])); if (!P) return null;
  const co = d => { const v = K.map(k => L(cal[k][d])); return [0, 1, 2].map(r => P[r * 3] * v[0] + P[r * 3 + 1] * v[1] + P[r * 3 + 2] * v[2]); }, x = co(0), y = co(1), o = {};
  for (const k in t) { const p = [L(t[k][0]), L(t[k][1]), 1]; o[k] = [x, y].map(c => Math.exp(c[0] * p[0] + c[1] * p[1] + c[2])); } return o;
}
// The same for the recordings: their corners go onto yours, or onto an average voice of your pitch
function recSpace(cal, high) {
  if (!cal) { const o = {}; for (const k in REC) o[k] = high ? REC[k].map((v, i) => v * [1.12, 1.17][i]) : REC[k]; return o; }
  const K = ['iː', 'aː', 'uː'], P = inv(K.flatMap(k => [L(REC[k][0]), L(REC[k][1]), 1])), co = d => { const v = K.map(k => L(cal[k][d])); return [0, 1, 2].map(r => P[r * 3] * v[0] + P[r * 3 + 1] * v[1] + P[r * 3 + 2] * v[2]); }, c = [co(0), co(1)], o = {};
  for (const k in REC) o[k] = c.map(q => Math.exp(q[0] * L(REC[k][0]) + q[1] * L(REC[k][1]) + q[2])); return o;
}
const okCal = c => c['iː'][1] > c['uː'][1] * 1.35 && c['aː'][0] > c['iː'][0] * 1.3 && c['aː'][0] > c['uː'][0] * 1.2;
const dist = (a, b) => Math.hypot(L(a[0] / b[0]) * 1.15, L(a[1] / b[1]) * 1.25);
// How a vowel compares with its target. near: the German vowels closest to what was said.
function vowel(m, key, cal) {
  const own = space(cal), avg = own || table(m.f0 > 165), rec = recSpace(own && cal, m.f0 > 165), me = [m.F1, m.F2];
  // Right is an area, not a point. The published averages always count too: a setup vowel said with an accent would otherwise move the target away
  const pub = [m.f0 > 145, m.f0 > 200].map(h => table(h)), away = k => [avg, rec, ...(k === key ? pub : [])].filter(t => t[k]).map(t => [dist(me, t[k]), t[k]]).sort((a, b) => a[0] - b[0])[0];
  const near = Object.keys(avg).filter(k => k !== 'ə' && k !== 'ɐ' || k === key).map(k => [k, away(k)[0]]).sort((a, b) => a[1] - b[1]), [d, t] = away(key), map = {...avg, [key]: t};
  let grade = d < (own ? .15 : .22) ? 2 : d < (own ? .3 : .4) ? 1 : 0; const other = near[0]; if (other[0] !== key && SAME[key] !== other[0]) { if (d > (own ? .2 : .27) && other[1] < d * .45) grade = 0; else if (d > (own ? .1 : .18)) grade = Math.min(grade, 1); }
  return {map, me, d, near, open: L(me[0] / t[0]), front: L(me[1] / t[1]), own: !!own, grade};
}
// Pairs that differ mainly in length, which a held sound cannot show
const SAME = {'aː': 'a', 'a': 'aː'};
window.Voice = {analyse, REC, vowel, space, okCal, bandAt, BANDS, REF, table};
})();
