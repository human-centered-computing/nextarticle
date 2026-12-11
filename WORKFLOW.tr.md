# NextArticle araştırma ve kanıt akışı

[English](WORKFLOW.md) · [Türkçe](WORKFLOW.tr.md) · [NextArticle](README.tr.md)

**Durum: tasarım.** Bu belgede veri aktarımı, deney, pilot veya çalışan entegrasyon bildirilmiyor. NextArticle’ın işi makaleyi ve inceleme izini tutmaktır; ham veri toplamak veya kurul adına karar vermek değildir.

## 1. NextAgora araştırma hazırlığını başlatır
NextHome’daki bir konuyu Light Center, Dark Center ve Human Center ilk turda tartışır. İnsanlar isterse katılır. NextAgora açık soruyu, doğrulanabilir literatürü, kaynakların neyi desteklediğini, karşı kanıtı, AI önerilerini, belirsizlikleri ve ilk yöntem seçeneklerini hazırlar. Sınanabilir bir soru oluşması yeterlidir; üç merkezin uzlaşması gerekmez. Aktarım paketi konu kimliğini, sürümünü ve açık anlaşmazlıkları korur. [NH-001 hazırlık kaydı](https://github.com/human-centered-computing/nextagora/blob/main/NextHome/Topics/NH-001/README.tr.md).

## 2. NextCouncil gözetimi başlar, araştırmayı insan yürütür
NextLife İnsan Konseyi yetkili insanlardan oluşur; NextCouncil, kurulun görevlendirme ve kararlarını kaydeden modüldür. Araştırma dosyasını ilerletme, düzeltme isteme, erteleme veya durdurma kararı verir; yetki kapsamını ve sorumlu insan araştırmacıyı netleştirir. Gerekirse bağımsız yöntem veya etik incelemesine yönlendirir. NextApproval yetkili insanın kararını ilgili sürümle kaydeder. NextCouncil üniversitenin zorunlu etik incelemesinin veya dergi hakemliğinin yerine geçmez.
 
Araştırmacı soruyu ve yöntemi seçer, literatürü doğrular, gerekiyorsa deney protokolünü belirler, bulguları yorumlar ve makaleyi yönetir. [NextHome](https://github.com/human-centered-computing/nextagora/blob/main/NextHome/README.tr.md) insan–yapay zekâ ortak çalışma biçimini belirler. NextHumanAI, NextAI teknik altyapısı üzerinden isteğe bağlı kanıt inceleme desteği verir. Karar, araştırma sorumluluğu ve yazarlık insanda kalır.

## 3. Makale türüne göre kanıt al
Bir kavramsal makale deney gerektirmeyebilir; literatür ve kuramsal karşılaştırmaya dayanır. Bir pilot, deney veya etki makalesinde veri toplamadan önce soru, uygun karşılaştırma, örneklem, ölçütler, analiz ve veri kullanım koşulları belirlenir. Modüller **veri/kanıt kaynağıdır**; deneyin yöntemi değildir.

| Kaynak | Sağlayabileceği katkı | Sınır |
| --- | --- | --- |
| NextVoice | Bireysel geri bildirim, yaşanmış deneyim, uygun ön/son gözlem | Gönüllü geri bildirim tek başına temsil gücü veya nedensellik sağlamaz. |
| NextVote | Belirli bir grubun görüşü, istişare, anket veya yetkili oylama | Grup görüşü ile bağlayıcı karar ayrı kayıtlardır; gizli bireysel oylar aktarılmaz. |
| NextForm | Araştırma sorularına verilen yapılandırılmış kullanıcı yanıtları | Kimden, hangi bildirim ve izinle toplandığı belgelenir. |
| NextCollect | Yetkili kaynaklardan düzenli ölçümler, sistem ve sensör verileri | Kaynak, ölçüm ve toplama zamanı, eksiklikler ve sürüm korunur. |
| NextProject | Müdahale, uygulama sürümü, tamamlanan/başarısız adım, sapma ve bağlam | Projenin tamamlanması insan faydasını göstermez. Olumsuz sonuçlar saklanır. |
| NextResult | İnsan faydası ve zararına ilişkin yetkili değerlendirme, belirsizlik, karşılaştırma | Ölçülmüş ilişki otomatik olarak neden-sonuç değildir. |
| Dış / doğrudan | Açık veri, uygun izinli saha, görüşme, laboratuvar veya kullanıcı gözlemleri | Gereken izin, kaynak lisansı, yeniden kullanım ve paylaşım sınırları ayrıca kontrol edilir. |

## 4. NextArticle incelemeye hazır makaleyi oluşturur
NextRoadmap yaşayan analizdir. Makale, konu ve analiz sürümü ile kullanılmasına izin verilen kanıtların belirli bir sürümüne bağlanır. Her önemli iddianın yanında dayanak, karşı kanıt, doğrulayan kişi ve sınırlılık görünür. Kısıtlı ham veriyi makaleye ya da GitHub’a kopyalama; yetkili referans, anonimleştirilmiş özet veya uygun toplulaştırma kullan. Veri izni değişirse etkilenen iddiayı ve dışa aktarımı yeniden incele.
 
Atıf, veri ve katkılar, inceleme ve dışa aktarmadan önce [NextArticle filtresinden](EVIDENCE-FILTER.tr.md) geçer.

[NextArticle Araştırma ve Hakemlik Çalışma Grubu](PEER-REVIEW.tr.md), NextCouncil çatısında yazar, bağımsız hakem ve etik inceleyici görevlerini ayırır; etik kontrolde NextEthics kullanılır.

**Akış:** Taslak → bağımsız insan hakemliği → düzeltme → insanın dışa aktarmaya hazır kararı. Giriş ve literatür → yöntem → varsa bulgular → tartışma ve sınırlılıklar → sonuç. Olumsuz ve sonuçsuz bulgular korunur. Yazarlık katkıya dayanır; dergiye gönderim ayrı insan kararıdır.

**İlk deneme önerisi:** NH-001’de önce sentetik bir örnekle aynı kaynak paketinden tek model yanıtı ve üç merkezli tartışmayı karşılaştır. Bir insan inceleyici iki taslaktaki kaynak–iddia bağlarını, karşı örnekleri ve inceleme yükünü kontrol edebilmeli. Gerçek katılımcı veya üretim verisi bu belgeyle yetkilendirilmez.
