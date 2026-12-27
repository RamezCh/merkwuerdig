"""Walks through the app the way a learner does."""
import json
import re

import pytest

from conftest import answer, visit

PAGES = ['home', 'today', 'find', 'base=B1', 'base=2m', 'sets', 'sets=supermarkt', 'practise', 'words', 'settings', 'grammar', 'grammar=v2', 'idioms', 'lab', 'import', 'sounds', 'sounds=~ch-sch', 'level=find']


def test_first_visit(open_app):
    g = open_app('')
    assert g.locator('.home').count(), 'the bare address opens the home page'
    g.click('.hhero a.main')
    g.click('[data-a=level][data-v=B2]')
    g.wait_for_selector('.lvl')
    assert g.inner_text('.lvl h2') == 'B2'


@pytest.mark.parametrize('german', [False, True])
def test_every_page_fits_a_phone(open_app, german):
    g = open_app('#home', phone=True, german=german)
    g.add_style_tag(content='* { font-family: Verdana, "DejaVu Sans", sans-serif !important }')  # wider than our own font, as when that one cannot load
    for p in PAGES:
        visit(g, '#' + p)
        assert g.inner_text('#app h1').strip(), p
        assert g.evaluate('document.documentElement.scrollWidth') <= 375, p


def test_learn_words(open_app):
    g = open_app('#base=2m')
    g.wait_for_selector('.wchip')
    before = g.evaluate("+document.querySelector('#due').textContent")
    g.locator('.wchip').nth(0).click()
    g.click('[data-a=sortnext]')
    g.wait_for_timeout(200)
    assert g.evaluate("+document.querySelector('#due').textContent") == before + 1


def test_every_lesson_can_be_solved(open_app):
    g = open_app('#grammar')
    for lang in ('en', 'de'):
        g.evaluate("l => { localStorage.germanlabExplain = l }", lang)
        for l in g.evaluate('LESSONS.map(l => l.id)'):
            visit(g, '#grammar=' + l)
            g.click('[data-a=lessonstart]')
            for _ in range(6):
                answer(g)
            assert '6 of 6' in g.inner_text('.rev'), (lang, l)


def test_level_up(open_app):
    g = open_app('#level=A2')
    g.evaluate("Importer.level('A2')")
    g.click('[data-a=teststart]')
    for _ in range(20):
        answer(g)
    assert 'Level up' in g.inner_text('h1')
    assert g.evaluate('Importer.level()') == 'B1'


def test_review(open_app):
    """Misses every card once, then answers with what the app showed, until the round is over."""
    g = open_app('#review')
    learned = {}
    for _ in range(150):
        if g.locator('[data-a=met]').count():
            g.click('[data-a=met]')
            continue
        if not g.locator('.ask').count():
            break
        ask = g.inner_text('.ask')
        opts = g.eval_on_selector_all('.opts button', 'l => l.map(b => b.dataset.v)')
        if opts:
            want = learned.get(ask)
            g.locator('.opts button').nth(opts.index(want) if want in opts else 0).click()
            learned[ask] = g.locator('.opts .right').first.get_attribute('data-v')
        elif ask in learned and g.locator('#ans').count():
            g.fill('#ans', learned[ask])
            g.press('#ans', 'Enter')
        elif ask in learned:
            for w in learned[ask].split(' ')[1:]:
                g.locator('.pool button:not(:disabled)').filter(has_text=re.compile('^' + re.escape(w) + '$')).first.click()
            g.click('[data-a=order]')
        else:
            g.click('[data-a=giveup]')
            learned[ask] = g.inner_text('.say b span')
        g.click('[data-a=revnext]')
    assert g.inner_text('h1') in ('Done for now', 'All caught up')


def test_every_idiom_has_its_own_drawing(open_app):
    g = open_app('#idioms')
    assert not g.evaluate("SITUATIONS.flatMap(s => s.idioms).filter(i => !IDIOM_ART[i.de]).map(i => i.de)")
    assert g.locator('.idm svg').count() == g.evaluate('SITUATIONS.flatMap(s => s.idioms).length') >= 66


def test_every_sound_can_be_drawn(open_app):
    g = open_app('#sounds')
    assert not g.evaluate("Object.keys(Mouth.all).filter(k => /NaN|undefined/.test(Mouth.side(Mouth.all[k].pose, Mouth.all[k].at) + Mouth.front(Mouth.all[k].pose)))")


