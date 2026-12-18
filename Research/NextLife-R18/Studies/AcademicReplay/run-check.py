#!/usr/bin/env python3
"""Verify the pinned NextAgora → NextArticle documentary example without network.

From a checkout containing this script:
  python3 run-check.py /path/to/fixtures
Extract fixtures as NAME (no suffix), using git show COMMIT:PATH in each repo.
Alternatively pipe a JSON object of exact UTF-8 fixture texts with --stdin-json.
Compare this command's stdout to run-output.json. This is not a browser rerun.
"""
from collections import Counter
import hashlib
import json
from pathlib import Path
import sys

def require(condition, label):
    if not condition:
        raise ValueError(label)

def check(manifest, files):
    for key, entry in manifest["sources"].items():
        data = files[key].encode("utf-8")
        ident = hashlib.sha1(f"blob {len(data)}\0".encode("ascii") + data).hexdigest()
        require(ident == entry["blob"], f"Git blob mismatch: {key}")
    report = json.loads(files["M2_POST"])
    accepted = json.loads(files["M2_ACCEPTED"])
    rejected = json.loads(files["M2_REJECTED"])
    for key, relative in [
        ("M2_ACCEPTED", "reproduction/symmetric-preview-results.json"),
        ("M2_REJECTED", "reproduction/symmetric-preview-initial-selector-failure.json"),
    ]:
        require(hashlib.sha256(files[key].encode("utf-8")).hexdigest()
                == report["inputs_and_outputs_sha256"][relative], f"SHA-256 mismatch: {key}")
    before_bad = Counter(x["status"] for x in rejected["results"])
    final = Counter(x["status"] for x in accepted["results"])
    keys = {(x["name"], x["width"], x["label"]) for x in accepted["results"]}
    require(final == {"PASS": 30} and len(keys) == 30, "accepted count or identity mismatch")
    require(before_bad == {"PASS": 20, "FAIL": 10}, "obsolete label count mismatch")
    require((report["superseded_selector_run"]["pass_labels"],
             report["superseded_selector_run"]["fail_labels"]) == (20, 10)
            and report["superseded_selector_run"]["inferential_use"].startswith("none"),
            "obsolete run not explicitly disclaimed")
    require(report["accepted_run"]["passes"] == final["PASS"]
            and report["accepted_run"]["failures"] == 0
            and report["accepted_run"]["time"] == accepted["at"], "E12 metadata mismatch")
    require(report["origin_candidate"] == manifest["sources"]["M2_PRE"]["commit"]
            and "30/30 passes" in files["M2_PRE"], "earlier result absent")
    require("not to replace it" in files["H18"]
            and all(x in files["H18"] for x in ("NextVoice", "NextSupport", "NextProject")),
            "human guardrail not found")
    require("Add a separately identified evidence entry" in files["M2_CODEX"]
            and "superseded for interpretation" in files["M2_CODEX"], "objection not found")
    require("Execute the proposed independent human documentary assessment" in files["M4_GEMINI"]
            and "not indispensable for the explicitly provisional worked demonstration" in files["M4_CODEX"],
            "difference in reviewer thresholds not found")
    require("Freeze one candidate per article" in files["W01"]
            and 'id="nextethics-repeatability"' not in files["PR81_BEFORE"]
            and 'id="nextethics-repeatability"' in files["PR81_AFTER"]
            and "Murat Delen directed" in files["PR81_RECORD"]
            and "No journal submission or article release" in files["PR81_RECORD"],
            "current-cycle revision or limit missing")
    return {
        "case": manifest["case"],
        "verified_git_blobs": len(manifest["sources"]),
        "verified_e12_sha256_files": 2,
        "accepted_synthetic_instances": 30,
        "obsolete_run_labels": {"PASS": 20, "FAIL": 10, "included_in_accepted_count": 0},
        "m2_disposition": "already reported in R18.18; separately accounted as E12 in R18.19",
        "m4_disposition": "different provisional thresholds; independent human check not performed",
        "pr81_disposition": "procedure added; no new assessment or publication claimed",
        "scope": "author-associated documentary check, not independent coding or new browser run",
    }

def main():
    if len(sys.argv) != 2:
        sys.exit("Provide a fixture directory or --stdin-json")
    manifest = json.loads(Path(__file__).with_name("source-manifest.json").read_text(encoding="utf-8"))
    files = (json.load(sys.stdin) if sys.argv[1] == "--stdin-json" else
             {key: (Path(sys.argv[1]) / key).read_bytes().decode("utf-8") for key in manifest["sources"]})
    print(json.dumps(check(manifest, files), ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()
