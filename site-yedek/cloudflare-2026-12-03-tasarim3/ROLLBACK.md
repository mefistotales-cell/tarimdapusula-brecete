# Tasarım 4 (3 Aralık 2026, 18:23–18:31 Europe/Istanbul): arşiv katlama, /haberler/ 301, hava kutusu

Onay: Mustafa 18:18 ("Hepsini yap, arşivi ay ay katla, /haberler/ adresini arşive yönlendir, küçük düzeltmeleri de yap").

## Sürümler
- Öncesi: dağıtım 76e2111b-98e0-4243-982e-110c8a3e3b7f, sürüm 685be5c5-7167-4cd6-9513-0e21331fc79a (sitemap, 15:10).
- fe2f163e-d910-4c75-b353-2b0c99cec360 / b66ab648-bea0-4ab1-9c97-fcdd26a488d8 (18:23): arşiv.html + arsiv.js (ay/gün katlama), hava.css (13 px, sabit yükseklik), /haberler/ 301, hava.css?v=3.
- beda2b21-ad33-4543-ad0c-c4acec1cfbe8 / f100fa0c-b225-495d-b982-5c52de561042 (18:31, canlı): hava.css soğuk yüklemede CLS düzeltmesi (mobil kaynak satırı tek satır kesmeli geri), hava.css?v=4.

## Değişen anahtarlar
/arsiv.html, /haber/arsiv.js, /haber/hava.css, /index.html (yalnız hava.css sürümü). Worker kodunda tek satır: ESKI_YOLLAR içine `"/haberler/index.html": "/arsiv.html"`. Sitemap, robots, canonical, başka URL değişmedi.

## Geri alma
POST /accounts/a48b67cc313c48d75bdcb3893d543a25/workers/scripts/cukurovadefteri/deployments
{"strategy":"percentage","versions":[{"version_id":"685be5c5-7167-4cd6-9513-0e21331fc79a","percentage":100}]}
Bu, hem arşiv katlamayı hem /haberler/ yönlendirmesini hem hava düzeltmelerini kaldırır. Yalnız /haberler/ yönlendirmesini geri almak için Worker kodundaki ESKI_YOLLAR'dan o satırı silip yeniden dağıtın.
Eski dosyalar: eski/ (arsiv.html, arsiv.js, hava.css, hava.js, worker kuyruğu). Yeni: once/.

## Not
Günlük fiyat rutini (guncelle.sh) bu değişikliklerden sonra canlıya karşı noop verdi (dry.js).
Arşiv sayfasının statik HTML'ini başka bir iş yeniden üretiyorsa katlama biçimi (details.arsiv-ay-blok / details.arsiv-gun) üretici şablonuna da işlenmeli, aksi halde sonraki üretim eski düz listeyi geri getirir (JS yine katlı çizer).
