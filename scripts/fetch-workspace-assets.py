#!/usr/bin/env python3
"""Fetch same-origin assets referenced by the mirrored workspace snapshot.

Allowlist: /_next/static/* and /favicon.svg on the authoritative live host only.
No credentials, no external hosts, no re-encoding.
"""
from __future__ import annotations

import hashlib
import re
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LIVE = 'https://hct-ametros-readiness.hardonia.chatgpt.site'
HTML = ROOT / 'site' / 'workspace' / 'index.html'


def allowed(path: str) -> bool:
    clean = urllib.parse.urlsplit(path).path
    return clean.startswith('/_next/static/') or clean == '/favicon.svg'


def main() -> int:
    text = HTML.read_text(encoding='utf-8')
    refs = set(re.findall(r'(?:src|href)="(/_next/static/[^"?]+(?:\?[^"]*)?|/favicon\.svg)"', text))
    failures = 0
    for ref in sorted(refs):
        path = urllib.parse.urlsplit(ref).path
        if not allowed(path):
            print('SKIP disallowed', ref)
            continue
        dest = ROOT / 'site' / 'workspace' / path.lstrip('/')
        dest.parent.mkdir(parents=True, exist_ok=True)
        try:
            req = urllib.request.Request(LIVE + path, headers={'User-Agent': 'APEX-Fieldwork-Mirror/1.0'})
            with urllib.request.urlopen(req, timeout=45) as response:
                data = response.read()
                status = response.status
            if status != 200:
                raise RuntimeError(f'HTTP {status}')
            dest.write_bytes(data)
            print(f'OK {path} {len(data)} bytes sha256={hashlib.sha256(data).hexdigest()[:12]}')
        except Exception as exc:  # noqa: BLE001 - report and continue, then fail at end
            print(f'FAIL {path}: {exc}')
            failures += 1
    print(f'\n{len(refs) - failures}/{len(refs)} workspace assets fetched')
    return 1 if failures else 0


if __name__ == '__main__':
    raise SystemExit(main())
