# cukurovadefteri.com: 3 Aralık 2026 Mersin teslimi fiyatlar

Hesap: a48b67cc313c48d75bdcb3893d543a25. Worker: cukurovadefteri. Saatler Avrupa/Istanbul.

Onay: Mustafa 21:38 ("Ekle onuda") — "mersin teslimi fiyatlar" aramasında (Search Console, 25 Kasım-3 Aralık, ortalama 11. sıra) sayfa sinyallerini güçlendir.

Google otomatik tamamlama: en çok yazılan biçim "mersin teslimi fiyatlar" (borsanın kendi sayfasındaki "Mersin Teslimi Fiyatlar" ile aynı). "mersin teslim fiyatları" üstte çıkmıyor.

## Öncesi (canlı sürüm)
- Dağıtım: e48f3687-6e91-4a93-a71a-8526db5d0c33
- Sürüm: 1b243aff-4959-4510-a30f-31e2d529893f (yüzde 100)
- Mesaj: Cerez onayiyla Microsoft Clarity (zne6b1qm0f)
- Oluşturma: 2026-12-03T17:58:21.72225Z (20:58 Europe/Istanbul)
- Betik SHA-256: d5e130b8a0d18187d04d866c7330203ccab3bc013af76db6ba128e333d259a47

## Sonrası
- Dağıtım: 1338bf0a-6434-407b-8e0f-18ac82f7b80a
- Sürüm: cd46a1c7-8fe2-42d0-a3d4-6f7ed941a7af (yüzde 100)
- Mesaj: Mersin teslimi fiyatlar borsa sayfasinda one cikarildi
- Oluşturma: 2026-12-03T18:47:46.738281Z (21:47 Europe/Istanbul)
- Betik SHA-256: e8a0e29a3d901d8b0f485a4985b43e67c56b411beb09c37212c14f1c7ae7b189
- Bağlamalar: BREVO_API_KEY (secret_text) korundu. Uyumluluk tarihi 2026-11-01. Posta export korundu.

## Değişen anahtarlar
- /borsa.html: başlık, açıklama, H1, giriş cümlesi (#mersin bağlantısı), atlama bağı "Mersin teslimi fiyatlar". Canonical, robots, URL ve #kat-liste fiyat bölgesi aynı.
- /index.html: borsa bölümü girişine /borsa.html#mersin bağlantısı. #borsa-tablolar ve #hal-tablolar aynı.
- /borsa/bugday.html: özette "Mersin teslimi fiyatlar" artık /borsa.html#mersin bağlantısı. Rakamlar aynı.
- /rehber/1-kg-bugday-kac-tl.html: borsa paragrafına /borsa.html#mersin bağlantısı.
- /haller.html: özete /borsa.html#mersin bağlantısı. Fiyat bölgesi aynı.
- Sitemap, robots, rss, icerik.json, anasayfa.js, anasayfa.css, sablon.js, reklam.js değişmedi.

Yerel fiyat hattı: /workspace/fiyatlar/build/patch.js içinde BORSA_BASLIK, BORSA_ACIK, Mersin atlama yazısı ve haller yedek özeti güncellendi (sablon.js ve fiyat veri bölgeleri dokunulmadı). guncelle.sh 2026-12-03 --dry kaynakları çekti. Yerel apply: fiyatSatirDegisti=false, bantDegisti=false; başlık, H1, özet, atlama yazısı ve iç bağlantılar duruyor. Yalnız /llms.txt bir sonraki fiyat dağıtımında yeni açıklamayı alır.

## Geri alma
1. Panel: Workers > cukurovadefteri > Deployments > sürüm 1b243aff-4959-4510-a30f-31e2d529893f > Rollback.
2. API: POST /accounts/a48b67cc313c48d75bdcb3893d543a25/workers/scripts/cukurovadefteri/deployments
{"strategy":"percentage","versions":[{"version_id":"1b243aff-4959-4510-a30f-31e2d529893f","percentage":100}]}
Bağlama BREVO_API_KEY (secret_text) korunur.

## Doğrulama
- Canlı /borsa.html başlık: Borsa fiyatları bugün: Mersin teslimi fiyatlar | Çukurova Defteri
- H1: Borsa fiyatları: Mersin teslimi fiyatlar, Adana, Konya, Gaziantep
- Canonical: https://www.cukurovadefteri.com/borsa.html (değişmedi)
- Ana sayfa, buğday sayfası, buğday rehberi ve hal sayfasında "Mersin teslimi fiyatlar" metni /borsa.html#mersin bağlantısı.
- Ekran: 390 ve 1280, açık ve koyu tema, /workspace/mersin-teslim-2026-12-03/ekran/sonra/ ve bu klasördeki ekran/sonra/
