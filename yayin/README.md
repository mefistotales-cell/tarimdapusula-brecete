# cukurovadefteri.com: Wix'ten Cloudflare Pages'e geçiş

Bu klasör sitenin Cloudflare Pages'te yayımlanacak hâlidir. Site 30 Kasım 2026'da Wix'ten indirildi. Geçiş tamamlanana kadar asıl site Wix'te çalışmaya devam eder; bu klasör yalnızca hazırlıktır.

## Yapı

| Yol | Ne işe yarar |
|---|---|
| `site/` | Yayımlanan dosyaların hepsi. Elle yazılmış sayfalar (index, kvkk, çerezler...) ve `haber-seo/uret.js` ile üretilen sayfalar (yazi/, kategori/, konu/, borsa/, site haritaları, RSS, llms.txt, 404) |
| `site/_headers` | Güvenlik ve önbellek başlıkları |
| `functions/_middleware.js` | `cukurovadefteri.com` adresini `www` adresine yönlendirir. Adreslerin `.html` ile kalmasını sağlar (Cloudflare normalde uzantıyı siler). Eski `yazi.html?id=` adreslerini sabit sayfaya yönlendirir. Olmayan sayfada 404 verir. `*.pages.dev` önizlemesini arama motorlarına kapatır |
| `functions/api/sorun.js` | "Sorununu anlat" formu. Gönderiyi Brevo üzerinden bilgi@cukurovadefteri.com adresine e-posta olarak iletir; hiçbir yerde saklamaz. Gizli tuzak alanı ve saatte 5 gönderi sınırı vardır |

Sayfaları yeniden üretmek için (yeni yazı, borsa güncellemesi):

```bash
node haber-seo/cli.mjs yayin/site yayin/site
```

Yerelde denemek için:

```bash
cd yayin && npx wrangler@4 pages dev site --binding BREVO_API_KEY=sahte
```

## 1. Cloudflare Pages kurulumu (site sahibi, yaklaşık 10 dakika)

1. dash.cloudflare.com adresinde, B-Reçete bildirim Worker'ının olduğu hesapla oturum aç.
2. **Workers & Pages → Create → Pages → Connect to Git.** GitHub'ı bağla, `mefistotales-cell/tarimdapusula-brecete` deposunu seç.
3. Ayarlar:
   - Production branch: `main`
   - Framework preset: `None`
   - Build command: boş
   - Build output directory: `site`
   - Root directory (Advanced): `yayin`
4. **Save and Deploy.** Proje adı `cukurovadefteri` olursa önizleme adresi `cukurovadefteri.pages.dev` olur.
5. Projede **Settings → Variables and Secrets → Add**: ad `BREVO_API_KEY`, tür **Secret**, değer Brevo API anahtarı (Brevo → SMTP & API → API Keys; bildirim Worker'ındaki anahtar da kullanılabilir). Anahtarı sohbete yazma.
6. Projede **Metrics → Web Analytics → Enable**. Çerezsiz ziyaret sayacı; KVKK ve çerez metinleri buna göre yazıldı.
7. Önizleme adresini Claude'a söyle. Bütün sayfalar, yönlendirmeler ve form orada denenir.

## 2. Geçiş günü

Sırasıyla:

1. **Son içerik:** Wix'teki güncel `haber/icerik.json` depoya alınır, sayfalar üretilir, commit edilir.
2. **Zamanlanmış görevler:** Yazıları Wix'teki `haber/icerik.json` dosyasına ekleyen görevler (Dünyadan, Akıllı Tarla, Araştırma sabah ve akşam, borsa güncellemesi, gece SEO güncellemesi) bundan sonra depodaki `yayin/site/haber/icerik.json` dosyasına yazar, üreteci çalıştırır ve `main` dalına push eder. Cloudflare her push'ta siteyi kendiliğinden yayımlar. Yalnızca okuyan görevler (Instagram, Reels, Ayşegül) `https://www.cukurovadefteri.com/haber/icerik.json` adresini okur.
3. **Alan adını Cloudflare'e ekle:** Cloudflare → Add a site → `cukurovadefteri.com` → Free. Cloudflare kayıtları kendisi tarar; aşağıdaki e-posta kayıtlarının **birebir** geldiği kontrol edilir (eksikse elle eklenir):

   | Ad | Tür | Değer |
   |---|---|---|
   | @ | MX 10 | aspmx.l.google.com |
   | @ | MX 20 | alt1.aspmx.l.google.com |
   | @ | MX 30 | alt2.aspmx.l.google.com |
   | @ | MX 40 | alt3.aspmx.l.google.com |
   | @ | MX 50 | alt4.aspmx.l.google.com |
   | @ | TXT | v=spf1 include:_spf.google.com ~all |
   | @ | TXT | brevo-code:170b91bb948475a63d07c37dedab3f5a |
   | @ | TXT | google-site-verification=Dc_YX8G8LSwuWbaNOddXhw4Ovr6ct9YIArtlA7ANu7w |
   | _dmarc | TXT | v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com |
   | brevo1._domainkey | CNAME (DNS only, gri bulut) | b1.cukurovadefteri-com.dkim.brevo.com |
   | brevo2._domainkey | CNAME (DNS only, gri bulut) | b2.cukurovadefteri-com.dkim.brevo.com |

   Sayılar şu anki kayıtlarla aynıdır. Wix'e ait A ve `www` CNAME kayıtları silinir.
4. **Pages → Custom domains:** `www.cukurovadefteri.com` ve `cukurovadefteri.com` eklenir.
5. **Wix:** Alan Adları → cukurovadefteri.com → Gelişmiş → Ad sunucuları → Cloudflare'in verdiği iki ad sunucusu yazılır. Alan adı Wix'te kayıtlı kalır; 60 gün sonra istenirse Cloudflare Registrar'a taşınır (yenileme ücreti düşer).
6. **Kontrol:** Site, e-posta (bilgi@ adresine gelen ve giden), form, Search Console (alan adı mülkü TXT kaydıyla doğrulanmış kalır; `sitemap.xml` gönderilir), Google reklamları (`ads.txt`).
7. **İki hafta sorunsuz geçerse** Wix paketi iptal edilir. Alan adı kaydının ayrı yenilendiğine dikkat: paket iptali alan adını kapatmaz, ama alan adı paketle bedava geldiyse yenileme ücreti çıkar.

## Wix'ten farkı

- Kendi `robots.txt` ve gerçek `sitemap.xml` dosyamız sunulur (Wix kendi dosyalarını dayatıyordu).
- `llms.txt` doğrudan dosyadır; Wix API'si gerekmez.
- Wix ziyaret istatistiği yerine Cloudflare Web Analytics (çerezsiz).
- Form bildirimleri Wix'in form kutusu yerine e-postaya gelir.
- Her yayın depoda bir commit'tir; Cloudflare panelinden tek tıkla önceki sürüme dönülür.
