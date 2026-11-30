# Security & Evidence Boundary Policy

## Scope & Public/Private Boundary

- This repository (`Hardonian/hct-ametros-fieldwork`) is a **public verbatim mirror and fictional faculty rehearsal archive**.
- It deliberately contains **no live Yuta credentials, API tokens, private keys, or confidential learner PII**.
- Authoritative institutional HCT source PDFs (`DOC-01`–`DOC-06`) live strictly inside the permission-gated private vault (`Hardonian/apex-readiness-evidence`). Fictional `omar-*` and `marian-*` rehearsal PDFs in this repository must never be substituted for those slots.

## Indexing & Privacy Controls

- All HTML entrypoints preserve `<meta name="robots" content="noindex,nofollow">`, and `robots.txt` sets `Disallow: /` across the root and GitHub Pages bundle.
- `scripts/verify.py` runs automated secret-pattern and `noindex,nofollow` hygiene checks on every commit via CI.

## Reporting Issues

- Never open a public issue containing credentials, institutional learner records, or private Yuta sandbox details. Report security or boundary concerns directly to the repository owner (`Hardonian`).
