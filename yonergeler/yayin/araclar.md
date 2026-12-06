# Yayın yardımcıları

Bu not, sitede fiilen kullanılan betiklerin ne işe yaradığını anlatır. Betiklerin kendisi bu depoda değildir; kaynak yayın deposundadır. Anahtar, hesap kimliği veya yükleme jetonu buraya yazılmaz.

## Çukurova Defteri (`tarimdapusula-brecete`)

| Betik | Ne yapar |
|---|---|
| `haber-seo/hal-cek.mjs` | Mersin/Tarsus resmi hal narenciye bültenini çeker. Veri yoksa dosyaya dokunmaz. |
| `haber-seo/adana-hal-cek.mjs` | Adana resmi hal rayiçlerini çeker. Veri yoksa dokunmaz. |
| `haber-seo/cli.mjs` | `icerik.json` ve ilgili veriden sabit HTML, site haritası, RSS ve `llms.txt` üretir. Kullanım: `node haber-seo/cli.mjs yayin/site yayin/site "<İstanbul tarihi>"`. |
| `haber-seo/uret.js` | Üretecin asıl mantığı. Rehber listesi (`REHBERLER`), konular ve kısa başlık (`kisaTitle`, `seoBaslik`) buradadır. |
| `yayin/paketle.mjs` | `yayin/site` klasörünü Worker'ın sunacağı tek modüle gömer. |
| `test/haber-seo.test.js` | Üreteç ve yönlendirme testleri. Yüklemeden önce geçmeli. |

Yayın sırası: içerik ekle, hal betiklerini çalıştır, üreteci çalıştır, test et, `main`'e gönder, Worker'ı yükle, canlı adresi ve site haritasını kontrol et, yeni adresleri bildir. Ayrıntı `cukurovadefteri.md` dosyasındadır.

## Konkordato Takip (`konkordato/`)

| Betik | Ne yapar |
|---|---|
| `haber-ekle.mjs` | Yeni haber JSON'unu okur; alanları ve türleri denetler; aynı kaynak adresini veya aynı gün/tür/başlığı tekrar eklemez; tarihe göre sıralar; en fazla 60 haberi tutar; `icerik/haberler.json` yazar; ardından `uret.mjs` ve `paketle.mjs` çalışır. Yayına alma ayrı adımdır. Kullanım: `node haber-ekle.mjs yeni-haberler.json`. |
| `uret.mjs` | `icerik/haberler.json` dosyasından haberler sayfasını ve ilgili HTML'i üretir. Elle HTML düzenlenmez. |
| `paketle.mjs` | Üretilen siteyi Worker paketine gömer. |
| `araclar/yukleme-hazirla.mjs` | Kuru deneme klasöründen yükleme betiğini hazırlar. Betik, bağlı Cloudflare aracına verilir. Hesap kimliği komut satırına veya bu depoya yazılmaz. |

Bağlantı denetimi için önce `icerik/haberler.json` içindeki son haberlerin `url` alanları açılır (200 beklenir). Yeni haber yoksa yükleme yapılmaz.
