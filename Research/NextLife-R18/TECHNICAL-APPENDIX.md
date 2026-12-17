# Technical appendix: source search and retrospective test predicates
**Case under review:** NextLife Round 18 candidate `dba22bc1a93786ab106d6b0b3d3d00966fc9acb6`. This appendix documents the inspectable records and gives a **new, forward procedure** a reader can apply. It does not retroactively supply time logs, search terms, quotations, exact model inputs, or permissions that were never recorded.

**Applicability.** This appendix originated in the retrospective audit scoped to the earlier dba22bc manuscript and was packaged in b66f6c4. Its file identities, recorded environments and predicates apply to the unchanged replay evidence in this later manuscript. The separately dated, executed search is documented in [the bounded source audit](source-audit/BOUNDED-SOURCE-AUDIT.md). It does not alter the original scope or timestamps.

## A. What was supplied, what can be inspected, and what remains unknown
| Activity | Documented input or scope | Positive inspection evidence | Not established |
| --- | --- | --- | --- |
| Deliberation and variant production | Published R18 human proposal and clarified in-place brief; frozen human baseline; model-specific contribution records. | Retained patches can be inspected against pinned baseline and candidate sources. | Complete per-provider prompt, context, attachment, reading, and retry history; equivalent effective source exposure; whether each historical participant opened each linked source. |
| Primary trace audit | Positive references in `trace-locators.md`, which records commit-specific connector checks. | The round and line passages, module-analysis anchors, and baseline and variant code lines listed in that report are evidence of targeted inspection. | A file-open transcript, historical term list, exhaustive read of all round files, or evidence of historical absence. |
| Separate AI reconstruction | Analytical provenance records the four mechanism labels, pinned discussion R06/R09/R14/R17 (README, EVIDENCE, RESOLVE, available VIEWS), R18 analysis/brief, baseline, refinements, and original log as supplied scope. Primary table and prior reviewer conclusions were withheld. | The separate record gives source-specific locators (e.g., R09 EVIDENCE L12–14, R17 RESOLVE L3–8, R06 RESOLVE L3–5, R14 EVIDENCE L10–13) and file/line-level comparisons. These are positive references supporting a targeted reconstruction, not proof of an exhaustive open/read history. | Unlogged access, whether every supplied path was inspected, independent selection of cases, human double coding, inter-rater reliability. |
| dba22bc Codex assessment | Reviewer reports reading the embedded full English manuscript, author response, registry, both replay reports, baseline, separate AI reconstruction and provenance. | Reviewer discusses the embedded packet at the identified candidate version. | Reviewer explicitly did not open links, run code, verify hashes, inspect Turkish, or check the living index. |

A file named in a brief is **supplied**; a line range reproduced or grounded in a source-audit record is **positively referenced**; a successful current connector read is **currently retrievable**. Do not use any of these to infer the others. The two trace reports describe sources from overlapping documentary collections, not two independent participant or experimental datasets.

## B. Forward procedure for a challengeable bounded search
The purpose is to test whether an earlier source supports a **semantic concern**, whether it specifies the **same observable interaction**, and whether a **separate adoption decision** is evidenced. It is not a systematic review, an archive-wide absence claim, or a fresh finding.

