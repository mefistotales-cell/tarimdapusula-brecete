# cukurovadefteri.com: Cloudflare Worker ile yayın

Site 30 Kasım 2026'da Wix'ten Cloudflare Worker'a taşındı. Asıl adres `https://www.cukurovadefteri.com` artık bu Worker'dan sunulur. Önizleme: https://cukurovadefteri.mefistotales.workers.dev (arama motorlarına kapalı). Yazı ekleme ve yayım adımları `YAYIN.md` dosyasındadır. Wix'e yükleme yapılmaz.

## Neden Pages değil, Worker

Cloudflare Pages dosyaları geçici bir yükleme anahtarıyla alıyor; Claude'un bulut ortamındaki ağ ayarı bu isteklere kalıcı hesap anahtarını yazdığı için yükleme reddediliyor. Worker ise yalnızca hesap anahtarıyla yüklenir. Bu yüzden `paketle.mjs` bütün site dosyalarını tek bir modüle gömer, `worker.js` onları sunar. Ücretsiz sınır sıkıştırılmış 3 MB'tır. 5 Aralık 2026'da paket 2,6 MB'a çıkınca jpg/jpeg/webp görseller Workers KV'ye (`cukurovadefteri-gorsel`, bağlama adı `GORSEL`) taşındı ve paket 1,1 MB'a indi. R2 bu hesapta açık değil; KV ücretsiz planda var ve hesap anahtarıyla yüklenir.

## Yapı

