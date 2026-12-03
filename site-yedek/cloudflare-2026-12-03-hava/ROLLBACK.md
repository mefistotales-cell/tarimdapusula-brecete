# Geri alma: hava durumu kutusu (3 Aralık 2026)

Worker `cukurovadefteri`, hesap `a48b67cc313c48d75bdcb3893d543a25`. Saatler Avrupa/Istanbul.

## Dağıtımlar

| Saat | Dağıtım | Sürüm | İçerik |
|---|---|---|---|
| 14:24 | `bdebcdd3-cdcc-4071-bc71-2276d1e85e35` | `3ed3e1e4-77a1-465f-88e5-e222ec25f203` | Bu işten önceki tasarım (eski yedek: `once/worker.base-bdebcdd3.js`) |
| 14:48 | `b4149dd0-460d-4e60-8ade-1fb92d09c0b8` | `d78d5b13-2cc5-44dd-9103-d825762c7e11` | İlk hava kutusu (büyük, Çiftçinin Sesi üstü) |
| 14:49 | `8d13171d-75ea-471a-80a0-46f520e32120` | `793781af-4d2d-46e0-8ce3-a8da1bafe85f` | Fiyat/hal işi; kenar düzeninden hemen önceki canlı (SHA-256 `d73dc28ef3705a3d6e86527eb38c62bc6fa202110f6578838923c9d0b0ae5484`) |
| 14:59 (şu an) | `27988c37-8549-4c62-b5d2-416d22846523` | `1abd3e91-fc80-4861-818e-78e372a808b7` | Kenardaki küçük kutu, SVG ikonlar, `hava.css?v=2` / `hava.js?v=2`. Çıktı SHA-256 `e4decfc1a23f52a04eb78a82c8ec238b3d067283fc7399f4e88743b9ff1d084b` |

PUT öncesi canlı dağıtım kimliğinin `8d13171d` olduğu doğrulandı; `BREVO_API_KEY` (secret_text) korundu, `compatibility_date` 2026-11-01, `Posta` dışa aktarımı yerinde. Fiyat hattı `guncelle.sh 2026-12-03 --dry` sonucu `noop`.

## En kolay geri alma

Pano: Workers > cukurovadefteri > Deployments > önceki sürüm (`793781af` / `8d13171d`) > Rollback. Bu, hava kutusunu büyük eski haline değil, kutu henüz kenara alınmadan (ve fiyat işinin son haline) döndürür.

Yalnız kutuyu kaldırmak: canlı betiği yeniden çekip `/index.html` içinden `<!-- hava-kutusu --> ... <!-- /hava-kutusu -->` bloğunu ve `hava.css` / `hava.js` etiketlerini silin. `/api/hava` yolu zararsızdır.

## Yerleşim

Kutu `manset-izgara` içinde, `manset-yan` hemen sonrasında. Masaüstünde (1100 px ve üzeri) sağ sütun; daha dar ekranda manşetin üstünde üç şehirlik şerit. Fiyat bölgelerinin dışında; `sablon.js` dokunulmadı.

## Dosyalar

`araclar/hava-worker.js`, `hava.css`, `hava.js`, `blok.html`, `build-deploy-hava.js`, `yerel-onizleme.js`, `ekran.js`. `deploy/dry.js` ve `live.js` yeniden çalıştırılabilir.
