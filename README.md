# HCT × Ametros — Fieldwork pilot readiness site

Recoverable source mirror of the live **Fieldwork · HCT × Ametros Pilot Readiness** experience, plus the unpacked portable presentation pack and ecosystem interconnect. This is a source-of-truth snapshot for IDE iteration — not a redesign and not a fabricated rebuild.

**Published mirror:** https://hardonian.github.io/hct-ametros-fieldwork/ — GitHub Pages build of this repository. `scripts/build-pages.py` rewrites the live host's absolute paths to repository-relative paths without editing source files. The hub, `/campus/` (`/site/campus/`), `/portable/`, and all downloaded assets work from the Pages URL.

**Go-live runbook:** See [docs/GO_LIVE_READINESS.md](docs/GO_LIVE_READINESS.md) for what is technically complete vs. the external institutional gates required before student enrolment.

Known limitation: `site/workspace/` is a Next.js snapshot. Its lazy chunks and `/api/workspace` endpoint assume a root-hosted dynamic application, so on the static Pages subpath the workspace shows its mirrored content but an API error banner. Interactive record editing is not available in the static mirror; the authoritative dynamic service remains the hosted site.

**Iterable live application:** https://hardonian.github.io/apex-career-readiness/ — GitHub Pages build of the APEX app. This mirror remains the source-of-truth snapshot; the Pages site is the working product.

## Connected repositories

Canonical relationship and trust boundaries: [`Hardonian/apex-career-readiness/docs/REPO-MAP.md`](https://github.com/Hardonian/apex-career-readiness/blob/main/docs/REPO-MAP.md) (plus [docs/ECOSYSTEM_ARCHITECTURE.md](docs/ECOSYSTEM_ARCHITECTURE.md) and [ECOSYSTEM.json](ECOSYSTEM.json) in this repo).

| Repository | Visibility | Role |
|---|---|---|
| [`Hardonian/hct-ametros-fieldwork`](https://github.com/Hardonian/hct-ametros-fieldwork) | PUBLIC | Verbatim mirror of live Fieldwork `/campus/` & `/workspace/`, `EV-008` media recordings, and fictional Omar / Marian rehearsal pack (`ECOSYSTEM.json`) |
| [`Hardonian/apex-career-readiness`](https://github.com/Hardonian/apex-career-readiness) | PUBLIC | Full interactive Project APEX simulation (React + TypeScript + Three.js): 6 modes, 6 zones, commercial simulator, 9-gate DAG board |
| [`Hardonian/apex-readiness-evidence`](https://github.com/Hardonian/apex-readiness-evidence) | PRIVATE | Private SHA-256 vault for authoritative institutional HCT source PDFs (`DOC-01`–`DOC-06`, currently `0/6`); exports zero-PII `verification.json` receipts |

Adjacent Future Horizon reference repositories (`Cred-bridge`, `WorkWorld`, `workflow-pilot-evidence`, `Venture4ward`) are catalogued in `ECOSYSTEM.json` as non-pilot references only. Nothing in this mirror promotes a pilot gate or asserts a validated outcome.

## Provenance

- Live host: https://hct-ametros-readiness.hardonia.chatgpt.site
- Campus entry: `/campus/` (apex 307s there)
- Workspace entry: `/workspace`
- Mirrored: 2026-11-29 (UTC), same-origin assets only
- Reference conversation: https://chatgpt.com/share/6b0a14a8-6e94-83ea-a354-bcff59c670f9

`site/MIRROR-MANIFEST.json` records every fetched path, source URL, byte count and SHA-256, plus the 12 download 404s and 1 non-asset `/campus/media/` directory 404 found while crawling. Cloudflare's runtime-injected challenge script was stripped from mirrored HTML; the original `noindex,nofollow` meta tag was preserved.

## Layout

```
index.html                   local Ecosystem Hub linking /campus/, /portable/, /workspace/ & APEX
ECOSYSTEM.json               machine-readable repo map, EV-008 media hashes & doc crosswalk
docs/ECOSYSTEM_ARCHITECTURE.md  architecture, boundaries & live-host remediation checklist
site/campus/                 exact live campus HTML/JS + restored CSS/JS/PDF/VTT assets from portable/
site/workspace/              exact live pilot-readiness SSR workspace snapshot
site/campus/downloads/       local copies of the 12 files the live host 404s on
site/campus/files/           complete rehearsal PDFs/CSV/ZIPs referenced by campus.js Briefing dock
portable/                    unpacked Fieldwork-Presentation.zip — full offline pack
scripts/serve.py             unified local server routing /, /campus/, /portable/, /workspace/
scripts/verify.py            checksum, JSON, zero-404 asset parity, hygiene & sibling verifier
scripts/mirror-live-site.py  repeatable mirror tool (stdlib only)
MANIFEST.sha256              checksums for every committed file
```

## Run locally

Serve the unified ecosystem (routes `/`, `/campus/`, `/portable/`, `/workspace/` on a single port):

```bash
python3 scripts/serve.py
# Hub:      http://127.0.0.1:8080/
# Campus:   http://127.0.0.1:8080/campus/
# Portable: http://127.0.0.1:8080/portable/
```

Or serve `portable/` standalone:

```bash
python3 -m http.server 8081 --directory portable
```

Refresh the mirror from the live host:

```bash
python3 scripts/mirror-live-site.py site
python3 scripts/verify.py --update-manifest
```

## Evidence gaps (honest baseline)

- `persona-data.json` references 12 `/campus/downloads/*.pdf|zip` paths (plus `omar-06-counts.csv` in `portable/files/` and `campus.js` Briefing dock links under `files/`) that return **404 on the live host**. Working copies are supplied under both `site/campus/downloads/` and `site/campus/files/` from the portable pack so the local mirror runs with zero 404s.
- Browser verification of the live campus produced 404s for `simulator.js` and `world.js`, and `campus.js` dynamically loads `workshop.css` and `leadership.css`. Exact copies from the shipped portable pack are included in `site/campus/`.
- Outstanding action: the 14 broken live-host paths (12 downloads + `simulator.js` + `world.js`, along with `workshop.css`, `leadership.css`, and `media/*-chapters.vtt` from `site/campus/`) can only be fixed by whoever publishes the `chatgpt.site` deployment (assets are not in this repo's deploy path and the local Cloudflare token cannot authenticate). Publish them from this repo's `site/campus/` directory, then re-run `scripts/mirror-live-site.py` and confirm zero download failures. The crawl also logs one non-asset `/campus/media/` directory 404 from a CSS/JS reference; the media files themselves resolve.
- `https://yuta.ametroslearning.com/sign-in` is an external live Yuta link. No credentials, tokens or private learner data are included here.
- The experience is a faculty-rehearsal prototype: fictional Omar Haddad / Marian Mansour materials (`omar-*` / `marian-*` PDFs) and the `24/28` worked example never satisfy `DOC-01`–`DOC-06` in `Hardonian/apex-readiness-evidence` or pass pilot gate `G-05`.
- Live site serves `noindex,nofollow`; this mirror preserves that metadata. Repository visibility was flipped to PUBLIC on 2026-11-29 with explicit approval; a secret-pattern scan found no credentials, tokens, private keys or passwords in tracked content. Re-privatize if institutional review requires it.

## Verification

```bash
python3 scripts/verify.py
# Or when apex-career-readiness and apex-readiness-evidence are checked out as siblings:
python3 scripts/verify.py --check-siblings
```
