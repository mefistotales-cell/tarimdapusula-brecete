# cukurovadefteri.com: yazı ekleme ve yayın talimatı

> **TEK KAYNAK: bu deponun `main` dalındaki `yayin/` klasörü.** 5 Aralık 2026'da canlı site (o güne kadar başka bir kopyadan yayımlanıyordu) bütünüyle buraya alındı: `site/` canlıdaki 254 dosyanın aynısı, `worker.js` + `functions/api/{sorun,hava}.js` + `yonlendirmeler.js` canlı Worker kodunun kaynağıdır (derlenmiş hâli canlıyla 306 istekte birebir aynı yanıtı verdi). Siteyi **yalnızca buradan** yayımla. Başka bir bilgisayardaki ya da eski bir kopyadan `wrangler deploy` yapmak buradaki her şeyi siler.
>
> **`haber-seo/cli.mjs`'yi `yayin/site` üzerine ÇALIŞTIRMA.** Bu üreteç canlı siteyi üreten sürümden eskidir; bütün siteye uygulanınca SSS bölümlerini, şehir hal sayfalarını ve başlıkları geri alır. Yeni yazı için `yayin/araclar/yazi-ekle.mjs` kullan (üreteci geçici klasörde çalıştırır, yalnızca yeni yazının sayfasını alır). `paketle.mjs` yayından önce `denetim.mjs` ile siteyi denetler; SEO sayfaları eksikse yayını durdurur.

## Okuma (yalnızca okuyan görevler)

- Canlı: `https://www.cukurovadefteri.com/haber/icerik.json`
- Açılmazsa depodaki dosya: `mefistotales-cell/tarimdapusula-brecete`, `main` dalı, `yayin/site/haber/icerik.json`

Yazı bağlantısı biçimi: `https://www.cukurovadefteri.com/yazi/<id>.html` (eski `yazi.html?id=<id>` biçimi buraya yönlenir, ama yeni bağlantılarda kullanma).

## Yazı, video veya borsa ekleme

1. **Depo:** `mefistotales-cell/tarimdapusula-brecete` deposunu push erişimiyle ekle (add_repo, access "push") ve klonla. `git fetch origin main && git checkout -B yayin-is origin/main`
2. **İçerik:** `yayin/site/haber/icerik.json` dosyasını oku. Yazı eklemek için 3. adımdaki aracı kullan. Video için `videolar` / `videoListeleri`, borsa için yalnızca `borsa` alanı. `guncelleme` = bugünün İstanbul tarihi. Mevcut kayıtları silme, değiştirme. `JSON.stringify(d, null, 2) + "\n"` ile yaz ve `node -e "require('./yayin/site/haber/icerik.json')"` ile geçerliliğini kontrol et.
3. **Yazıyı ekle ve dene:** Yeni yazıları `icerik.json`'a elle EKLEME; bir dosyaya yaz (`{"yazilar":[...]}`, şema aynı) ve:
   ```bash
   node yayin/araclar/yazi-ekle.mjs /tmp/yeni-yazilar.json   # icerik.json, yazi/<id>.html, sitemap.xml, haber/statik.js
   node yayin/paketle.mjs                                   # denetim + paketleme; "YAYIN DURDURULDU" derse yayımlama
   node --test test/haber-seo.test.js test/yayin-yonlendirme.test.mjs
   ```
   Fiyatlar (günlük): `python3 -I yayin/araclar/gunluk_fiyat.py yayin/site` Mersin, Adana ve Antalya hallerinin ve Adana, Gaziantep, Konya, Polatlı (TR Hububat Bülteni ve günlük bülten), Mersin (teslim fiyatları ve günlük bülten) ve Kızıltepe borsalarının o günkü resmî listelerini çekip `haller.html`, `hal/*.html`, `borsa.html`, `haber/icerik.json`, `haber/hal.json` ve `haber/adana-hal.json` dosyalarına yazar. O günün listesi olmayan kaynak eski tarihiyle kalır; TR Hububat Bülteni ve Mersin günlük bülteni karttakinden yeniyse kendi tarihiyle yazılır. Bülteni 5 günden eski kalan kart çalışma günlüğünde uyarı olarak yazılır. Ardından `python3 -I yayin/araclar/fiyat_guncelle.py yayin/site yayin/site/haber/hal.json` ürün sayfalarını (`borsa/*.html`) kartlardan yeniler. Aynı iş akışı dört borsanın bültenlerini `yayin/veri/borsa-arsivi/YYYY-AA.csv` dosyasında biriktirir (`borsa_arsivi.py`; sitede yayımlanmaz, bkz. `yayin/veri/README.md`). Konya ve Polatlı 21 Aralık 2026'dan beri otomatiktir (önceden elle güncelleniyordu ve 16 Aralık'ta kalmıştı). Et ve Süt Kurumu ve Ulusal Süt Konseyi kartları (aylık ya da seyrek değişen listeler) elle güncellenir. `borsa.html` ve `haller.html` üstündeki "Son güncelleme" ile sayfa adındaki tarih her yazımda yenilenir. Otomatik: `.github/workflows/fiyat-cek.yml` bu iki betiği ve `node yayin/araclar/borsa-gecmis.mjs yayin/site` (ana sayfa şeridi ve trend için `haber/borsa-gecmis.json`) pazartesi–cumartesi TSİ 10:23, 13:23, 16:23 ve 19:23'te çalıştırır; testler geçerse değişikliği main'e işler. Elle çalıştırmak için Actions → Günlük fiyatlar → Run workflow (tarih ve yalnız oku seçenekli). Ulaşılamayan kaynakta eski veriyi tarihiyle bırak; tahmini fiyat yazma.
