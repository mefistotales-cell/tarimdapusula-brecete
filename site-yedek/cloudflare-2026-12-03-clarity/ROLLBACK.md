# cukurovadefteri.com: 3 Aralık 2026 Microsoft Clarity (çerez onayıyla)

Hesap: mefistotales@gmail.com (a48b67cc313c48d75bdcb3893d543a25). Worker: cukurovadefteri. Saatler Avrupa/Istanbul.

Onay: Mustafa 20:54 (Clarity kodunu cukurovadefteri.com'a çerez onayıyla ekle). Proje: zne6b1qm0f.

## Öncesi (canlı sürüm)
- Dağıtım: f1759e5a-786c-4c4b-ad42-c822fdea224d
- Sürüm: 78ca4f4c-3169-4013-bf08-99c857eba4ba (yüzde 100)
- Mesaj: Ana sayfa: kanal kapagi afisi; reklam-alani aria duzeltmesi
- Oluşturma: 2026-12-03T17:30:34.928013Z (20:30 Europe/Istanbul)
- Betik SHA-256: 92ba019f2cd4d3d01b5c0476337d82ebd4716d082e2a43bd891e3886a3eb0458

## Sonrası
- Dağıtım: e48f3687-6e91-4a93-a71a-8526db5d0c33
- Sürüm: 1b243aff-4959-4510-a30f-31e2d529893f (yüzde 100)
- Mesaj: Cerez onayiyla Microsoft Clarity (zne6b1qm0f)
- Oluşturma: 2026-12-03T17:58:21.72225Z (20:58 Europe/Istanbul)
- Betik SHA-256: d5e130b8a0d18187d04d866c7330203ccab3bc013af76db6ba128e333d259a47
- Bağlamalar: BREVO_API_KEY (secret_text) korundu. Uyumluluk tarihi 2026-11-01. Posta export korundu.

## Değişen anahtarlar
- /cerez-bandi.js: Microsoft Clarity yalnızca "Kabul et" ve kayıtlı "hepsi" tercihinde yüklenir; "Yalnızca gerekli olanlar" yolunda yüklenmez. Yükleme sonrası window.clarity('consent') çağrılır.
- 189 HTML sayfada cerez-bandi.js?v=6→v=7 (önbellek: immutable, 1 yıl).
- /cerezler.html: istatistik maddesine Microsoft Clarity cümlesi eklendi, güncelleme tarihi 3 Aralık 2026, v=7.
- Sitemap, robots, rss, icerik.json, anasayfa.js, anasayfa.css, sablon.js, reklam.js ve fiyat bölgeleri değişmedi.

## Geri alma
1. Panel: Workers > cukurovadefteri > Deployments > sürüm 78ca4f4c-3169-4013-bf08-99c857eba4ba > Rollback.
2. API: POST /accounts/a48b67cc313c48d75bdcb3893d543a25/workers/scripts/cukurovadefteri/deployments
{"strategy":"percentage","versions":[{"version_id":"78ca4f4c-3169-4013-bf08-99c857eba4ba","percentage":100}]}
Bağlama BREVO_API_KEY (secret_text) korunur.

## Doğrulama
- Onaysız ilk ziyaret: clarity.ms isteği yok, bant duruyor.
- "Kabul et": https://www.clarity.ms/tag/zne6b1qm0f yükleniyor; sonraki ziyaretlerde de yükleniyor.
- "Yalnızca gerekli olanlar": clarity.ms isteği yok; kayıtlı "gerekli" tercihinde de yok.
- guncelle.sh 2026-12-03 --dry ardından dry.js: noop (fiyatSatirDegisti=false, bantDegisti=false). Canlı dağıtım hâlâ e48f3687.
- Lighthouse mobil ana sayfa (simüle): erişilebilirlik 100. Performans üç koşuda 92 / 90 / 87 (önceki 94); üçünde de clarity.ms isteği 0, istek sayısı 29 (öncekiyle aynı). Fark ölçüm gürültüsü, Clarity onaydan önce yüklenmiyor.
