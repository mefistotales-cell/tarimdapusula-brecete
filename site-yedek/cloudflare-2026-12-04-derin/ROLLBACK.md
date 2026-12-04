# Geri alma: 4 Aralık 2026 dört derin yazı (cukurovadefteri.com)

Dağıtım saati: 4 Aralık 2026 09:04 (Europe/Istanbul).

| | Dağıtım | Sürüm |
|---|---|---|
| Önce (geri dönülecek) | 1136c6a3-f7c4-4d51-ad6d-e54bf50f9bfd | 7423d43c-241f-4105-becf-fe81a1af9eb7 |
| Sonra (bu değişiklik) | 0d11d054-13d2-4fb8-98b1-dc5b13b2d0e0 | 2f329b65-3294-463e-9374-f0a549ba12ed |

Betik SHA-256: önce `2c935c16e0e48224665196f0fbded9317b6f0cbdbb3f4e989707363855cd7a8c`, sonra `b2bf46b12b2d28a02371ca4929c7d1bdceba345fc4c323b8bb72d7d9ccb49b58`.

Bir önceki (sabah 08:54) sitemap dağıtımının geri alma noktası 1dd3480e / 02c404aa idi; bu dağıtım onun üstüne dört yazı ekler.

## Eklenen sayfalar (4)
- /yazi/2026-12-04-narenciye-meclis-arastirma-onerisi.html
- /yazi/2026-12-04-tim-yas-meyve-sebze-ihracat-kasim.html
- /yazi/2026-12-04-rusya-bugday-ihracat-turkiye-ithalat.html
- /yazi/2026-12-04-fao-gubre-fiyatlari-fosfat-azot.html

## Değişen anahtarlar (13)
/haber/icerik.json (151 → 155 kayıt), /haber/rss.xml, /haber/statik.js, /haber/yazilar-sitemap.txt (183 → 187 satır), /sitemap.xml (188 → 192 URL), /index.html (manşet gündemde kaldı, yan haberlere Meclis ve TİM yazıları girdi), /kategori/destekler-ve-mevzuat.html, /kategori/dunyadan.html, /kategori/sorunlar.html, /konu/narenciye.html, /konu/tarimsal-destek-odemeleri.html, /llms.txt, /yazi/2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat.html (ilgili kutuya dört yazı eklendi).

Dokunulmayanlar: robots, haber haritası, arsiv, borsa, haller, Posta ve sorun işlevleri, yönlendirmeler, canonical, noindex. BREVO_API_KEY (secret_text) ve compatibility_date 2026-11-01 korundu. Google Search Console'a gönderim yapılmadı. 3 Aralık sitemap kaydı yerinde.

## Yedekler
- once/: dağıtımdan önceki değişen sayfalar
- sonra/: dağıtımdan sonraki canlı hâli
- deploy/: dry.js, live.js, live-sonuc.json
- araclar/: apply-multi, kayitlar, yazı JSON'ları
- ekran/sonra/: 390 ve 1280 px, açık ve koyu ekran görüntüleri

## Geri alma yolları
1. Cloudflare panelinde Workers > cukurovadefteri > Deployments > sürüm 7423d43c için "Rollback".
2. API: `POST /accounts/{id}/workers/scripts/cukurovadefteri/deployments` gövde `{"strategy":"percentage","versions":[{"version_id":"7423d43c-241f-4105-becf-fe81a1af9eb7","percentage":100}]}`.
3. Yalnızca bir dosya sorunluysa once/ içindeki hâli betikle yeniden yazılır.
