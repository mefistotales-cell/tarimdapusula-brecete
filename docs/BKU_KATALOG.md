# BKÜ ürün kataloğu (Wix `tp-bku-urunler`) — aktarım özeti


> Haber sitesi artık Cloudflare'dedir. Bu belge 16 Kasım 2026'daki Wix CMS aktarımının özetidir; `wix/bku_wix_import.js` o aktarımda kullanıldı. Yeni haber yazısı bu yolla yüklenmez.

Bu belge, Claude tarafından yapılan BKÜ katalog aktarımını özetler.

## Şu ana kadar yapılanlar
- **BKÜ ürün kataloğu Wix'e aktarıldı**: Bakanlığın Bitki Koruma Ürünleri veri tabanındaki listenin tamamı
  (5.585 kayıt, iptaller dahil) Wix CMS'te `tp-bku-urunler` koleksiyonunda. Aktarım 16.11.2026'da tamamlandı;
  Wix toplamı kaynak toplamıyla eşleşiyor.

## Dosyalar
| Dosya | İçerik |
|---|---|
| `docs/wix-koleksiyon.md` | Koleksiyon şeması, alanlar, reçete sistemi için notlar |
| `docs/aktarim-gunlugu.md` | Sayfa sayfa aktarım günlüğü (56 sayfa) ve dikkat çeken kayıtlar |
| `wix/bku_wix_import.js` | Aktarımda kullanılan doğrula-ve-kaydet fonksiyonu (Wix REST, wix-data v2) |
| `scraper/bku_katalog_cek.py` | BKÜ listesini yerel bilgisayarda çekmek için Playwright betiği (**henüz test edilmedi**) |

## Sıradaki işler (öneri)
1. Reçete formunda ürün arama/seçme (ad, aktif madde, firma ile) — `tp-bku-urunler` üzerinden.
2. Ürün detaylarının (bitki, zararlı, doz, PHI) aktarımı.
3. Kataloğun dönemsel güncellenmesi (yeni ruhsat / iptal).

