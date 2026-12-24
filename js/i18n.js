// The whole app in German. The pages are written in English; this file swaps every text for its German one as it appears.
// The pairs are in de.js: {} stands for anything, <1>…</1> for the first bold word, link and so on inside a text.
(() => {
const read = () => { try { return localStorage.germanlabUi === 'de'; } catch (e) { return false; } };
const on = read(), exact = new Map(), rules = [], cache = new Map(), miss = new Set();
const norm = s => s.replace(/\s+/g, ' ').trim();
function load(text) {
  for (const l of text.split('\n')) { const i = l.indexOf(' = '); if (i < 0) continue; const a = norm(l.slice(0, i)), b = l.slice(i + 3).trim();
    if (!a.includes('{}')) exact.set(a, b); else rules.push([new RegExp('^' + a.split('{}').map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.+?)') + '$'), b, a.replace(/\{\}/g, '').length]); }
  rules.sort((x, y) => y[2] - x[2]);
}
// What stands in the gaps is translated too when it is a text of the app, such as the name of a topic
function find(k) {
  if (exact.has(k)) return exact.get(k); if (cache.has(k)) return cache.get(k); let out;
  for (const [re, b] of rules) { const m = k.match(re); if (m) { let n = 0; out = b.replace(/\{(\d?)\}/g, (_, d) => { const v = m[d ? +d : ++n]; return exact.get(v) || v; }); break; } }
  if (cache.size > 4000) cache.clear(); cache.set(k, out); return out;
}
const t = s => { if (!on || !s) return s; const k = norm(String(s)), d = k && find(k); if (d === undefined) { if (window.I18N_LOG && /[a-z]{2}/i.test(k)) miss.add(k); return s; } return String(s).replace(/^(\s*)[\s\S]*?(\s*)$/, (_, a, b) => a + d + b); };
const SKIP = 'svg,textarea,script,style,[lang],.opts,.ipa,[data-raw]', INLINE = /^(B|I|A|SPAN|CODE)$/, ATTR = ['aria-label', 'placeholder', 'title'];
const body = e => e.closest(SKIP) && e.closest(SKIP) !== document.documentElement;
function attrs(e) { for (const a of ATTR) { const v = e.getAttribute(a); if (v) { const d = t(v); if (d !== v) e.setAttribute(a, d); } } }
// A sentence with bold words or links inside is one text, or the word order would be wrong
function whole(e) {
  const kids = [...e.childNodes]; if (!kids.some(k => k.nodeType === 1) || !kids.some(k => k.nodeType === 3 && k.data.trim())) return false; let n = 0; const parts = [];
  for (const k of kids) { if (k.nodeType === 3) continue; if (k.nodeType !== 1) continue; if (!INLINE.test(k.tagName) || k.children.length) return false; parts.push(k); }
  const key = norm(kids.map(k => k.nodeType === 3 ? k.data : k.nodeType === 1 ? `<${++n}>${k.textContent}</${n}>` : '').join('')), d = find(key); if (d === undefined) return false;
  const out = d.split(/(<(\d)>[\s\S]*?<\/\2>)/); e.textContent = ''; for (let i = 0; i < out.length; i += 3) { if (out[i]) e.append(out[i]); if (out[i + 1]) { const p = parts[out[i + 2] - 1]; if (p) { p.textContent = out[i + 1].replace(/^<\d>|<\/\d>$/g, ''); if (!p.lang) p.lang = 'de'; e.append(p); } } } return true;
}
function walk(e) {
  if (e.nodeType === 3) { if (e.parentElement && !body(e.parentElement)) { if (whole(e.parentElement)) return; const d = t(e.data); if (d !== e.data) e.data = d; } return; }
  if (e.nodeType !== 1) return; if (e.matches('svg,script,style')) return; attrs(e); if (e.matches(SKIP) && e !== document.documentElement) { e.querySelectorAll('[aria-label],[placeholder],[title]').forEach(attrs); return; }
  if (whole(e)) return; for (const c of [...e.childNodes]) walk(c);
}
window.I18n = {on: () => on, t, load, miss, set: v => { try { localStorage.germanlabUi = v; } catch (e) {} location.reload(); },
  start: () => { if (!on) return; document.documentElement.lang = 'de'; walk(document.body);
    new MutationObserver(l => { for (const m of l) { if (m.type === 'attributes') { attrs(m.target); continue; } for (const n of m.addedNodes) if (n.isConnected && !(n.parentElement && body(n.parentElement))) walk(n); } }).observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ATTR}); }};
})();
