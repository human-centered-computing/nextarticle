# Edit and build a NextArticle manuscript locally

[English](LOCAL-LATEX.md) · [Türkçe](LOCAL-LATEX.tr.md) · [Deutsch](LOCAL-LATEX.de.md)

## Edit and preview

1. Install [TeXstudio](https://www.texstudio.org/) and a local TeX distribution: [MacTeX](https://tug.org/mactex/) on macOS or [TeX Live](https://tug.org/texlive/) on Windows/Linux. Ensure `latexmk` and `pdflatex` are on your PATH. Install from the official projects; this repository does not bundle the tools.
2. Clone the private NextArticle repository with your authorized GitHub account. Open [NH-001 / Article.tex](Research/NH-001/Article.tex) in TeXstudio.
3. In a terminal, from the repository root, run:

```sh
cd Research/NH-001
latexmk -pdf Article.tex
```

Open `build/Article.pdf` locally. The project configuration keeps build output in that folder and disables shell escape. To use TeXstudio's **Build & View** button, select **Latexmk** as its default compiler and open the root `Article.tex`. If a new installation is not found, reopen the editor/terminal and check its PATH. Only compile reviewed, trusted sources and configuration; a local build is not a sandbox.

## Work in parallel without overwriting

- Begin with current `main`. Each researcher creates a separate branch, for example `nh-001/methods` or `nh-001/references`. Agree on sections first.
- Build and read the PDF locally. Commit LaTeX source and only approved source assets, not generated PDFs, build logs, restricted data or credentials.
- Push your branch to the **private** repository and open a pull request. Summarize which sections and references changed. The responsible author or authorized maintainer reviews the diff before merging; editorial and independent peer review remain separate.
- If two authors change the same lines, agree on the resolution and rebuild after reconciling the changes. Git branches enable parallel work, not live co-editing. Keep a single `Article.tex` entry point; if authors frequently collide, move individual sections into files included via `\input`.

This is a local build recipe, not a cloud integration. No GitHub Actions, uploads, permission changes or publication are part of the recipe. The PDF stays on the author's computer.
