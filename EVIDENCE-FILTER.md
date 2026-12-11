# NextArticle evidence and contribution filter

[English](EVIDENCE-FILTER.md) · [Türkçe](EVIDENCE-FILTER.tr.md) · [Workflow](WORKFLOW.md)

**Design standard, not an automated verifier.** NextArticle rechecks incoming claims, citations, data, tables and figures. **NextHome** supplies the human–AI collaboration method, and **NextHumanAI** optionally supports evidence review on **NextAI** technical infrastructure. [Independent human reviewers](PEER-REVIEW.md) apply the filter; ethics reviewers use NextEthics. AI may flag a concern; authorized people verify and decide.

![NextArticle evidence and contribution filter](assets/evidence-filter.svg)

1. **Record provenance:** claim ID and location, epistemic type (finding, inference, proposal/hypothesis or unknown), contribution origin (human, AI or joint), AI role where relevant, and source/data IDs and revisions. **Authorship provenance is not evidence quality.** Apply the same tests to human and AI claims. Record task-level provenance internally; follow venue disclosure requirements in the manuscript.
2. **Check citation identity:** Compare authors, title, date, revision and DOI where available against the publisher or original record. Check corrections or retractions. An inaccessible source is unverified, not proven fabricated.
3. **Check claim–source fit:** Open the relevant page, passage, figure or table. Record exactly what the source supports; check population, conditions, scope and causal wording. Preserve counterevidence.
4. **Check data and derivation:** Verify the collection scope and permissions, sample, timestamps, versions, transformations and measurements. An authorized reviewer should be able to trace material numbers and figures to their source. Distinguish examples, synthetic data and simulations from observations.
5. **Record a human decision:** Keep reviewer, date, exact revision, reason and correction link. A contributor cannot independently approve their own work. Reopen affected checks when claims, data, permissions or cited revisions change.

| Decision | Outcome |
| --- | --- |
| **Verified** | Retain only within supported scope and limitations. |
| **Proposal or hypothesis** | Keep as labeled, with contribution provenance, never as a finding. |
| **Revise or hold** | Resolve inaccessible sources, citation mismatch or untraceable data before using them as findings. |
| **Remove or escalate** | Remove confirmed fabrication, retain an audit record and notify the authorized reviewer. Do not use unauthorized data. |

**Export gate:** Fix, remove or narrow any material unresolved empirical claim. A responsible human approves the final revision and applicable permissions. The filter does not replace ethics or peer review and cannot submit a manuscript.

**Example:** Without an experiment, remove “three-center deliberation reduced review errors by 30%.” “We will test whether three-center deliberation reduces errors” can remain a labeled hypothesis with provenance.
