# Haber sitesi için sabit sayfalar (SEO ve yapay zekâ aramaları)

`cukurovadefteri.com` yazıları sayfada JavaScript ile `haber/icerik.json` dosyasından çiziliyordu. Google bunu çoğunlukla görür, ama ChatGPT, Claude ve Perplexity'nin tarayıcıları JavaScript çalıştırmaz ve yazı metnini göremez. Bu klasördeki üreteç her yazı ve kategori için metni HTML'in içinde olan sabit bir sayfa üretir.

İlk kez 29 Kasım 2026'da yayına alındı (103 yazı, 9 kategori).

## Ne üretir

| Dosya | Ne işe yarar |
|---|---|
| `yazi/<kimlik>.html` | Yazının tamamı ham HTML'de. Başlık, 160 karakterlik açıklama, canonical, paylaşım görseli, `NewsArticle` / `OpinionNewsArticle` JSON-LD (kaynaklar `citation` olarak), sayfa yolu (breadcrumb), "Yazan:" satırı |
| `kategori/<id>.html` | Kategorinin yazı listesi ham HTML'de, `CollectionPage` JSON-LD |
| `index.html`, `arsiv.html` | Manşet, son yazılar, köşe yazıları ve arşiv listesi ham HTML'de; ana sayfada `NewsMediaOrganization` + `WebSite` JSON-LD. Betikler yine çalışır ve listeyi tazeler |
| `borsa/<urun>.html` | Mısır, pamuk, buğday ve arpa için ayrı fiyat sayfası ("mısır fiyatı" gibi aramalar). İlk cümle aralığı söyler; tabloda borsa, sınıf, en düşük, en yüksek, ortalama ve kaynak. Fiyatı olmayan ürüne sayfa açılmaz |
| `konu/<id>.html` | Konu sayfaları (borç yapılandırma, narenciye, hayvancılık, destek ödemeleri): başlığa göre eşleşen bütün yazılar, en üstte son gelişme. Yazıların altında konu ve ürün sayfalarına bağlantı kutusu durur. Konular `uret.js` içindeki `KONULAR` listesinde |
| `borsa/{limon,mandalina,portakal,greyfurt}.html` | Narenciye hal fiyatları: Mersin Büyükşehir Belediyesi'nin resmî günlük bülteninden (Merkez, Tarsus, Aydıncık halleri), cins ve tür bazında. Veriyi `haber-seo/hal-cek.mjs` çeker ve `haber/hal.json`'a yazar |
| `haber/borsa-gecmis.json` | Borsa ve hal fiyat geçmişi; ürün sayfalarında son 30 gün tablosu |
| `araclar/*.html` | Hesaplayıcılar: müstahsil makbuzu kesintisi, 2026 temel destek |
| `404.html` | Olmayan adres için sayfa (dizine girmez). Cloudflare Pages'te 404 koduyla gösterilir |
| `sitemap.xml`, `robots.txt` | Gerçek XML site haritası (son değişiklik tarihleriyle) ve robots dosyası. Wix bunları yok sayar; Cloudflare Pages'e geçişte (`yayin/README.md`) kullanılır |
| `haber/statik.js` | Sabit sayfası olan yazı ve kategorilerin listesi |
| `haber/{anasayfa,arsiv,kategori,yazi}.js` | Bağlantıları sabit adrese çevirir. `yazi.html?id=…` ve `kategori.html?id=…` adresleri sabit sayfaya yönlenir. Sabit sayfası henüz üretilmemiş yazı eski adresinde açılmaya devam eder |
| `haber/yazilar-sitemap.txt` | Site haritası (robots.txt bu dosyayı gösterir). Wix, yüklenen `.xml` site haritalarını sunmuyor; `.txt` sunuluyor |
| `haber/rss.xml` | Son 50 yazının RSS akışı; her sayfanın başında `rel=alternate` ile duyurulur. Search Console'a da gönderilir |
| `haber/haber-haritasi.xml` | Google Haberler site haritası: son iki günün yazıları. Wix, adında `sitemap` geçen `.xml` dosyalarını sunmuyor; bu ad sunuluyor |
| `304ac7f3048b8f8f89041ce19ff2ebf9.txt` | IndexNow anahtarı (gizli değil). Yeni adresler `api.indexnow.org` ve `yandex.com/indexnow` üzerinden Bing ve Yandex'e bildirilir |
| `llms.txt` | Yapay zekâ ajanları için site özeti. Wix kendi `llms.txt` dosyasını sunar; yüklenen dosyanın içeriği Wix'in Llms Txt API'siyle (`PUT /promote-seo-robots-server/v2/llms`, `manuallyEdited: true`) Wix'e yazılır |

