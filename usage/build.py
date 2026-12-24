#!/usr/bin/env python3
"""/usage/ and /usage/privacy/: the App Store listing's links (no provider name in the address; App Review
4.1/5.6, 2026-12-24). Copies of ClaudeUsage/index.html and ClaudeUsage/privacy/index.html with every relative
address made absolute; the canonical stays /ClaudeUsage/, so search engines see one page.
Run `python3 usage/build.py` from the repo root after changing either page. Never edit the copies by hand."""
import os, re
from urllib.parse import urljoin
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OWN = {'/ClaudeUsage/': '/usage/', '/ClaudeUsage/index.html': '/usage/', '/ClaudeUsage/privacy/': '/usage/privacy/',
       '/ClaudeUsage/privacy/index.html': '/usage/privacy/'}   # links between the two pages stay on /usage/

def fix(url, base):
    if not url or re.match(r'(#|[a-z][a-z0-9+.-]*:|//)', url, re.I):
        return url
    path, mark, rest = re.match(r'([^?#]*)([?#]?)(.*)', urljoin(base, url), re.S).groups()
    return OWN.get(path, path) + mark + rest

def build(src, base, dst):
    s = open(os.path.join(ROOT, src), encoding='utf-8').read()
    s = re.sub(r'(\s(?:href|src|poster|data-src|data-root)=")([^"]*)(")', lambda m: m[1] + fix(m[2], base) + m[3], s)
    s = re.sub(r'(\s(?:srcset|imagesrcset)=")([^"]*)(")', lambda m: m[1] + ', '.join(
        ' '.join([fix(p.split()[0], base)] + p.split()[1:]) for p in m[2].split(',') if p.strip()) + m[3], s)
    s = re.sub(r'url\((["\']?)([^)"\']+)\1\)', lambda m: f'url({m[1]}{fix(m[2], base)}{m[1]})', s)
    s = s.replace('<head>', f'<head>\n    <!-- built by usage/build.py from {src}; do not edit -->', 1)
    os.makedirs(os.path.dirname(os.path.join(ROOT, dst)), exist_ok=True)
    open(os.path.join(ROOT, dst), 'w', encoding='utf-8').write(s)
    print('wrote', dst)

build('ClaudeUsage/index.html', '/ClaudeUsage/', 'usage/index.html')
build('ClaudeUsage/privacy/index.html', '/ClaudeUsage/privacy/', 'usage/privacy/index.html')
