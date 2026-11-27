# 27 Kasım 2026 — borsa fiyatları güncellemesi

Canlı siteden (cukurovadefteri.com) bu işlemden hemen önce alınan yedek: `orijinal/icerik.json`, `orijinal/index.html`, `orijinal/tarimda-pusula.html` (11.18, Europe/Istanbul).

Yalnızca `haber/icerik.json` yüklendi. `index.html` ve `tarimda-pusula.html` değiştirilmedi (Adana fiyatları aynı kaldı). PR #10 düzeltmeleri ve başka dosyalar dokunulmadı, yüklenmedi. Canlı `index.html` içindeki "TarımPusula Rehberleri" bölümü depodaki kopyada yoktur; o dosya yüklenmedi.

## Borsa fiyatları

- **Adana Ticaret Borsası** — 27 Kasım günlük işlem fiyatları bülteni (27112026.pdf) yayımlanmamıştı; kategori sayfasındaki son yazı 26-11-2026. Anasayfa tablosu da 26.11.2026 tarihini gösteriyor. Tutarlar değişmedi. Nota, 27 Kasım bülteninin henüz çıkmadığı eklendi.
  - Kaynak: https://adanatb.org.tr/wp-content/uploads/2026/11/26112026.pdf ve https://adanatb.org.tr/category/bultenler/gunluk-islem/
- **Konya Ticaret Borsası** — 26 Kasım anlık/resmi günlük bülten fiyatları, 27 Kasım anlık bültenle değiştirildi (saat 11.34, Europe/Istanbul; 11.34'teki ikinci kontrol aynı veriyi verdi). Resmi günlük bülten (GetGunlukBulten/2026-11-27) bu saatte boş döndü. Beyaz sert buğday ve nohut işlem görmedi, satırdan çıkarıldı. Çavdar işlem gördü, tabloya alındı.
  - Makarnalık: 16,10–19,63 (ort. 17,17) → 17,27–17,65 (ort. 17,45)
  - Kırmızı sert: 15,90–21,20 (ort. 19,57) → 17,00–21,36 (ort. 18,87)
  - Beyaz sert: 18,89–23,25 (ort. 21,48) → işlem yok, satır kaldırıldı
  - Diğer kırmızı: 16,46–18,50 (ort. 17,28) → 16,74–19,22 (ort. 17,70)
  - Diğer beyaz: 17,10–17,65 (ort. 17,37) → 17,31–17,62 (ort. 17,50)
  - Arpa: 14,85–15,15 (ort. 14,97) → 14,75–15,04 (ort. 14,93)
  - Mısır: 10,06–15,32 (ort. 13,81) → 10,80–15,30 (ort. 13,60)
  - Nohut: 33,30 → işlem yok, satır kaldırıldı
  - Kuru fasulye: 71,00 → 53,33 (tek işlem, 8.000 kg)
  - Çavdar: dün işlem yoktu → 14,80 (standart dışı, tek işlem, 27.000 kg)
  - Kaynak: https://www.ktb.org.tr/anlikfiyat ve resmi anlık bülten API'si (yedek: `kaynak/konya-GetAnlikBulten-2026-11-27.json`). 26 Kasım resmi günlük bülten artık düşmüş durumda (`kaynak/konya-GetGunlukBulten-2026-11-26.json`); sitede duran 26 Kasım anlık rakamlarla uyumluydu.
- **Polatlı Ticaret Borsası** — resmi TR Hububat Bülteni sayfası hâlâ "26 Kasım 2026, saat 14.00" gösteriyor. 27 Kasım 14.00 bülteni bu saatte yoktu. Tutarlar değişmedi. Nota bu durum eklendi.
  - Kaynak: https://www.polatliborsa.org.tr/tr-hububat-bulteni/
- **Mersin Ticaret Borsası** — sayfadaki liste hâlâ 23/11/2026 (kırmızı mercimek 42.000, nohut 37.000, fasulye 67.000, Konya buğdayı 18.500, Doğu buğdayı 19.500, ton başına). Tutarlar değişmedi. Nottaki "26 Kasım listesi yayımlanmadı" cümlesi 27 Kasım olarak güncellendi.
  - Kaynak: https://mersintb.org.tr/gunlukFiyatlar/GUNLUK_FIYAT_LISTESI

`tarimda-pusula.html` içindeki Adana fişi ve tablo 26 Kasım bülteniyle aynı kaldığı için dokunulmadı.

## Yayımlanmayan taslaklar

Bugün sitede bir köşe yazısı (narenciye) zaten yayında olduğu için yeni haber taslakları canlı `icerik.json` dosyasına eklenmedi. Taslaklar: `../taslak/`.

## 27 Kasım 2026 (öğleden önce) — iki haber yayını

Mustafa'nın onayıyla iki taslak canlı `haber/icerik.json` dosyasına eklendi. Yalnızca bu dosya yüklendi. Borsa tablosu ve narenciye köşe yazısı duruyor. Sitemap, URL ve yönlendirme değişmedi.

- `2026-11-27-tigem-dalaman-narenciye-satisi` (Yapılması Gerekenler) — 27 Kasım bloğunun başına
- `2026-11-25-adana-ciftciler-birligi-10-madde` (Sorunlar) — 25 Kasım bloğunun başına

Canlı: https://www.cukurovadefteri.com/yazi.html?id=2026-11-27-tigem-dalaman-narenciye-satisi
Canlı: https://www.cukurovadefteri.com/yazi.html?id=2026-11-25-adana-ciftciler-birligi-10-madde
