# cukurovadefteri.com: 3 Aralık 2026 yazısının site haritalarına eklenmesi

Hesap: mefistotales@gmail.com (a48b67cc313c48d75bdcb3893d543a25). Worker: cukurovadefteri. Saatler Europe/Istanbul.

## Öncesi (canlı sürüm, kenardaki hava kutusu)
- Dağıtım: 27988c37-8549-4c62-b5d2-416d22846523
- Sürüm: 1abd3e91-fc80-4861-818e-78e372a808b7 (14:59)
- Betik SHA-256: e4decfc1a23f52a04eb78a82c8ec238b3d067283fc7399f4e88743b9ff1d084b
- Bu sürümde /haller.html ve /borsa.html zaten sitemap.xml içindeydi (lastmod 2026-12-03). /hal/adana yoktu.

## Sonrası
- Dağıtım: 76e2111b-98e0-4243-982e-110c8a3e3b7f
- Sürüm: 685be5c5-7167-4cd6-9513-0e21331fc79a (15:10)
- Betik SHA-256: 9391550f4735d4bc05b8008091eb392eba69a5828db316ed952cbacf52721a30
- Bağlama BREVO_API_KEY (secret_text) korundu, compatibility_date 2026-11-01.
- Dağıtımdan hemen önce canlı betik yeniden çekildi; SHA, 1abd3e91 sürümüyle aynıydı. PUT öncesi dağıtım kimliği hâlâ 27988c37 idi.

## Değişen kayıtlar (yalnız 3)
- /sitemap.xml: 186 → 187 URL. Eklenen: /yazi/2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi.html (lastmod 2026-12-03). /haller.html ve /borsa.html duruyor.
- /haber/haber-haritasi.xml: 25 → 26. Aynı yazı, publication_date 2026-12-03, başlık yazının H1 metni.
- /haber/yazilar-sitemap.txt: 181 → 182 satır. Aynı yazı; /haller.html eklenmedi.

Dokunulmayanlar: diğer sayfalar, yönlendirmeler, bağlama, compatibility_date.

## Geri alma
1. Panel: cukurovadefteri > Deployments > sürüm 1abd3e91-fc80-4861-818e-78e372a808b7 > Rollback (sonraki dağıtımlar da gider; başka ajanların değişikliği varsa önce kontrol et).
2. once/ altındaki üç site haritasını canlı betikteki ilgili kayıtlara yazıp PUT (main_module worker.js, compatibility_date 2026-11-01, keep_bindings ["secret_text"]).

Tam 7 MB betik bu klasörde yok; dağıtım anında canlı betik yeniden çekildi. SHA yukarıda.
