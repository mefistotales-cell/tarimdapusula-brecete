# cukurovadefteri.com: tasarım denetim düzeltmeleri

Hesap: mefistotales@gmail.com (a48b67cc313c48d75bdcb3893d543a25). Worker: cukurovadefteri.
Dağıtımlar: 13:23 ve 13:26 (Europe/Istanbul), 3 Aralık 2026.

`/haberler/` 301 yönlendirmesi uygulanmadı. sitemap, robots, canonical ve diğer URL’lere dokunulmadı.

## Öncesi (canlı sürüm, 3 Aralık haber yazısı)
- Dağıtım: bbc08f18-de65-4179-9a88-1f3a0fe914a0
- Sürüm: 55cfe39c-4258-4de2-8e29-2b7b070b290e (13:17, Europe/Istanbul)
- Betik SHA-256: 8cadefb71fa09adbe2717cb90b6699bd4b3303d1b84f5b8d55476c4ce1028964
- Dosya: cukurovadefteri/worker.original.js (ve worker.original-bbc08f18.js)

## Sonrası (iki adım, aynı yama seti)

### 1) 13:23 — ana tasarım yaması
- Dağıtım: b1bcd827-2424-4171-bdb2-dd524d10c876
- Sürüm: ea0fc99b-acda-4081-9287-0c1e2cee0e94
- Betik SHA-256: 59b1acc2ead209e8a992e8d7d4475d23a126d2bb01a44c5c4a45bb4f9c78e77f
- Dosya: cukurovadefteri/worker.sonra-b1bcd827.js
- Canlı taban hâlâ bbc08f18 idi; yama bellekte uygulandı, yereldeki SHA ile birebir aynı çıktı.

### 2) 13:26 — çerez kabulü sonrası kalıcı boşluk (hotfix)
- Dağıtım: 6d3ee6c3-3e8f-4819-8a71-69674cfa1873
- Sürüm: 4713f8a0-e7f4-4043-89e8-49ab253df399
- Betik SHA-256: bc1239440484fb9f5142671c142c1d7d425cf2bd6e3a068c2cd06b6b5541e5f3
- Dosya: cukurovadefteri/worker.sonra.js
- Taban b1bcd827 idi (fiyat işi henüz dağılmamıştı). `body` alt boşluğu artık yalnızca bant açıkken JS ile yazılıyor; kabul sonrası `env(safe-area-inset-bottom)`. CSS `?v=duzen7`.

Her iki adımda da bağlama BREVO_API_KEY (secret_text) ve compatibility_date 2026-11-01 korundu.

## Uygulanan düzeltmeler
1. Çerez bandı: daha küçük; açıkken gövdeye tam yükseklik kadar `padding-bottom` (`cerez-acik` / `yerAc`); kabul sonrası kalıcı boşluk yok. İşlev aynı (`cd_cerez_tercihi_v2`).
2. Atla bağlantısı (`.atla` → `#icerik`) 190 HTML sayfada; honeypot `tabindex="-1"`, `autocomplete="off"`, kapsayıcı `aria-hidden="true"`.
3. Video sekmeleri: `min-height: 44px`, okunaklı sayaç, `tablist` klavye (ok tuşları, Home, End).
4. `.haber .ozet { max-width: 65ch; }`
5. `.belir`: varsayılan görünür; solma yalnızca `prefers-reduced-motion: no-preference` ile (sınıf `belir-bekler`).
6. Ana sayfa dikey boşlukları sıkılaştırıldı; bölüm silinmedi.

Önbellek kırıcı: `anasayfa.css?v=duzen7`, `cerez-bandi.js?v=4`, `anasayfa.js?v=tasarim-20261203`.

Dokunulmayanlar: sitemap.xml, robots.txt, rss, icerik.json, canonical, noindex, yönlendirmeler, `/haberler/` 301’i yok.

Korunan diğer işler: 3 Aralık haber yazısı, Adana hal sayfasının `/borsa.html` 301’i, form yolu `POST /api/sorun`.

## Geri alma
1. Panel: cukurovadefteri > Deployments > sürüm 55cfe39c-4258-4de2-8e29-2b7b070b290e > Rollback (13:23 ve 13:26 gider; başka ajanların 13:26’dan sonraki değişikliği varsa önce kontrol et).
2. Olmazsa `cukurovadefteri/worker.original.js` dosyasını PUT `/workers/scripts/cukurovadefteri` ile yükle (`main_module` worker.js, `compatibility_date` 2026-11-01, `keep_bindings` `["secret_text"]`).

Not: 7 MB betikler depoya konmaz; kutuda bu klasörde durur.
