# Arama talebine göre içerik planı (29 Kasım 2026)

Kaynak: Google'ın Türkçe otomatik tamamlama önerileri (`hl=tr`, `gl=tr`), 29 Kasım 2026. Bunlar arama hacmi değil, insanların yazmaya başladığı sorulardır; hangisinin daha çok arandığını Search Console verisi birikince göreceğiz (cumartesi raporları).

> **Düzeltme (29 Kasım 2026, akşam):** İlk taslakta destek ve kayıt konularında "sitede kalıcı cevap sayfası yok" yazmıştım; yanlıştı. Sitede bu soruların çoğuna cevap veren kaynaklı yazılar zaten var: "Mazot ve gübre desteği nasıl alınır, ödeme ne zaman yatar?" (26 Kasım), "2026 temel desteği dekar başına 367 lira" (24 Kasım), "ÇKS kaydı nasıl yapılır?" (26 Kasım), "Müstahsil makbuzundaki kesinti…" (24 Kasım), "B-Reçete ile ilaç almak için artık Bakanlık kaydı şart" (24 Kasım), "TMO ürün bedeli ne zaman yatar?" (26 Kasım). Aynı konuya ikinci sayfa açmak iki sayfayı Google'da birbirine rakip yapar. Bu yüzden yeni sayfa açılmadı; bu altı yazıya `uret.js` içindeki `REHBERLER` listesiyle aranan ifadeye uyan bir `<title>` verildi (H1 aynı kaldı) ve ana sayfaya "Çiftçinin sık sorduğu" kutusu eklendi. Aşağıdaki tablolarda "Yapılacak" sütunu bu duruma göre okunmalı: yeni yazı yalnızca gerçekten boş kalan konular için (hayvancılık destekleri rehberi, narenciye fiyatları derlemesi).

Siteye uyan aramalar üç kümede toplanıyor. Her biri için önerilen sayfa, sitede şu an ne olduğu ve yapılacak iş yazılı. Yeni yazılar yine kaynaklı yazılmalı; tarih ve tutar uydurulmaz.

## 1. Destek ödemeleri: "ne zaman yatacak, ne kadar, nasıl başvurulur"

| Arama önerileri | Sitede | Yapılacak |
|---|---|---|
| gübre desteği ne zaman yatacak, gübre desteği ne kadar, gübre desteği sorgulama | Destekler ve Mevzuat'ta dağınık haberler | **"Gübre desteği 2026: ne kadar, ne zaman yatar, nasıl sorgulanır"** rehberi. Her ödeme ilanında güncellenen tek kalıcı sayfa |
| mazot desteği ne zaman, mazot desteği ne kadar, mazot desteği başvurusu nasıl yapılır | Yok | **Mazot desteği rehberi** (aynı yapı). "Büyükşehir mazot desteği" aramaları belediye desteği; ayrı başlıkta açıklanabilir |
| tarımsal destek ödemeleri sorgulama, TC'ye göre 2026/2027, ne zaman yatacak, son gün 31 Aralık | ÇKS yazısı var | **"Tarımsal destek ödemeleri: TC kimlik ile sorgulama ve 2026 takvimi"**; e-Devlet adımları, ödeme takvimi tablosu |
| hayvancılık destekleri şartları, 2026 büyükbaş, uygulama tebliği | Tebliğ değişikliği haberi var | **Hayvancılık destekleri rehberi**: tebliğe göre kalem kalem şartlar ve tutarlar |
| çiftçi borç yapılandırma | TZOB ve TBMM haberleri var | Haberleri birbirine bağlayan **"Çiftçi borç yapılandırması: son durum"** sayfası |

## 2. Kayıt ve evrak: "nasıl yapılır, nedir"

| Arama önerileri | Sitede | Yapılacak |
|---|---|---|
| ÇKS kaydı nasıl yapılır, ne zaman, için ne gerekli, sorgulama, nerede yapılır | "ÇKS kaydı nasıl yapılır? 2027 başvurusu 31 Aralık'ta bitiyor" | Var. Başlık aramayla örtüşüyor. "ÇKS kaydı için gerekli belgeler" ve "sorgulama" başlıklarını yazıya ara başlık olarak eklemek yeterli |
| müstahsil makbuzu nedir, nasıl kesilir, stopaj oranları, hesaplama | Müstahsil makbuzu tescil haberi | **"Müstahsil makbuzu: nasıl kesilir, stopaj oranları, örnek hesap"** rehberi (Muhasebe ve Vergi) |
| B-Reçete nedir, sistemi giriş, yönetmeliği, B-Reçeteye tabi ilaçlar | B-Reçete kayıt şartı haberi | **"B-Reçete nedir, kimler kullanır, hangi ilaçlar kapsamda"** rehberi; TarımPusula B-Reçete paneline bağlantı |

## 3. Fiyatlar: "borsa, fiyatı 2026"

| Arama önerileri | Sitede | Yapılacak |
|---|---|---|
| Adana Ticaret Borsası mısır fiyatları, pamuk fiyatı, ayçiçek fiyatları | **`/borsa.html` (29 Kasım'da açıldı)**, her gün güncellenir | Yapıldı. İleride ürün başına sayfa (`/borsa/misir.html` gibi) "mısır fiyatı 2026" aramaları için düşünülebilir |
| narenciye fiyatları Adana, 2026 narenciye fiyatları, narenciyede son durum | Narenciye haberleri var; tabloda narenciye yok | Mersin borsasının narenciye satırları varsa borsa tablosuna eklemek; yoksa haftalık **"Narenciye fiyatları"** derlemesi |
| TMO hububat alım fiyatı | Adana tablosunda TMO satırları var | Borsa sayfasında TMO satırları zaten duruyor |

## Yerel aramalar

"tarsus tarım ilçe müdürlüğü", "çukurova tarım" gibi aramalar kurum adresi arayan kişilerden geliyor. Site için düşük öncelik.

## Genel kurallar

- Bir konu için tek kalıcı rehber sayfası olsun; yeni gelişme olunca o sayfa güncellenir, tarih satırı değişir. Her ödeme için yeni haber açılabilir ama rehbere bağlantı vermeli.
- Başlıkta aranan ifade ilk kelimelerde olsun ("Gübre desteği 2026: …").
- Yazının ilk iki cümlesi soruya doğrudan cevap versin (tutar, tarih, nereden sorgulanır). Google ve yapay zekâ cevapları ilk paragrafı alıntılıyor.
- Her rehberin sonunda resmî kaynak bağlantısı olsun (Bakanlık, Resmî Gazete, e-Devlet).
