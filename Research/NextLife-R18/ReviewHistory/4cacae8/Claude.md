<!-- Provider response, with session locators removed where present. -->

# Pre-submission review: Round 18 candidate

**Evaluated version:** candidate commit `4cacae84…6860`, English HTML SHA-256 `a2d61e2a…a15b`, with the author response and selected trace CSV. I read the full English text supplied in this packet. I did not open any linked repository, prototype, log or reference, and I cannot verify the hashes or the Turkish version. Everything below is judged from the packet text alone. Citation details I mention from my own knowledge are unverified against the links.

**Disclosure:** Claude is one of the four named contributing tools, so I am not independent of the case. Treat this as one more AI assessment, not peer review.

## Strengths

1. **Claim discipline.** The manuscript repeatedly separates design inventory (66 views, 266 modeled handoffs), reported technical checks, and unmeasured human outcomes. The 24-instance arithmetic (4 × 2 × 3) is stated correctly and explicitly disclaimed as not being a participant count or a set of distinct measures.
2. **Honest threats to validity.** §2.1, §2.5 and §4.1 name the uneven model context, post hoc coding, single coder, author-led design and selection of patches. Table 3 gives falsification conditions.
3. **Useful conceptual separation.** Keeping "evidence of human benefit" and "right to human review" in separate fields (§2.5), together with the queue-versus-enrollment example, is a clear and reusable idea.
4. **Unresolved items are shown.** The CSV includes unresolved (TR05), planned (TR07) and rejected (TR06) rows rather than only successes.

## Major concerns

**M1. The 24 checks overstate mechanism evidence (Abstract; §2.2; §3.2; E6).** Only 8 of the 24 instances (one candidate-specific assertion × 4 candidates × 2 widths) exercise a refinement. The other 16 are generic load and open-Detailed checks. Report "8 mechanism-specific and 16 shared checks" in the abstract. Also state whether the unmodified baseline was run through the same suite, since without it there is no regression evidence. The log has no browser version, timings, failed runs or executable harness. Release the harness with a fixed commit or DOI. Without it, E6 is an assertion list, not reproducible verification.

**M2. Who wrote and ran the checks is not stated (§2.2, §2.4, E6).** If each model, or the author, wrote the assertion for its own patch, this is self-verification. §4.1 also says owner feedback changed "what counted as a passing check", which is circular. State authorship of each assertion and whether any were written before the patches. Add a short limitation if they were not.

**M3. The traceability chains do not meet the paper's own rule (§2.5; Table 1; §3.3; CSV).** §2.5 requires one designated origin. But the same ChatGPT mechanism is traced to R06/R17 in Table 1 row 1, R17/R18 in row 3, R06/R09 in §3.3, and R06/R09 plus the R18 brief in TR01. Gemini (TR02) is traced to R14, which concerns evidence, appeal and approval, not connection feedback. Claude and Codex trace only to the clarified R18 brief, written by the human author after the baseline existed. So RQ1 ("from deliberation to module-level design") is demonstrated for at most one chain. Fix by naming one origin per row, quoting the resolution text, and saying plainly which refinements derive from the brief rather than from deliberation. Add a second coder on the 4 verified rows and report agreement. That is feasible without new data.

**M4. The model comparison is under-specified and partly mis-framed (§2.1; RQ2; title).** RQ2 says contributions are "constrained to a common baseline", yet §2.1 concedes different prompts, attachments, excerpts, retries and surfaces. Retained patches are the survivors of an unreported selection ("retained because they improved the design"). Model names, versions, dates, settings and the number of attempts per tool are missing. Codex (a coding agent) and the chat models are not comparable treatments. Add a provenance table (tool, version or identifier, date, surface, inputs, attempts, retained or rejected). Reword RQ2 as descriptive. Consider removing the four vendor names from the title or placing them after the colon with "tools" language.

**M5. Ethics and provenance of the NextAgora discussions (§2.3).** The paper says no participant data are collected, but the core evidence is 17 rounds of "human deliberation." Say who contributed, whether any contributor beyond the author is identifiable in the public archive, and what consent or institutional position applies to publishing it. Also state the status of the institution and real NextLife module referenced in §4.1 ("separately documented operational implementation"), which is dangling. Either document it or delete the sentence.

**M6. Paper type and contribution are not yet fit for a design-science journal.** There is no evaluation beyond artificial formative checks, so the knowledge contribution needs positioning (for example against Gregor and Hevner's contribution types, and FEDS as an "artificial, ex ante" evaluation episode; FEDS is cited but not used). Related work does not cover the paper's titled topic, software development with AI assistance, and covers requirements traceability with a single 1994 source. Add modern traceability work (for example Cleland-Huang et al., 2014) and empirical AI-assisted development and accessibility-testing literature. Verify any addition before citing. As written, a design-science venue would likely expect evaluation. A research note or exploratory case venue is the honest fit.

## Minor concerns

- **Abstract accessibility wording:** "kept connection feedback mounted for assistive technologies" implies an assistive-technology benefit. Say "kept a live region mounted; no screen-reader testing."
- **Language scope:** checks used only the English design, yet a Turkish version exists. State that Turkish interface behavior and parity are untested.
- **Commit proliferation:** E1 to E6, the archive link and the candidate each pin a different commit. Provide one tagged release or DOI. The E1 path ends in `/rands`, which looks truncated or mistyped. Please check it.
- **Citation style:** numeric [1]–[7], author-year and [E1]–[E6] are mixed. Pick one scheme. In-text numbers appear to follow reference-list order, but the list is unnumbered. The first several references match my recollection of their volumes and pages. Kremer Sott (2026) I cannot confirm.
- **Module names:** NextApproval appears in the CSV but is never defined in the text. Define all module names once.
- **Process language:** "Round 18", "editorial working revision" and the author-response framing need removal or an explanatory paragraph for external readers.
- **§4.2:** the decision record is a proposition, not a finding. Label it as such.
- **AI-assistance disclosure:** it is buried in the data section. Put a short statement up front covering the four drafting tools, the editorial selection, the AI pre-submission reviews, and human responsibility.

## Non-negotiable evidence for a target journal

1. A released, runnable verification harness plus a log with versions and failures.
2. A tool and version provenance table, with all attempts, retained and rejected.
3. Independent coding of the traced chains with reported agreement.
4. An ethics and provenance statement covering all deliberation contributors.
5. Either some human or expert evaluation, or a venue explicitly accepting a formative, no-human-evidence case.

## Conclusion

**MAJOR REVISION REQUIRED.** The claims are carefully bounded, which is a real strength, but the evidence base has issues that need fixing before submission as a design-science article: inflated check counts, undocumented authorship of checks, inconsistent origin tracing, missing tool provenance and unresolved ethics scope. If the manuscript is retargeted to a short exploratory case or research-note venue and M1 to M5 are fixed, a MINOR REVISION verdict would be plausible.
