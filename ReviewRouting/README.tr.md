# NextHumanAI inceleme yönlendirmesi

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md)

1. **İnceleme girdisi:** Makale ve araştırma paketi sürümünü sabitle. Önce atıf kimliğini ve atıf–iddia uyumunu denetle. NextHumanAI rolündeki herhangi bir model, [JSON sözleşmesine](review-proposal.schema.json) göre eksik, önem, kaynak konumu ve çözüm önerebilir. Bu çıktı tavsiyedir; kimlik, onay veya gönderim emri değildir.
2. **Yetkili insana her zaman üç seçenek sun:** **NextAgora’ya döndür** (araştırma eksikleri), **NextArticle’da yazara döndür** (metin veya biçim düzeltmesi) veya **Yayın hazırlığına geçir**. Son seçenek yalnızca iç hazırlığı açar; yayımlama, dergiye gönderim, veri paylaşımı veya bağımsız hakemlik onayı değildir.
3. **NextAgora yolu:** İnsan kararını tam sürümle kaydet. Eksik kimlikleri, kanıt sınırı, beklenen çıktı, yeni dosyanın kabul ölçütü ve korunacak bulgularla kamuya uygun rapor hazırla. Görünürlüğü kontrol et; özel taslak, veri ve hakem notu ekleme. Aynı konu kimliğiyle yeni numaralı tur aç. Eski devir ve karar geçmişini koru.
4. **Yazara dönüş:** Sürüm NextArticle’da kalır; hedefli düzeltme isteklerini ekle ve metin değiştiğinde etkilenen kontrolleri tekrarla. Sorun yazım veya biçimdeyse araştırma tartışmasını gereksiz yere başlatma.
5. **Yayın hazırlığı:** Bağımsız insan hakemliği tamamlanmış olmalı; hakem yazarla aynı kişi olamaz. Yetkili insan kararı ve geçerli etik/veri izinleri ayrıca gerekir. Nihai metin ve dergiye gönderim farklı onay kapsamlarıdır.
6. **Yeniden devir:** NextAgora rapordaki eksikleri çalışır, tur sonunda kontrol yapar ve 100 tur sınırına uyar. Yeni sürümün raporunu sorumlu yazara sunar. Yalnızca yazar yeni paket için açıkça **yeterli** derse NextArticle’a tekrar devir yapılır; önceki onay geçişe yetmez.


Bağlantı kuralı: Model sadece şemaya uyan öneri verir. Yetkiyi uygulama dışarıdan doğrular ve insan kararını ayrı bir kayıt olarak geçirir. CLI bir geçiş planı üretir, hiçbir depoya yazmaz ve hiçbir işlem başlatmaz. Bağlayıcı ve canlı otomasyon henüz kurulu değil.

`node ReviewRouting/route.mjs --test`