Kaynak dosyalara dokunmaz. İkinci kez çalıştırıldığında aynı sonucu verir (önceki eklemeleri tanır, iki kez eklemez).

## Yeni yazı eklendiğinde

`icerik.json` her değiştiğinde üreteç yeniden çalıştırılmalı. Çalıştırılmazsa yeni yazı yine açılır (eski adresinden), ama sabit sayfası, site haritası kaydı ve ana sayfa ham HTML'indeki yeri olmaz. Ana sayfadaki "son 7 gün" seçimi tarihe bağlı olduğu için günde bir çalıştırmak da iyi olur.

Yerelde:

```bash
# Sitenin dosyalarını bir klasöre indir (index.html, arsiv.html, kategori.html, yazi.html,
# haber/icerik.json, haber/{anasayfa,arsiv,kategori,yazi}.js), sonra:
node haber-seo/cli.mjs <site-klasoru> <cikti-klasoru>
# Çıktı klasöründeki dosyaları siteye yükle (diğer dosyalar korunarak).
```

Claude ile: "haber-seo üretecini Wix'te yeniden çalıştır" demek yeterli. Üreteç Wix'in betik ortamında da aynen çalışır: dosyaları siteden okur, üretir, yalnızca değişenleri yazar. Wix ortamı dosyadan okunan kodu (`new Function`) çalıştırmadığı için üretecin metni çalıştırma koduna gömülür.

Her akşam 22:13'te (İstanbul) zamanlanmış bir görev bunu kendiliğinden yapar: yeni yazı varsa sayfaları üretip yükler, llms.txt'yi yazar, haritaları Search Console'a gönderir, yeni adresleri IndexNow ile bildirir; cumartesi günleri Search Console ve ziyaret raporu çıkarır.

Test: `node --test test/haber-seo.test.js`

## Yayın ve elle yapılacaklar

Siteye yükleme doğrudan Claude tarafından yapılır (site sahibinin 29 Kasım 2026 kararı); bu iş için çekme isteği açılmaz.


1. **llms.txt:** 29 Kasım 2026'da API ile Wix'e yazıldı; Wix artık kendiliğinden güncellemiyor. Üreteç her çalıştığında yeni içerik aynı API ile yeniden yazılmalı (Claude ile çalıştırınca bu adım dahildir). Wix'in varsayılanına dönmek için aynı çağrıda `default: true` gönderilir.
2. **Search Console:** Wix üzerinden bağlanır (sahibin Google hesabıyla onay). Sonra site doğrulanır, mülk eklenir, `https://www.cukurovadefteri.com/haber/yazilar-sitemap.txt` gönderilir.
3. **Yazar adları:** 103 yazının 6'sında `yazar` alanı dolu. Boş olanlarda sayfada ve JSON-LD'de "Çukurova Defteri" yazar. Gerçek bir yazar adı E-E-A-T ve yapay zekâ alıntısı için daha güçlü bir işarettir; `icerik.json`'a eklenirse üreteç kullanır.

## Yedek

`yedek/2026-11-29/` ilk yayından önce değiştirilen dosyaların hâlini tutar (Wix'in eklediği `wix-site-script` etiketi olmadan). Geri almak için bu dosyaları yeniden yükleyip `yazi/`, `kategori/`, `haber/statik.js` dosyalarını silmek yeterli.
