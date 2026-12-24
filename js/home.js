// The home page: what the app is, how to install it, where your words are kept and how to use your own AI.
(() => {
let api = {}, shown = false; const opened = new Set();
// A panel stays open when the page is drawn again, for example after choosing a folder
document.addEventListener('toggle', e => { if (/^home-/.test(e.target.id)) opened[e.target.open ? 'add' : 'delete'](e.target.id); }, true);
const L = (en, de) => I18n.on() ? de : en;
const ZIP = 'https://github.com/RamezCh/merkwuerdig/releases/latest/download/merkwuerdig.zip', REPO = 'https://github.com/RamezCh/merkwuerdig';
const os = () => { const p = ((navigator.userAgentData || {}).platform || navigator.platform || '') + ' ' + navigator.userAgent; return /iPhone|iPad|Android/i.test(p) || (/Mac/.test(p) && navigator.maxTouchPoints > 1) ? 'phone' : /Win/i.test(p) ? 'win' : /Mac/i.test(p) ? 'mac' : /Linux|X11|CrOS/i.test(p) ? 'linux' : 'win'; };
const idiom = () => SITUATIONS.flatMap(s => s.idioms).find(i => /Tomaten/.test(i.de));
const blk = (t, k = '') => `<span class="blk ${k}">${t}</span>`;
const steps = l => `<ol class="how">${l.map(x => `<li>${x}</li>`).join('')}</ol>`;
const card = (to, h, p, vis) => `<a href="#${to}"><div class="hvis">${vis}</div><h2>${h}</h2><p>${p}</p></a>`;
const more = (id, h, p, body) => `<details id="home-${id}"${opened.has(`home-${id}`) ? ' open' : ''}><summary><b>${h}</b><span>${p}</span></summary><div class="hbody">${body}</div></details>`;
function systems() {
  const me = os(), chrome = L('Open this page in Chrome or Edge.', 'Öffne diese Seite in Chrome oder Edge.');
  const S = [
    ['win', 'Windows', [chrome, L('Click the install symbol at the right end of the address bar. In Edge it is also under <b>⋯ → More tools → Apps</b>, in Chrome under <b>⋮ → Cast, save and share</b>.', 'Klicke auf das Installieren-Symbol rechts in der Adressleiste. In Edge findest du es auch unter <b>⋯ → Weitere Tools → Apps</b>, in Chrome unter <b>⋮ → Streamen, speichern und teilen</b>.'), L('Merkwürdig is now in your Start menu.', 'Merkwürdig ist jetzt in deinem Startmenü.')]],
    ['mac', 'Mac', [L('In Chrome or Edge, click the install symbol in the address bar.', 'Klicke in Chrome oder Edge auf das Installieren-Symbol in der Adressleiste.'), L('In Safari, choose <b>File → Add to Dock</b>.', 'In Safari wählst du <b>Ablage → Zum Dock hinzufügen</b>.'), L('Take Chrome or Edge if you want to save to your own folder. Safari can’t do that.', 'Nimm Chrome oder Edge, wenn du in einen eigenen Ordner speichern möchtest. Safari kann das nicht.')]],
    ['linux', 'Linux', [L('Open this page in Chrome, Chromium or Edge.', 'Öffne diese Seite in Chrome, Chromium oder Edge.'), L('Click the install symbol in the address bar.', 'Klicke auf das Installieren-Symbol in der Adressleiste.'), L('Merkwürdig is now in your list of apps.', 'Merkwürdig ist jetzt in deiner App-Übersicht.')]],
    ['phone', L('Phone', 'Handy'), [L('<b>Android:</b> in Chrome, choose <b>⋮ → Add to Home screen</b>.', '<b>Android:</b> Wähle in Chrome <b>⋮ → Zum Startbildschirm hinzufügen</b>.'), L('<b>iPhone:</b> in Safari, tap <b>Share → Add to Home Screen</b>.', '<b>iPhone:</b> Tippe in Safari auf <b>Teilen → Zum Home-Bildschirm</b>.')]]];
  const one = ([k, n, l]) => `<div><h3>${n}</h3>${steps(l)}</div>`;
  return `${one(S.find(x => x[0] === me))}<details><summary>${L('On another device', 'Auf einem anderen Gerät')}</summary><div class="systems">${S.filter(x => x[0] !== me).map(one).join('')}</div></details>`;
}
function view() {
  const i = idiom(), f = Folder.F, D = api.drawn, phone = os() === 'phone', ue = Mouth.info(Mouth.sounds('yː')[0]).pose;
  return `<div class="home"${I18n.on() ? ' lang="de"' : ''}><div class="in">
  <section class="hhero"><div class="stack"><h1>${L('German words worth remembering', 'Wörter, die es wert sind, gemerkt zu werden')}</h1>
    <div class="blks" lang="de">${blk('merken', 'v')}<span class="plus">+</span>${blk('würdig', 'n')}<span class="plus">=</span>${blk('merkwürdig')}</div>
    <p class="lead">${L('See a word, hear it, take it apart, use it. Then it stays.', 'Sieh ein Wort, hör es, nimm es auseinander, benutze es. Dann bleibt es.')}</p>
    <div class="row"><a class="btn main" href="#today">${api.fresh() ? L('Start learning', 'Jetzt lernen') : L('Go to today', 'Weiterlernen')}</a><a class="btn" href="#home=computer">${phone ? L('Install', 'Installieren') : L('Download', 'Herunterladen')}</a></div>
    <p class="soft small">${L('Free, without an account and without ads.', 'Kostenlos, ohne Konto und ohne Werbung.')}</p></div>
    <button type="button" class="hidiom" data-a="homeguess" aria-expanded="${shown}"><span class="pic">${api.scene(i.scene)}</span><b lang="de">${i.de}</b><span class="soft">${shown ? L(i.en, i.plain) : L('Tomatoes on your eyes? Tap to see what people mean.', 'Was könnte das bedeuten? Tippe, um es zu sehen.')}</span></button></section>

  <section class="hfour">
  ${card('find', L('Words in pictures', 'Wörter in Bildern'), L('20,000 words from A1 to C2, sorted into topics.', '20.000 Wörter von A1 bis C2, nach Themen sortiert.'), `<div class="trio">${[['orange', 'apple', 'cup'], ['blue', 'train', 'ticket'], ['yellow', 'desk', 'person']].map(x => `<div class="pic">${D(...x)}</div>`).join('')}</div>`)}
  ${card('grammar', L('Grammar you can feel', 'Grammatik mit Gefühl'), L('36 short lessons that show the idea behind each rule.', '36 kurze Lektionen, die die Idee hinter jeder Regel zeigen.'), `<div class="stack" lang="de"><div class="blks">${blk('Ich')}${blk('gehe', 'v')}${blk('heute')}</div><div class="blks">${blk('Heute')}${blk('gehe', 'v')}${blk('ich')}</div></div>`)}
  ${card('sounds', L('Every sound, inside and out', 'Jeder Laut, innen und außen'), L('See lips and tongue, hear a native speaker, record yourself and compare.', 'Sieh Lippen und Zunge, hör eine Aufnahme, nimm dich auf und vergleiche.'), `<div class="duo">${Mouth.side(ue)}${Mouth.front(ue)}</div>`)}
  ${card('practise', L('A few minutes a day', 'Ein paar Minuten am Tag'), L('Words you know return after 1, 3, 7, 16, 35 and 90 days. Words you miss return tomorrow.', 'Was du kannst, kommt nach 1, 3, 7, 16, 35 und 90 Tagen wieder. Was du nicht wusstest, kommt morgen.'), `<div class="waits" aria-hidden="true">${[1, 3, 7, 16, 35, 90].map(n => `<div><i style="height:${10 + Math.sqrt(n) * 11}px"></i><b>${n}</b></div>`).join('')}</div>`)}
  </section>

  <section class="hmore">
  ${more('computer', phone ? L('Put it on your home screen', 'Auf deinen Startbildschirm') : L('Get it on your computer or phone', 'Hol es dir auf Computer oder Handy'), L('Opens like an app, also without internet.', 'Öffnet sich wie eine App, auch ohne Internet.'), `
    ${api.install() ? `<div><button type="button" class="main" data-a="install">${L('Install the app', 'App installieren')}</button></div>` : ''}${systems()}
    ${phone ? '' : `<div class="row"><a class="btn" href="${ZIP}">${L('Download as ZIP', 'Als ZIP herunterladen')}</a><span class="soft small">${L(`Version ${VERSION}, under 1 MB. Unpack it and open <b>index.html</b> in Chrome or Edge.`, `Version ${VERSION}, unter 1 MB. Entpacke sie und öffne <b>index.html</b> in Chrome oder Edge.`)}</span></div>`}
    <p class="soft small">${L('Looking up new words and hearing recordings needs a connection.', 'Zum Nachschlagen neuer Wörter und für Aufnahmen brauchst du eine Verbindung.')}${phone ? '' : ' ' + L('The ZIP keeps its own cards, apart from the website’s, and doesn’t update itself.', 'Die ZIP-Version hat eigene Karten, getrennt von der Website, und aktualisiert sich nicht selbst.')}</p>`)}
  ${more('folder', L('Keep your words yourself', 'Behalte deine Wörter selbst'), phone ? L('On your phone, or as a file.', 'Auf deinem Handy oder als Datei.') : L('In your browser, or in a folder you choose.', 'In deinem Browser oder in einem Ordner deiner Wahl.'), `
    ${phone ? `<p>${L('Your cards stay on this phone. To move them, press <b>Save a file</b> in <a href="#settings">Settings</a> and open it on the other device.', 'Deine Karten bleiben auf diesem Handy. Zum Umziehen speicherst du in den <a href="#settings">Einstellungen</a> eine Datei und öffnest sie auf dem anderen Gerät.')}</p>` : `
    <p>${L('Choose a folder and the app saves there after every change: your cards with pictures and progress, and your words as a table for Excel or Anki.', 'Wähle einen Ordner, und die App speichert dort nach jeder Änderung: deine Karten mit Bildern und Fortschritt und deine Wörter als Tabelle für Excel oder Anki.')}</p>
    <div>${f.state === 'on' ? `<p>${L('Connected to', 'Verbunden mit')} <b>${api.esc(f.name)}</b>. <a href="#settings">${L('Settings', 'Einstellungen')}</a></p>` : Folder.can() ? `<button type="button" class="main" data-a="${f.state === 'ask' ? 'folderresume' : 'folderpick'}">${f.state === 'ask' ? L('Connect my folder again', 'Meinen Ordner wieder verbinden') : L('Choose a folder', 'Ordner wählen')}</button>` : `<p class="soft">${L('This browser can’t save to a folder. Open the page in Chrome or Edge on a computer.', 'Dieser Browser kann nicht in einen Ordner speichern. Öffne die Seite am Computer in Chrome oder Edge.')}</p>`}</div>
    <p>${L('<b>Several computers:</b> choose the same OneDrive, Dropbox or iCloud folder on each. If a card differs, the newer one wins. A card deleted on one computer can come back from another.', '<b>Mehrere Computer:</b> Wähle auf jedem denselben Ordner von OneDrive, Dropbox oder iCloud. Bei Unterschieden gewinnt die neuere Karte. Eine gelöschte Karte kann von einem anderen Computer zurückkommen.')}</p>`}`)}
  ${more('ai', L('Use the AI you already have', 'Nutze die KI, die du schon hast'), L('Copy a request, paste the answer. No key needed.', 'Anfrage kopieren, Antwort einfügen. Ohne Schlüssel.'), `
    <p>${L('It works with ChatGPT, Claude, Gemini or a model on your own computer. The app itself sends nothing.', 'Es geht mit ChatGPT, Claude, Gemini oder einem Modell auf deinem eigenen Computer. Die App selbst schickt nichts ab.')}</p>
    <ul class="plainlist"><li>${L('<b>Cards from your own text:</b> open <a href="#import">From your own text</a> and add subtitles, notes or a topic. You see every card before it is added.', '<b>Karten aus deinem eigenen Text:</b> Öffne <a href="#import">Aus deinem eigenen Text</a> und gib Untertitel, Notizen oder ein Thema ein. Du siehst jede Karte, bevor sie hinzukommt.')}</li><li>${L('<b>Pictures:</b> on a card, choose a picture, then <b>Make one with an image AI</b>.', '<b>Bilder:</b> Wähle auf einer Karte ein Bild und dann <b>Mit einer Bild-KI machen</b>.')}</li><li>${L('<b>Examples and memory tricks:</b> on a card, open <b>Get more examples from your own AI</b>.', '<b>Beispiele und Eselsbrücken:</b> Öffne auf einer Karte <b>Mehr Beispiele von deiner eigenen KI</b>.')}</li></ul>
    <p class="soft small">${L('AI makes mistakes, so its text is marked. Check it before you learn it.', 'KI macht Fehler, deshalb wird ihr Text markiert. Prüfe ihn, bevor du ihn lernst.')}</p>`)}
  </section>

  <p class="soft small">${L(`Words and recordings from <a href="https://de.wiktionary.org">Wiktionary</a>, photos from <a href="https://commons.wikimedia.org">Wikimedia Commons</a>. The lessons have not been checked by a teacher. Free for non-commercial use, <a href="${REPO}">source code on GitHub</a>.`, `Wörter und Aufnahmen aus dem <a href="https://de.wiktionary.org">Wiktionary</a>, Fotos von <a href="https://commons.wikimedia.org">Wikimedia Commons</a>. Die Lektionen wurden nicht von einer Lehrkraft geprüft. Kostenlos für nicht kommerzielle Nutzung, <a href="${REPO}">Quellcode auf GitHub</a>.`)}</p>
  </div></div>`;
}
window.Home = {view, start: a => { api = a; }, act: {homeguess: () => { shown = !shown; const y = scrollY; api.redraw(); scrollTo(0, y); }}};
})();
