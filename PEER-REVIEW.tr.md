# NextArticle hakemliği ve insan görevleri

[English](PEER-REVIEW.md) · [Türkçe](PEER-REVIEW.tr.md) · [NextArticle](README.tr.md)

**Durum: tasarım.** Aktif kurul, üyelik, atama, yetki devri veya canlı hakemlik yok.

## İnsan yapısı ve yazılım ayrımı
**NextLife İnsan Konseyi** altında, **NextArticle Araştırma ve Hakemlik Çalışma Grubu** akademik işlerin insan tarafını düzenler. Bu, konuya göre oluşturulan bir çalışma grubudur; yeni bir üyelik hiyerarşisi veya kendiliğinden onay yetkisi değildir. **NextCouncil** kurul görevlendirmesini ve kararlarını, **NextArticle** ise makale taslağını, hakem ekranını ve inceleme geçmişini tutan ayrı yazılım çalışma alanlarıdır. Projeye göre yetkilendirilmiş yazarlar, alan/yöntem hakemleri ve gerekirse etik inceleyicileri aynı insan yönetişimine bağlıdır; makale bazında görevleri ayrıdır.

- **Araştırmacı ve yazarlar** soruyu, yöntemi, kanıtı ve metni yönetir; yorumları cevaplar ve yazarlık sorumluluğunu taşır.
- **Bağımsız insan hakemler** yazardan ayrı görevlendirilir. Çıkar çatışmasını bildirir, gerektiğinde çekilir; kendi yazdığı veya sorumlusu olduğu çalışmayı bağımsız hakem olarak onaylayamaz. Uzmanlık veya bağımsızlık sağlanamazsa inceleme bekler.
- **Etik inceleyici**, yetkili insan olarak [NextEthics](https://github.com/human-centered-computing/nextethics/blob/main/README.tr.md) kurallarının ilgili sürümünü kullanır. İnsan katılımcı/verisi, mahremiyet, izinler, riskler ve paylaşım sınırları henüz veri toplanmadan gerektiğinde incelenir; yayıma hazırlıkta değişiklikler yeniden kontrol edilir. İç inceleme, gerekli kurumsal etik kurul izninin veya dış dergi hakemliğinin yerine geçmez.
- **NextHome** ortak çalışma biçimini tanımlar. [NextHumanAI](https://github.com/human-centered-computing/nextroadmap/blob/main/NextHumanAI/README.tr.md) isteğe bağlı olarak kanıtı düzenler, boşluk ve çelişkileri işaretler; **NextAI** bunun teknik altyapısıdır. AI hakem, kurul üyesi veya karar verici değildir. **NextApproval** açıkça yetkilendirilmiş insanın kararını incelenen sürümle kaydeder.

## NextArticle içindeki hakemlik akışı
1. Yazar, taslağın ve kullanılabilir kanıtların belirli sürümünü iç incelemeye gönderir. Kısıtlı veri yerinde kalır; hakem yalnızca yetkisi kapsamındaki kayda erişir.
2. NextCouncil kaydında konuya uygun, çıkar çatışması olmayan insan hakem atanır. NextArticle’da inceleme görevi açılır; gerekli etik inceleme durumu ve izin referansı ayrı alanlarda tutulur.
3. Hakem [NextArticle filtresini](EVIDENCE-FILTER.tr.md) uygular: kaynak var mı, bu iddiayı destekliyor mu, veri izlenebilir mi, insan/AI/ortak katkısı doğru etiketlenmiş mi? Ayrıca araştırma sorusunu, yöntemi, karşı kanıtı, bulguların kapsamını ve sınırlılıkları inceler. Doğrulanmamış veri, sahte olduğu doğrulanmış veriyle aynı şey değildir.
4. Hakem taslak sürümüyle birlikte **uygun**, **düzeltme gerekli**, **beklet/yeniden incele** veya **ilerletme** önerisi ve gerekçesi bırakır. Yazar her bulguyu cevaplar. Önemli iddia, kaynak, izin veya veri değişirse ilgili kontrol yeniden açılır. Gerekirse ikinci bağımsız hakeme başvurulur.
5. Yetkili insan nihai iç değerlendirmeyi yapar; NextApproval karar ve gerekçeyi kaydeder. NextArticle makaleyi dışa aktarmaya hazır olarak işaretleyebilir. Dergi seçimi, gönderim ve yayın otomatik değildir.

## Atıf ön denetimi

Taslak kaydedildikten sonra ilk denetimde kaynak kimliğini, atıf–iddia uyumunu ve kaynakça anahtarlarını kontrol et. Yazarın incelemesine belirli sürüme bağlı bir rapor sun. Bu ön denetim bağımsız hakemliğin yerine geçmez.

- [Üç inceleme ve dönüş yolu](ReviewRouting/README.tr.md)
