# Görev (Zeynep): Liste değişince kullanım bilgilerini ekle, ruhsat değişikliklerini tara

Mustafa'nın isteği (16 Kasım 2026): Katalog güncel kalmalı. Liste değiştiğinde ilaçların kullanım
bilgilerini (bitki, zararlı, doz, hasat öncesi bekleme) Zeynep tarayıp eklesin; ilaçların ruhsatında
değişiklik var mı, onu da Zeynep tarasın.

Claude'un haftalık görevi yalnızca **yeni ürünleri** `tp-bku-urunler` koleksiyonuna ekler
(`docs/HAFTALIK_GUNCELLEME.md`). Aşağıdaki iki iş Zeynep'te.

## 1. Yeni ürünlerin kullanım bilgileri (her hafta, Claude'un çalışmasından sonra)
- Girdi: `tp-bku-urunler` içinde olup `tp-bku-kullanim` içinde hiç satırı olmayan ruhsat numaraları.
- İş: bu ürünlerin BKÜ detay sayfalarını `scraper/bku_detay/` araçlarıyla çek, `tp-bku-kullanim`
  koleksiyonuna yükle (kimlik `bt-<BKÜ tavsiye no>`, tekrar yüklemek güvenli).
- Detay sayfasında hiç tavsiye satırı olmayan ürünleri ayrı listele (hata değil, bilgi).

## 2. Ruhsat değişikliği taraması (her hafta tam tarama)
BKÜ listesinin tamamını oku ve Wix ile karşılaştır:

| Durum | Ne yapılır |
|---|---|
| Listeden çıkan ürün (iptal) | Silme. `tp-bku-urunler` kaydında `registrationStatus = "İptal Edildi"` yap; `tp-bku-kullanim` satırlarında `recommendationStatus` alanını buna göre güncelle. Reçete paneli yalnızca "Ruhsatlı" olanları önermeli. |
| Ad, firma, adres, formülasyon değişmiş | Kaydı güncelle; eski değeri rapora yaz. |
| Kullanım tavsiyesi değişmiş (doz, bekleme süresi, yeni bitki ya da kaldırılan bitki) | `tp-bku-kullanim` satırını güncelle ya da ekle; kaldırılan tavsiyeyi silme, durumunu güncelle. |
| "İptal Edildi" süzgeciyle görünen ürünler | Henüz alınmadı; ayrı karar bekliyor. |

## Kurallar (önceki görevle aynı)
- Yalnızca herkese açık BKÜ sayfaları; giriş yok, doğrulama kodu atlatma yok, belgesiz uç adres yok.
  Sayfalar arasında en az 1 saniye bekle; engel görürsen dur.
- Wix'e yalnızca belgelenmiş veri API'leriyle yaz.
- Depoya anahtar, çiftçi verisi ve ham çekilen veri koyma.
- Reçeteyi etkileyen değişiklikleri (iptal, doz, bekleme süresi) rapora ayrı başlıkla yaz.
- **Anında uyarı:** Bu tür bir değişiklik bulunduğunda haftalık raporu bekleme; aynı çalışmada panelin uyarı
  kaydına yaz (uyarı bölümünün tasarımı henüz kararlaştırılmadı, aşağıdaki açık konuya bak) ve Mustafa'ya bildir.

## Teslim
Her çalışmadan sonra kısa rapor (PR açıklaması ya da bu dosyanın altına tarihli not):
eklenen ürün ve satır sayısı, iptal edilenler, değişen tavsiyeler, hatalar.

## Açık konu: paneldeki uyarı bölümü (Mustafa ile birlikte tasarlanacak)
Mustafa'nın kararı (17 Kasım 2026): tarama haftalık olacak ve değişiklikte anında uyarı verilecek.
Uyarı bölümünün panelde nasıl görüneceği henüz belirlenmedi; karar verilince bu dosya güncellenecek.
