# cukurovadefteri.com buğday tablosu ve yazı başlıkları, 3 Aralık 2026

Hesap: mefistotales@gmail.com (a48b67cc313c48d75bdcb3893d543a25). Dağıtım saati: 13:13 (Istanbul).

## Öncesi ve sonrası
| | Dağıtım kimliği | Sürüm kimliği |
|---|---|---|
| Öncesi (tıklama çalışması) | 16a5e6b0-3c0c-45e2-b5eb-d6241bc9dc4e | 772ab241-923e-4141-8b37-06ecf1e9f2a1 |
| Sonrası | a1da179a-0f95-45b5-b3ac-bb65375dd471 | e00ca2d2-3f40-4d78-8c89-f013c9510faf |

Dağıtımdan hemen önce canlı betik yeniden çekildi; SHA-256, 16a5e6b0 sürümüyle birebir aynıydı (cf5c94471253452424a4ae4fbcff6cc3ba4463eee037f30663285e6b4fb3e8fe).

## Dosyalar
- cukurovadefteri/worker.original.js : dağıtım öncesi canlı betik (SHA-256 cf5c94471253452424a4ae4fbcff6cc3ba4463eee037f30663285e6b4fb3e8fe)
- cukurovadefteri/worker.sonra.js : yeni betik (SHA-256 391bf93a9825b8e281c27d9ff019436b4263b9128c3e113382de6c06027c2e0f)
- rapor.json : başlık eski/yeni listesi, buğday aralığı
- araclar/ : üreten betikler
- once/ ve sonra/ : örnek sayfalar (borsa/bugday, 28 Kasım yazısı, TARDİP, ana sayfa)

## Geri alma
1. Cloudflare panelinde cukurovadefteri > Deployments > sürüm 772ab241-923e-4141-8b37-06ecf1e9f2a1 > Rollback.
2. Olmazsa: worker.original.js dosyasını PUT /workers/scripts/cukurovadefteri ile yükle (main_module worker.js, compatibility_date 2026-11-01, keep_bindings ["secret_text"]).

## Neler değişti
- /borsa/bugday.html tablosu ve kat-ozet, icerik.json içindeki 2 Aralık 2026 bültenlerinden yeniden kuruldu (17 satır; aralık 15,75-22,711). Başlık, meta açıklama, URL ve canonical aynı bırakıldı.
- 145 /yazi/ sayfasının <title> değeri 60 karakteri aştığı için kısaltıldı: 66'sında yalnızca site soneki (" | Çukurova Defteri") kaldırıldı, 79'unda sonek kalktı ve ifade sıkıştırıldı. og:title, twitter:title (varsa) ve JSON-LD headline / son breadcrumb adı yeni başlığa çekildi. H1, URL ve canonical değişmedi.
- Değişmeyenler: sitemap.xml, robots.txt, icerik.json, borsa-gecmis.json, yönlendirmeler, reklam etiketleri. Bağlama yalnızca BREVO_API_KEY (secret_text); Posta adlı dışa aktarım (gonder) duruyor.

Not: worker.original.js ve worker.sonra.js (yaklaşık 7 MB) depoya konmaz; kutuda /workspace/site-yedek/cloudflare-2026-12-03-bugday-baslik/cukurovadefteri/ altında durur.
