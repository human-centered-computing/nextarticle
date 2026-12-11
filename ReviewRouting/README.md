# NextHumanAI review routing

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md)

1. **Review input:** freeze the manuscript revision and research-packet revision. Run citation identity and fit first. An AI in the NextHumanAI role may propose gaps, severity, source locations and actions using the [JSON contract](review-proposal.schema.json). Output is advisory, not an identity, approval, or dispatch instruction.
2. **Always offer three choices to the authorized human:** **Return to NextAgora** for missing research, **Return to NextArticle author** for local manuscript correction, or **Proceed to publication preparation**. The last starts an internal, permissioned preparation stage only; it does not publish, submit, authorize a data release, or remove independent review requirements.
3. **NextAgora route:** record the human decision on the exact revision. Prepare a public-safe gap summary with stable IDs, evidence boundaries, expected deliverables, criteria for a new packet, and what should not be reopened. Verify its visibility and exclude draft text, private references, data and reviewer notes. Reopen the same topic ID in a new numbered round. Preserve the original handoff and decision history.
4. **Author route:** keep the revision in NextArticle; attach scoped editing requests, then repeat affected checks after revision. Do not unnecessarily restart debate if the evidence and argument are sound but the writing or formatting needs work.
5. **Publication-preparation route:** independent human review must be complete and the reviewing identity must not match the author. A verified, authorized human decision and the required ethics and data releases are still prerequisites. The final manuscript and venue submission remain separate approval scopes.
6. **Re-entry:** NextAgora addresses the return report, checks readiness after each round, and respects the 100-round limit. It sends a new versioned report to the responsible author. Only an explicit **sufficient** decision on that packet allows a new handoff to NextArticle; older approval does not transfer.


The adapter only accepts a structured proposal from the model; a trusted application separately verifies human identity and permissions, persists the decision, and executes approved transitions. The CLI is a dry run: no repo edits, publication, or live integration.

`node ReviewRouting/route.mjs --test`

## New research handoff: format selection

After the author approves the exact research handoff, ask the author to select one or more [article formats](../Templates/LaTeX/README.md). Without a selection, keep format preparation pending. Record selections with the approved revision. Preparing a local package does not approve publication or change access.
