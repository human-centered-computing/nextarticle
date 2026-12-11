# NextArticle kanıt ve katkı filtresi

[English](EVIDENCE-FILTER.md) · [Türkçe](EVIDENCE-FILTER.tr.md) · [Süreç](WORKFLOW.tr.md)

**Durum: tasarım standardı, otomatik denetleyici değil.** NextArticle makaleye gelen iddia, atıf, veri, tablo ve görselleri yeniden inceler. **NextHome** insan ve yapay zekânın birlikte çalışma biçimini tanımlar. **NextHumanAI** isteğe bağlı kanıt inceleme desteği verir; **NextAI** teknik altyapıdır. [Bağımsız insan hakem](PEER-REVIEW.tr.md) filtreyi uygular; etik incelemede NextEthics kullanılır. Yapay zekâ tutarsızlığı işaretleyebilir, ancak doğrulama ve karar yetkili insanda kalır.

![NextArticle kanıt ve katkı filtresi](assets/evidence-filter.tr.svg)

## Her önemli iddia için

1. **Kökeni kaydet:** İddia kimliği, metindeki konumu ve türü (bulgu, çıkarım, öneri/hipotez veya belirsiz), katkının kökeni (insan, AI veya ortak), kullanılan AI varsa görevi, kaynak/veri kimliği ve sürümü. **Köken, kanıt durumu değildir.** İnsan katkısı da AI katkısı da aynı testten geçer; araştırma kaydında görev düzeyi etiket tutulur, makalede ilgili yayın yerinin açıklama kuralları izlenir.
2. **Atfın doğru kaynağa gittiğini doğrula:** Yazar, başlık, tarih, sürüm ve varsa DOI’yi yayıncı veya asıl kayıtla karşılaştır. Düzeltme ve geri çekme durumunu kontrol et. Kaynak okunamadıysa “doğrulanmadı” işaretle; yokluğu kesinleşmeden “uydurma” deme.
3. **Atfın doğru yerde kullanıldığını kontrol et:** İlgili sayfa, bölüm, tablo veya şekli aç. Kaynağın metindeki *tam olarak hangi iddiayı* desteklediğini yaz. İddianın kapsamı, popülasyonu, koşulları ve nedensellik dili kaynakla uyumlu mu? Karşı kanıtı gizleme.
4. **Veriyi ve türetimi izle:** Kaynağı, izinli kullanım kapsamını, örneklemi, toplama zamanını, veri sürümünü, dönüşümleri ve ölçümleri kontrol et. Önemli sayı veya şeklin, yetkili inceleyici tarafından kaynağından yeniden izlenebilmesini sağla. Sentetik, örnek veya simüle veriyi gerçek gözlemden açıkça ayır.
5. **Yetkili insan kararını kaydet:** İnceleyen kişi, tarih, incelenen sürüm, gerekçe ve düzeltme bağlantısı kayda girer. Bağımsız inceleme gerekiyorsa kişi kendi katkısını bağımsız olarak onaylamaz. İddia, kaynak sürümü, izin veya veri değişirse etkilenen kontrol yeniden açılır.

| Karar | Ne olur? |
| --- | --- |
| **Doğrulandı** | Dayanağının izin verdiği dar kapsam ve sınırlılıklarla kalır. |
| **Öneri veya hipotez** | Açık tür ve katkı etiketiyle kalabilir; bulgu, sayı veya doğrulanmış sonuç gibi sunulamaz. |
| **Düzelt / beklet** | Ulaşılamayan kaynak, yanlış kullanılan atıf veya izlenemeyen veri düzeltilene kadar bulgu olarak ilerlemez. |
| **Çıkar / incelemeye al** | Sahte olduğu doğrulanan kaynak veya veri çıkarılır; olay korunur ve yetkili insana iletilir. İzin dışı veri kullanılmaz. |

**Dışa aktarma eşiği:** Önemi olan, dayanağı doğrulanmamış bir bulgu açık kalırsa onu düzelt, çıkar ya da dayanağına uygun daha dar bir iddiaya dönüştür. İnsan sorumlu, son sürümü ve gerekli izinleri ayrıca onaylar. Uygun etik incelemenin ve hakemliğin yerine geçmez; otomatik gönderim yok.

**Örnek:** “Üç merkez inceleme hatalarını %30 azalttı” ifadesini destekleyen bir deney yoksa yüzde kaldırılır. “Üç merkezli tartışmanın hataları azaltıp azaltmadığı sınanacaktır” ifadesi, **hipotez** ve ilgili **katkı kökeni** ile kalabilir.
