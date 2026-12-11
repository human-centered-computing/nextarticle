# NH-001 · PDF derleme

[English](PDF-BUILD.md) · [Türkçe](PDF-BUILD.tr.md) · [Deutsch](PDF-BUILD.de.md)

Yerelde bu klasörde `latexmk -pdf Article.tex` ile derle.

[GitHub iş akışı](../../.github/workflows/build-nh001-pdf.yml), kaynak değiştiğinde veya elle tetiklendiğinde `main` sürümünü derleyebilir. PDF kısa süreli, özel çalışma çıktısıdır; yayımlanmış sürüm veya Git commit’i değildir. İş **varsayılan kapalıdır**. Depo yöneticisi, özel depo kotasını ve kota dışı harcamayı durduran bütçe kuralını doğrulamadan `NEXTARTICLE_PDF_HOSTED_ENABLED=true` değişkenini açmamalı. Aksi halde yerel TeX kullan. Özel depoda çalışma dakikaları ve çıktı depolaması ücretli olabilir. Derleme akademik değerlendirme değildir.

[GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
