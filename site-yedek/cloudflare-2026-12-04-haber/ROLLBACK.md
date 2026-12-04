# Geri alma: 4 Aralık 2026 haber güncellemesi (cukurovadefteri.com)

Dağıtım saati: 4 Aralık 2026 08:03 (Europe/Istanbul).

| | Dağıtım | Sürüm |
|---|---|---|
| Önce (geri dönülecek) | 1338bf0a-6434-407b-8e0f-18ac82f7b80a | cd46a1c7-8fe2-42d0-a3d4-6f7ed941a7af |
| Sonra (bu değişiklik) | 1dd3480e-ea55-4009-bea7-21c6bf115600 | 02c404aa-15ed-4db3-8525-1685b10b108f |

Betik SHA-256: önce `e8a0e29a3d901d8b0f485a4985b43e67c56b411beb09c37212c14f1c7ae7b189`, sonra `f47581d88f3e16d4cf200dd1e8dbfd9490b59ea8df135f1563657ccd3801520e`.

## Değişen anahtarlar (8) ve eklenen (1)
/haber/icerik.json (150 → 151 kayıt), /haber/rss.xml, /haber/statik.js (sürüm statik-20261204), /index.html (manşet), /kategori/destekler-ve-mevzuat.html, /konu/narenciye.html, /konu/tarimsal-destek-odemeleri.html, /llms.txt.
Eklenen: /yazi/2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat.html

Dokunulmayanlar: /sitemap.xml, /robots.txt, /haber/yazilar-sitemap.txt, haber haritası, /arsiv.html, /borsa.html, /haller.html, Posta ve sorun işlevleri, yönlendirmeler, canonical, noindex. BREVO_API_KEY (secret_text) ve compatibility_date 2026-11-01 korundu.

## Yedekler
- once/: değişen sayfaların dağıtımdan önceki canlı hâli
- sonra/: dağıtımdan sonraki canlı hâli
- deploy/: dry.js, live.js, live-sonuc.json
- araclar/: yazı üretim ve dağıtım betikleri
- ekran/sonra/: 390 ve 1280 px, açık ve koyu ekran görüntüleri
Tam betik yedeği alınamadı (araç çıktısı kısaltılıyor). Geri dönüş Cloudflare'in sakladığı sürümle yapılır.

## Geri alma yolları
1. Cloudflare panelinde Workers > cukurovadefteri > Deployments > sürüm cd46a1c7 için "Rollback".
2. API: `POST /accounts/{id}/workers/scripts/cukurovadefteri/deployments` gövde `{"strategy":"percentage","versions":[{"version_id":"cd46a1c7-8fe2-42d0-a3d4-6f7ed941a7af","percentage":100}]}`.
3. Yalnızca bir dosya sorunluysa once/ içindeki hâli betikle yeniden yazılır.
