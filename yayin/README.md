# cukurovadefteri.com: Cloudflare Worker ile yayın

Site 30 Kasım 2026'da Wix'ten Cloudflare Worker'a taşındı. Asıl adres `https://www.cukurovadefteri.com` artık bu Worker'dan sunulur. Önizleme: https://cukurovadefteri.mefistotales.workers.dev (arama motorlarına kapalı). Yazı ekleme ve yayım adımları `YAYIN.md` dosyasındadır. Wix'e yükleme yapılmaz.

## Neden Pages değil, Worker

Cloudflare Pages dosyaları geçici bir yükleme anahtarıyla alıyor; Claude'un bulut ortamındaki ağ ayarı bu isteklere kalıcı hesap anahtarını yazdığı için yükleme reddediliyor. Worker ise yalnızca hesap anahtarıyla yüklenir. Bu yüzden `paketle.mjs` bütün site dosyalarını tek bir modüle gömer, `worker.js` onları sunar. Site sıkıştırılmış hâliyle yaklaşık 0,85 MB (ücretsiz sınır 3 MB). Sınıra yaklaşılırsa görseller ayrı bir yere (R2) taşınır.

## Yapı

| Yol | Ne işe yarar |
|---|---|
| `site/` | Yayımlanan dosyaların hepsi: elle yazılmış sayfalar ve `haber-seo/uret.js` ile üretilenler (yazi/, kategori/, konu/, borsa/, sitemap.xml, robots.txt, RSS, llms.txt, 404.html) |
| `paketle.mjs` | `site/` klasörünü `.derleme/varliklar.js` dosyasına gömer (depoya girmez) |
| `worker.js` | Sunucu. `cukurovadefteri.com` adresini `www` adresine yönlendirir. Adresler `.html` ile kalır; uzantısız adres `.html`'e yönlenir. Eski `yazi.html?id=` ve `kategori.html?id=` adresleri sabit sayfaya kalıcı yönlenir. Olmayan sayfa 404 verir. Güvenlik ve önbellek başlıklarını ekler |
| `functions/api/sorun.js` | "Sorununu anlat" formu: gönderiyi Brevo üzerinden bilgi@cukurovadefteri.com adresine e-posta olarak iletir, hiçbir yerde saklamaz. Gizli tuzak alanı ve saatte 5 gönderi sınırı vardır |
| `wrangler.toml` | Worker ayarı. Yüklemeden önce `paketle.mjs` kendiliğinden çalışır |

## Güncelleme ve yayın

```bash
node haber-seo/cli.mjs yayin/site yayin/site          # sayfaları yeniden üret
cd yayin && CLOUDFLARE_API_TOKEN=proxy-injected npx wrangler@4 deploy   # yayımla
```

Bulut oturumlarında Cloudflare anahtarı ortamın ağ sırrıdır; `proxy-injected` yer tutucudur, gerçek anahtar isteğe ağ katmanında eklenir. Yerelde denemek için: `cd yayin && npx wrangler@4 dev --var BREVO_API_KEY:sahte`.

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
