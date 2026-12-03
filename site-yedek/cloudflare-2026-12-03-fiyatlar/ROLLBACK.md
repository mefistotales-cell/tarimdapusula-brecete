# cukurovadefteri.com: borsa ve hal fiyatları (3 Aralık 2026)

Hesap: mefistotales@gmail.com (a48b67cc313c48d75bdcb3893d543a25). Worker: cukurovadefteri. Dağıtım saati 13:34 (Europe/Istanbul).

## Öncesi
- Dağıtım: 6d3ee6c3-3e8f-4819-8a71-69674cfa1873, sürüm 4713f8a0-e7f4-4043-89e8-49ab253df399 (13:26)
- Betik SHA-256: bc1239440484fb9f5142671c142c1d7d425cf2bd6e3a068c2cd06b6b5541e5f3
- Dosya: cukurovadefteri/worker.original.js (yerelde; 7 MB olduğu için GitHub'a konmadı, tasarım işinin worker.sonra.js dosyasıyla aynı)

## Sonrası
- Dağıtım: 068fb870-18df-4848-9ebd-f710824a9889, sürüm 2677b1e5-285c-4095-b48f-2bd732bd9bff
- Betik SHA-256: 74f7fe766cf179ce774f58a6f88143c5b73d278b3b39cbe9a26107c5fe55c311
- Dosya: cukurovadefteri/worker.sonra.js (yerelde)
- Bağlama BREVO_API_KEY (secret_text) ve compatibility_date 2026-11-01 korundu (`keep_bindings:['secret_text']`).
- Yama canlı betiğe bellekte uygulandı (önce kuru deneme, sonra dağıtım, canlı sürüm 6d3ee6c3 doğrulandı); çıktının SHA-256 değeri yereldeki worker.sonra.js ile aynı.

## Ne değişti (190 anahtar, 1 yeni)
- /borsa.html: Adana, Mersin, Konya, Gaziantep kartları (hububat ve soya); Polatlı, ESK, USK kartları "Diğer" altında kaldı; adres ve canonical aynı.
- /haller.html (yeni): Mersin, Adana, Antalya hal listeleri. Sitemap'e eklendi (186 adres); /borsa.html lastmod 2026-12-03.
- 184 sayfada bant (piyasa-bant), menü ("Borsa fiyatları", "Hal fiyatları") ve alt bilgi bağlantıları.
- /index.html: borsa bölümü yenilendi, "Hal fiyatları" bölümü eklendi; /haber/anasayfa.js hal çizimi eklendi (?v=tasarim-20261203-fiyat20261203).
- /haber/icerik.json: yalnız `borsa` yenilendi, `hal` eklendi; `yazilar` (150) dokunulmadı.
- /llms.txt: borsa satırı güncellendi, hal satırı eklendi.
- Dokunulmayanlar: /hal/adana → /borsa.html 301, /borsa/*.html ürün sayfaları, tasarım ve haber işlerinin değişiklikleri.

## Geri alma
Yalnız bu işi geri almak, sonradan yapılan başka dağıtımları da siler. Önce `GET .../deployments` ile canlı sürümü kontrol edin.
1. En hızlısı: önceki sürüme dönüş. `POST /accounts/a48b67cc313c48d75bdcb3893d543a25/workers/scripts/cukurovadefteri/deployments` gövde `{"strategy":"percentage","versions":[{"version_id":"4713f8a0-e7f4-4043-89e8-49ab253df399","percentage":100}]}`.
2. Ya da cukurovadefteri/worker.original.js dosyasını `PUT .../workers/scripts/cukurovadefteri` ile yükleyin (metadata: main_module worker.js, compatibility_date 2026-11-01, keep_bindings ["secret_text"]).

## Veri ve betikler
- veri/borsa.json, veri/hal.json: 3 Aralık 2026 çekimi.
- araclar/cek.py: günlük çekim (`python3 cek.py YYYY-MM-DD`); araclar/manuel/: Konya elle okuma.
- araclar/patch.js (saf yama işlevi), build-deploy.js (kuru deneme ve dağıtım betiği üretici), test.js.
