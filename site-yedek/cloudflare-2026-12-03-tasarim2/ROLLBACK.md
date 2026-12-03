# Geri alma: tasarım 2 (3 Aralık 2026)

Worker: `cukurovadefteri` (hesap `a48b67cc313c48d75bdcb3893d543a25`). Tüm saatler Avrupa/Istanbul.

## Dağıtımlar (UTC+3)

| Saat | Dağıtım | Sürüm | İçerik |
|---|---|---|---|
| 13:34 (başlangıç) | `068fb870-18df-4848-9ebd-f710824a9889` | `2677b1e5-285c-4095-b48f-2bd732bd9bff` | Fiyat bölümleri, bu görevden önceki hâl |
| 14:08 | `556470bf-f4ad-48d1-9a17-a419e0c8943b` | `72dd422b-f229-4500-96e8-f273369d1b5c` | CSS, ana sayfa betiği, çerez bandı, fiyat sayfası başlıkları ve tablo bölgeleri |
| 14:12 | `01627397-9800-4e03-bdb2-e6982f3d774e` | `d957f877-a3c7-4517-8b5e-5fd6a383c5a6` | Arşiv özet satır uzunluğu (CSS `duzen9`) |
| 14:17 | `9f1e9879-0fb6-4f26-9acb-aee7c7494b43` | `96cff64e-8973-4098-b556-c86ca0dad31c` | 146 yazıda fazladan `>` işareti düzeltildi |
| 14:24 (şu an canlı) | `bdebcdd3-cdcc-4071-bc71-2276d1e85e35` | `3ed3e1e4-77a1-465f-88e5-e222ec25f203` | Çerez bandı odak düzeltmesi (`cerez-bandi.js?v=6`) |

Her adımda: canlı betik yeniden çekildi, bulutta kuru çalıştırma yapıldı, canlı dağıtım kimliğinin değişmediği doğrulandı, `BREVO_API_KEY` (secret_text) korundu, `compatibility_date` 2026-11-01.

## En kolay geri alma (Cloudflare panosu)

Workers > cukurovadefteri > Deployments > `068fb870` sürümünü (`2677b1e5`) seç, "Rollback". Gizli anahtar ve ayarlar korunur.

## Betikle geri alma

Başlangıç betiği: `cukurovadefteri/worker.base-068fb870.js` (SHA-256 `74f7fe766cf179ce774f58a6f88143c5b73d278b3b39cbe9a26107c5fe55c311`).
Son hâl: `cukurovadefteri/worker.sonra.js` (SHA-256 `462fea4f76e508d34f714ba0dba08ac86fe8be88edfd2dd37224bb6f2b940bed`).

PUT için `metadata` = `{"main_module":"worker.js","compatibility_date":"2026-11-01","keep_bindings":["secret_text"]}` ve `worker.js` parçası. Örnek yapı için `deploy/live.js` içindeki PUT bölümüne bak.

Geri almadan önce fiyat rutinlerinin (09:30 ve 19:00) sayfaları yeniden üretmiş olabileceğini hesaba kat: başlangıç betiğini PUT etmek aradaki fiyat güncellemelerini de geri alır. Bu yüzden önce panodan en yeni sürümü kontrol et.

## Değişen varlıklar

- `/haber/anasayfa.css` (?v=duzen9), `/haber/anasayfa.js` (?v=tasarim2-20261203-fiyat20261203), `/cerez-bandi.js` (?v=6)
- `/borsa.html`, `/haller.html`: kart başlıkları h3 yerine h2, tablo bölgeleri `role="region"` ve `tabindex="0"`
- 146 yazı sayfası: og:title satırındaki fazladan `>` kaldırıldı
- Dokunulmayanlar: sitemap, robots, rss, `icerik.json`, URL'ler, canonical, yönlendirmeler

## Araçlar

`araclar/core.js` (ana yama), `core3.js`, `core4.js`, `core5.js` (ekler), `build-deploy2..5.js` (bulut betiği üretir), `apply-tasarim2.js` (yerelde uygular), `serve.js` (yerel sınama sunucusu). `once/` yamadan önceki canlı varlıkları tutar.

## Tasarım 3 (3 Aralık 2026, 14:49 Europe/Istanbul): hal fiyatları sık görünüm
- Öncesi: deployment b4149dd0-460d-4e60-8ade-1fb92d09c0b8 (version d78d5b13-2cc5-44dd-9103-d825762c7e11, hava kutusu işi); ondan önce bdebcdd3 (version 3ed3e1e4-77a1-465f-88e5-e222ec25f203).
- Sonrası: 29b1091e (CSS + JS, version ba1edd0f) ve 8d13171d-75ea-471a-80a0-46f520e32120 (hal işaretlemesi, version 793781af-4d2d-46e0-8ce3-a8da1bafe85f). Canlı olan: 8d13171d.
- Geri alma: POST /accounts/a48b67cc313c48d75bdcb3893d543a25/workers/scripts/cukurovadefteri/deployments
  {"strategy":"percentage","versions":[{"version_id":"d78d5b13-2cc5-44dd-9103-d825762c7e11","percentage":100}]}
  (Yalnız tasarım 3'ü geri alır; hava kutusu kalır.) Sonra build/sablon.js.bak-hal-kompakt dosyasını sablon.js yapın, yoksa günlük rutin yeni görünümü geri getirir.
- Araçlar: araclar/core6.js, apply-tasarim3.js, build-deploy6.js, deploy/{dry6,live6}.js. İşaretleme /workspace/fiyatlar/build/sablon.js içinde.
