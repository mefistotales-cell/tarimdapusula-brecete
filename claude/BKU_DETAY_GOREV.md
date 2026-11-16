# Görev: BKÜ ruhsat ayrıntıları (bitki, zararlı, doz, hasat öncesi bekleme)

Mustafa'nın isteği: Wix'teki `tp-bku-urunler` koleksiyonundaki 5.585 ürünün hepsi için hangi bitkilerde ruhsatlı olduğu ve dozu eklenecek. Bayi stoğu (71 ürün, `bayi-stok.js`) şimdilik BEKLEMEDE, dokunma.

## Mevcut durum (16 Kasım 2026, 21:10)
- `tp-bku-urunler`: 5.585 kayıt, hepsi "Ruhsatlı". BKÜ'nün açık listesi yalnızca ruhsatlıları gösteriyor; iptaller bu listede yok. Durum alanında düzeltme gerekmiyor.
- `tp-bku-kullanim`: 561 satır (45'i senin, 516'sı Zeynep'in). Zeynep'in satırlarının kimliği BKÜ tavsiye numarası; alanlar: ruhsat no, BKÜ detay no, bitki, zararlı (Türkçe ve Latince), doz, hasat öncesi bekleme (gün), kaynak ("BKÜ"), kaynak adresi. Bu satırları silme; aynı ruhsat + bitki + zararlı satırını iki kez ekleme.
- Zeynep 34 ürünü yükledi. Kalan ürünler senin işin.
- Hazır araçlar: [PR #2](https://github.com/mefistotales-cell/tarimdapusula-brecete/pull/2), dal `zeynep/bku-detay-kullanim`, klasör `scraper/bku_detay/` (çekme betiği, paketleyici, Wix yükleme kodu, README). İstersen bunları kullan.

## Kurallar
- Yalnızca açık BKÜ sayfaları: `bku.tarimorman.gov.tr/BKURuhsat/Index` ve `/Details/<id>`. Giriş yok, captcha aşma yok, gizli uç adresi yok. Sayfalar arasında en az 1 saniye bekle, engel görürsen dur.
- Wix'e yalnızca belgelenmiş veri API'leriyle yaz.
- Depoya anahtar ve çiftçi verisi koyma. Ham çekilen veri dosyalarını da koyma.
- Canlı panele (`site/`) bu görevde dokunma.

## İsteğe bağlı ikinci adım
Firmaların kendi sitelerinde ve etiketlerinde yazan bitki ve doz bilgileri. Esas kaynak BKÜ'dür; firma verisini `source`, `sourceUrl`, `firmValue`, `mismatch` alanlarıyla ekle, BKÜ değerinin üzerine yazma.

## Teslim
Ayrı bir dalda çalış ve PR aç. Rapora şunları yaz: kaç ürün ve kaç satır yüklendi, hatalar, firma sitesi kapsamı ve uyuşmazlık sayısı.
