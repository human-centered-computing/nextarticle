# NextArticle: Yerel LaTeX ve ortak yazım

[English](LOCAL-LATEX.md) · [Türkçe](LOCAL-LATEX.tr.md) · [Deutsch](LOCAL-LATEX.de.md)

1. Açık kaynak [TeXstudio](https://www.texstudio.org/) editörünü ve macOS için [MacTeX](https://tug.org/mactex/), Windows/Linux için [TeX Live](https://tug.org/texlive/) derleme araçlarını kur. `latexmk` ve `pdflatex` komutları erişilebilir olmalı. Araçlar depoya kopyalanmaz.
2. Yetkili hesabınla özel depoyu bilgisayarına klonla. [NH-001 / Article.tex](Research/NH-001/Article.tex) dosyasını TeXstudio’da aç.
3. Depo kökünde aşağıdaki komutları çalıştır. PDF `build/Article.pdf` olarak bilgisayarında kalır. TeXstudio’dan derlemek için varsayılan derleyiciyi **Latexmk** seç. Ayarlar derleme sırasında kabuk komutlarına izin vermez; yalnızca incelediğin, güvenilir kaynak ve yapılandırmayı derle.

```sh
cd Research/NH-001
latexmk -pdf Article.tex
```

Her araştırmacı güncel `main` sürümünden ayrı dal açar: örneğin `nh-001/methods` ve `nh-001/references`. Çalışmaya başlamadan bölümleri paylaşın. Yerelde derleyip PDF’yi okuyun; GitHub’a sadece kaynak değişikliklerini gönderin. PDF, derleme günlükleri ve hassas veriler Git’e eklenmez. Birleştirme isteğinde (pull request) değişen bölümleri ve atıfları yazın. Sorumlu yazar veya yetkili bakımcı değişiklikleri inceleyip birleştirir; bu bağımsız hakem onayı değildir.

Aynı satırlar değişirse çakışmayı birlikte çözün ve tekrar derleyin. Bu yöntem paralel çalışmadır, aynı ekranda canlı düzenleme değildir. Çakışmalar sıklaşırsa bölümleri ayrı `.tex` dosyalarına ayırıp ana `Article.tex` dosyasına `\input` ile bağlayın.

GitHub Actions çalışmaz; PDF yüklenmez, izinler ve yayın durumu değişmez.
