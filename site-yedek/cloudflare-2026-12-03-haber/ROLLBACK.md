# cukurovadefteri.com: 3 Aralık 2026 tarım ve hayvancılık gündemi yazısı

Hesap: mefistotales@gmail.com (a48b67cc313c48d75bdcb3893d543a25). Worker: cukurovadefteri. Dağıtım: 13:17 (Europe/Istanbul).

## Öncesi (canlı sürüm, hal kaldırma dağıtımı)
- Dağıtım: 2ada2df2-ff50-407c-9204-0e32fd1786a1, sürüm f79615df-84cf-4c22-90e3-7dc039caae2c (13:16)
- Betik SHA-256: d8fcb6cb8f103b065fd9d2357080498e2db46e64eed0a5b1253e23bdfdf3532f (cukurovadefteri/worker.original.js)

## Sonrası
- Dağıtım: bbc08f18-de65-4179-9a88-1f3a0fe914a0, sürüm 55cfe39c-4258-4de2-8e29-2b7b070b290e (13:17)
- Betik SHA-256: 8cadefb71fa09adbe2717cb90b6699bd4b3303d1b84f5b8d55476c4ce1028964 (cukurovadefteri/worker.sonra.js)
- Yöntem: dağıtımdan hemen önce canlı betik Worker içinde çekildi, yazı bellekte uygulandı, sonuç yerelde üretilenle birebir aynı çıktı. Bağlama BREVO_API_KEY (secret_text) korundu.

## Yeni sayfa
/yazi/2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi.html (tek yeni sayfa)

## Değişen kayıtlar (10)
/haber/icerik.json (başa 1 kayıt, 149 -> 150), /haber/rss.xml, /haber/statik.js (yazi haritası), /index.html (manşet, yan, akış), /kategori/destekler-ve-mevzuat.html, /konu/hayvancilik.html, /konu/narenciye.html, /konu/tarimsal-destek-odemeleri.html, /llms.txt, yeni yazı sayfası.
Dokunulmayanlar: sitemap.xml, robots.txt, haber-haritasi.xml, yazilar-sitemap.txt, canonical, noindex, yönlendirmeler.

## Geri alma
1. Panel: cukurovadefteri > Deployments > sürüm f79615df-84cf-4c22-90e3-7dc039caae2c > Rollback (sonraki dağıtımlar da gider; başka ajanların değişikliği varsa önce kontrol et).
2. Olmazsa worker.original.js dosyasını PUT /workers/scripts/cukurovadefteri ile yükle (main_module worker.js, compatibility_date 2026-11-01, keep_bindings ["secret_text"]).
Not: 7 MB betikler depoya konmaz; kutuda bu klasörde durur.
