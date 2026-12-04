# saygitarim: Instagram sameAs, çalışma saatleri, alt bilgi bağlantısı (4 Aralık 2026, ikinci dağıtım)

Bu not ROLLBACK.md'ye ek. Önceki (geri dönülecek) sürüm, aynı gün 15:45'te yayına alınan SEO dağıtımıdır.

## Öncesi (canlı)
| Worker | Dağıtım | Sürüm |
|---|---|---|
| saygitarim | 56da6d33-1e5a-4c92-8a3a-e67334e139e0 | 0d3b0f12-c254-44c3-9e76-fb1bda278904 |

Bundan önceki: 1968a5cf-1c77-47ad-b7bc-05645517cbc4 / 24f39245-d2e0-4a4f-bf44-84c47da622e4.
Canlı, dağıtımdan önce yeniden çekildi: 159 dosyanın hepsi sonra-assets/ ile bayt bayt aynıydı (Cloudflare'in kenardan eklediği analitik betiği hariç). Yani bu dağıtımın yedeği sonra-assets/ klasörüdür. worker.js değişmedi (once/worker.js, SHA-256 842b69e8...).

## Geri alma
Cloudflare paneli > saygitarim > Deployments > 56da6d33... > Rollback. API: POST /accounts/{id}/workers/scripts/saygitarim/deployments, strategy percentage, versions [{version_id:"0d3b0f12-c254-44c3-9e76-fb1bda278904", percentage:100}]. Olmazsa sonra-assets/ klasörünü assets-upload-session ile yükleyip once/worker.js'i aynı metadata ile PUT edin.

## Neler değişti (68 HTML dosyası, başka dosya yok)
- Ana sayfa LocalBusiness JSON-LD: sameAs ["https://www.instagram.com/mza.atolye/"] ve openingHoursSpecification (Pazartesi-Cuma 09:00-17:00).
- 68 sayfanın alt bilgisindeki İletişim listesine, WhatsApp satırının altına, düz bir "Instagram" bağlantısı (mevcut bağlantılarla aynı biçim).
- Adres: JSON-LD ve görünen adres Mustafa'nın verdiğiyle aynıydı (Ergenekon Mah., Cohar Dudayev Bulvarı No: 31, Tarsus, Mersin), değiştirilmedi.
- geo, harita bağlantısı, görünür çalışma saati eklenmedi. CSS, görsel, sitemap, robots, canonical, worker.js değişmedi.

## Sonrası
Canlıya alındı: 4 Aralık 2026, 16:13 (Istanbul) (13:13:50 UTC).
| Worker | Yeni dağıtım | Yeni sürüm |
|---|---|---|
| saygitarim | b3d86f64-83b5-4bf7-830c-d889ed6e137c | 448b8d08-1cca-4371-9b46-56b2ea6963a7 |

PUT öncesi canlı dağıtım kimliği 56da6d33 olarak doğrulandı; kuru oturum yalnızca 68 HTML gösterdi. Ayarlar sonradan okundu: compatibility_date 2026-11-01, bayrak yok, bağlar ASSETS ve POSTA aynı.
Doğrulama: 159 dosya canlıda 200 ve yeni ağaçla bayt bayt aynı; sitemap.xml ve robots.txt aynı; canonical/robots farkı 0; saygitarim.com > www 301, /index.html > / 301, bilinmeyen yol 404; 68 JSON-LD bloğu geçerli; 68 sayfada Instagram bağlantısı; ana sayfa ve bir ürün sayfasında alt bilgi 390 ve 1280 px görüntülendi (stil diğer bağlantılarla aynı).
