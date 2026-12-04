# Geri alma: 4 Aralık 2026 akşam borsa ve hal fiyatları (cukurovadefteri.com)

Dağıtım saati: 4 Aralık 2026 19:40 (Europe/Istanbul).

| | Dağıtım | Sürüm |
|---|---|---|
| Önce (geri dönülecek) | 358127d3-3739-473a-9fb8-041fd977a852 | 17ce92bb-22dd-430c-97aa-f75dd77a7cd5 |
| Sonra (bu değişiklik) | e6c919d6-ae55-40eb-8836-935e13a45d5f | 6cffe7a4-f300-49c1-999f-9b96b3be9b54 |

Betik SHA-256: önce `a21870aa744a93bc42be4cc0289e2b3610ec00ecf4fcbf42100b7790f33a7b34`, sonra `0be05dbd601d95aecd6673ed142a0b098457b4aad3466a04901368ed5bf434c3`.

Canlıdaki bir önceki dağıtım, 4 Aralık 12:42'deki (Europe/Istanbul) FAO gıda fiyat endeksi güncellemesiydi (358127d3 / 17ce92bb). Bu dağıtım onun üstüne yalnız fiyat bölgelerini günceller. Sabah 09:51 fiyat dağıtımı (517a25d7) daha önceydi.

## Güncellenen kaynaklar (4 Aralık 2026)
- Adana Ticaret Borsası günlük işlem fiyatları (4 Aralık) ve günlük bülten (3 Aralık)
- Konya sütunu, Polatlı TR Hububat Bülteni (4 Aralık)
- Gaziantep Ticaret Borsası salon satış fiyatları (4 Aralık; rakamlar sabahla aynı)
- Mersin hali (4 Aralık, 233 ürün; rakamlar sabahla aynı)
- Antalya hali (4 Aralık, 82 ürün)

## Hâlâ eski tarihli kalan kaynaklar
- Mersin teslim fiyatları: 2 Aralık 2026 (4 Aralık listesi yok)
- Mersin salon bülteni: 3 Aralık 2026 (4 Aralık işlem yok)
- Adana hali: belediyenin son listesi 6 Aralık 2026 tarihli (hal-detay/2798, 76 ürün); 4 Aralık listesi yayımlanmadı, tarih uydurulmadı
- Polatlı bülteni, ESK ve USK kartları durduğu gibi bırakıldı (2 Aralık kontrolü)

## Değişen anahtarlar
`/borsa.html`, `/haller.html`, `/index.html` (borsa ve hal ızgaraları ile güncelleme satırı), `/haber/icerik.json` (yalnız `borsa` ve `hal`; yazı sayısı 155), ayrıca 187 sayfada fiyat bandı.

Dokunulmayanlar: `/sitemap.xml` (192 URL, değişmedi), `/llms.txt`, `/robots.txt`, yönlendirmeler (`/hal/adana` → `/borsa.html` 301), canonical, noindex, haber yazıları. BREVO_API_KEY (secret_text) ve compatibility_date 2026-11-01 korundu. Google Search Console'a gönderim yapılmadı.

Akşam rutininin 19:13 çekimi kullanıldı. 19:39'da kaynaklar bir kez daha çekildi; içerik (oluşturma saati dışında) aynı kaldı.

## Yedekler
- once/: dağıtımdan önceki borsa, hal, ana sayfa, icerik, sitemap, llms
- sonra/: dağıtımdan sonraki canlı hâli
- deploy/: dry.js, live.js, dry-sonuc.json, live-sonuc.json
- veri/: 4 Aralık 2026 19:39 borsa.json ve hal.json

## Geri alma yolları
1. Cloudflare panelinde Workers > cukurovadefteri > Deployments > sürüm 17ce92bb için "Rollback".
2. API: `POST /accounts/a48b67cc313c48d75bdcb3893d543a25/workers/scripts/cukurovadefteri/deployments` gövde `{"strategy":"percentage","versions":[{"version_id":"17ce92bb-22dd-430c-97aa-f75dd77a7cd5","percentage":100}]}`.
3. Yalnızca bir dosya sorunluysa once/ içindeki hâli betikle yeniden yazılır.

Yalnız bu işi geri almak, sonradan yapılan başka dağıtımları da siler. Önce `GET .../deployments` ile canlı sürümü kontrol edin.
