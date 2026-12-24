"""Checks on the files themselves, without a browser."""
import json
import re
import subprocess

import pytest

from conftest import ROOT


def read(p):
    return (ROOT / p).read_text(encoding='utf8')


def test_every_script_is_kept_for_offline_use():
    used = set(re.findall(r'<script src="([^"]+)"', read('index.html')))
    kept = set(json.loads(re.search(r'const FILES = (\[.*?\]);', read('sw.js')).group(1)))
    assert not used - kept, 'missing in sw.js'
    gone = [f for f in kept if f != './' and not (ROOT / f).exists()]
    assert not gone, 'sw.js lists files that do not exist'


def test_word_lists():
    n = 0
    for k in '1234':
        rows = re.search(r'`(.*)`', read(f'js/base/{k}.js'), re.S).group(1).split('\n')
        for r in rows:
            f = r.split('|')
            assert len(f) == 7, r
            assert f[0] and f[4], r
            assert set(f[1]) <= set('res'), r
        n += len(rows)
    assert n == 20000


def test_version_has_notes():
    s = read('js/version.js')
    v = re.search(r"VERSION = '(\d+\.\d+\.\d+)'", s).group(1)
    assert re.search(r"\{v: '([^']+)'", s).group(1) == v, 'the newest entry in CHANGES must be the current version'


def test_new_version_when_the_app_changes():
    """A released version is never changed: installed copies would not notice."""
    v = 'v' + re.search(r"VERSION = '([^']+)'", read('js/version.js')).group(1)
    git = lambda *a: subprocess.run(['git', *a], cwd=ROOT, capture_output=True, text=True)
    if git('rev-parse', '-q', '--verify', v + '^{commit}').returncode:
        pytest.skip(f'{v} is not released yet')
    changed = git('diff', '--name-only', v, '--', 'js', 'index.html', 'style.css', 'sw.js', 'manifest.webmanifest').stdout.split()
    assert not changed, f'{v} is already released. Raise VERSION in js/version.js and say what is new.'
