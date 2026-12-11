# NH-001 · PDF build

[English](PDF-BUILD.md) · [Türkçe](PDF-BUILD.tr.md) · [Deutsch](PDF-BUILD.de.md)

Build locally in this directory: `latexmk -pdf Article.tex`.

[The GitHub workflow](../../.github/workflows/build-nh001-pdf.yml) can compile the `main` revision on source changes or on a manual dispatch. It publishes a private, short-lived job artifact, not a release or a committed PDF. The job is **disabled by default**. A repository administrator should only set the Actions variable `NEXTARTICLE_PDF_HOSTED_ENABLED=true` once the included private-repository quota and a stop-spending policy are verified. Otherwise use a local TeX installation. GitHub Actions compute and artifact storage may be billable in private repositories. This job is a formatting check, not academic review.

[GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