| Yol | Ne işe yarar |
|---|---|
| `site/` | Yayımlanan dosyaların hepsi: elle yazılmış sayfalar ve `haber-seo/uret.js` ile üretilenler (yazi/, kategori/, konu/, borsa/, sitemap.xml, robots.txt, RSS, llms.txt, 404.html) |
| `paketle.mjs` | `site/` klasörünü `.derleme/varliklar.js` dosyasına gömer (depoya girmez) |
| `worker.js` | Sunucu. `cukurovadefteri.com` adresini `www` adresine yönlendirir. Adresler `.html` ile kalır; uzantısız adres `.html`'e yönlenir. Eski `yazi.html?id=` ve `kategori.html?id=` adresleri sabit sayfaya kalıcı yönlenir. Olmayan sayfa 404 verir. Güvenlik ve önbellek başlıklarını ekler |
| `functions/api/sorun.js` | "Sorununu anlat" formu: gönderiyi Brevo üzerinden bilgi@cukurovadefteri.com adresine e-posta olarak iletir, hiçbir yerde saklamaz. Gizli tuzak alanı ve saatte 5 gönderi sınırı vardır |
| `functions/api/hava.js` | Mersin, Adana, Tarsus hava durumu (`/api/hava`), 30 dakika önbellekli |
| `denetim.mjs` | Yayın öncesi denetim: şehir hal sayfaları, SSS, hesaplayıcı, sitemap, yazı sayısı, başlık uzunluğu |
| `araclar/` | `yazi-ekle.mjs` (güvenli yazı ekleme), `fiyat_guncelle.py` (ürün fiyat sayfaları), `seo_uygula.py` (5 Aralık SEO değişiklikleri) |
| `wrangler.toml` | Worker ayarı. Yüklemeden önce `araclar/gorsel-yukle.mjs` (yeni görselleri KV'ye yükler) ve `paketle.mjs` kendiliğinden çalışır |
| `araclar/gorsel-kv.mjs`, `araclar/gorsel-yukle.mjs`, `gorsel-kv.json` | Görseller (jpg, jpeg, webp) pakete gömülmez, Workers KV'de içerik özetiyle (SHA-256) saklanır. `gorsel-kv.json` yüklenmiş anahtarların listesidir; KV'de olmayan bir görsel varsa `paketle.mjs` yayını durdurur. PNG simgeler pakette kalır |

## Güncelleme ve yayın

```bash
node yayin/araclar/yazi-ekle.mjs yeni-yazilar.json   # yeni yazı (bütün siteyi yeniden ÜRETME; YAYIN.md)
cd yayin && CLOUDFLARE_API_TOKEN=proxy-injected npx wrangler@4 deploy   # denetim + paketleme + yayın
```

**Tek kaynak burası.** 5 Aralık 2026'dan beri canlı site bu klasörden yayımlanır. Başka bir kopyadan yayın, buradaki SEO çalışmasını siler. `denetim.mjs` eksik SEO sayfası olan bir siteyi yayımlatmaz.

Bulut oturumlarında Cloudflare anahtarı ortamın ağ sırrıdır; `proxy-injected` yer tutucudur, gerçek anahtar isteğe ağ katmanında eklenir. Yerelde denemek için: `cd yayin && npx wrangler@4 dev --var BREVO_API_KEY:sahte`.

## Son değişiklikler (5–6 Aralık 2026)

Diğer oturumlar (Zeynep, Codex, zamanlanmış görevler) için özet. Hepsi `main`'de ve canlıda.

| Commit | Ne değişti | Senin yapacağın |
|---|---|---|
| `49c779a` | Hal ve borsa fiyat sayfalarına `Dataset` şeması (paketlenirken eklenir, `araclar/fiyat-veri-kumesi.mjs`). Yeni sayfa `borsa/soya.html` (Adana Ticaret Borsası 4 Aralık bülteniyle doğrulandı) | Yok |
| `d6977c0` | Narenciye sayfalarına (`borsa/{limon,mandalina,portakal,greyfurt}.html`) da `Dataset`; açıklaması Mersin Büyükşehir hal bültenini gösterir. Soya için sitemap tarihi. `denetim.mjs` soya sayfasındaki SSS'yi de korur | Yok |
| `1eae039` | jpg/jpeg/webp görseller Worker paketinden Workers KV'ye (`cukurovadefteri-gorsel`) taşındı. Paket 2,6 MB'tan 1,1 MB'a indi (sınır 3 MB) | Görsel eklediğinde `yayin/gorsel-kv.json` dosyasını da commit et. Yükleme `wrangler deploy` sırasında kendiliğinden olur; KV'de olmayan görsel varsa yayın durur |
| `6521bac` | Eski Wix adresleri: `/blog`, `/blog/` arşive; `/blog-posts-sitemap.xml`, `/blog-categories-sitemap.xml` `sitemap.xml`'e 301 | Yok |

Kontrol (6 Aralık): sitemap'teki 205, RSS'teki 57 ve haber haritasındaki 26 adresin hepsi 200; site içinde kırık bağlantı yok; her sayfada tek H1, tek açıklama, kendi adresini gösteren canonical; `noindex` yok; JSON-LD hatasız. 14 fiyat sayfası IndexNow ile Bing ve Yandex'e bildirildi (200). Google Search Console'da site haritası site sahibince yeniden gönderildi.

Eski Wix yazı adresleri (`/post/...`) hâlâ 404 verir; doğru karşılıkları bilinmediği için toplu yönlendirme yapılmadı. Search Console "Bulunamadı (404)" listesinde gerçek adresler görünürse `yonlendirmeler.js` içindeki `ESKI_YOLLAR`'a tek tek eklenir.

## Kalan adımlar

1. **Brevo anahtarı (site sahibi):** Cloudflare → Workers ve Pages → `cukurovadefteri` → Ayarlar → Değişkenler ve Gizli Anahtarlar içinde `BREVO_API_KEY` gizli anahtarı durmalıdır. Bu olmadan "Sorununu anlat" formu "gönderilemedi" der. Varsa dokunma.
2. **Alan adı:** `cukurovadefteri.com` ve `www` Cloudflare'dedir, Worker bu adresleri sunar. E-posta kayıtlarına (MX, TXT, `_dmarc`, `brevo1._domainkey`, `brevo2._domainkey`) dokunulmaz.
3. **Zamanlanmış görevler:** Yeni yazı `yayin/site/haber/icerik.json` dosyasına eklenir; üreteç çalıştırılır, `main` dalına gönderilir ve `YAYIN.md`deki yolla yayımlanır. Yalnızca okuyan görevler `https://www.cukurovadefteri.com/haber/icerik.json` adresini okur.
4. **Kontrol:** site, e-posta (bilgi@ gelen ve giden), form, Search Console (`sitemap.xml` gönderilir), `ads.txt`.
5. Eski Wix sitesi (TarımPusula) ve Premium paket, CMS/üyelik yedeği alındıktan ve onaylandıktan sonra kapatılır. Alan adı kaydı ayrı yenilenir.

Bu e-posta kayıtları (Cloudflare taramasında geldi, değiştirilmeyecek):

| Ad | Tür | Değer |
|---|---|---|
| @ | MX 10, 20, 30, 40, 50 | aspmx.l.google.com, alt1 ... alt4.aspmx.l.google.com |
| @ | TXT | v=spf1 include:_spf.google.com ~all |
| @ | TXT | brevo-code:170b91bb948475a63d07c37dedab3f5a |
| @ | TXT | google-site-verification=Dc_YX8G8LSwuWbaNOddXhw4Ovr6ct9YIArtlA7ANu7w |
| _dmarc | TXT | v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com |
| brevo1._domainkey | CNAME (DNS only) | b1.cukurovadefteri-com.dkim.brevo.com |
| brevo2._domainkey | CNAME (DNS only) | b2.cukurovadefteri-com.dkim.brevo.com |
