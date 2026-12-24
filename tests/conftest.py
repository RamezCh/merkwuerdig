"""Serves the app from this folder and opens it in Chromium. Nothing here talks to the internet: Wiktionary is a small stand-in."""
import functools
import http.server
import json
import os
import re
import threading
import urllib.parse as url
from pathlib import Path

import pytest
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
CORS = {'access-control-allow-origin': '*'}
GENDER = {'der': 'm', 'die': 'f', 'das': 'n'}


def entry(word, article='der', english='thing'):
    return f"""== {word} ({{{{Sprache|Deutsch}}}}) ==
=== {{{{Wortart|Substantiv|Deutsch}}}}, {{{{{GENDER[article]}}}}} ===

{{{{Deutsch Substantiv Übersicht
|Genus={GENDER[article]}
|Nominativ Singular={word}
|Nominativ Plural={word}e
|Akkusativ Singular={word}
|Dativ Singular={word}
}}}}

{{{{Bedeutungen}}}}
:[1] {{{{K|Physik}}}} etwas sehr Fachliches
:[2] etwas, das man {word} nennt

*{{{{en}}}}: {{{{Ü|en|{english}}}}}
"""


def outside(route):
    """Answers for everything that is not our own server."""
    q = dict(url.parse_qsl(url.urlparse(route.request.url).query))
    if 'wiktionary.org' in route.request.url and q.get('prop') == 'revisions':
        pages = []
        for title in q['titles'].split('|'):
            ok = title[:1].isupper() and title.isalpha()
            pages.append({'title': title, 'revisions': [{'slots': {'main': {'content': entry(title)}}}]} if ok else {'title': title, 'missing': True})
        return route.fulfill(json={'query': {'pages': pages}}, headers=CORS)
    if 'wiki' in route.request.url and 'api.php' in route.request.url:
        return route.fulfill(json={}, headers=CORS)
    return route.abort()


@pytest.fixture(scope='session')
def site():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    yield f'http://127.0.0.1:{server.server_port}/'
    server.shutdown()


@pytest.fixture(scope='session')
def browser():
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'])
        yield b
        b.close()


@pytest.fixture
def open_app(browser, site):
    """open_app('#find', phone=True, german=True) gives a page. Any script error fails the test."""
    made, errors = [], []

    def go(at='#today', phone=False, german=False, **kw):
        size = {'width': 375, 'height': 800} if phone else {'width': 1180, 'height': 860}
        ctx = browser.new_context(viewport=size, is_mobile=phone, has_touch=phone, service_workers=kw.pop('service_workers', 'block'))
        ctx.route(re.compile(r'^https://'), outside)
        if german:
            ctx.add_init_script("if (!localStorage.germanlabUi) localStorage.germanlabUi = 'de'; window.I18N_LOG = 1")
        page = ctx.new_page()
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(site + at)
        page.wait_for_selector('#app h1')
        made.append(ctx)
        return page

    yield go
    for c in made:
        c.close()
    assert not errors, errors


def visit(page, at):
    page.evaluate('h => { location.hash = h }', at)
    page.wait_for_timeout(150)


def answer(page, right=True):
    """Answers one question of a lesson, an idiom round or a level check, and moves on."""
    want = page.evaluate("""() => { const q = document.querySelector('.ask').textContent, L = LESSONS.flatMap(l => [...l.tasks, ...l.de.tasks]), i = SITUATIONS.flatMap(s => s.idioms).filter(i => i.de === q || i.de.replace(i.gap, '____') === q), w = (Base.all() || []).find(w => (w.article ? w.article + ' ' : '') + w.word === q);
      return {order: L.filter(t => t.order).map(t => t.order), right: [...L.filter(t => t.q === q && t.opts).map(t => t.right), ...i.flatMap(i => [i.en, i.plain, i.gap]), ...(w ? [w.en] : [])]}; }""")
    if page.locator('.pool').count():
        have = sorted(page.locator('.pool button').all_inner_texts())
        first = page.inner_text('.built b')
        words = next(o for o in want['order'] if o[0] == first and sorted(o[1:]) == have)
        for w in words[1:]:
            page.locator('.pool button:not(:disabled)', has_text=re.compile('^' + re.escape(w) + '$')).first.click()
        page.click('[data-a=qcheck]')
    else:
        opts = page.locator('.opts button')
        texts = page.eval_on_selector_all('.opts button', 'l => l.map(b => b.dataset.v)')
        k = next(n for n, t in enumerate(texts) if t in want['right'])
        opts.nth(k if right else (k + 1) % len(texts)).click()
    page.click('[data-a=qnext]')


def pytest_terminal_summary(terminalreporter):
    """On GitHub, shows every failed test on the page of the run."""
    if os.environ.get('GITHUB_ACTIONS'):
        for r in terminalreporter.stats.get('failed', []) + terminalreporter.stats.get('error', []):
            text = str(r.longrepr)[-1500:].replace('%', '%25').replace('\r', '').replace('\n', '%0A')
            terminalreporter.write_line(f'::error title={r.nodeid.replace("::", " ")}::{text}')
