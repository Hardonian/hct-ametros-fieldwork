# Career Readiness Ecosystem Architecture

Three repositories on `Hardonian` work together to separate **verbatim live-host preservation & media**, **interactive simulation & decision governance**, and **private institutional source verification**.

## Topology

```mermaid
flowchart LR
  LIVE["Live Host\nhct-ametros-readiness.hardonia.chatgpt.site"] -->|mirror-live-site.py| FW["Hardonian/hct-ametros-fieldwork\n(PUBLIC: mirror, media shard, fictional pack)"]
  HCT["HCT Data Owner\n(6 institutional PDFs)"] -->|verify_sources.py --lock| EV["Hardonian/apex-readiness-evidence\n(PRIVATE: DOC-01..DOC-06 vault)"]
  EV -->|zero-PII verification.json\nnpm run sync:evidence| APEX["Hardonian/apex-career-readiness\n(PUBLIC: Project APEX 3D simulation)"]
  FW -.->|EV-001 & EV-008 provenance\nnever satisfies DOC-01..DOC-06| APEX
  ADJ["Adjacent Reference Repos\nCred-bridge · WorkWorld\nworkflow-pilot-evidence · Venture4ward"] -.->|Future Horizon only\nnot current HCT pilot| APEX
```

## Core Repositories

| Repository | Visibility | Role | Owns | Deliberately Excludes |
|---|---|---|---|---|
| [`Hardonian/hct-ametros-fieldwork`](https://github.com/Hardonian/hct-ametros-fieldwork) | **PUBLIC** | Verbatim source mirror & offline rehearsal shard | `site/campus/`, `site/workspace/`, `portable/`, `omar/archive/broll` MP4/VTT/TXT (`EV-008`), fictional Omar & Marian PDFs, `ECOSYSTEM.json` | Private HCT learner records, live Yuta credentials, validated scores |
| [`Hardonian/apex-career-readiness`](https://github.com/Hardonian/apex-career-readiness) | **PUBLIC** | Project APEX full simulation (React + TS + Vite + Three.js) | Typed single content layer (`src/content/`), 6 modes, 6 3D zones, commercial simulator, 9-gate DAG board, `vaultVerification.json` receipt | Raw source PDFs, large video binaries, learner PII, live API secrets |
| [`Hardonian/apex-readiness-evidence`](https://github.com/Hardonian/apex-readiness-evidence) | **PRIVATE** | Cryptographic institutional source vault | `manifest.json`, `verify_sources.py`, `GATE_EVIDENCE_PROTOCOL.md`, gitignored `sources/` (`DOC-01`–`DOC-06`), zero-PII `verification.json` | Public demo packs, fictional PDFs, public build artifacts |

## Non-Negotiable Integrity Rules

1. **Authoritative baseline stays intact**: `0 / 9` pilot gates verified, `0 / 21` workspace evidence records verified, `0 / 6` institutional source PDFs present in the private vault, and `productionReadiness = "not assessed"`.
2. **Fictional rehearsal vs. institutional vault**: The Omar Haddad and Marian Mansour PDFs in `hct-ametros-fieldwork` are **fictional faculty rehearsal artifacts** (`rehearsalFictionalOnly: true`). They must **never** be placed into `apex-readiness-evidence/sources/` to satisfy `DOC-01`–`DOC-06`.
3. **Demonstration is not validation (`EV-006`, `EV-008`)**: The three film-room MP4 recordings (`omar.mp4`, `archive.mp4`, `broll.mp4`) and the illustrative `24 / 28` (`85.7%`) scorecard in `omar-07-scorecard.pdf` are teaching/rehearsal examples. Passing gate `G-05` requires an independently approved HCT competency rubric and assessor calibration record.
4. **Zero-PII handoff**: Only the strict allowlisted `verification.json` receipt (document IDs, filenames, byte sizes, SHA-256 digests, timestamps, status) crosses from `apex-readiness-evidence` into `apex-career-readiness`.

## Persona & Document Crosswalk

- **Omar Haddad** (`omar.mp4`, `omar-01-role.pdf`–`omar-07-scorecard.pdf`): Fictional English-language adaptation of the International Development Partnerships Co-op kit (originally named Scott Fraser) at Cedar Quay Partnerships (Toronto / Amman).
- **Marian Mansour** (`marian-01-role.pdf`–`marian-04-placement-report.pdf`): Fictional Dubai logistics dispatch handover learner newly adapted in the portable rehearsal pack for English/draft Arabic text parity.
- **Mariam & Ahmed** (`archive.mp4`): Illustrated archive recording in the Film room where **Mariam** is the avatar guide and **Ahmed** is the logistics learner. `apex-career-readiness` references this archive for its second learner workflow (`mariam`) while keeping Marian Mansour clearly distinguished.

## Live-Host Deployment Remediation Checklist

When deploying to `https://hct-ametros-readiness.hardonia.chatgpt.site`, the live host has 14 broken asset paths (12 `/campus/downloads/*` files + `simulator.js` + `world.js`, plus 1 non-asset `/campus/media/` directory reference), and `site/campus/` also includes `workshop.css`, `leadership.css`, `omar-06-counts.csv`, and two `-chapters.vtt` tracks from the portable pack for complete parity:

- Runtime scripts & styles: `simulator.js`, `world.js`, `workshop.css`, `leadership.css`
- Media chapter tracks: `media/omar-chapters.vtt`, `media/archive-chapters.vtt`
- `downloads/*` & `files/*` parity: `omar-01-role.pdf`, `omar-02-pre-resume.pdf`, `omar-03-post-resume.pdf`, `omar-04-placement-report.pdf`, `omar-05-partner-brief.pdf`, `omar-06-counts.csv`, `omar-07-scorecard.pdf`, `marian-01-role.pdf`, `marian-02-pre-resume.pdf`, `marian-03-post-resume.pdf`, `marian-04-placement-report.pdf`, `scott-demo-guide.pdf`, `career-readiness-demo-pack.zip`

## Adjacent Reference Repositories (Future Horizon Only)

The following repositories on `Hardonian` address adjacent architecture concepts and are **not** part of the active HCT × Ametros pilot baseline:

- [`Hardonian/Cred-bridge`](https://github.com/Hardonian/Cred-bridge) (PUBLIC): LTI 1.3 Advantage + 1EdTech CASE 1.1 + Open Badges 3.0 + CLR 2.0 credentialing reference.
- [`Hardonian/WorkWorld`](https://github.com/Hardonian/WorkWorld) (PUBLIC): Stateful operational work simulations graded on business state.
- [`Hardonian/workflow-pilot-evidence`](https://github.com/Hardonian/workflow-pilot-evidence) (PRIVATE): Offline manual-vs-assisted pilot evidence toolkit.
- [`Hardonian/Venture4ward`](https://github.com/Hardonian/Venture4ward) (PRIVATE): Lightweight interoperable LMS reference (VentureForge Academy).
