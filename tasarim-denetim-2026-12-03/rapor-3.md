# Çukurova Defteri tasarım denetimi 3 (düzeltmelerden sonra)

Tarih: 3 Aralık 2026, 18:40 Europe/Istanbul. Aynı ölçek ve yöntem (rapor-2.md): Impeccable detect 0.1.12 (390 ve 1280), headless Chrome, açık ve koyu tema, ana / borsa / haller / yazı / arşiv.

Canlı Worker: dağıtım `beda2b21-ad33-4543-ad0c-c4acec1cfbe8`, sürüm `f100fa0c-b225-495d-b982-5c52de561042` (18:31). Önceki ara dağıtım `fe2f163e-…` (18:23). Geri alma hedefi: `76e2111b-…` / sürüm `685be5c5-…`.

## Puan: 18/20 (katı ölçekle); iki kusur giderildi, bir kusur onay bekliyor

| Boyut | Önce | Şimdi | Gerekçe |
|---|---|---|---|
| Erişilebilirlik | 4 | **4** | Kontrast 0, taşma 0, `tiny-text` uyarısı kalktı (hava metni 13 px). Küçük hedef: yalnız kaynak satırındaki satır içi bağlantılar (WCAG 2.5.8 istisnası). Özetler (`summary`) klavyeyle açılıyor, odak halkası var. |
| Performans | 3 | **3 (artı)** | Arşiv 390: 34.412 → **7.337** px; 1280: 25.272 → **5.884** px. Arşiv CLS 390: 0,102 → **0,0008**. Ana sayfa CLS 390 soğuk yüklemede 0,001–0,032 (5 taze tarayıcı), ana 1280 0,0065. Puan 4 olmadı: ana sayfa akışı mobilde hâlâ 23.420 px; bunu kısaltmak onay istiyor (içerik görünürlüğü). |
| Tema | 4 | **4** | Arşiv katları ve hava kutusu açık ve koyu temada belirteçleri kullanıyor. |
| Responsive | 4 | **4** | 5 sayfa × 390/1280 × açık/koyu: yatay taşma 0. |
| Uygulama bütünlüğü | 3 | **3** | `/haberler/` artık 301 → `/arsiv.html`; 11 px metin gitti. Kalan: `cream-palette` ve `overused-font` (marka kararı; değiştirilmesi önerilmiyor). |
| **Toplam** | 18 | **18/20** | Dedektör 390/1280’de 10 bulgu (yalnız marka uyarıları 5×2); rapor-2’deki 12/11 bulgudan düştü. |

19’a çıkmak için: ana sayfa haber akışını katlamak (onay gerekir). 20 için marka paleti/yazı tipi değişmeli; önerilmiyor.

## Yapılanlar
- Arşiv: ay `<details>` (en yeni ay açık) + içinde gün `<details>` (en yeni gün açık). Tüm bağlantılar HTML’de duruyor. Filtre seçilince tüm katlar açılır. Gün katı ek: tüm yazılar Kasım 2026’da olduğu için yalnız ay katı sayfayı kısaltmıyordu.
- `/haberler/` ve `/haberler` → 301 `/arsiv.html`.
- Hava kutusu: 11 px → 13 px; sabit `min-height` (masaüstü 15 rem, mobil 4,75 rem); arşiv için `#arsiv-suzgec` ve liste yer ayırma.
- Denemede mobil kaynak satırını sarmak ana sayfa CLS’ini 0,23’e çıkardı; geri alındı (tek satır kesmeli). Mobilde “…NOAA). Mersin ve ta…” kesik kalıyor.

## Ölçümler (olcum3/)
Sayfa yükseklikleri (px): ana 390 23.420 / 1280 15.791; arşiv 7.337 / 5.884; haller 3.305 / 2.198; borsa 7.943 / 5.144; yazı 9.721 / 7.511.
Ham dosyalar: `metrikler.json`, `extra.json`, `detect-390.json`, `detect-1280.json`, ekran görüntüleri `*.png`.
Fiyat hattı: `guncelle.sh 2026-12-03 --dry` + `dry.js` → noop (fiyat ve bant değişmedi).

## Dikkat
- Arşiv veya ana sayfayı üreten bir haber işi varsa katlı şablonu yeniden üretmeli; yoksa sonraki üretim düz listeyi geri getirir (JS yine katlı çizer).
- Statik arşiv HTML’inde 78 yazı, JS ile 91 görünüyor (bu işten önce de böyleydi).
