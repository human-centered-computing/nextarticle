# NextArticle public publication catalog

Static prototype of the public **reading and citation** surface. It does not route manuscripts, control reviewer accounts, submit to journals, or activate hosting. The catalog intentionally starts empty: research plans, including NH-001, are not published articles.

## Build and preview

Run from the repository root with Node.js 22 or newer; there are no third-party packages.

```sh
node --test website/test/build.test.mjs
node website/src/build.mjs
python3 -m http.server 8768 --bind 127.0.0.1 --directory website/dist
```

Open `http://127.0.0.1:8768/`. Only `website/dist/` is serveable output. In production, build in a fresh checkout and upload **only** that directory after a successful build. Never configure the repository root or `website/public/` as a Pages source. The builder does not copy input JSONs, reviews, research, assets from manuscripts, or test fixtures into the output. The fixture exists in `test/fixtures/` only; automated tests use temporary directories and do not enroll it in the real catalog.

## Designating an edition

1. Confirm that all article text, attribution, evidence citations and disclosures are cleared for public access. Keep private data and contributor/reviewer records in their source systems; link only public summaries or public decisions. An independent human reviews the exact text. A separately recorded authorized human decision explicitly approves **this revision** for publication on NextArticle. Neither implies publication or peer review by an external journal.
2. Add the public article as `website/public/<id>@<version>.json`. Use plain text only. Fields: `id` (lowercase kebab case), `version` (positive integer with up to two decimal components), `language` (required; one of `en`, `tr`, `de`, `ar`, `ku`, `es`, `ja`, `zh-CN`, `fr`, `ru`), `title`, `authors` (objects with `name` and `affiliation`; affiliation can be empty), `abstract`, `sections` (objects with `title` and a list of `paragraphs`), `references` (objects with `citation` and `url`). Write any reference numbers in the relevant prose; the reference list is linked. Arabic article pages are right-to-left; article language metadata and reading direction apply to each revision, while the navigation and editorial labels remain English for this prototype. Do not commit any unapproved edition, even as an unlisted file.
3. Compute the SHA-256 of those exact bytes (e.g. `shasum -a 256 "website/public/<id>@<version>.json"`) and get the public review and publication-authorization links. Under `releases` in `website/public/releases.json` add an entry with **only** these fields: `id`, `version`, `releasedOn` (ISO calendar date), `status` (must be `published`), `sha256`, `approval` (separate `review` and `publication` public HTTPS URLs). Check the exact designation in a human-reviewed pull request. The builder validates shape and exact bytes, but does not authenticate reviewers, judge a decision, verify remote links, or detect sensitive prose. Organizations must enforce publishing authority outside this renderer (e.g., protected branch and designated reviewer/check). A changed article must get another version and approval; don't replace the bytes at a prior public version.
4. Build and verify the catalog at the final hosting path, including the version route `articles/<id>/<version>/`, working references, and mobile/desktop views. Each latest edition is surfaced in the catalog and all explicitly designated public versions remain readable. Static pages use only relative routes, so a GitHub project subpath does not require a separate build setting.
5. Deploy only after separate authorization. This prototype does not add a deploy workflow or DNS/hosting changes. If an edition is withdrawn and must no longer be served, remove the release designation, rebuild and replace the deployment; retention in Git and third-party caches requires separate action.

[Research and evidence workflow](../WORKFLOW.md) · [Peer review](../PEER-REVIEW.md) · [Evidence filter](../EVIDENCE-FILTER.md)
