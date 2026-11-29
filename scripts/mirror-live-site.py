#!/usr/bin/env python3
"""Mirror the public HCT x Ametros Fieldwork site (campus + workspace) from the live host.

Usage: python3 scripts/mirror-live-site.py <output-dir>
Same-origin only. Cloudflare runtime-injected challenge scripts are stripped from HTML.
"""
import hashlib
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

BASE = "https://hct-ametros-readiness.hardonia.chatgpt.site"
STARTS = [BASE + "/campus/", BASE + "/workspace/"]
# Known assets that exist on the host but are not referenced by the campus entrypoint.
SEEDS = [
    "/campus/campus-map.webp",
    "/campus/media/omar.mp4", "/campus/media/omar.jpg", "/campus/media/omar.vtt", "/campus/media/omar.txt",
    "/campus/media/archive.mp4", "/campus/media/archive.jpg", "/campus/media/archive.vtt", "/campus/media/archive.txt",
    "/campus/media/broll.mp4", "/campus/media/broll.jpg", "/campus/media/broll.vtt", "/campus/media/broll.txt",
    "/campus/files/Fieldwork-Presentation.zip", "/campus/files/career-readiness-demo-pack.zip",
    "/campus/files/scott-demo-guide.pdf", "/campus/files/omar-07-scorecard.pdf",
]
MAX_FILES = 250
MAX_BYTES = 900 * 1024 * 1024

URL_RE = re.compile(
    r'''(?:href|src|data-src|poster)\s*=\s*["']([^"']+)["']|url\(\s*['"]?([^'")]+)['"]?\s*\)|["']([\w./-]+\.(?:mp4|webm|pdf|zip|json|svg|png|jpg|jpeg|webp|woff2?))["']''',
    re.I,
)
CF_RE = re.compile(r'<script>\(function\(\)\{function c\(\).*?</script>', re.S)


def local_path(url):
    p = urllib.parse.urlparse(url)
    if p.netloc and p.netloc != urllib.parse.urlparse(BASE).netloc:
        return None
    path = urllib.parse.unquote(p.path)
    for prefix in ("/campus/", "/workspace/"):
        if path.startswith(prefix):
            rel = path[len(prefix):] or "index.html"
            if ".." not in rel.split("/"):
                return prefix.strip("/") + "/" + rel
    return None


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (mirror)"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read(), r.headers.get("Content-Type", "")


def main():
    out = Path(sys.argv[1])
    queue = STARTS + [BASE + p for p in SEEDS]
    seen, manifest, total, failures = set(), [], 0, []
    while queue and len(seen) < MAX_FILES and total < MAX_BYTES:
        url = queue.pop(0)
        if url in seen:
            continue
        seen.add(url)
        rel = local_path(url)
        if rel is None:
            continue
        try:
            data, ctype = fetch(url)
        except Exception as exc:
            failures.append({"url": url, "error": str(exc)})
            print("FAIL", url, repr(exc))
            continue
        if "html" in ctype:
            text = data.decode("utf-8", "replace")
            stripped, n = CF_RE.subn("", text)
            if n:
                data = stripped.encode("utf-8")
        total += len(data)
        dst = out / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_bytes(data)
        manifest.append({"path": rel, "source": url, "bytes": len(data),
                         "sha256": hashlib.sha256(data).hexdigest()})
        print("OK", rel, len(data))
        if any(t in ctype for t in ("html", "javascript", "css", "json")):
            text = data.decode("utf-8", "replace")
            for m in URL_RE.finditer(text):
                raw = next(g for g in m.groups() if g)
                if raw.startswith(("#", "data:", "mailto:")):
                    continue
                nxt = urllib.parse.urljoin(url, raw).split("#")[0].split("?")[0]
                if nxt not in seen and nxt not in queue:
                    queue.append(nxt)
    (out / "MIRROR-MANIFEST.json").write_text(json.dumps(
        {"base": BASE, "started_utc": __import__("datetime").datetime.now(__import__("datetime").timezone.utc).isoformat(),
         "files": manifest, "failures": failures}, indent=2) + "\n")
    print("TOTAL", len(manifest), "files", total, "bytes", len(failures), "failures")


if __name__ == "__main__":
    main()
