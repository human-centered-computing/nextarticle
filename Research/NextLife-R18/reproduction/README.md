# NextAgora Round 18: retrospective reproduction
This local audit re-executes independently written browser checks corresponding to the **24 named assertions** reported for the four synthetic NextDesign refinements in [NextAgora commit 2942f3b61e7e34404bc52242122ab35ede678820](https://github.com/human-centered-computing/nextagora/commit/2942f3b61e7e34404bc52242122ab35ede678820). It is not the original runner, a replication of the original execution environment, an audit of model interactions, or a test with people.

## Inputs and correspondence
- `fixtures/` holds 40 pinned static runtime files: English HTML, CSS, JavaScript, and locale data for each variant. It also contains the pinned `refinement-browser-checks.txt`. The archive here is the fixture subset needed to run the checks, not a clone of the entire website or a record of its other locales.
- `fixture-manifest.json` maps each fixture to its path at the pinned commit, Git blob ID, size, and SHA-256. Fixture bytes were fetched through GitHub's commit-specific file connector; the Git blob ID was verified against the returned bytes before saving, then both digests were checked again before serving the fixtures.
- The pinned test log is byte-identical to `original-check-record.txt`. The four previously collected public HTML entry files (top-level `chatgpt.html`, etc.) also match their respective pinned HTML files byte-for-byte. Only the pinned files are executed by the new runner.
- Each of the eight fresh browser contexts has a 390 × 900 or 1440 × 900 CSS-pixel viewport, en-US locale, and device scale factor 1. The runner serves the manifest allowlist on loopback, blocks other browser destinations, and runs with service workers disabled. Model provider APIs, production servers, and user accounts are not accessed.

| Check label | New operationalization |
| --- | --- |
| 66 entries | English page loads; count the 66 directory buttons carrying a module identifier. |
| Detailed opens analysis | With fresh storage, the disclosure is initially closed; selecting Detailed opens the native disclosure and displays the analysis body. |
| ChatGPT: three separate sample outcomes | Fill and submit Voice, Support, and Project fixtures; assert distinct synthetic record labels and three different follow-up questions about whether the problem was resolved. |
| Codex: summary in both modes | On NextLife, compare the same nonempty module-purpose summary in Simple and Detailed. This does not test every module. |
| Gemini: mounted result and retained focus | In the default authorized/current fixture, check the initially empty atomic polite live region. Activate via Enter; require the same node to remain mounted, show a synthetic handoff result, and retain focus on the trigger. No screen-reader audio or assistive-technology conformance test. |
| Claude: search by purpose and reset | Search for “stops transfers,” found in the NextShield purpose summary but not its name/title; require NextShield as the result, then clear the search and require 66 buttons again. No human findability or search benchmarking. |

## Run
The runner is dependency-light except for Playwright. With Playwright 1.58.2 installed in this directory or available on the Node module path and a corresponding Playwright Chromium installed, run `node reproduce-r18.cjs`. Alternatively set an absolute Chrome executable and a preinstalled Playwright module directory:

```sh
PLAYWRIGHT_MODULE=/absolute/path/to/node_modules/playwright \
CHROME_PATH=/absolute/path/to/chrome \
REPORT=/tmp/nextagora-r18-reproduction.json \
node reproduce-r18.cjs
```

The runner records failed assertions instead of dropping them, counts unrun checks separately, compares its check labels to the original log, and returns a nonzero exit code on failures or missing coverage. A digest mismatch aborts before the browser launches. If `REPORT` is not set, the runner writes `reproduction-results.json` in this directory; set a different output to preserve the historical report. The script reads only the local fixture bytes and does not download data during a run.

## Recorded result
On 2026-12-17 at 17:17:52 UTC, **24 passed, 0 failed, and 0 were unrun**. The new labels match all 24 historical labels. No blocked external requests, runtime page errors, or HTTP errors were recorded across the eight contexts during automation. This run used Node 24.16.0, Playwright 1.58.2, headless desktop Chrome 159.0.8154.107, and Darwin 25.6.0 x64. See `reproduction-results.json` for per-assertion observations and diagnostics, and `SHA256SUMS` for the local audit materials excluding that checksum file itself.

The finding is limited to the listed synthetic interface checks in this environment. It is not evidence of completed enrollment, production authorization or accessibility conformance, real human outcomes, model superiority, or usability. A 390px viewport is not a test on a physical mobile device. Neither historical execution time nor historical failures can be inferred from this run.

### Instrumented repeat of the candidate checks

`reproduce-r18-initial-state.cjs` uses the same fixtures and assertion predicates as the previous candidate replay. It additionally serializes the existing Gemini output node’s initial text and hidden attribute. Run it with the same environment and set `REPORT=initial-state-results.json` to prevent overwriting the prior report. The separate instrumented result was 24 passed, 0 failed, 0 unrun; neither this repeat nor the recorded DOM state establishes audible announcements or accessibility conformance. See `initial-state-results.json`.
