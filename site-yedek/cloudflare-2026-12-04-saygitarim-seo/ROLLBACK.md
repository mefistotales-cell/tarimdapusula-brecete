# saygitarim SEO düzeltmeleri, 4 Aralık 2026 (değişiklik öncesi yedek ve geri alma)

Hesap: mefistotales@gmail.com (a48b67cc313c48d75bdcb3893d543a25). Yedek saati: 15:35 (Istanbul). Onay: Mustafa, 4 Aralık ("Herşeyi düzelt / Gerekli olan / Ön plana çek").

## Öncesi (canlı sürüm)
| Worker | Dağıtım kimliği | Sürüm kimliği |
|---|---|---|
| saygitarim | 1968a5cf-1c77-47ad-b7bc-05645517cbc4 | 24f39245-d2e0-4a4f-bf44-84c47da622e4 (no 51) |

Önceki sürümler: c26063a6-808d-4299-9ea6-1e015576ee01 (50), a2b9914b-54b4-421f-a3d0-24e0a88ad83b (49).
Ayarlar: compatibility_date 2026-11-01, bayrak yok, bağlar ASSETS ve POSTA (servis cukurovadefteri, giriş Posta, ortam production), sır yok. Assets config: html_handling none, not_found_handling none, run_worker_first true.

## Dosyalar
- once/worker.js : canlı betik (SHA-256 842b69e8...8619, 53.588 bayt). Bu dağıtımda betik DEĞİŞMEDİ, aynı dosya yüklendi.
- once/worker-settings-deployments.json : ayarlar, bağlar, dağıtım kimlikleri
- once/assets-dagitilan/ : canlıdaki 159 statik dosya (bayt bayt; Cloudflare'in sayfaya kenarda eklediği Web Analytics betiği hariç)
- sonra-assets/ : bu dağıtımla yüklenen 159 dosya
- araclar/ : derleme (derle.py), görsel (resim2.py), manifest (manifest.py), ekran görüntüsü (foto.mjs) betikleri

## Geri alma (en hızlısı)
1. Cloudflare paneli > saygitarim > Deployments > 1968a5cf... (sürüm 24f39245...) > Rollback. API: POST /accounts/{id}/workers/scripts/saygitarim/deployments, strategy percentage, versions [{version_id:"24f39245-d2e0-4a4f-bf44-84c47da622e4", percentage:100}].
2. Olmazsa: assets-upload-session ile once/assets-dagitilan/ yüklenir (özet: blake3(base64(bayt)+uzantı) ilk 32 hex), sonra once/worker.js aynı metadata ile PUT edilir (main_module worker.js, compatibility_date 2026-11-01, assets.jwt + config yukarıdaki, bağlar ASSETS ve POSTA).

## Neler değişti (77 dosya)
- Başlık ve açıklamalar: ana sayfa, /dekorasyon.html, /davetiyeler.html (og:title ve og:description eşlendi). /gelin-buketleri.html başlığı zaten "kuru gelin buketi" biçimindeydi, dokunulmadı.
- ItemList (ana sayfa 40, dekorasyon 28, gelin 9, davetiyeler 8 öğe) ve llms.txt (45 bağlantı + 3 demet) artık ürünün kendi adresine gidiyor (çapa yok).
- Ürün adları bağlandı: ana sayfada 3 demet, /dekorasyon.html 28 ve /gelin-buketleri.html 9 başlık.
- BreadcrumbList: 15 buket ve 3 demet sayfasında "#buketler"/"#demetler" çapasına giden ara basamak çıkarıldı (Ana sayfa > Ürün). Dekor, gelin ve davetiye sayfalarında basamaklar zaten adlı ve kategori sayfasına gidiyordu.
- Erişilebilirlik: başlık ve imza altı yazısı kontrastı (#8a6a42 > #7a5c35), davetiye sayfası notu ve "yakında" listesi (#686556), üst WhatsApp düğmesine aria-label, imza bağlantısındaki uyumsuz aria-label kaldırıldı (ad görünen metinden gelir), ana sayfada gelin ve davetiye kartları h4 > h3, /gelin-buketleri.html'ye iki H2 bölümü.
- CSS: css/site.css güncellendi, HTML'deki sürüm dizesi ?v=72522a0a > ?v=0753cf0a.
- Görseller: 7 webp (berdan-seridi, dam-ustu, imamoglu-sepeti, misis-askisi, pamuk-harmani, pozanti-demeti, tarsus-kapisi) aynı adla yeniden sıkıştırıldı.
- DEĞİŞMEYENLER: URL, yönlendirme, canonical, robots (dosya ve meta), sitemap.xml (bayt bayt aynı), noindex, HSTS/HTTPS, DNS, Product/Offer, Wix, worker.js.

## Sonrası
Canlıya alındı: 4 Aralık 2026, 15:45 (Istanbul) (12:45:26 UTC).
| Worker | Yeni dağıtım | Yeni sürüm |
|---|---|---|
| saygitarim | 56da6d33-1e5a-4c92-8a3a-e67334e139e0 | 0d3b0f12-c254-44c3-9e76-fb1bda278904 |

Ayarlar dağıtımdan sonra yeniden okundu: compatibility_date 2026-11-01, bayrak yok, bağlar ASSETS ve POSTA aynı.
Doğrulama: 159 dosyanın hepsi canlıda 200 ve bayt bayt yeni ağaçla aynı; sitemap.xml ve robots.txt eskisiyle aynı; canonical ve robots meta farkı 0; saygitarim.com > www 301, /index.html > / 301, bilinmeyen yol 404 (değişmedi); 68 JSON-LD bloğu geçerli, çapalı adres kalmadı; 390 ve 1280 px, açık ve koyu: kırık görsel ve yatay taşma yok. Lighthouse mobil (yerel, canlı adres): performans 98, erişilebilirlik 100 (önce 92), en iyi uygulamalar 100, SEO 100.
Görsel tasarrufu: 7 dosya, 148.258 bayt (150 KB üstü 23 dosyanın toplamının %3,5'i; kalan dosyalar kalite eşiğini (SSIM >= 0,985, PSNR >= 38 dB, en az %8 küçülme) geçmediği için olduğu gibi bırakıldı).