4. **Kaydet:** `git add yayin/site && git commit -m "<Türkçe açıklama>"` ve `git push origin HEAD:main`. Reddedilirse `git fetch origin main && git rebase origin/main`. `icerik.json` çakışırsa iki tarafın yazılarının hepsini koruyarak birleştir (hiçbir yazı silinmez), 3. adımı yeniden çalıştır, yeniden push et. Push olmadan yayımlama: bir sonraki görev depodan yayımlayınca yazı kaybolur.
5. **Yayımla:** 6 Aralık 2026'dan beri Cloudflare Workers Builds bu depoya bağlı (worker `cukurovadefteri`, dal `main`, kök `/yayin`, komut `npx wrangler deploy`). `main`'e yapılan her push yaklaşık bir dakikada kendiliğinden yayına girer; durum: Cloudflare paneli > Workers > cukurovadefteri > Deployments. Elle yayın yalnızca Builds çalışmazsa, depodaki son hâlden:
   ```bash
   cd yayin && CLOUDFLARE_API_TOKEN=proxy-injected npx -y wrangler@4 deploy
   Yeni görseller (jpg, jpeg, webp) bu komut sırasında Workers KV'ye kendiliğinden yüklenir (`araclar/gorsel-yukle.mjs`) ve `yayin/gorsel-kv.json` güncellenir; bu dosyayı da commit et.
   ```
   Cloudflare anahtarı ortamın ağ sırrıdır; `proxy-injected` yer tutucudur.
6. **Doğrula:** `https://www.cukurovadefteri.com/yazi/<id>.html` 200 dönmeli ve başlığı içermeli; canlı `haber/icerik.json` yeni kaydı içermeli.
7. **Arama motorlarına bildir** (yeni yazı varsa):
   ```bash
   curl -s -H 'Content-Type: application/json' -d '{"host":"www.cukurovadefteri.com","key":"304ac7f3048b8f8f89041ce19ff2ebf9","keyLocation":"https://www.cukurovadefteri.com/304ac7f3048b8f8f89041ce19ff2ebf9.txt","urlList":["https://www.cukurovadefteri.com/yazi/<id>.html","https://www.cukurovadefteri.com/"]}' https://api.indexnow.org/indexnow
   ```
   Aynısı `https://yandex.com/indexnow` için. 200/202 başarıdır.

Bir adım iki-üç denemede olmazsa dur ve bildir; yarım ya da bozuk JSON asla yayımlama.

## Yapılandırılmış veri (JSON-LD)
`paketle.mjs` her yayında `araclar/sema-tamamla.mjs` ile bütün HTML sayfalarını tamamlar: bir sayfa kuruluşu (`#kurulus`) ya da siteyi (`#site`) yalnızca kimlikle anıyorsa tanımı o sayfanın `@graph`'ına eklenir. Google sayfaları ayrı okuduğu için tanımsız atıf Search Console'da "creator"/"publisher" hatası verir. Kuruluş bilgisi (logo, sosyal hesaplar) değişirse o dosyadaki `KURULUS` sabitini güncelle.

## Kısa başlık kuralı
`<title>` en fazla 60 karakterdir. Üreteç kısaltır; yazının H1 başlığı ve `icerik.json` içindeki `baslik` olduğu gibi kalır. İstersen yazıya `seoBaslik` ekleyerek arama başlığını sen seç (bu alan da 60 karakteri aşarsa kelime sınırında kesilir). Site adı sığarsa sonda kalır.

## Görsel paket ve etkileşimli birimler (6 Aralık 2026)

- Görseller: `site/assets/img/webp/` (sayfa içi, 1200x675) ve `site/assets/img/og-jpg/` (paylaşım, 1200x630). KV'ye `wrangler deploy` sırasındaki `gorsel-yukle.mjs` yükler.
- Stil ve kod: `site/assets/css/cd-birimler.css`, `site/assets/js/cd-birimler.js` (bağımlılıksız).
- Veri: hava `/api/hava`; borsa ve hal `site/haber/piyasa.json`. Bu dosyayı `paketle.mjs` her yayında `icerik.json` ve `borsa-gecmis.json`'dan yeniden yazar. Uydurma veya örnek veri yok.
- Yerleşim: ana sayfa hava kutusu (`<!-- hava-kutusu -->`), `borsa.html`, `haller.html`, `kategori/hava-ve-iklim.html`, `kategori/teknoloji.html`, `konu/hayvancilik.html`, `hakkimizda.html` ve TARSİM rehberi (`yazi/2026-11-26-tarsim-sigortasi-basvurusu-nasil-yapilir.html`, kapak ve 4 adım kutusu elle eklendi). TARSİM yazısı `yazi-ekle.mjs` ile yeniden üretilirse bu eklemeler yeniden yapılmalı.
