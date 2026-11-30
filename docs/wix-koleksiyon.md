# Wix CMS koleksiyonu: `tp-bku-urunler`

Bu koleksiyon haber sitesinin parçası değildir. cukurovadefteri.com 30 Kasım 2026'dan beri Cloudflare'dedir; haber yayını `yayin/YAYIN.md` dosyasındadır. Aşağıdaki şema, Wix CMS'te duran BKÜ katalog aktarımının kaydıdır.

TarımPusula Wix sitesindeki BKÜ ürün kataloğu. Kaynak: T.C. Tarım ve Orman Bakanlığı
Bitki Koruma Ürünleri Veri Tabanı — https://bku.tarimorman.gov.tr/BKURuhsat/Index

- Kayıt sayısı: **5.585** (16.11.2026 itibarıyla kaynaktaki toplamla aynı; iptal edilenler dahil)
- Kayıt kimliği (`_id`): `rn-<ruhsat no>` (aynı ruhsat no birden çok üründe varsa sonrakiler otomatik kimlik alır)

| Alan | Tür | Açıklama | Örnek |
|---|---|---|---|
| `productName` | metin | Ürün adı ("(İTHAL)/(İMAL)" eki olmadan) | `AGRIMEC EC` |
| `licenseType` | metin | `İTHAL` / `İMAL` (kaynakta yoksa boş) | `İTHAL` |
| `registrationStatus` | metin | `Ruhsatlı` / `İptal Edildi` / `Kısıtlı Kullanım` | `Ruhsatlı` |
| `activeIngredient` | metin | Aktif madde ve oranı, kaynaktaki yazımıyla | `18 g/l Abamectin` |
| `companyName` | metin | Ruhsat sahibi firma | `SYNGENTA TARIM SAN.VE TİC.A.Ş.` |
| `companyAddress` | metin | Firma adresi | `Halkapınar Mah. ... Konak İZMİR` |
| `licenseDate` | metin (YYYY-AA-GG) | Ruhsat tarihi | `1991-03-10` |
| `licenseNo` | metin | Ruhsat numarası | `2428` |
| `formulationCode` | metin | Formülasyon kodu (kaynakta "---" ise boş) | `EC` |
| `formulationName` | metin | Formülasyon açıklaması | `Emülsiye Olabilen Konsantre` |

## Reçete sisteminde kullanım notları
- Reçeteye yalnızca `registrationStatus = "Ruhsatlı"` ürünler önerilmeli; `İptal Edildi` kayıtlar geçmiş reçeteler için tutuluyor.
- Katalog yalnızca temel bilgileri içerir. Bitki/zararlı bazlı doz, PHI (son ilaçlama–hasat süresi) gibi
  kullanım tavsiyeleri **henüz aktarılmadı** (kaynakta ürün detay sayfalarında: `/BKURuhsat/Details/<id>`).
- Kaynak liste değişir (aktarım sırasında toplam 5.586 → 5.585 oldu); dönemsel güncelleme gerekir.
