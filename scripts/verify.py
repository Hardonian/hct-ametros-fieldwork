#!/usr/bin/env python3
"""Integrity, zero-404 asset parity, hygiene, and cross-repo verifier.

Usage:
  python3 scripts/verify.py                    # verify manifest, JSON, assets, hygiene
  python3 scripts/verify.py --check-siblings   # also check sibling apex-* repos if present
  python3 scripts/verify.py --update-manifest  # regenerate MANIFEST.sha256 (LF endings)
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = ROOT / "MANIFEST.sha256"
SKIP_DIRS = {".git", "__pycache__", ".venv", "node_modules"}

SECRET_PATTERNS = [
    ("private-key", re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----")),
    ("github-pat", re.compile(r"\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b")),
    ("github-fine-pat", re.compile(r"\bgithub_pat_[A-Za-z0-9_]{20,}\b")),
    ("openai-key", re.compile(r"\bsk-(?:proj-)?[A-Za-z0-9_-]{24,}\b")),
]

TEXT_EXTENSIONS = {
    ".md", ".json", ".html", ".css", ".js", ".mjs", ".ts", ".tsx",
    ".py", ".yml", ".yaml", ".txt", ".vtt", ".svg", ".csv", ".gitattributes",
}


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def iter_repo_files(root: Path = ROOT) -> list[Path]:
    files: list[Path] = []
    for p in root.rglob("*"):
        if not p.is_file():
            continue
        rel_parts = p.relative_to(root).parts
        if any(part in SKIP_DIRS for part in rel_parts):
            continue
        if p.name == "MANIFEST.sha256":
            continue
        files.append(p)
    files.sort(key=lambda p: p.relative_to(root).as_posix())
    return files


def update_manifest() -> int:
    lines: list[str] = []
    for p in iter_repo_files():
        rel = "./" + p.relative_to(ROOT).as_posix()
        lines.append(f"{sha256_file(p)}  {rel}")
    MANIFEST_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")
    print(f"Updated {MANIFEST_PATH.name} with {len(lines)} entries.")
    return 0


def check_manifest(errors: list[str]) -> int:
    if not MANIFEST_PATH.is_file():
        errors.append("MANIFEST.sha256 is missing.")
        return 0
    expected: dict[str, str] = {}
    for lineno, line in enumerate(MANIFEST_PATH.read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip():
            continue
        if "  " not in line:
            errors.append(f"MANIFEST.sha256 line {lineno} malformed: {line!r}")
            continue
        digest, rel = line.split("  ", 1)
        rel_norm = rel[2:] if rel.startswith("./") else rel
        expected[rel_norm] = digest

    actual_files = {p.relative_to(ROOT).as_posix(): p for p in iter_repo_files()}
    for rel, digest in sorted(expected.items()):
        p = actual_files.get(rel)
        if p is None:
            errors.append(f"Missing manifested file: {rel}")
            continue
        actual_digest = sha256_file(p)
        if actual_digest != digest:
            errors.append(f"Checksum mismatch for {rel}: expected {digest}, got {actual_digest}")

    for rel in sorted(actual_files.keys() - expected.keys()):
        errors.append(f"Unmanifested file on disk (run --update-manifest): {rel}")

    return len(expected)


def load_json(rel: str, errors: list[str]) -> Any:
    p = ROOT / rel
    if not p.is_file():
        errors.append(f"Required JSON missing: {rel}")
        return None
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception as exc:
        errors.append(f"Invalid JSON in {rel}: {exc}")
        return None


def check_asset_set(base_rel: str, pdata: dict[str, Any], errors: list[str]) -> None:
    base = ROOT / base_rel
    required_runtime = [
        "index.html", "mark.svg", "campus.css", "workshop.css", "leadership.css",
        "campus.js", "simulator.js", "world.js", "workshop.js", "leadership.js",
        "documents.js", "campus-map.webp", "persona-data.json",
    ]
    for name in required_runtime:
        p = base / name
        if not p.is_file() or p.stat().st_size == 0:
            errors.append(f"Missing or empty runtime asset: {base_rel}/{name}")

    media_names = [
        "omar.mp4", "omar.jpg", "omar.vtt", "omar.txt", "omar-chapters.vtt",
        "archive.mp4", "archive.jpg", "archive.vtt", "archive.txt", "archive-chapters.vtt",
        "broll.mp4", "broll.jpg", "broll.vtt", "broll.txt",
    ]
    for m in media_names:
        p = base / "media" / m
        if not p.is_file() or p.stat().st_size == 0:
            errors.append(f"Missing or empty media asset: {base_rel}/media/{m}")

    # Every download referenced by persona-data.json must exist under files/
    expected_files: set[str] = {
        "Fieldwork-Presentation.zip" if base_rel == "site/campus" else "career-readiness-demo-pack.zip",
        "scott-demo-guide.pdf",
        "omar-07-scorecard.pdf",
        "career-readiness-demo-pack.zip",
    }
    for dl in pdata.get("downloads", []):
        expected_files.add(Path(dl["file"]).name)
    for persona in pdata.get("personas", []):
        for doc in persona.get("documents", []):
            expected_files.add(Path(doc["file"]).name)

    for fname in sorted(expected_files):
        fp = base / "files" / fname
        if not fp.is_file() or fp.stat().st_size == 0:
            errors.append(f"Missing or empty file referenced by {base_rel}: {base_rel}/files/{fname}")
        if base_rel == "site/campus" and fname != "Fieldwork-Presentation.zip":
            dp = base / "downloads" / fname
            if not dp.is_file() or dp.stat().st_size == 0:
                errors.append(f"Missing or empty download mirror: {base_rel}/downloads/{fname}")


def check_ecosystem(eco: dict[str, Any], errors: list[str]) -> None:
    baseline = eco.get("baseline", {})
    if baseline.get("gatesVerified") != 0 or baseline.get("gatesTotal") != 9:
        errors.append("ECOSYSTEM.json baseline must preserve 0/9 pilot gates verified.")
    if baseline.get("vaultDocsPresent") != 0 or baseline.get("vaultDocsRequired") != 6:
        errors.append("ECOSYSTEM.json baseline must preserve 0/6 vault documents present.")
    if baseline.get("demoOutcomesPassGates") is not False:
        errors.append("ECOSYSTEM.json baseline.demoOutcomesPassGates must be false.")

    media_shard = eco.get("mediaShard", {})
    for asset in media_shard.get("assets", []):
        p = ROOT / asset["path"]
        if not p.is_file():
            errors.append(f"ECOSYSTEM.json mediaShard missing file: {asset['path']}")
            continue
        b = p.read_bytes()
        if len(b) != asset["bytes"] or sha256_bytes(b) != asset["sha256"]:
            errors.append(f"ECOSYSTEM.json mediaShard mismatch for {asset['path']}")

    for doc in eco.get("documentCrosswalk", []):
        if doc.get("rehearsalFictionalOnly") is not True or doc.get("satisfiesVaultSlot") is not False:
            errors.append(f"ECOSYSTEM.json documentCrosswalk {doc.get('vaultDocId')} violates fictional/vault boundary.")


def check_hygiene(errors: list[str]) -> None:
    for p in iter_repo_files():
        if p.suffix.lower() not in TEXT_EXTENSIONS and p.name != ".gitattributes":
            continue
        rel = p.relative_to(ROOT).as_posix()
        text = p.read_text(encoding="utf-8", errors="replace")
        for label, pat in SECRET_PATTERNS:
            if pat.search(text):
                errors.append(f"Potential secret ({label}) detected in {rel}")
        if p.suffix.lower() == ".html":
            if "noindex" not in text.lower() or "nofollow" not in text.lower():
                errors.append(f"Missing noindex,nofollow meta tag in {rel}")


def check_siblings(eco: dict[str, Any], errors: list[str]) -> list[str]:
    notes: list[str] = []
    apex_dir = ROOT.parent / "apex-career-readiness"
    vault_dir = ROOT.parent / "apex-readiness-evidence"

    if vault_dir.is_dir():
        v_manifest = json.loads((vault_dir / "manifest.json").read_text(encoding="utf-8"))
        v_receipt = json.loads((vault_dir / "verification.json").read_text(encoding="utf-8"))
        v_ids = [d["id"] for d in v_manifest.get("documents", [])]
        eco_ids = [d["vaultDocId"] for d in eco.get("documentCrosswalk", [])]
        if v_ids != eco_ids:
            errors.append(f"Sibling vault DOC IDs {v_ids} != ECOSYSTEM.json {eco_ids}")
        if v_receipt.get("present") != eco["baseline"]["vaultDocsPresent"]:
            errors.append("Sibling vault verification.json present count mismatches ECOSYSTEM.json baseline.")
        notes.append(f"vault ({vault_dir.name}): {v_receipt['present']}/{v_receipt['required']} docs present")
    else:
        notes.append("vault (../apex-readiness-evidence): not checked out locally, skipped")

    if apex_dir.is_dir():
        app_receipt_path = apex_dir / "src" / "content" / "vaultVerification.json"
        if not app_receipt_path.is_file():
            errors.append("Sibling apex-career-readiness missing src/content/vaultVerification.json")
        else:
            app_receipt = json.loads(app_receipt_path.read_text(encoding="utf-8"))
            if vault_dir.is_dir():
                v_receipt = json.loads((vault_dir / "verification.json").read_text(encoding="utf-8"))
                if app_receipt != v_receipt:
                    errors.append("apex-career-readiness/src/content/vaultVerification.json is out of sync with apex-readiness-evidence/verification.json")
            if app_receipt.get("present") != eco["baseline"]["vaultDocsPresent"]:
                errors.append("apex-career-readiness vaultVerification.json present count mismatches ECOSYSTEM.json")
            notes.append(f"apex ({apex_dir.name}): receipt synced ({app_receipt['present']}/{app_receipt['required']})")
    else:
        notes.append("apex (../apex-career-readiness): not checked out locally, skipped")

    return notes


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Verify HCT x Ametros Fieldwork repository integrity")
    parser.add_argument("--update-manifest", action="store_true", help="Regenerate MANIFEST.sha256")
    parser.add_argument("--check-siblings", action="store_true", help="Also verify sibling apex-career-readiness and apex-readiness-evidence repos")
    args = parser.parse_args(argv)

    if args.update_manifest:
        return update_manifest()

    errors: list[str] = []
    manifest_count = check_manifest(errors)

    load_json("site/MIRROR-MANIFEST.json", errors)
    eco = load_json("ECOSYSTEM.json", errors)
    site_pdata = load_json("site/campus/persona-data.json", errors)
    port_pdata = load_json("portable/persona-data.json", errors)

    if isinstance(site_pdata, dict):
        check_asset_set("site/campus", site_pdata, errors)
    if isinstance(port_pdata, dict):
        check_asset_set("portable", port_pdata, errors)
    if isinstance(eco, dict):
        check_ecosystem(eco, errors)

    check_hygiene(errors)

    sibling_notes: list[str] = []
    if args.check_siblings and isinstance(eco, dict):
        sibling_notes = check_siblings(eco, errors)

    if errors:
        for err in errors:
            print(f"FAIL: {err}", file=sys.stderr)
        print(f"\nVerification failed with {len(errors)} error(s).", file=sys.stderr)
        return 1

    print(f"OK: {manifest_count} manifested files verified (SHA-256).")
    print("OK: site/campus/ and portable/ runtime assets, media, and downloads verified (zero local 404s).")
    print("OK: ECOSYSTEM.json invariants, mediaShard hashes, and secret/noindex hygiene verified.")
    for note in sibling_notes:
        print(f"OK: sibling {note}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
