# NextAgora Round 18 human-baseline behavioral comparison
The English interactive human baseline is from [NextAgora commit 75aeb3db2605e0308c8634aa4fa53caeb1f4ebfb](https://github.com/human-centered-computing/nextagora/tree/75aeb3db2605e0308c8634aa4fa53caeb1f4ebfb/discussion/NA-00000000001/18/nextlife-module-analysis/human/r18-workspaces). The fixture manifest specifies the repository prefix and the Git blob ID, byte count, and SHA-256 of each of the 10 commit-pinned runtime files. Files were fetched by commit through the GitHub connector, then verified on disk before being served from a loopback-only allowlist.

This comparator applies the four variant-specific behavioral criteria from the [retrospective audit](../README.md), at 390 and 1440 CSS pixels, to the same human baseline. Eight freshly opened contexts were used, one per criterion × width. Paired procedures use matching default cases and controls, except when the tested selector or attribute does not exist on the baseline: the baseline probe records that absence and tests the equivalent existing behavior where possible. Each context verified a healthy English baseline: 66 module buttons, initially collapsed analysis, and a visible analysis body after activating Detailed. The readiness checks are not counted as baseline probe results. The SHA-256 of the earlier comparison script is recorded in `baseline-results.json`.

## Results
0 full criterion matches, 8 observed nonmatches and 0 not run. The baseline loaded and each test procedure completed. FAIL in stdout means that an artifact did not match the stricter, feature-specific criterion; it does not mean the baseline broke or the replay itself failed. Both widths showed the same observations.

| Variant-specific criterion applied to the human baseline | Behavior already present | What kept the baseline from a full match |
| --- | --- | --- |
| ChatGPT: three separate sample outcomes | Voice, Support and Project all opened and displayed their respective distinct sample IDs. | None displayed the corresponding “Before calling this resolved” question. |
| Codex: summary in both modes | The same NextLife purpose appeared in the **analysis footer** in both views. | The purpose summary was absent at the corresponding location near the title in both views. |
| Gemini: mounted result and retained focus | The polite live output element was already attached to the DOM and remained the same element. An Enter-triggered simulated handoff populated it while keeping button focus. | The element was initially hidden and lacked `aria-atomic`. The patch changes initial exposure and atomicity; it did not originate focus retention or node identity. Neither audit observed assistive-technology speech. |
| Claude: search by purpose and reset | NextShield was found by its name. Clearing the filter returned all 66 buttons. | The phrase “stops transfers” occurs in the pre-existing purpose summary, not the name/title; it returned no result. |

`baseline-results.json` contains observations at each width, including partial matches and diagnostics; `baseline-stdout.txt` preserves runner output. No external browser calls, failed HTTP responses, or uncaught page errors were observed. This comparator records feature differences on a known predecessor, not an estimate of impact or a controlled comparison of model capabilities. It must not be added to the 24 named checks on the refined variants.

## Run
Use the same Node/Playwright setup as [the refined-artifact audit](../README.md). The recorded run used headless desktop Chrome 159.0.8154.107, Playwright 1.58.2, Node 24.16.0, Darwin 25.6.0 x64, en-US locale, a 900 CSS-pixel viewport height, and device scale factor 1. The site is served only on loopback and other browser origins are blocked. At 390 CSS pixels this is still desktop headless emulation, not a physical phone or assistive-technology test.

```sh
PLAYWRIGHT_MODULE=/absolute/path/to/node_modules/playwright \
CHROME_PATH=/absolute/path/to/chrome \
REPORT=/tmp/nextagora-r18-baseline-results.json \
node reproduce-baseline.cjs
```

A fixture mismatch aborts before browser execution. A not-run criterion produces a nonzero exit status; a completed behavioral nonmatch is an audit observation, not an execution error. Supply `REPORT` to preserve the historical report.
