# Geri alma: 5 Aralık 2026 borsa ve hal fiyat kontrolü (cukurovadefteri.com)

Dağıtım saati: 5 Aralık 2026 08:56 (Europe/Istanbul). Cumartesi sabah kontrolü.

| | Dağıtım | Sürüm |
|---|---|---|
| Önce (geri dönülecek) | 4e49eb4e-5e18-4839-8af1-8732c0a7457c | 06a5068c-efc3-41ef-8de9-27bb0df3a937 |
| Sonra (bu değişiklik) | f037ccdf-44d3-4e45-8df4-6adcfb9ad792 | 715b36b0-54d3-4f98-b06b-5c355c640b0e |

Betik SHA-256: önce `3f65780188159abcee16a2760cc88b5ad3603968357103c5027b77e55e07da8d`, sonra `7911832d5bc5d8e3e26665da65c2b567abda3d671ed9c1e95e54e4c7e7ca7ae0`.

Canlıdaki bir önceki dağıtım, 5 Aralık 08:51'deki (Europe/Istanbul) TMO yazısı başlık ve açıklama güncellemesiydi (4e49eb4e / 06a5068c). Onun bir önceki tabanı 4 Aralık 23:05 dokunma/CSS sürümüydü (6c1c5a9b / 87b8da5b). Bu dağıtım TMO sürümünün üstüne yalnız fiyat bölgelerini ve güncelleme notlarını yazar; TMO başlığı ve anasayfa.css?v=duzen12 korunur.

## Kaynaklar (5 Aralık 2026, cumartesi)
Hiçbir borsa veya hal 5 Aralık bülteni yayımlamadı. Rakamlar uydurulmadı; son gerçek bülten tarihleriyle bırakıldı.

- Adana Ticaret Borsası: son bülten 4 Aralık (işlem) ve 3 Aralık (günlük bülten)
- Mersin teslim fiyatları: 2 Aralık; salon bülteni: 3 Aralık
- Konya sütunu, Polatlı TR Hububat Bülteni: 4 Aralık
- Gaziantep salon satışları: 4 Aralık
- Mersin hali: 4 Aralık, 233 ürün
- Antalya hali: 4 Aralık, 82 ürün
- Adana hali: belediyenin son listesi hâlâ 6 Aralık 2026 tarihli (hal-detay/2798, 76 ürün); 5 Aralık listesi yok. Kaynak tarihi olduğu gibi gösterildi.

Fiyat satırları ve üst bant rakamları değişmedi (`fiyatSatirDegisti` ve `bantDegisti` false). Dağıtım `--force` ile alındı: cumartesi kontrol notları, "Son güncelleme: 5 Aralık 2026" satırı ve Konya kaynak bağlantısındaki "tR Hububat" → "TR Hububat" düzeltmesi için.

ESK, USK ve Polatlı kartları durduğu gibi bırakıldı (2 Aralık kontrolü).

## Değişen anahtarlar
`/borsa.html`, `/haller.html`, `/index.html` (borsa/hal alanları ve güncelleme satırları), `/haber/icerik.json` (yalnız `borsa` ve `hal`; yazı sayısı 155), `/sitemap.xml` (yalnız `/borsa.html` ve `/haller.html` lastmod 2026-12-04 → 2026-12-05; URL sayısı 192, yeni sayfa yok). Fiyat bandı olan diğer sayfalar değişmedi.

Dokunulmayanlar: `/llms.txt`, `/robots.txt`, yönlendirmeler (`/hal/adana` → `/borsa.html` 301), canonical, TMO yazısı (`/yazi/2026-11-26-tmo-urun-bedeli-ne-zaman-odenir.html`), `anasayfa.css?v=duzen12`. BREVO_API_KEY (secret_text) ve compatibility_date 2026-11-01 korundu. Google Search Console'a gönderim yapılmadı.

## Yedekler
- once/: dağıtımdan önceki borsa, hal, ana sayfa, icerik, sitemap, llms
- sonra/: dağıtımdan sonraki canlı hâli
- deploy/: dry.js, live.js, dry-sonuc.json, live-sonuc.json
- veri/: 5 Aralık 2026 08:54 borsa.json ve hal.json

## Geri alma yolları
1. Cloudflare panelinde Workers > cukurovadefteri > Deployments > sürüm 06a5068c için "Rollback".
2. API: `POST /accounts/a48b67cc313c48d75bdcb3893d543a25/workers/scripts/cukurovadefteri/deployments` gövde `{"strategy":"percentage","versions":[{"version_id":"06a5068c-efc3-41ef-8de9-27bb0df3a937","percentage":100}]}`.
3. Yalnızca bir dosya sorunluysa once/ içindeki hâli betikle yeniden yazılır.

Yalnız bu işi geri almak, sonradan yapılan başka dağıtımları da siler. Önce `GET .../deployments` ile canlı sürümü kontrol edin.
