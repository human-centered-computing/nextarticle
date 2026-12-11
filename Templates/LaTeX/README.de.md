# NextArticle: Formatauswahl und lokale Pakete

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md)

Nach der genehmigten Forschungsübergabe aus NextAgora fragt NextArticle die verantwortliche Person: **Welche Artikelformate sollen vorbereitet werden?** Eine oder mehrere ausdrückliche Auswahlen sind möglich. Übergabeversion, Auswahl und Vorlagenversion privat dokumentieren. Die Formatauswahl ist keine Veröffentlichungsgenehmigung.

```sh
node tools/create-article.mjs --list
node tools/create-article.mjs NH-002 --choose
node tools/create-article.mjs NH-002 generic-single-column generic-two-column
cd Research/NH-002/Formats/generic-single-column
latexmk -pdf Article.tex
```

Vollständige Pakete liegen getrennt unter `Research/<ID>/Formats/<format-id>/`. Ein weiteres Format kann später ergänzt werden. Bestehende Dateien werden nicht überschrieben. Das Werkzeug erzeugt eine leere Vorlage; freigegebene Inhalte werden anschließend unter menschlicher Kontrolle übernommen. PDF-Dateien bleiben lokal in `build/`. Keine Live-Integration oder Einreichung. [Lokale Anleitung](../../LOCAL-LATEX.de.md).

Die ersten beiden Layouts sind allgemeine Arbeitsvorlagen, keine offiziellen Zeitschriftenvorlagen. Offizielle Quellen, Versionen und Weitergaberechte prüfen, bevor ein Zeitschriftenprofil ergänzt wird. NH-001 behält den Originalquelltext; eine eigenständig kompilierbare Kopie dieses Stands wurde hinzugefügt.

Mit `--approved-source` nach den Format-IDs oder `--choose` werden geprüfte Metadaten, Abschnitte, Literatur und optionale Abbildungen aus `Research/<ID>/Source/` in jedes Paket kopiert und mit SHA-256 dokumentiert. Das ersetzt keine Genehmigung.
