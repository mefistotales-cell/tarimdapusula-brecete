# saygitarim: ana sayfaya altı yeni ürün bölümü (4 Aralık 2026)

Hesap: mefistotales@gmail.com (a48b67cc313c48d75bdcb3893d543a25). Yedek saati: 16:40 (Istanbul). Onay: Mustafa, "YÜKLE SİTEYE".

## Öncesi (canlı sürüm)
| Worker | Dağıtım kimliği | Sürüm kimliği |
|---|---|---|
| saygitarim | b3d86f64-83b5-4bf7-830c-d889ed6e137c | 448b8d08-1cca-4371-9b46-56b2ea6963a7 |

Bundan önceki: 56da6d33-1e5a-4c92-8a3a-e67334e139e0 / 0d3b0f12-c254-44c3-9e76-fb1bda278904.
Ayarlar: compatibility_date 2026-11-01, bayrak yok, bağlar ASSETS ve POSTA (servis cukurovadefteri, giriş Posta, ortam production), sır yok. Assets config: html_handling none, not_found_handling none, run_worker_first true.
Canlı, dağıtımdan önce yeniden çekildi: 159 dosyanın hepsi once/assets-dagitilan/ ile bayt bayt aynıydı (kenardan eklenen ikinci analitik betiği hariç; depodaki HTML'de zaten bir betik vardı). once/worker.js SHA-256 842b69e875afe7f8dd90ac05b20fe4fc9670dc4fb50a1ab1a5133fd6a5188619.

## Dosyalar
- once/worker.js : dağıtım öncesi betik
- once/worker-settings-deployments.json : ayarlar ve dağıtım kimlikleri
- once/assets-dagitilan/ : dağıtım öncesi 159 statik dosya
- sonra-assets/ : yüklenen 165 statik dosya (159 + 6 yeni görsel, güncellenmiş ana sayfa)
- sonra-worker.js : YOLLAR listesine altı yeni görsel yolu eklenmiş betik (SHA-256 e18d0d68139618f42b08ceb5e006eddcc245ce453db47794bffc2aeb1175f9b2)
- ekran/yeni-isler-390.png ve ekran/yeni-isler-1280.png : yeni bölümün canlı ekran görüntüleri

## Geri alma (en hızlısı)
1. Cloudflare paneli > saygitarim > Deployments > b3d86f64-83b5-4bf7-830c-d889ed6e137c (sürüm 448b8d08-1cca-4371-9b46-56b2ea6963a7) > Rollback. API: POST /accounts/{id}/workers/scripts/saygitarim/deployments, strategy percentage, versions [{version_id:"448b8d08-1cca-4371-9b46-56b2ea6963a7", percentage:100}].
2. Olmazsa: assets-upload-session ile once/assets-dagitilan/ yüklenir (özet: blake3(base64(bayt)+uzantı) ilk 32 hex), sonra once/worker.js aynı metadata ile PUT edilir (main_module worker.js, compatibility_date 2026-11-01, assets.jwt + config yukarıdaki, bağlar ASSETS ve POSTA).

Ara dağıtım e8865d45-3a8e-40bc-ad8f-60a57e8f97ee (sürüm 5ba282eb-220f-456e-a5f8-13c5f8a9a7f8) ana sayfayı yükledi ama YOLLAR listesi olmadan yeni görseller 404 verdi; onun üzerine 3f9ce4ea alındı. Geri alma için b3d86f64 / 448b8d08 kullanılmalı.

## Neler değişti
- Ana sayfaya "Atölyeden yeni işler" bölümü eklendi (Tekir Lavantası, Tarsus Okaliptüsü, Portakal Kozası, Beşik Kozası, Tavşan Kuyruğu İsimlikleri, Defne Ayracı). Hikaye ve burç metinleri, mevcut kart düzeni, WhatsApp sipariş düğmeleri (0531 305 00 91; "Merhaba, {ad} ({tür}) hakkında bilgi almak istiyorum.").
- Ana sayfa menüsüne "Yeni işler" bağlantısı eklendi.
- Altı yeni görsel: /img/tekir-lavantasi.webp, tarsus-okaliptusu.webp, portakal-kozasi.webp, besik-kozasi.webp, tavsan-kuyrugu-isimlikleri.webp, defne-ayraci.webp (864x1152 WebP, kalite 80).
- worker.js: yalnızca YOLLAR listesine bu altı görsel yolu eklendi (yeni dosyalar bu listede yoksa 404 dönüyordu). Bağlar ve compatibility_date aynı kaldı.
- DEĞİŞMEYENLER: yeni HTML sayfası yok; URL, yönlendirme, canonical, robots (dosya ve meta), sitemap.xml, llms.txt, Product/Offer şeması, ItemList JSON-LD, CSS.

## Sonrası
Canlıya alındı: 4 Aralık 2026, 16:45 (Istanbul) (13:45:48 UTC).
| Worker | Yeni dağıtım | Yeni sürüm |
|---|---|---|
| saygitarim | 3f9ce4ea-8ada-4965-ad5d-c91473dd223f | 141814a8-5651-410a-8789-261709458eaf |

PUT öncesi canlı dağıtım kimliği önce b3d86f64, YOLLAR düzeltmesinde e8865d45 olarak doğrulandı. Ayarlar sonradan okundu: compatibility_date 2026-11-01, bayrak yok, bağlar ASSETS ve POSTA aynı.
Doğrulama: 165 dosyanın hepsi canlıda 200 ve yeni ağaçla bayt bayt aynı (HTML'de kenar analitik betiği hariç); sitemap.xml ve robots.txt eskisiyle aynı; canonical ve robots meta farkı 0; saygitarim.com > www 301, /index.html > / 301, bilinmeyen yol 404; ItemList JSON-LD değişmedi. Lighthouse mobil (canlı ana sayfa): performans 98, erişilebilirlik 100, en iyi uygulamalar 100, SEO 100. 390 ve 1280 px ekran görüntülerinde yeni bölüm ve görseller görünüyor, yatay taşma yok.
