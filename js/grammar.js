// Grammar check by LanguageTool's free public service. It only runs when you press the button.
window.checkGrammar = async text => {
  const r = await fetch('https://api.languagetool.org/v2/check', {method: 'POST', body: new URLSearchParams({language: 'de-DE', text})});
  if (r.status === 429) throw new Error('busy'); if (!r.ok) throw new Error('HTTP ' + r.status);
  return ((await r.json()).matches || []).map(m => ({at: m.offset, len: m.length, part: text.slice(m.offset, m.offset + m.length), why: m.shortMessage || m.message, long: m.message, fix: (m.replacements || []).slice(0, 3).map(x => x.value)}));
};
