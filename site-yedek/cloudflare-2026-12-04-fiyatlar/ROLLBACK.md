# Geri alma: 4 Aralık 2026 borsa ve hal fiyatları (cukurovadefteri.com)

Dağıtım saati: 4 Aralık 2026 09:51 (Europe/Istanbul).

| | Dağıtım | Sürüm |
|---|---|---|
| Önce (geri dönülecek) | 0d11d054-13d2-4fb8-98b1-dc5b13b2d0e0 | 2f329b65-3294-463e-9374-f0a549ba12ed |
| Sonra (bu değişiklik) | 517a25d7-d3eb-4873-b15c-6ddad689a91d | 32ae05aa-b433-4322-9d53-0384e51bb78a |

Betik SHA-256: önce `b2bf46b12b2d28a02371ca4929c7d1bdceba345fc4c323b8bb72d7d9ccb49b58`, sonra `b4d3333b2767bac4fd0a6fea67e6bccb7dff88dd279b4f74860872feb932a5f1`.

Bir önceki (sabah 09:04) dört derin yazı dağıtımının geri alma noktası 0d11d054 / 2f329b65 idi; bu dağıtım onun üstüne yalnız fiyat bölgelerini günceller.

## Güncellenen kaynaklar (4 Aralık 2026)
- Gaziantep Ticaret Borsası salon satış fiyatları
- Mersin hali (233 ürün)
- Adana hali (77 ürün)

## Hâlâ eski tarihli kalan kaynaklar
- Adana borsası: 3 Aralık 2026 (bülten 2 Aralık da duruyor)
- Mersin teslim fiyatları: 2 Aralık 2026
- Mersin salon bülteni: 3 Aralık 2026
- Konya borsası: 3 Aralık 2026
- Antalya hali: 3 Aralık 2026
- Polatlı bülteni, ESK ve USK kartları durduğu gibi bırakıldı (2 Aralık kontrolü)

## Değişen anahtarlar
`/borsa.html`, `/haller.html`, `/index.html` (borsa ve hal ızgaraları ile güncelleme satırı), `/haber/icerik.json` (yalnız `borsa` ve `hal`; yazı sayısı 155), `/llms.txt`, `/sitemap.xml` (192 URL, yeni sayfa yok), ayrıca 187 sayfada fiyat bandı.

Dokunulmayanlar: başlık ve H1 (Mersin teslimi fiyatlar), haber yazıları, yönlendirmeler (`/hal/adana` → `/borsa.html` 301), Posta dışa aktarımı, robots, canonical, noindex. BREVO_API_KEY (secret_text) ve compatibility_date 2026-11-01 korundu. Google Search Console'a gönderim yapılmadı.

Sabah rutininin 09:27 çekimi kullanıldı. 09:50'de kaynaklar bir kez daha çekildi; Mersin Belediyesi hal sayfası SSL hatası verdi, Adana/Antalya halleri ve borsalar aynı kaldı. Bu yüzden Mersin hali 09:27 listesiyle yayına alındı.

## Yedekler
- once/: dağıtımdan önceki borsa, hal, ana sayfa, icerik, sitemap, llms
- sonra/: dağıtımdan sonraki canlı hâli
- deploy/: dry.js, live.js, dry-sonuc.json, live-sonuc.json
- veri/: 4 Aralık 2026 09:27 borsa.json ve hal.json

## Geri alma yolları
1. Cloudflare panelinde Workers > cukurovadefteri > Deployments > sürüm 2f329b65 için "Rollback".
2. API: `POST /accounts/a48b67cc313c48d75bdcb3893d543a25/workers/scripts/cukurovadefteri/deployments` gövde `{"strategy":"percentage","versions":[{"version_id":"2f329b65-3294-463e-9374-f0a549ba12ed","percentage":100}]}`.
3. Yalnızca bir dosya sorunluysa once/ içindeki hâli betikle yeniden yazılır.

Yalnız bu işi geri almak, sonradan yapılan başka dağıtımları da siler. Önce `GET .../deployments` ile canlı sürümü kontrol edin.
