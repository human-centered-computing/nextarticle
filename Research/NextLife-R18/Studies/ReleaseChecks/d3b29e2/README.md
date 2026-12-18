# R18 · Frozen three-study archive check

Candidate `d3b29e23bf63878d6dd68987f1f60fa166f38f4f` in NextArticle (18 December 2026, Türkiye time). This is a technical preflight of the existing archive; it does not revise, publish, distribute or approve any manuscript.

## Re-run

Obtain the public NextArticle repository and preserve the target revision’s raw UTF-8 bytes. From a clean checkout, extract the exact candidate, e.g. `git worktree add --detach /tmp/r18-candidate d3b29e23bf63878d6dd68987f1f60fa166f38f4f`. Keep this check directory from its own revision outside the candidate tree. Run `python3 check.py /tmp/r18-candidate` and compare with [result.json](result.json); inputs and expected file identities are in [manifest.json](manifest.json). Do not substitute the current main branch for the exact candidate. The script does not fetch or visit external links.

An isolated connector-fetched copy passed: six Turkish/English editions, 27 exact Git blobs (including the six editions), 172 in-page anchor uses, 60 repository-relative link uses to 27 targets, and four cross-file fragments. The same script rejected an extra newline in a throwaway expected HTML file as a Git blob mismatch. This is an integrity check, not a citation-content review, a language/translation certification, a live site check, a test of 268 external link uses, or an exhaustive privacy clearance. The checks flag private NextEvidence links and literal localhost/file links in manuscript anchors, not every potential disclosure.

## Open conditions by study

- **Interface:** implement and verify a user-role task against the exact served module candidate before asserting operational effects. Verified CI and synthetic access cases do not establish real screen-reader behavior, deployment or human benefit.
- **Learning:** independent adoption or transfer evidence is absent. The formative worksheet is not a completed lesson or an effectiveness study. Do not collect participant data without the applicable prior review and consent. Do not convert a voluntary teaching exercise or an owner relay into a registered research outcome.
- **Academic process:** documentary replay is inspectable, but case selection and coding are author-associated. Independent assessment is still open; empirical claims about efficiency, adoption or review quality would need evidence appropriate to the claim.

## Venue and rights preflight

[Clarivate ISSN 0164-1212](https://mjl.clarivate.com/home?hide_exact_match_fl=true&issn=0164-1212) lists the Journal of Systems and Software in SCIE. Its [publisher author guide](https://www.sciencedirect.com/journal/journal-of-systems-and-software/publish/guide-for-authors) describes a short emerging-idea track and values preliminary evidence. That can justify considering a narrowly scoped software-engineering methods paper, not declaring a paper journal-ready or assigning the same venue to all three. See also [Elsevier's publishing-ethics policy](https://www.elsevier.com/about/policies-and-standards/publishing-ethics). Verify article-specific overlap, exact version, language, artifacts, preprint/disclosure and submission terms before any authorized circulation. A public GitHub draft must not be hidden in a submission declaration; this repository archive is not an authorized NextArticle Pages publication.

Do not carry forward any older provider review as approval on this pin. No packet was circulated in this check. NextEthics and intended venue, responsible author, applicable consent and review/release conditions remain separate.