### Freeze the source universe
1. Obtain byte-preserving copies from the public NextAgora repository at the exact commits below, not the current default branch. Record each repository path, Git blob ID and SHA-256. A missing or inaccessible path is an explicit retrieval gap. Never treat it as a negative search result.
2. Define **Tier 1 (antecedents)** as the four specified rounds and only their README, EVIDENCE, RESOLVE and VIEWS files. The pinned round root is [commit 22a98989…](https://github.com/human-centered-computing/nextagora/tree/22a98989fe5fcda1a94acda5d6a2d737166e08cf/NA-00000000001/rands). These are the cited rounds pertinent to need-first routing, queue/access and presentation, safeguards, and institutional outcome responsibilities. Inventory/first-line checks performed while writing this appendix are **not** a rerun of historical trace coding:

| Path under the pinned rounds root | Blob from targeted connector lookup |
| --- | --- |
| `rand-0006/README.md` | `28575b8832b6215f6897ea2e2e4e7742a68e561c` |
| `rand-0006/EVIDENCE.md` | `2173704bf2f45753adcb32451aaaf938e165cbf1` |
| `rand-0006/RESOLVE.md` | `13524bdf41ded785fd73489e3f0f20a714d0c7f7` |
| `rand-0006/VIEWS.md` | `c81a503dfd90c08c00be3822314be12ff2166c9d` |
| `rand-0009/README.md` | `01527df22cf121b7254ce71ba8802060af70f411` |
| `rand-0009/EVIDENCE.md` | `923f96e04271a05dcf2aa4fcee47481c0ddda11a` |
| `rand-0009/RESOLVE.md` | `61aea6653d6b448d54fcc9efa4977358cd043783` |
| `rand-0009/VIEWS.md` | `b8da9b0864e4b4c7c8434b4d55ef5a9d4498dfb6` |
| `rand-0014/README.md` | `004c44c4b6556db94439f2f67b4f13b17b8f99e3` |
| `rand-0014/EVIDENCE.md` | `b0f920a9bc28f703da937eba98889cb042f21562` |
| `rand-0014/RESOLVE.md` | `f01b0a1d0dc67dba26bc415fb1f76134a1c68d5b` |
| `rand-0014/VIEWS.md` | `ff0563f3b08921bcb0a76a68a36dccfc1a51c3fe` |
| `rand-0017/README.md` | `d02a2f444d0beffaa340903e1a91dd2bc550e617` |
| `rand-0017/EVIDENCE.md` | `7128ea3570946662d4b068a04d224a9866c26a3e` |
| `rand-0017/RESOLVE.md` | `81ea62e118809593532ecf6cb68d370de8442a1a` |
| `rand-0017/VIEWS.md` | Retrieval gap: no blob returned |

3. Add **Tier 2 (R18 authored scope)**: [all-module analysis](https://github.com/human-centered-computing/nextagora/blob/f0834484a2eb8ba91053c9300ccd052579f24e27/NA-00000000001/protocols/r16-r20/r18/evidence/NEXTLIFE-ALL-MODULES-ANALYSIS.md); [human proposal](https://github.com/human-centered-computing/nextagora/blob/2e8ffdf16e793b3ca78011f75465ef6461c96188/NA-00000000001/protocols/r16-r20/r18/evidence/HUMAN-PROPOSAL.md); [clarified brief](https://github.com/human-centered-computing/nextagora/blob/2e8ffdf16e793b3ca78011f75465ef6461c96188/NA-00000000001/protocols/r16-r20/r18/evidence/REDESIGN-BRIEF.md). The clarified brief governs the intended comparison scope, not institutional approval.
4. Use **Tier 3 (implementation/verification)** only to identify changes, scope, and checks: the actual files in the hash manifests for [human baseline 75aeb3d…](https://github.com/human-centered-computing/nextagora/tree/75aeb3db2605e0308c8634aa4fa53caeb1f4ebfb/discussion/NA-00000000001/18/nextlife-module-analysis/human/r18-workspaces) and [retained refinement fixtures 2942f3b…](https://github.com/human-centered-computing/nextagora/tree/2942f3b61e7e34404bc52242122ab35ede678820/discussion/NA-00000000001/18/nextlife-module-analysis), including E6. Search English content JSON and corresponding baseline/module code without treating generated UI text as an earlier human instruction. A later file may corroborate a concern but cannot create a pre-patch source.
5. Exclude other rounds, current menu/index counts, draft provider chats, nonpublic inputs, earlier standalone alternatives, and later live changes from this scoped search. If a reader identifies a missed candidate outside the scope, record it as an extension with its own commit and justify why it is relevant; do not silently expand the corpus or rewrite the first result.

### Search and read in fixed order
Use UTF-8, preserving original line numbers. For matching only, normalize Unicode NFKC, map Turkish dotless i to i for folded comparisons, casefold, then remove combining accents; retain and quote the unmodified line. Search in round→filename→line order, then analysis→proposal→brief, then baseline→candidate→E6. Use a literal OR search of the listed substrings in both languages; apply the same normalization to terms and files. A term list is a retrieval aid, not a classification rule:

| Trace | English terms | Turkish terms |
| --- | --- | --- |
| TR01 | queue; waiting; enroll; registr; access; outcome; completion; delivery; proxy; NextResult; NextVoice | kuyruk; bekle; kayıt; erişim; sonuç; tamamla; teslim; gösterge |
| TR02 | focus; keyboard; restore; connection; status; live region; announcement; aria-live; aria-atomic; hidden; safeguard; approval; appeal | odak; klavye; geri getir; bağlantı; durum; canlı bölge; duyur; gizle; koru; yetki; onay; itiraz |
| TR03 | search; filter; catalog; purpose; role; summary; findability; NextShield; NextSearch | ara; filtre; katalog; amaç; rol; özet; bul; bulabilirlik |
| TR04 | simple; detailed; mode; view; same; equivalent; purpose; placement; hero; heading; evidence; recourse | sade; ayrıntı; görünüm; aynı; değişmez; amaç; yerleşim; başlık; kanıt; itiraz |

For each indexed occurrence read the entire Markdown heading subsection or the enclosing JS function (not just a matching snippet). Record apparent support and plausible competing passages with original text and file/line range. To guard against term-list misses, read the four rounds' available decision, evidence, and views files end-to-end, then read the R18 human proposal and brief and the relevant module-analysis sections. Log relevant hit types that are merely analogies, different modules, proposals, or later implementations. This forward protocol stops **only after** all enumerated paths are logged as read or missing/inaccessible; all relevant hits and competing passages are adjudicated; each trace has an explicit result for each field; and the report lists scope exceptions. It does not stop after finding an attractive supporting example.

### Extraction sheet and conflict handling
Use one line per passage, not one line per expected conclusion. Recommended CSV header:

```text
assessor_id,trace_id,tier,commit,path,start_line,end_line,language,original_excerpt,translation_if_needed,originator_or_role,evidence_type,semantic_scope,observable_interaction,approval_actor_and_scope,stance,classification,competing_locator,rationale,access_status
```

| Trace | Seed support in existing audit | Competing or limiting passage to record separately |
| --- | --- | --- |
| TR01 | R09 EVIDENCE L12–14 or README L34 separates queue/access; R17 EVIDENCE L17 and RESOLVE L3–8 locate outcome responsibility; R18 analysis L305–312 identifies the paired criterion. | The R18 brief's preserved entry paths do not prescribe exact registration, troubleshooting and pilot-measurement prompts, which appear in the retained patch. R09 is semantic source evidence, not identical to R17 responsibility evidence. |
| TR02 | R18 NextDesign analysis L26–33 discusses restoring keyboard focus. | A view-level focus rule is not a connection-status announcement requirement. The baseline already retains node identity and trigger focus despite starting hidden; inspect both JS L113–135 ranges before attributing the change. |
| TR03 | R06 RESOLVE L3–5 addresses need-first entry; R18 human proposal preserves module structure. | NextSearch analysis L143–150 concerns permission-scoped search and NextCatalog L485–492 excludes the NextDesign menu. The role/summary match is first specifically located in the retained patch. |
| TR04 | R09 RESOLVE L3–5 and R14 EVIDENCE L10–13 preserve case across presentations. | This does not prescribe near-title location. The baseline already has the footer summary. Compare hero/summary source locations in baseline and Codex, rather than assuming summary did not exist. |

When passages differ, explicitly tag whether each is a proposal, decision, analytical criterion, implementation, test, or adoption authorization. Prefer direct same-scope evidence to a wording match in a different use context. Preserve conflicting or superseded records and report their order; if same-scope contradictory decisions cannot be reconciled, mark **contested**, not **absent**. Translate only for interpretation; compare the original when wording is ambiguous and record unresolved language differences. An exact interaction antecedent and adoption authorization are independent fields. Authorization requires a dated decision and identifiable authority and scope; no authorization established by these records is not proof that authorization never existed. Source codes are editorial file/line locator labels, not native decision identifiers.

An independent assessor should first get the frozen bytes and rubric without the primary selections, submit their locators and maximum warranted inference, and only then compare mappings. Report positive agreements, contextual differences, new competing passages and insufficient records. This procedure was not independently executed by a human in the present case.

## C. Predicate and runtime inventory
See [predicate-inventory.json](predicate-inventory.json). The JSON distinguishes assertions from explicitly serialized observations, covers the six unique predicates, identifies all 24 E6 line instances, gives both viewports and fixture provenance, and records three executable/report/manifest hash sets. The two refined runs each report `24/0/0` (pass/fail/unrun). The instrumented repeat adds an initial-state field for Gemini, not another 24 uniquely covered instances. The baseline reports `0/8/0` full refinement-predicate matches/nonmatches/unrun; readiness prevents interpreting missing assets as nonmatches and is not part of those eight probes.

The recorded executable is external headless Chrome 159.0.8154.107 with Playwright 1.58.2 and Node 24.16.0 on Darwin x64. Set `CHROME_PATH` for that executable, and resolve Playwright at package level or point `PLAYWRIGHT_MODULE` to the absolute installed package directory. With Chrome unspecified, Playwright-managed Chromium is an alternative configuration, not the recorded environment. Run independently against the matching fixture manifest and write to a new `REPORT` path. Compare hashes before replaying; hash checks and passing JSON are not independent validation of the implementation or interpretation.

| Predicate | Stored result vs implementation assertions |
| --- | --- |
| English catalog | Count and language serialized. Initial HTTP status/readiness are asserted, not stored per instance. |
| Detailed disclosure | Initially closed, opened, and visible body reported. Selected button’s `aria-pressed` is asserted but not serialized. |
| ChatGPT distinct previews/prompts | Expected ID and observed route-specific prompt recorded. Actual rendered heading and output visibility are checked but not serialized for refined variants; baseline records headings explicitly. |
| Codex summary | Both strings recorded. The selector requires a visible summary under the hero DOM section in both modes; hero selector and visibility are not separately stored, and no pixel-position geometry is measured. |
| Gemini initial and returned status | Both refined reports store verified ARIA values, node/focus booleans and result text. Only the instrumented repeat adds initial empty text and `hidden=false` as explicit observations; the original refined replay asserted them without serializing them. The baseline records the hidden initial state. These are DOM predicates, not speech observations. |
| Claude purpose search | Query, filtered module ID and restored count serialized. Source phrase present in the summary and absent from the concatenated normalized name/title is an executable assertion, not a refined-report field; the baseline reports those facts and a supplementary name-search control. |

No historical label uniquely determines its original selector or implementation. No current predicate establishes access denial, appeal, institutional authorization, availability of human support, assistive-technology usability, successful enrollment, actual service integration, or comparative provider quality. The baseline comparisons concern the presence of a particular patch behavior, not overall quality or usability.

### Suggested concise inline reporting
Label TR02 **DOM-only connection feedback**: initial exposure, `aria-atomic`, node identity and keyboard focus were checked; audible output was not. Label TR03 **one English-query catalog probe**: “stops transfers” against the English fixture; no other language or human search performance was assessed. In §2 give the assistance matrix above a one-line pointer and state explicitly which activities had exact product/model/session metadata and which had only named products. A living topic README is navigation only, not frozen research data; if reporting a visible count, state its inspection date and distinguish it from the protocol corpus. Do not assign a retrieval timestamp to earlier sessions that did not preserve one. The present reviewer reports concern the embedded English packet, not an independent bilingual, publisher, executable, or source-availability audit.
