#!/usr/bin/env python3
"""Build a GitHub-Pages-ready copy of the Fieldwork mirror.

The source mirror preserves the live host's absolute paths. GitHub Pages serves
from a repository subpath, so this build rewrites absolute same-origin paths to
relative paths based on each HTML file's location. Source files are never edited.
"""
from __future__ import annotations

import os
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'pages'
ATTR = re.compile(r'(\b(?:src|href)=")(/[^"]*)(")')


def map_to_source(path: str) -> str:
    clean = path.split('?', 1)[0].split('#', 1)[0]
    trailing = clean.endswith('/')
    if clean.startswith('/campus'):
        mapped = 'site/' + clean.lstrip('/')
    elif clean.startswith('/workspace'):
        mapped = 'site/' + clean.lstrip('/')
    elif clean.startswith('/portable'):
        mapped = clean.lstrip('/')
    elif clean.startswith('/_next/'):
        mapped = 'site/workspace' + clean
    elif clean == '/favicon.svg':
        mapped = 'site/workspace/favicon.svg'
    else:
        return ''
    if not trailing and not Path(mapped).suffix and not mapped.endswith('/index.html'):
        mapped = mapped.rstrip('/') + '/index.html'
    if trailing and not mapped.endswith('/'):
        mapped += '/'
    return mapped


def rewrite(html: Path) -> tuple[int, list[str]]:
    text = html.read_text(encoding='utf-8')
    base = html.parent.relative_to(OUT).as_posix()
    base = '' if base == '.' else base
    missed: list[str] = []
    count = 0

    def repl(match: re.Match[str]) -> str:
        nonlocal count
        value = match.group(2)
        if not value.startswith('/'):
            return match.group(0)
        mapped = map_to_source(value)
        if not mapped or not (OUT / mapped).exists():
            missed.append(value)
            return match.group(0)
        count += 1
        rel = os.path.relpath(mapped, base).replace(os.sep, '/')
        if mapped.endswith('/'):
            rel += '/'
        return match.group(1) + rel + match.group(3)

    text = ATTR.sub(repl, text)

    # Next.js mirrors absolute asset paths inside an inline RSC payload as well
    # as in HTML attributes. Rewrite those embedded strings too.
    for absolute in ('/_next/static/', '/favicon.svg'):
        source = 'site/workspace' + absolute
        if (OUT / source.lstrip('/')).exists():
            rel = os.path.relpath(source.lstrip('/'), base).replace(os.sep, '/')
            if absolute.endswith('/'):
                rel = rel.rstrip('/') + '/'
            text = text.replace(absolute, rel)

    html.write_text(text, encoding='utf-8')
    return count, missed


def write_redirect(dst: Path, target: str, title: str) -> None:
    dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_text(
        f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
        f'<meta name="robots" content="noindex,nofollow">'
        f'<meta http-equiv="refresh" content="0;url={target}">'
        f'<title>{title}</title></head>'
        f'<body><p>Redirecting to <a href="{target}">{target}</a>…</p>'
        f'<script>location.replace({target!r});</script></body></html>\n',
        encoding='utf-8',
        newline='\n',
    )


def main() -> int:
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    shutil.copytree(ROOT / 'site', OUT / 'site')
    shutil.copytree(ROOT / 'portable', OUT / 'portable')
    shutil.copy2(ROOT / 'index.html', OUT / 'index.html')
    shutil.copy2(ROOT / 'ECOSYSTEM.json', OUT / 'ECOSYSTEM.json')
    if (ROOT / 'robots.txt').is_file():
        shutil.copy2(ROOT / 'robots.txt', OUT / 'robots.txt')
    shutil.copytree(ROOT / 'docs', OUT / 'docs')

    total = 0
    missed_all: list[str] = []
    for html in sorted(OUT.rglob('*.html')):
        count, missed = rewrite(html)
        total += count
        missed_all.extend(missed)
        print(f'rewrote {count:2} paths in {html.relative_to(OUT)}')

    # Provide clean short-path entrypoints on GitHub Pages (/campus/ and /workspace/)
    # without touching source-only files in the repository root.
    write_redirect(OUT / 'campus' / 'index.html', '../site/campus/', 'Fieldwork Campus')
    write_redirect(OUT / 'workspace' / 'index.html', '../site/workspace/', 'Pilot Readiness Workspace')

    print(f'\n{total} absolute paths rewritten; {len(missed_all)} unresolved')
    for m in missed_all:
        print('  UNRESOLVED', m)
    return 1 if missed_all else 0


if __name__ == '__main__':
    raise SystemExit(main())
