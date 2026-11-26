# 26 Kasım 2026 — borsa ve yazı güncellemesi

Canlı siteden (cukurovadefteri.com) bu işlemden hemen önce alınan yedek: `orijinal/icerik.json`, `orijinal/index.html`.

## Canlıya yüklenen değişiklikler

Yalnızca `haber/icerik.json` ve `index.html` yüklendi. PR #10 düzeltmeleri ve başka dosyalar dokunulmadı, yüklenmedi.

### Borsa fiyatları (ana sayfa tablosu)

- **Adana Ticaret Borsası** — 26 Kasım günlük işlem fiyatları duruyor (sabahki bültenle aynı). Aynı resmi PDF'deki TMO 2. sınıf (16,50) ve 3. sınıf (15,75) ekmeklik alım fiyatları tabloya eklendi. 1. sınıf 16,75 zaten vardı. Kaynak: https://adanatb.org.tr/wp-content/uploads/2026/11/26112026.pdf
- **Konya Ticaret Borsası** — 25 Kasım resmi günlük bülten fiyatları, 26 Kasım anlık bültenle değiştirildi. Borsanın GetGunlukBulten/2026-11-26 uçuşu bu saatte boş döndü (ertesi gün yayımlanan salon bülteni henüz düşmedi). Satış salonu 26 Kasım'da kapanmıştı. Çavdar işlem görmedi, nohut (33,30) ve kuru fasulye (70,00 → 71,00) güncellendi.
  - Makarnalık: 17,00–17,61 (ort. 17,32) → 16,10–19,63 (ort. 17,17)
  - Kırmızı sert: 16,60–21,20 (ort. 20,03) → 15,90–21,20 (ort. 19,57)
  - Beyaz sert: 23,80–24,05 (ort. 23,93) → 18,89–23,25 (ort. 21,48)
  - Diğer kırmızı: 16,40–18,55 (ort. 17,00) → 16,46–18,50 (ort. 17,28)
  - Diğer beyaz: 17,00–17,60 (ort. 17,19) → 17,10–17,65 (ort. 17,37)
  - Arpa: 14,90–15,08 (ort. 15,00) → 14,85–15,15 (ort. 14,97)
  - Mısır: 9,01–15,32 (ort. 13,66) → 10,06–15,32 (ort. 13,81)
  - Kuru fasulye: 70,00 → 71,00
  - Kaynak: https://www.ktb.org.tr/anlikfiyat ve resmi anlık bülten API'si (yedek: `kaynak/konya-GetAnlikBulten-2026-11-26.json`)
- **Polatlı Ticaret Borsası** — tabloya eklendi. 26 Kasım 14.00 tarihli resmi TR Hububat Bülteni. Kaynak: https://www.polatliborsa.org.tr/tr-hububat-bulteni/
- **Mersin Ticaret Borsası** — tabloya eklendi, tarih 23 Kasım 2026. 26 Kasım listesi sayfada yoktu. Tutarlar kaynakta ton başına yazıldığı için tabloda kilo başına çevrildi (42.000 → 42,00 TL/kg). Kaynak: https://mersintb.org.tr/gunlukFiyatlar/GUNLUK_FIYAT_LISTESI

`index.html` içinde borsa bölümünün tek cümlesi, yeni tablolara uyum için "Adana, Konya, Polatlı ve Mersin ticaret borsalarının son yayımlanan resmi fiyatları" olacak biçimde değiştirildi. Başka tasarım veya sayfa düzeni değişikliği yok.

### Güncellenen yazı

- **FAO: Türkiye'de zeytinyağı üretimi 400 bin tona çıkabilir...** (`/yazi.html?id=2026-11-24-dunya-fao-food-outlook-kasim`)
  - Yazının sonuna 26 Kasım güncellemesi eklendi: Uluslararası Zeytin Konseyi'nin 24 Kasım 2026 tahmini (dünya üretimi 3,74 milyon ton, tüketim 3,42 milyon ton, ihracat −11,4%, ithalat −10,5%; Türkiye satışının artması bekleniyor, üretim tonajı bu metinde yok).
  - Kaynak: https://www.internationaloliveoil.org/ioc-olive-market-estimates-2026-2027/

### Yayımlanmayan taslak

- `taslak/2026-11-26-dunya-ioc-zeytinyagi-tahmini.json` (ve `.md`). Canlı `icerik.json` dosyasına eklenmedi, sitede yayınlanmadı.

## Dokunulmayan yazılar

Tarihli haber ve köşe yazılarındaki rakamlar (TÜİK endeksleri, TMO'nun 2 Haziran alım/satış fiyatları, USK'nın 24,30 liralık süt tavsiyesi, 23 Kasım mısır köşesindeki o güne ait Konya bülteni, 24 Kasım IGC ve USDA haberleri) kendi kaynak tarihleriyle duruyor. Yeni resmi karar veya daha yeni bülten bulunmadığı için gövdeleri değiştirilmedi. USDA pamuk haberindeki Adana kütlü pamuk aralığı (38,00–39,50) 26 Kasım bülteniyle aynı.

## Yüklenmeyenler

- PR #10 düzeltmeleri yüklenmedi.
- Promosyon, fiyatlandırma, site tasarımı ve yazı içeriği dışındaki dosyalar değiştirilmedi.

## Ek: Tarımda Pusula fiyat fişi

`tarimda-pusula.html` içindeki üst fiş ve tablo açıklaması hâlâ 24 Kasım'daydı (mısır 15,05–15,25; "25 Kasım bülteni henüz yayımlanmadı"). Tablo satırları daha önce 26 Kasım'a çekilmişti. Fiş ve açıklama aynı resmi bültene (26112026.pdf) göre düzeltildi: mısır 14,60–15,25, tarih 26 Kasım 2026. Başka tasarım değişikliği yok.
