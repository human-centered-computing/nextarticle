# NH-001 · PDF-Erstellung

[English](PDF-BUILD.md) · [Türkçe](PDF-BUILD.tr.md) · [Deutsch](PDF-BUILD.de.md)

Lokal im Ordner: `latexmk -pdf Article.tex`.

[Der GitHub-Workflow](../../.github/workflows/build-nh001-pdf.yml) kann den Stand von `main` nach Änderungen oder manueller Auslösung bauen. Das PDF bleibt ein kurzlebiges privates Artefakt. Der Job ist **standardmäßig deaktiviert**; `NEXTARTICLE_PDF_HOSTED_ENABLED=true` erst nach Prüfung des Kontingents und einer verbindlichen Ausgabensperre setzen. Alternativ lokal bauen. Ausführung und Speicher privater Repositories können kostenpflichtig sein; der Build ist keine wissenschaftliche Prüfung.

[GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
