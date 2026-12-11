# NextArticle: LaTeX lokal bearbeiten und gemeinsam schreiben

[English](LOCAL-LATEX.md) · [Türkçe](LOCAL-LATEX.tr.md) · [Deutsch](LOCAL-LATEX.de.md)

1. Installiere [TeXstudio](https://www.texstudio.org/) und [MacTeX](https://tug.org/mactex/) für macOS bzw. [TeX Live](https://tug.org/texlive/) für Windows/Linux. `latexmk` und `pdflatex` müssen verfügbar sein. Das Repository enthält die Programme nicht.
2. Klone das private Repository mit einem berechtigten Konto und öffne [NH-001 / Article.tex](Research/NH-001/Article.tex) in TeXstudio.
3. Führe vom Repository-Hauptverzeichnis aus Folgendes aus:

```sh
cd Research/NH-001
latexmk -pdf Article.tex
```

Öffne `build/Article.pdf` lokal. Für **Build & View** in TeXstudio wähle **Latexmk** als Standard-Compiler. Die Konfiguration deaktiviert Shell-Escape. Kompiliere nur geprüfte, vertrauenswürdige Quellen und Konfigurationen.

Jede Person zweigt von der aktuellen Version von `main` ab, etwa in `nh-001/methods` oder `nh-001/references`. Abschnitte vorher abstimmen, lokal kompilieren und PDF lesen. Nur die Quelländerungen und freigegebene Quelldateien einchecken; keine PDFs, Build-Logs oder vertraulichen Daten. Änderungen per Pull Request im privaten Repository zur fachlichen Prüfung und Zusammenführung vorlegen. Das ist kein unabhängiges Peer Review.

Konflikte in denselben Zeilen gemeinsam auflösen und erneut kompilieren. Git ermöglicht parallele Arbeit, keine Live-Bearbeitung. Bei Bedarf Abschnitte als separate Dateien per `\input` in `Article.tex` einbinden. Kein GitHub Actions, kein Upload, keine Änderung von Zugriffsrechten und keine Veröffentlichung.
