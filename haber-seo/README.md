# Haber sitesi için sabit sayfalar (SEO ve yapay zekâ aramaları)

`cukurovadefteri.com` yazıları sayfada JavaScript ile `haber/icerik.json` dosyasından çiziliyordu. Google bunu çoğunlukla görür, ama ChatGPT, Claude ve Perplexity'nin tarayıcıları JavaScript çalıştırmaz ve yazı metnini göremez. Bu klasördeki üreteç her yazı ve kategori için metni HTML'in içinde olan sabit bir sayfa üretir.

İlk kez 29 Kasım 2026'da yayına alındı (103 yazı, 9 kategori).

## Ne üretir

| Dosya | Ne işe yarar |
|---|---|
| `yazi/<kimlik>.html` | Yazının tamamı ham HTML'de. Başlık, 160 karakterlik açıklama, canonical, paylaşım görseli, `NewsArticle` / `OpinionNewsArticle` JSON-LD (kaynaklar `citation` olarak), sayfa yolu (breadcrumb), "Yazan:" satırı |
| `kategori/<id>.html` | Kategorinin yazı listesi ham HTML'de, `CollectionPage` JSON-LD |
| `index.html`, `arsiv.html` | Manşet, son yazılar, köşe yazıları ve arşiv listesi ham HTML'de; ana sayfada `NewsMediaOrganization` + `WebSite` JSON-LD. Betikler yine çalışır ve listeyi tazeler |
| `haber/statik.js` | Sabit sayfası olan yazı ve kategorilerin listesi |
| `haber/{anasayfa,arsiv,kategori,yazi}.js` | Bağlantıları sabit adrese çevirir. `yazi.html?id=…` ve `kategori.html?id=…` adresleri sabit sayfaya yönlenir. Sabit sayfası henüz üretilmemiş yazı eski adresinde açılmaya devam eder |
| `haber/yazilar-sitemap.txt` | Site haritası (robots.txt bu dosyayı gösterir). Wix, yüklenen `.xml` site haritalarını sunmuyor; `.txt` sunuluyor |
| `llms.txt` | Yapay zekâ ajanları için site özeti. **Wix kendi dosyasını sunduğu için yüklenen dosya kullanılmıyor**; aşağıya bak |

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

Claude ile: "haber-seo üretecini Wix'te yeniden çalıştır" demek yeterli. Üreteç Wix'in betik ortamında da aynen çalışır: dosyaları siteden okur, üretir, yalnızca değişenleri yazar.

Test: `node --test test/haber-seo.test.js`

## Elle yapılacaklar

1. **llms.txt:** Wix panelinde SEO & GEO → Tools and settings → Go to llms.txt → More Actions → Edit file. İçeriği bu klasördeki `llms.txt` ile değiştir, kaydet. Bundan sonra Wix bu dosyayı kendiliğinden güncellemez; yazı listesi değiştikçe üretecin çıktısını yeniden yapıştırmak gerekir.
2. **Search Console:** Wix üzerinden bağlanır (sahibin Google hesabıyla onay). Sonra site doğrulanır, mülk eklenir, `https://www.cukurovadefteri.com/haber/yazilar-sitemap.txt` gönderilir.
3. **Yazar adları:** 103 yazının 6'sında `yazar` alanı dolu. Boş olanlarda sayfada ve JSON-LD'de "Çukurova Defteri" yazar. Gerçek bir yazar adı E-E-A-T ve yapay zekâ alıntısı için daha güçlü bir işarettir; `icerik.json`'a eklenirse üreteç kullanır.

## Yedek

`yedek/2026-11-29/` ilk yayından önce değiştirilen dosyaların hâlini tutar (Wix'in eklediği `wix-site-script` etiketi olmadan). Geri almak için bu dosyaları yeniden yükleyip `yazi/`, `kategori/`, `haber/statik.js` dosyalarını silmek yeterli.
