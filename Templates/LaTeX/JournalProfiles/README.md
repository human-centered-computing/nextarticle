# Official journal profiles

No named journal is installed in the initial catalog. Add one only after checking its official instructions, current revision, and redistribution terms. A profile is never downloaded or run automatically.

Register an ID in [Catalog.json](../Catalog.json) with `kind: "official-journal"`, `label`, `version`, `templateSource` (the publisher's HTTPS page), and `license` (exact redistribution terms). Use a stable format ID; use a new ID for a template version that must coexist.

Add the reviewed, redistributable package under `JournalProfiles/<id>/`, with required `Article.tex`, `Metadata.tex`, `References.bib`, `Sections/`, `Figures/`, `.latexmkrc`, `.gitignore` and `README.md` files. Include permitted class, style, and license files. Adapt the template for the approved section inputs; the entry point and metadata remain locally editable. Document the exact local compiler and any optional dependencies. Check that citations and figures work and test the real build before registering a live profile. If redistribution is not permitted, link to the publisher's instructions rather than copying the package or listing it as ready.

Maintain the original license and attribution; an author chooses the format, not the license. The generated package never implies submission eligibility, an independent review, publication approval, or a verified human decision.
