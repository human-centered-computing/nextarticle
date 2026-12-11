# NextArticle: Makale biçimi seçimi ve yerel paket

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md)

NextAgora araştırma devri yetkili yazar tarafından onaylandıktan sonra seçenekleri göster ve sor: **“Hangi makale biçimi veya biçimlerini hazırlayalım?”** Bir veya birden fazla seçim bekle; dergi tahmin etme. Özel araştırma kaydında devir sürümünü, yazar kararını ve seçilen şablon sürümlerini birbirine bağla. Biçim seçimi yayın onayı değildir.

```sh
node tools/create-article.mjs --list
node tools/create-article.mjs NH-002 --choose
node tools/create-article.mjs NH-002 generic-single-column generic-two-column
cd Research/NH-002/Formats/generic-single-column
latexmk -pdf Article.tex
```

Her paket `Research/<ID>/Formats/<format-id>/` altında ayrı klasördür. Ana dosya, bölümler, yazar ve başlık bilgisi, kaynakça, şekiller ve derleme ayarları birlikte gelir. Klasörün tamamını indir veya kopyala. PDF bilgisayarında `build/` altında kalır. Sonradan aynı makaleye başka biçim ekleyebilirsin; eski paketin üzerine yazılmaz. Araç boş iskelet üretir; onaylı metin ve kaynaklar daha sonra insan denetimiyle aktarılır. Canlı modül entegrasyonu ve otomatik gönderim yoktur. [Mac ve Windows kurulum kılavuzu](../../LOCAL-LATEX.tr.md).

İlk iki seçenek genel tek/çift sütun düzenidir, resmî dergi şablonu değildir. Dergiye özgü profil için resmî şablon, sürüm ve yeniden dağıtım izni doğrulanır. NH-001’in asıl dosyası korunur; o sürümden derlenebilir bir başlangıç paketi eklenmiştir.

Onaylı `Metadata.tex`, `Sections/`, `References.bib` ve isteğe bağlı şekilleri `Research/<ID>/Source/` altında tut. Biçimlerden sonra `--approved-source` eklenirse araç aynı içeriği seçilen bütün paketlere kopyalar ve özet (SHA-256) kaydeder; yazar onayının yerini tutmaz.
