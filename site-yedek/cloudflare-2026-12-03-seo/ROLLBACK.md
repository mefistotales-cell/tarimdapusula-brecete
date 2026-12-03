# Cloudflare SEO düzeltmeleri, 3 Aralık 2026 (değişiklik öncesi yedek ve geri alma)

Hesap: mefistotales@gmail.com (a48b67cc313c48d75bdcb3893d543a25). Yedek saati: 12:29 (Istanbul).

## Öncesi (canlı sürümler)
| Worker | Dağıtım kimliği | Sürüm kimliği |
|---|---|---|
| cukurovadefteri | e39eacf8-7da7-4fc5-88a2-4fed7612f798 | 86ccd5d9-7853-47da-9490-69c06656a1cd |
| saygitarim | 5f05d50c-2f3a-4fa1-9e54-2f7aec5a0386 | c26063a6-808d-4299-9ea6-1e015576ee01 |
| konkordatotakip | 465c918d-7ac6-43c5-aaad-07b3166ba85e | e474e7af-aeb1-4979-811c-b3d0f72fe6bb |

## Dosyalar
- <worker>/worker.original.js : canlı betik (cukurovadefteri ve konkordatotakip için tüm sayfalar içinde gömülü)
- <worker>/worker-settings-deployments.json : ayarlar, bağlamalar, dağıtım geçmişi
- saygitarim/assets/ : canlıdaki 159 statik dosya (HTML, görsel, sitemap, robots)
- cukurovadefteri/ ve konkordatotakip/ için yeni betikler araclar/ ve sonra/ altında

## Geri alma (en hızlısı)
1. Cloudflare panelinde ilgili Worker > Deployments > yukarıdaki eski sürüm kimliğini seç > Rollback. Ya da API: POST /accounts/{id}/workers/scripts/{ad}/deployments, strategy percentage, versions [{version_id, percentage:100}].
2. Olmazsa: worker.original.js dosyasını aynı ayarlarla PUT /workers/scripts/{ad} (cukurovadefteri: keep_bindings ["secret_text"], BREVO_API_KEY korunur; saygitarim: ASSETS ve POSTA bağları, eski varlıklar için assets-upload-session ile assets/ klasörünü yükleyip assets.jwt ver; konkordatotakip: POSTA servis bağı).

## Neler değişti
- cukurovadefteri: 89 sayfanın <title> değeri tam cümleye çevrildi (sonek " | Çukurova Defteri" aynı), 4 sayfanın og:title değeri düzeltildi, twitter:image eklendi, BreadcrumbList son öğesine sayfa adresi eklendi. Canonical, robots, sitemap, reklam, URL, yönlendirme ve yazı sayısı (149) değişmedi.
- konkordatotakip: twitter:image ve BreadcrumbList son öğe adresi.
- saygitarim: twitter:image, ana sayfaya LocalBusiness (MZA Kuru Buket Atölyesi). Product/Offer eklenmedi.

## Sonrası (canlıya alınan sürümler, 12:40-12:42 Istanbul)
| Worker | Yeni dağıtım | Yeni sürüm |
|---|---|---|
| saygitarim | 1968a5cf-1c77-47ad-b7bc-05645517cbc4 | 24f39245-d2e0-4a4f-bf44-84c47da622e4 |
| konkordatotakip | 64f9ceec-d159-4bcd-9c3f-a9561eb06ac6 | 85876516-81bf-452b-8ff4-bf96f1c78ad6 |
| cukurovadefteri | 890e3966-3364-47a7-8e54-37d7cdf28203 | d2de840f-8a3f-4e8f-9657-e999cd350af1 |

Not: saygitarim'de 31 dosya (sitemap.xml, llms.txt, 29 webp) önceki yüklemeden farklı özetle yeniden yüklendi; içerikleri canlıdakiyle birebir aynı (159 dosya bayt bayt karşılaştırıldı).
Not: yazıları üreten şablon bu makinede ve depoda yok. Yeni yazılarda başlığın tam cümle, twitter:image ve son breadcrumb adresinin olması şablonda da düzeltilmeli.