def test_german_only_has_no_english_left(open_app):
    g = open_app('#home', german=True)
    for p in PAGES:
        visit(g, '#' + p)
    missing = g.evaluate("[...I18n.miss].filter(t => /\\b(the|your|you|and|with|from|this|words)\\b/i.test(t))")
    assert not missing, 'add these to js/de.js'


def test_everyday_meaning_first(open_app):
    g = open_app('#base=2m')
    g.evaluate("localStorage.germanlabExplain = 'de'")
    visit(g, '#base=xm')
    g.wait_for_timeout(700)
    g.locator('.wchip', has_text='Hund').first.click()
    assert 'Fachliches' not in g.inner_text('.wchip >> nth=0')


def test_own_folder(open_app):
    g = open_app('#settings')
    g.evaluate("""async () => { const d = await (await navigator.storage.getDirectory()).getDirectoryHandle('Deutsch', {create: true});
      window.showDirectoryPicker = async () => d; window.rd = async () => (await (await d.getFileHandle('merkwuerdig.json')).getFile()).text(); window.wr = async x => { const w = await (await d.getFileHandle('merkwuerdig.json')).createWritable(); await w.write(x); await w.close(); }; }""")
    g.click('[data-a=folderpick]')
    g.wait_for_timeout(1200)
    data = json.loads(g.evaluate('rd()'))
    assert data['cards']
    data['cards'].append({'id': 'Mond|noun|x', 'word': 'Mond', 'pos': 'noun', 'article': 'der', 'en': ['moon'], 'means': [], 'due': 0, 'added': 1, 'mod': 1})
    g.evaluate('x => wr(x)', json.dumps(data))
    g.click('[data-a=foldernow]')
    g.wait_for_timeout(800)
    visit(g, '#words')
    assert g.locator('.deck a', has_text='Mond').count(), 'a card from another computer arrives'
    g.evaluate("wr('{broken')")
    visit(g, '#settings')
    g.click('[data-a=foldernow]')
    g.wait_for_timeout(500)
    assert g.evaluate('rd()') == '{broken', 'an unreadable file is never overwritten'


def test_works_without_internet(open_app):
    g = open_app('#today', service_workers='allow')
    g.evaluate('navigator.serviceWorker.ready.then(() => 1)')
    g.reload()
    g.context.set_offline(True)
    g.reload()
    visit(g, '#base=2m')
    g.wait_for_selector('.wchip')


def test_home_page_on_a_phone(open_app):
    g = open_app('', phone=True)
    g.tap('.hhero a[href="#home=computer"]')
    g.wait_for_selector('#home-computer[open] .hbody')
    for k in ('folder', 'ai'):
        g.tap(f'#home-{k} > summary')
        assert g.is_visible(f'#home-{k} .hbody')
    assert g.evaluate('document.documentElement.scrollWidth') <= 375
    g.tap('.hidiom')
    assert g.locator('.hmore > details[open]').count() == 3, 'panels stay open when the page is drawn again'
    g.tap('.hhero .main')
    g.wait_for_selector('.welcome')


def test_recording_compares_and_does_not_judge(open_app):
    g = open_app('#sounds=y%CB%90', german=True)
    g.click('[data-a=sayit]')
    g.wait_for_selector('.result [data-a=cmp]', timeout=8000)
    text = g.inner_text('.result')
    assert 'Vergleiche jetzt mit dem Ohr' in text and 'Klingt es eher wie ie?' in text
    assert not g.locator('.vmap').count()


def test_lines_by_topic(open_app):
    """Every line can be drawn and asked about, and a section adds ten at a time."""
    g = open_app('#sets=anime')
    bad = g.evaluate("""() => SITUATIONS.flatMap(s => s.more || []).flatMap(g => g.lines).filter(l =>
      !l.en || !l.plain || !Compose.svg(l.scene, '') || !new RegExp(`(?<!\\\\p{L})${l.gap}(?!\\\\p{L})`, 'u').test(l.de)).map(l => l.de)""")
    assert not bad
    g.click('#group-0 > summary')
    g.click('#group-0 .hbody .main')
    g.wait_for_function("document.querySelector('#group-0 > summary').textContent.includes('10 of 50')")
