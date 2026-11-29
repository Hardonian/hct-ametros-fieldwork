#!/usr/bin/env python3
"""Unified local HTTP server for the HCT x Ametros Fieldwork ecosystem mirror.

Routes:
  /                  -> ./index.html (Ecosystem Hub)
  /campus/...        -> ./site/campus/...
  /workspace[/...]   -> ./site/workspace/index.html
  /_next/...         -> ./site/workspace/_next/...
  /favicon.svg       -> ./site/workspace/favicon.svg
  /portable/...      -> ./portable/...
  /docs/...          -> ./docs/...
"""
from __future__ import annotations

import argparse
import functools
import http.server
import posixpath
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class EcosystemHandler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path: str) -> str:
        clean = path.split("?", 1)[0].split("#", 1)[0]
        norm = posixpath.normpath(clean)
        if not norm.startswith("/"):
            norm = "/" + norm

        if norm == "/campus" or norm.startswith("/campus/"):
            rel = "site" + norm
        elif norm == "/workspace" or norm.startswith("/workspace/"):
            rel = "site/workspace/index.html"
        elif norm.startswith("/_next/"):
            rel = "site/workspace" + norm
        elif norm == "/favicon.svg":
            rel = "site/workspace/favicon.svg"
        else:
            rel = norm.lstrip("/")

        target = ROOT / rel if rel else ROOT
        return str(target)


def main() -> None:
    parser = argparse.ArgumentParser(description="Serve Fieldwork ecosystem locally")
    parser.add_argument("--host", default="127.0.0.1", help="Bind address (default 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8080, help="Port (default 8080)")
    args = parser.parse_args()

    handler = functools.partial(EcosystemHandler, directory=str(ROOT))
    server = http.server.ThreadingHTTPServer((args.host, args.port), handler)
    print(f"Serving Fieldwork ecosystem at http://{args.host}:{args.port}/")
    print(f"  Hub:      http://{args.host}:{args.port}/")
    print(f"  Campus:   http://{args.host}:{args.port}/campus/")
    print(f"  Portable: http://{args.host}:{args.port}/portable/")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
