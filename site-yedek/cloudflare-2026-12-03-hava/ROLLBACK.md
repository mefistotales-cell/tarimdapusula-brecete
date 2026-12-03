# Geri alma: hava durumu kutusu (3 Aralık 2026)

Worker `cukurovadefteri`, hesap `a48b67cc313c48d75bdcb3893d543a25`. Saatler Avrupa/Istanbul.

## Dağıtım

| Saat | Dağıtım | Sürüm | İçerik |
|---|---|---|---|
| 14:24 (önceki) | `bdebcdd3-cdcc-4071-bc71-2276d1e85e35` | `3ed3e1e4-77a1-465f-88e5-e222ec25f203` | Bu işten önceki hâl (yedek: `once/worker.base-bdebcdd3.js`, SHA-256 `462fea4f…bed`) |
| 14:48 (bu iş) | `b4149dd0-460d-4e60-8ade-1fb92d09c0b8` | `d78d5b13-2cc5-44dd-9103-d825762c7e11` | `/api/hava` yolu, `/haber/hava.css`, `/haber/hava.js`, ana sayfada hava kutusu |

PUT öncesi canlı dağıtım kimliğinin değişmediği doğrulandı; `BREVO_API_KEY` (secret_text) korundu, `compatibility_date` 2026-11-01, `Posta` dışa aktarımı yerinde.
Sonrasında başka işler de dağıttı (örn. fiyat işi `8d13171d`, 14:49); hava kutusu onlardan sonra da yerinde.

## En kolay geri alma

Yalnız hava kutusunu kaldırmak için: panoda en yeni sürümü kontrol edin, sonra aşağıdaki iki yoldan biri.
1. Pano: Workers > cukurovadefteri > Deployments > `3ed3e1e4` sürümü > Rollback. Bu, aradaki fiyat ve tasarım güncellemelerini de geri alır.
2. Yalnız kutuyu çıkarmak: `/index.html` içinden `<!-- hava-kutusu --> ... <!-- /hava-kutusu -->` bloğunu ve `hava.css` ile `hava.js` etiketlerini silin (canlı betiği yeniden çekip yerinde). `/api/hava` yolu zararsızdır, kutu olmadan kullanılmaz.

## Dosyalar

- `araclar/hava-worker.js` (Worker kodu), `hava.css`, `hava.js`, `blok.html` (ana sayfa işareti), `build-deploy-hava.js` (dry/live üretir), `yerel-onizleme.js`, `ekran.js`, `test-hava.js`.
- `deploy/dry.js`, `deploy/live.js`: yeniden çalıştırılabilir (işaret varsa tekrar eklemez).
- `once/`: önceki betik ve ana sayfa.

## Kaynaklar ve koşullar

- Şu anki durum: NOAA Aviation Weather Center METAR (Adana LTAF, Çukurova/Tarsus LTDB), kamu verisi. Mersin'de istasyon yok, model değeri gösterilir.
- Tahmin: MET Norway Locationforecast 2.0, CC BY 4.0. Kimlik `cukurovadefteri.com bilgi@cukurovadefteri.com`. 30 dk önbellek (Expires ile uyumlu), koordinatlar 4 ondalık.
- MGM (servis.mgm.gov.tr) kullanılmadı: uç noktalar yalnız mgm.gov.tr kaynaklı isteklere açık ("Not allowed by MGM"), yasal uyarı izinsiz yeniden yayını yasaklıyor.
- Open-Meteo ücretsiz sürümü reklamlı sitelerde ticari sayıldığı için kullanılmadı.
- Fiyat hattı (`/workspace/fiyatlar/guncelle.sh`) yalnız fiyat bölgelerini yazar; kutu dışında. Dağıtım sonrası `--dry` sonucu `noop`.
