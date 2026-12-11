# NextArticle format selection and local packages

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md)

After the authorized NextAgora research handoff, and before creating a manuscript layout, ask the author: **Which article format(s) should be prepared?** Show the catalog, allow one or several choices, and wait for an explicit selection. Do not infer a journal. Record the article ID, selected template IDs and versions, and link the exact approved handoff and human decision in the private research record. The format choice is not publication approval, and the generator does not authenticate the author or create a human decision record.

From the private checkout (Node.js and a TeX distribution installed):

```sh
node tools/create-article.mjs --list
node tools/create-article.mjs NH-002 --choose
# For a caller that already has the author's exact selections:
node tools/create-article.mjs NH-002 generic-single-column generic-two-column
cd Research/NH-002/Formats/generic-single-column
latexmk -pdf Article.tex
```

One article ID, separate packages under `Research/<ID>/Formats/<format-id>/`. Each new package has the main file, section sources, author/title metadata, references, a figures folder, build recipe and format metadata. Copy or download the whole package, not just Article.tex. PDF output stays under `build/` locally. Add another format later under the same article ID; an existing package is never overwritten. Work on research content in one canonical source and record its exact revision when preparing format-specific versions. The tool creates a blank starter; a human or authorized assistant transfers and verifies approved manuscript content, references and figures. It never uploads, submits or generates a PDF itself. No NextAgora-to-NextArticle live integration is enabled; invoke the local tool after the author chooses.

The two initial options are generic research layouts, **not journal submission templates**. To support a named journal, first verify the journal's official author instructions, current template revision and redistribution rights, then add a tested profile with those details. Do not relabel a generic layout as official. NH-001 retains its original source and has a self-contained baseline package from that exact version. Other formats need an author selection.

To populate each selected format in one step, keep the reviewed `Metadata.tex`, `Sections/`, `References.bib` and optional approved PNG/JPEG/PDF figures under `Research/<ID>/Source/`. Pass `--approved-source` after the selected format IDs (or after `--choose`). This copies those inputs into every selected package and records their SHA-256; it does not verify approval. Reference figures using relative paths, and enable bibliography commands in the entry file when the style calls for them. Without this switch, the tool generates an empty starter.

Maintainers: [Register a licensed, versioned journal profile](JournalProfiles/README.md).
