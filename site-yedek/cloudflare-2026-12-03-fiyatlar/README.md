# Borsa ve hal fiyatlarını güncelleme

Her gün (veya rutinle) tek giriş:

```
/workspace/fiyatlar/guncelle.sh YYYY-MM-DD --dry
```

Bu komut `cek.py` ile Adana, Mersin, Konya, Gaziantep borsalarını ve Mersin, Adana, Antalya hallerini çeker; sonra `deploy/dry.js` üretir. Rakam uydurulmaz: kaynak yoksa sayfada "bu gün alınamadı" görünür.

## Cloudflare adımı

Betikler kendi başlarına dağıtım yapmaz. `deploy/dry.js` (ve gerekirse `deploy/live.js`) dosyasını Cloudflare MCP `execute` ile, hesap `a48b67cc313c48d75bdcb3893d543a25`, Worker `cukurovadefteri` üzerinde çalıştırın.

1. Önce `dry.js`. Canlı betik yeniden çekilir, yalnız fiyat bölgeleri (borsa ve hal sayfaları, ana sayfadaki borsa/hal ızgaraları, üst bant, `icerik.json` içindeki `borsa` ve `hal`) yerinde yazılır. Tasarım işaretleri (h2, `role="region"`, var olan sınıflar ve CSS sürümleri) korunur. Yamayı ikinci kez uygulamak fark üretmez. Fiyat dışı bir fark varsa işlem durur.
2. Sonuç `noop` ise, veya `fiyatSatirDegisti` ve `bantDegisti` ikisi de false ise, yeni fiyat yoktur: `live.js` çalıştırmayın.
3. Gerçek yeni fiyat varsa: `/workspace/fiyatlar/guncelle.sh YYYY-MM-DD` ( `--dry` yok) deyip üretilen `deploy/live.js` dosyasını çalıştırın. PUT öncesi canlı dağıtım kimliğinin değişmediği doğrulanır; `BREVO_API_KEY` ve `compatibility_date` 2026-11-01 korunur. PUT veya bağlama kontrolü başarısız olursa önceki sürüme dönülür.
4. Canlıda kontrol edin: `/borsa.html`, `/haller.html`, ana sayfa, site haritası, `/hal/adana` (301, hedefe dokunulmaz).

## Rutinler

- 09:30, pazartesi–cumartesi: `guncelle.sh` o günün tarihiyle `--dry`; fiyat değiştiyse aynı gün `--dry` olmadan ve `live.js`.
- 19:00, hafta içi: aynı.

Konya borsasının kendi sayfası düz HTTP ile veri vermez. Güncel okuma `manuel/konya-YYYY-MM-DD.json` dosyasına konur; yoksa betik Polatlı TR Hububat Bülteni'nin Konya sütununa düşer.

## Görünüm ve veri ayrı durur

- `build/sablon.js` — HTML ve CSS (borsa kartı, `/haller.html`, ana sayfa hal alanı, tablo sarmalayıcıları, `STIL`). Düzen değişikliği buraya yazılır. `guncelle.sh` görünümü buradan alır; veri değişmeden yalnız şablon değişmişse kuru deneme fark gösterir, canlıya fiyat yokken çıkmayın (şablon işi kendi dağıtımını yapsın).
- `build/patch.js` — veri ve yerinde yazma (bant, `icerik.json`, sitemap, tekrar çalıştırılabilir yama). Görünüm kodu eklemeyin.
- `deploy/build-deploy.js` — `sablon.js` ile `patch.js` dosyalarını birleştirip `dry.js` / `live.js` üretir.
- `cek.py` — kaynak çekimi, çıktı `<tarih>/borsa.json` ve `hal.json`

`/hal/adana` yönlendirmesine dokunulmaz.
