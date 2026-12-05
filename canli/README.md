# Canlı sitenin kopyası ve 5 Aralık 2026 SEO değişiklikleri

## Neden bu klasör var
5 Aralık 2026'da canlı site (Cloudflare Worker `cukurovadefteri`) ile bu deponun `main` dalı birbirinden ayrılmış durumdaydı:

- **Canlıda olup GitHub'da hiçbir dalda olmayanlar:** 2–4 Aralık yazıları (16 yazı), `haller.html` (Mersin, Adana, Antalya hal listeleri), `rehber/` sayfaları, buğday sayfasındaki SSS bölümü. Bunları üreten kod GitHub'da yok; canlı Worker başka bir kopyadan yayımlanıyor.
- **`main`'de olup canlıda olmayanlar:** 5 Aralık yazıları (FAO gıda fiyat endeksi, Dünya Toprak Günü) ve `hal/adana.html`. Canlıda bu adresler 404 dönüyor, `/hal/adana.html` ise `borsa.html`'e yönleniyor.

`main` olduğu gibi yayımlanırsa canlıdaki 16 yazı ve hal sayfaları silinir. Canlıyı yayımlayan kopya yeniden yayımlarsa bu klasördeki değişiklikler silinir. İki kaynak tek kopyada birleştirilmeli.

## İçerik
- `site/`: Cloudflare'deki canlı Worker'dan (5 Aralık 2026, 11:04 İstanbul sürümü) çıkarılan site dosyaları, SEO değişiklikleri uygulanmış hâli.
- `worker.js`: Canlı Worker kodu, yeni site dosyaları gömülü. `/hal/adana*` → `/borsa.html` yönlendirmesi kaldırıldı. Doğrudan yüklenebilir (sıkıştırılmış ~2,7 MB, sınır 3 MB).
- `seo_uygula.py`: Değişiklikleri canlı kopyaya uygulayan betik: `python3 -I seo_uygula.py <canli-klasoru> <cikti-klasoru>`.

## SEO değişiklikleri
1. `hal/mersin.html`, `hal/adana.html`, `hal/antalya.html`: şehir başına hal fiyat sayfası; tarihli başlık, SSS ve `FAQPage` yapılandırılmış verisi. `haller.html` her şehir kartından bu sayfalara bağlanır.
2. `borsa/*.html`: Buğday sayfasındaki SSS'e `FAQPage` verisi eklendi; diğer 7 ürün sayfasına kısa SSS ve `FAQPage` eklendi.
3. `araclar/donum-maliyet-hesaplama.html`: dönüm başı maliyet ve kâr hesaplayıcı (gelir, maliyet, net kâr, başabaş fiyat ve verim; isteğe bağlı 2026 temel desteği). Diğer araç sayfalarından bağlantı.
4. `sitemap.xml` ve `llms.txt`: 4 yeni adres.

## Yayın (5 Aralık 2026, 21.22 İstanbul)
`worker.js` Cloudflare API'siyle doğrudan yüklendi (`BREVO_API_KEY` gizli anahtarı korunarak). Bu yayına 5 Aralık'ın iki yazısı da `main`'den eklendi; canlıdaki 2–4 Aralık yazıları korundu. Yeni adresler IndexNow ve Yandex'e bildirildi.

`paketle_canli.py`: canlı Worker kodundaki gömülü site dosyalarını bir klasörle değiştirip yeni `worker.js` üretir.

**Uyarı:** Siteyi yayımlayan diğer kopya (GitHub'da olmayan) bu değişiklikleri içermiyor; oradan yeniden yayımlanırsa silinirler. O kopya bu dalı almalı ya da yayın tek kaynağa bağlanmalı.

## Güncelleme (5 Aralık 2026, 21.32 İstanbul)
- Ürün fiyat sayfaları (`borsa/*.html`) son bültenlerle yenilendi: hububat ve pamuk `borsa.html`'deki 4 Aralık bültenlerinden, narenciye Mersin Büyükşehir hal bülteninden (4 Aralık). `fiyat_guncelle.py`.
- Dört yeni haber (Tarım ve Orman Bakanlığı kaynaklı): IPARD-III kasım ödemesi, 781 milyon liralık destekleme ödemesi, Adana'daki Akdeniz bitki sağlığı toplantısı, sanayiye aktarılan süt. Metinler `yeni_haberler.json`; sayfalar `haber-seo` üreteciyle üretilip `haber_ekle.py` ile eklendi.
- Akış: canlı kopya → `fiyat_guncelle.py` → `seo_uygula.py` → `haber_ekle.py` → `paketle_canli.py` → Cloudflare API.

## Günlük güncelleme betikleri
- `canli_indir.py <klasor>`: canlı Worker'ı indirir (`worker.js`, `site/`, `modified_on`). Her güncelleme buradan başlar, böylece başka kopyanın yayımladığı içerik kaybolmaz.
- `varlik_yama.py <worker.js> <site> <cikti.js>`: kodu değiştirmeden gömülü dosyaları günceller.
- `yayimla.sh <cikti.js> <modified_on>`: canlı sürüm indirildiğinden beri değiştiyse yayımlamaz; 3 MB sınırını ve sözdizimini denetler.
