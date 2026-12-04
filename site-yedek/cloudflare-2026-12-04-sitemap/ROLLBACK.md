# Geri alma: 4 Aralık 2026 sitemap güncellemesi (cukurovadefteri.com)

Dağıtım saati: 4 Aralık 2026 08:54 (Europe/Istanbul).

| | Dağıtım | Sürüm |
|---|---|---|
| Önce (geri dönülecek) | 1dd3480e-ea55-4009-bea7-21c6bf115600 | 02c404aa-15ed-4db3-8525-1685b10b108f |
| Sonra (bu değişiklik) | 1136c6a3-f7c4-4d51-ad6d-e54bf50f9bfd | 7423d43c-241f-4105-becf-fe81a1af9eb7 |

Betik SHA-256: önce `f47581d88f3e16d4cf200dd1e8dbfd9490b59ea8df135f1563657ccd3801520e`, sonra `2c935c16e0e48224665196f0fbded9317b6f0cbdbb3f4e989707363855cd7a8c`.

## Değişen anahtarlar (2), eklenen yok
Yalnızca şu URL, 3 Aralık yazısının hemen üstüne, aynı biçimde eklendi (`lastmod` 2026-12-04):
`https://www.cukurovadefteri.com/yazi/2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat.html`

Dosyalar: /sitemap.xml (187 → 188 URL), /haber/yazilar-sitemap.txt (182 → 183 satır). Başka hiçbir satır, lastmod veya yapı değişmedi. 3 Aralık kaydı yerinde.

Dokunulmayanlar: robots, haber haritası, arsiv, borsa, haller, yazılar, Posta ve sorun işlevleri, yönlendirmeler, canonical, noindex. BREVO_API_KEY (secret_text) ve compatibility_date 2026-11-01 korundu. Google Search Console'a gönderim yapılmadı.

## Yedekler
- once/: dağıtımdan önceki sitemap.xml ve haber/yazilar-sitemap.txt
- sonra/: dağıtımdan sonraki canlı hâli
- deploy/: dry.js, live.js, live-sonuc.json
- araclar/: dağıtım betikleri

## Geri alma yolları
1. Cloudflare panelinde Workers > cukurovadefteri > Deployments > sürüm 02c404aa için "Rollback".
2. API: `POST /accounts/{id}/workers/scripts/cukurovadefteri/deployments` gövde `{"strategy":"percentage","versions":[{"version_id":"02c404aa-15ed-4db3-8525-1685b10b108f","percentage":100}]}`.
3. Yalnızca sitemap bozulursa once/ içindeki iki dosya betikle yeniden yazılır.
