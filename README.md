# HCT × Ametros — Fieldwork pilot readiness site

Recoverable source mirror of the live **Fieldwork · HCT × Ametros Pilot Readiness** experience, plus the unpacked portable presentation pack. This is a source-of-truth snapshot for IDE iteration — not a redesign and not a fabricated rebuild.

## Provenance

- Live host: https://hct-ametros-readiness.hardonia.chatgpt.site
- Campus entry: `/campus/` (apex 307s there)
- Workspace entry: `/workspace`
- Mirrored: 2026-11-29 (UTC), same-origin assets only
- Reference conversation: https://chatgpt.com/share/6b0a14a8-6e94-83ea-a354-bcff59c670f9

`site/MIRROR-MANIFEST.json` records every fetched path, source URL, byte count and SHA-256, plus the 13 live 404s found while crawling. Cloudflare's runtime-injected challenge script was stripped from mirrored HTML; the original `noindex,nofollow` meta tag was preserved.

## Layout

```
site/campus/      exact live campus app (HTML/CSS/JS, persona-data.json, media, files)
site/workspace/   exact live pilot-readiness workspace page
site/campus/downloads/  local copies of the PDFs the live host 404s on (see Evidence gaps)
site/campus/{simulator,world,leadership,workshop,documents}.js  modules shipped in the
                  portable pack but missing on the live campus host (see Evidence gaps)
portable/         unpacked Fieldwork-Presentation.zip — full offline pack:
                  world/workshop/simulator/leadership JS, CSS, campus-map.webp,
                  Omar + Marian PDFs, captioned field recordings, CSV
scripts/mirror-live-site.py  repeatable mirror tool (stdlib only)
MANIFEST.sha256   checksums for every committed file
```

## Run locally

```bash
python3 -m http.server 8080 --directory site/campus
# open http://localhost:8080/

python3 -m http.server 8081 --directory site/workspace
# open http://localhost:8081/
```

`portable/index.html` is the fuller offline variant (workshop, leadership, simulator, documents). Serve it directly from `portable/`; it expects relative `files/` and `media/` paths.

Refresh the mirror from the live host:

```bash
python3 scripts/mirror-live-site.py site
find . -path ./.git -prune -o -type f ! -name MANIFEST.sha256 -print0 | sort -z | xargs -0 sha256sum > MANIFEST.sha256
```

## Connected repositories

Canonical relationship and trust boundaries: [apex-career-readiness/docs/REPO-MAP.md](https://github.com/Hardonian/apex-career-readiness/blob/main/docs/REPO-MAP.md).

- [apex-career-readiness](https://github.com/Hardonian/apex-career-readiness) — public application that consumes this mirror as raw demonstration material. Its Technical mode renders the repo map in-app.
- `apex-readiness-evidence` — private vault for the six named HCT source documents. The `omar-*` / `marian-*` scenario PDFs in this mirror are **not** those documents and must never be substituted for them.

Nothing in this mirror promotes a pilot gate or asserts a validated outcome.

## Evidence gaps (honest baseline)

- `persona-data.json` references 12 `/campus/downloads/*.pdf|zip` paths that return **404 on the live host**. Working copies are supplied under `site/campus/downloads/` from the portable pack; the live deployment still needs those paths fixed. No score, claim or outcome was invented to fill the gap.
- Browser verification of the live campus produced 404s for `simulator.js` and `world.js`. Exact copies from the shipped portable pack are included in `site/campus/`, so the local mirror renders without those errors; the live host still needs them published.
- Outstanding action: the 14 broken live-host paths (12 downloads + `simulator.js` + `world.js`) can only be fixed by whoever publishes the `chatgpt.site` deployment (assets are not in this repo's deploy path and the local Cloudflare token cannot authenticate). Publish them from this repo's `site/campus/` directory, then re-run the mirror script and confirm zero download failures. The crawl also logs one non-asset `/campus/media/` directory 404 from a CSS/JS reference; the media files themselves resolve.
- `https://yuta.ametroslearning.com/sign-in` is an external live Yuta link. No credentials, tokens or private learner data are included here.
- The experience is a faculty-rehearsal prototype: recorded demonstrations and worked examples are labelled as such; nothing here asserts validated institutional outcomes.
- Live site serves `noindex,nofollow`; this mirror preserves that metadata. Repository visibility was flipped to PUBLIC on 2026-11-29 with explicit approval; a secret-pattern scan found no credentials, tokens, private keys or passwords in tracked content. Re-privatize if institutional review requires it.

## Verification

```bash
sha256sum -c MANIFEST.sha256 | grep -v ': OK' || echo 'all checksums OK'
python3 -m json.tool site/MIRROR-MANIFEST.json >/dev/null && echo 'manifest JSON OK'
```
