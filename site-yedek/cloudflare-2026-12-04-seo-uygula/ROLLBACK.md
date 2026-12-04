# 4 Aralık 2026, SEO uygulaması (Mustafa: "SEO önerilerini uygula", yetki pt690u)

Önceki canlı sürüm: deployment aa96fd74-ff3e-4c4b-9955-dd0a0d17e146 / version dafce675-03ae-4003-bc6a-68d06f993926 (2026-12-04T16:59:32Z)
Yeni sürüm: deployment d8c9af9b-2783-47aa-a7d3-880baf9e04aa / version e5907a21-68ef-4058-b0f7-a56f3cc07798 (2026-12-04 20:17 İstanbul)

## Değişenler
- Gündem yazısına 8 konu H2 (inline stil), meta/OG/JSON-LD açıklamasına "narenciye fiyatları" ve "narenciye ihracatı".
- Narenciye Meclis yazısı: başlık "Narenciye fiyatları ve ihracatı: Meclis araştırma önerisi reddedildi", açıklama, JSON-LD headline/breadcrumb, icerik.json seoBaslik.
- 5 yazıda JSON-LD datePublished/dateModified +03:00, article:published_time, article:modified_time.
- 5 yazıya özel og:image / twitter:image / JSON-LD image (yeni /assets/og/<id>.jpg, 1200x630), og:image:alt.
- Yönlendirme: kodda zaten vardı (/yazi.html?id=<slug> → 301 /yazi/<slug>.html), değişiklik yok.
- Dokunulmayan: robots, sitemap, canonical, noindex, Organization şeması, DNS, diğer başlıklar.

## Geri alma
once/ klasöründeki dosyalar eski canlı halidir. En hızlı yol: Cloudflare panelinde cukurovadefteri Worker > Deployments > Rollback ile dafce675-03ae-4003-bc6a-68d06f993926 sürümüne dön.
Alternatif: deploy/ klasöründeki live.js mantığıyla V içindeki 5 /yazi/ sayfasını ve /haber/icerik.json'u once/ dosyalarıyla geri yaz, 5 /assets/og/ anahtarını sil. BREVO_API_KEY secret_text bağını koru (keep_bindings), compatibility_date 2026-11-01.

## Doğrulama (canlı)
5 yazıda başlık/meta/og:image/JSON-LD zamanları beklendiği gibi, 5 og görseli 200 image/jpeg, robots.txt ve sitemap.xml birebir aynı, canonical/robots etiketleri değişmedi. 390 ve 1280 ekran görüntüleri ekran/ altında. yonlendirme-esleme.txt: 155 id için /yazi.html?id=<slug> 301 → /yazi/<slug>.html (hepsi geçti, kodda zaten vardı). Eşleşmeyen id ve kimliksiz /yazi.html 301 → /arsiv.html (değişmedi).
Not: eski yazıların gerçek yayın saati bilinmediği için onlara dokunulmadı (JSON-LD yalnızca tarih).
