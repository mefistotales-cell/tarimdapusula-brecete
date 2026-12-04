# Geri alma: 4 Aralık 2026 FAO gıda fiyat endeksi güncellemesi (cukurovadefteri.com)

Dağıtım saati: 4 Aralık 2026 12:42 (Europe/Istanbul).

| | Dağıtım | Sürüm |
|---|---|---|
| Önce (geri dönülecek) | 517a25d7-d3eb-4873-b15c-6ddad689a91d | 32ae05aa-b433-4322-9d53-0384e51bb78a |
| Sonra (bu değişiklik) | 358127d3-3739-473a-9fb8-041fd977a852 | 17ce92bb-22dd-430c-97aa-f75dd77a7cd5 |

Betik SHA-256: önce `b4d3333b2767bac4fd0a6fea67e6bccb7dff88dd279b4f74860872feb932a5f1`, sonra `a21870aa744a93bc42be4cc0289e2b3610ec00ecf4fcbf42100b7790f33a7b34`.

Not: Bu dağıtım, 4 Aralık 09:51'deki (Europe/Istanbul) günlük borsa ve hal fiyat güncellemesinin üstüne alındı. Geri dönüş o sürüme (517a25d7) yapılmalıdır; bir önceki haber dağıtımına (0d11d054) dönmek günlük fiyat yamasını da geri alır.

## Değişen anahtar (1), eklenen yok
Yalnızca `/yazi/2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat.html` değişti. Yazının sonuna "Güncelleme, 4 Aralık" başlıklı iki paragraf ve Kaynaklar listesine iki FAO bağlantısı eklendi. Canonical, robots, başlık, özet ve URL aynı kaldı.

Dokunulmayanlar: sitemap.xml (192 URL), yazilar-sitemap.txt, robots, arsiv, ana sayfa, borsa, haller, icerik.json, rss, diğer yazılar, Posta ve sorun işlevleri. BREVO_API_KEY (secret_text) ve compatibility_date 2026-11-01 korundu. Google Search Console'a gönderim yapılmadı.

## Yedekler
- once/: dağıtımdan önceki yazı, sitemap ve robots
- sonra/: dağıtımdan sonraki yazı
- deploy/: dry.js, live.js, live-sonuc.json
- ekran/sonra/: 390 ve 1280 px, açık ve koyu (yazı başı ve güncelleme bloğu)

## Geri alma yolları
1. Cloudflare panelinde Workers > cukurovadefteri > Deployments > sürüm 32ae05aa için "Rollback".
2. API: `POST /accounts/{id}/workers/scripts/cukurovadefteri/deployments` gövde `{"strategy":"percentage","versions":[{"version_id":"32ae05aa-b433-4322-9d53-0384e51bb78a","percentage":100}]}`.
3. Yalnızca yazı bozulursa once/ içindeki HTML betikle yeniden yazılır.
