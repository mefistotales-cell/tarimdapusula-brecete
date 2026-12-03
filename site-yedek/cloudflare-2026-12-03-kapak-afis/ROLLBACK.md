# cukurovadefteri.com: 3 Aralık 2026 kanal kapağı afişi ve reklam aria düzeltmesi

Hesap: mefistotales@gmail.com (a48b67cc313c48d75bdcb3893d543a25). Worker: cukurovadefteri. Saatler Avrupa/Istanbul.

Onay: Mustafa 20:21 (kanal kapağını ana sayfaya koy) ve 20:23 (reklam-alani aria düzeltmesi).

## Öncesi (canlı sürüm)
- Dağıtım: f703351f-548b-46d9-8242-df87d41a2b87
- Sürüm: 1c8086e7-17e3-470a-8e2f-2ccc8aa5575f (yüzde 100)
- Mesaj: YouTube: Sofradan Tarlaya #3 ve 2 short eklendi
- Oluşturma: 2026-12-03T17:00:41.859239Z (20:00 Europe/Istanbul)
- Betik SHA-256: da6700714a94e872ec03f86ed608f114ed7cc0c5c952725ba61376c7f5cf51f6

## Sonrası
- Dağıtım: f1759e5a-786c-4c4b-ad42-c822fdea224d
- Sürüm: 78ca4f4c-3169-4013-bf08-99c857eba4ba (yüzde 100)
- Mesaj: Ana sayfa: kanal kapagi afisi; reklam-alani aria duzeltmesi
- Oluşturma: 2026-12-03T17:30:34.928013Z (20:30 Europe/Istanbul)
- Betik SHA-256: 92ba019f2cd4d3d01b5c0476337d82ebd4716d082e2a43bd891e3886a3eb0458
- Bağlamalar: BREVO_API_KEY (secret_text) korundu. Uyumluluk tarihi 2026-11-01.

## Değişen anahtarlar
- Yeni: /assets/kanal-afis-1280.webp, /assets/kanal-afis-640.webp, /assets/kanal-afis-1280.jpg, /assets/kanal-afis-640.jpg
- /index.html: menünün altında, manşetin üstünde kanal kapağı afişi (picture/srcset, WebP+JPG, preload, fetchpriority high)
- /haber/anasayfa.css?v=duzen11: afiş stilleri (mobil 16:9, masaüstü 2.4:1, koyu tema)
- /haber/reklam.js?v=4: reklam-alani kutusuna role="region"
- 155 HTML sayfada reklam.js?v=3→v=4; yazı/rehber sayfalarındaki reklam-alani yuvalarına role="region" (aria-label korundu)
- Sitemap, robots, rss, icerik.json, anasayfa.js, sablon.js ve fiyat bölgeleri değişmedi.

## Geri alma
1. Panel: Workers > cukurovadefteri > Deployments > sürüm 1c8086e7-17e3-470a-8e2f-2ccc8aa5575f > Rollback.
2. API: POST /accounts/a48b67cc313c48d75bdcb3893d543a25/workers/scripts/cukurovadefteri/deployments
{"strategy":"percentage","versions":[{"version_id":"1c8086e7-17e3-470a-8e2f-2ccc8aa5575f","percentage":100}]}
Bağlama BREVO_API_KEY (secret_text) korunur.

## Ölçüm (Lighthouse, mobil, simüle)
- Ana sayfa erişilebilirlik 97 → 100 (aria-prohibited-attr 3 → 0). Performans 81 → 94. LCP 4,4 sn → 2,8 sn. CLS 0,004 → 0,008 (ikisi de 1 puan).
- Yazı sayfası erişilebilirlik 96 → 100 (aria-prohibited-attr 2 → 0). LCP 1,0 sn → 0,9 sn. CLS 0,022 (aynı).

## Fiyat rutini
`/workspace/fiyatlar/guncelle.sh 2026-12-03 --dry` ardından dry.js çalıştırıldı: noop (fiyatSatirDegisti=false, bantDegisti=false, dağıtım yok). Canlı dağıtım hâlâ f1759e5a.
