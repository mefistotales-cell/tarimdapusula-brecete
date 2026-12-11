# BKÜ ruhsat detayları → Wix `tp-bku-kullanim`

Bakanlığın herkese açık Bitki Koruma Ürünleri Veri Tabanından her ruhsatlı ürünün
**bitki, zararlı organizma, doz ve son ilaçlama ile hasat arası süre** bilgilerini toplar.

## Kurallar
- Yalnızca herkese açık sayfalar: `BKURuhsat/Index` ve `BKURuhsat/Details/<id>`. Gerçek bir tarayıcı
  (Playwright, başsız Chromium) ziyaretçi gibi gezer; sayfaların kendi yüklediği tablo verisi okunur.
- Giriş, doğrulama kodu atlatma veya belgesiz uç kullanımı yok.
- Nazik: her sayfa arasında en az 1 sn bekleme; hatada artan bekleme; 403/429 ya da engel belirtisinde
  `ENGEL.txt` yazıp durur; art arda 8 hatada durur.
- İlerleme diske yazılır (`detay/<id>.json`); yeniden çalıştırınca kaldığı yerden devam eder.

## Adımlar
```bash
npm i                                   # playwright-core (tarayıcı: EXE ortam değişkeni veya exe.txt)
node bku_detay_cek.js liste             # liste.json: 5.585 ruhsatlı ürün (BKÜ id, ruhsat no, durum)
node bku_detay_cek.js detay             # detay/<id>.json: tavsiye satırları (~4 sn/ürün, ~6 saat)
python3 wix_paket.py 5000               # paket/NNN.txt: Wix'e yüklenecek satırlar (yuklendi.txt'dekiler atlanır)
```
Her paket Wix MCP `ExecuteWixAPI` ile yüklenir: `code` = `wix_yukle_kod.js`, `files` = `paket/NNN.txt`.
Kayıt kimliği `bt-<BKÜ tavsiye no>` olduğundan tekrar yüklemek güvenlidir (aynı kaydın üzerine yazar).
Başarılı yüklemeden sonra `paket/urunler.txt` içeriği `yuklendi.txt`'ye eklenir.

## `tp-bku-kullanim` alanları
`licenseNo`, `bkuId`, `productName`, `crop`, `pest`, `pestLatin`, `dose` (HTML temizlenmiş), `phi`,
`phiDays` (sayıya çevrilebilenler), `recommendationStatus`, `recommendationDate`, `source` (`BKÜ`), `sourceUrl`.
Firma sitelerinden gelecek veriler için `source`/`sourceUrl`/`firmValue`/`mismatch` kullanılır; BKÜ değerinin
üzerine yazılmaz.

## Not: ruhsat durumu
BKÜ listesinin varsayılan görünümü yalnızca **ruhsatlı** ürünleri gösterir (16.11.2026: 5.585 kayıt, hepsi
"Ruhsatlı"). Yani `tp-bku-urunler`'deki "hepsi Ruhsatlı" durumu hata değil; iptal edilenler bu listede yok.
İptal edilenler ayrıca "Ruhsat Durumu: İptal Edildi" süzgeciyle alınabilir (henüz alınmadı).
