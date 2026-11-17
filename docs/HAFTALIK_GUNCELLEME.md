# BKÜ kataloğu haftalık güncelleme

Mustafa'nın isteği (16 Kasım 2026): "Kataloğumuz güncel kalmalı."

## Claude'un zamanlanmış görevi
- Ad: **BKÜ kataloğu haftalık güncelleme**
- Zaman: her pazartesi 09:56 (İstanbul). İlk çalışma: 23 Kasım 2026.
- Kaynak: `https://bku.tarimorman.gov.tr/BKURuhsat/Index` (herkese açık liste; ruhsat tarihine göre yeniden eskiye sıralı).
- Hedef: Wix CMS `tp-bku-urunler`.

### Ne yapar
1. Site toplamını ve Wix toplamını okur.
2. Listenin başından en çok 5 sayfa okur; Wix'te olmayan (ruhsat no + ad) ürünleri ekler. Bir sayfanın tamamı Wix'te varsa durur.
3. Toplamları yeniden karşılaştırır ve Mustafa'ya kısa bildirim gönderir (site toplamı, Wix toplamı, eklenen ürünler).

### Ne yapmaz
- **Silmez, mevcut kaydı değiştirmez.** Kaynakta listeden çıkan (iptal edilen) ürünü yalnızca toplam farkından fark eder ve bildirir.
- `tp-bku-kullanim` koleksiyonuna ve `site/` klasörüne dokunmaz.
- Giriş, doğrulama kodu atlatma, belgesiz uç adres kullanmaz.

### Bilinen sınır
Claude'un çalışma ortamı BKÜ sitesine yalnızca bulut tarayıcıyla ulaşabiliyor; tarayıcı adımı onay bekleyip
ilerlemezse o hafta güncelleme yapılamaz ve bildirimde bu yazılır.

## Yeni eklenen kayıtların alanları
`productName`, `licenseType`, `registrationStatus`, `activeIngredient`, `companyName`, `companyAddress`,
`licenseDate` (YYYY-AA-GG), `licenseNo`, `formulationCode`, `formulationName`. Kimlik: `rn-<ruhsat no>`.
Ayrıntı: `docs/wix-koleksiyon.md`.

## Zeynep'in payı
`zeynep/BKU_HAFTALIK_GOREV.md`.
