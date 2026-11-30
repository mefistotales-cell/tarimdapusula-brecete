# cukurovadefteri.com: yazı ekleme ve yayın talimatı

**30 Kasım 2026'dan itibaren site Wix'te değil, Cloudflare'de.** Wix'teki `haber/icerik.json` artık yayında değil; oraya yazma, oradan okuma. Bütün görevler bu dosyadaki adımları izler.

## Okuma (yalnızca okuyan görevler)

- Canlı: `https://www.cukurovadefteri.com/haber/icerik.json`
- Açılmazsa depodaki dosya: `mefistotales-cell/tarimdapusula-brecete`, `main` dalı, `yayin/site/haber/icerik.json`

Yazı bağlantısı biçimi: `https://www.cukurovadefteri.com/yazi/<id>.html` (eski `yazi.html?id=<id>` biçimi buraya yönlenir, ama yeni bağlantılarda kullanma).

## Yazı, video veya borsa ekleme

1. **Depo:** `mefistotales-cell/tarimdapusula-brecete` deposunu push erişimiyle ekle (add_repo, access "push") ve klonla. `git fetch origin main && git checkout -B yayin-is origin/main`
2. **İçerik:** `yayin/site/haber/icerik.json` dosyasını oku. Aynı `id` yoksa yeni yazıları `yazilar` dizisinin **başına** ekle; video için `videolar` / `videoListeleri`, borsa için yalnızca `borsa` alanı. `guncelleme` = bugünün İstanbul tarihi. Mevcut kayıtları silme, değiştirme. `JSON.stringify(d, null, 2) + "\n"` ile yaz ve `node -e "require('./yayin/site/haber/icerik.json')"` ile geçerliliğini kontrol et.
3. **Üret ve dene:**
   ```bash
   node haber-seo/hal-cek.mjs yayin/site            # Mersin/Tarsus hal narenciye fiyatları (resmî bülten); veri yoksa dosyaya dokunmaz
   node haber-seo/adana-hal-cek.mjs yayin/site      # Adana Büyükşehir resmi hal rayiçleri; veri yoksa dosyaya dokunmaz
   node haber-seo/cli.mjs yayin/site yayin/site "$(TZ=Europe/Istanbul date +%F)"
   node --test test/haber-seo.test.js
   ```
4. **Kaydet:** `git add yayin/site && git commit -m "<Türkçe açıklama>"` ve `git push origin HEAD:main`. Reddedilirse `git fetch origin main && git rebase origin/main`. `icerik.json` çakışırsa iki tarafın yazılarının hepsini koruyarak birleştir (hiçbir yazı silinmez), 3. adımı yeniden çalıştır, yeniden push et. Push olmadan yayımlama: bir sonraki görev depodan yayımlayınca yazı kaybolur.
5. **Yayımla** (push başarılı olduktan sonra, depodaki son hâlden):
   ```bash
   cd yayin && CLOUDFLARE_API_TOKEN=proxy-injected npx -y wrangler@4 deploy
   ```
   Cloudflare anahtarı ortamın ağ sırrıdır; `proxy-injected` yer tutucudur.
6. **Doğrula:** `https://www.cukurovadefteri.com/yazi/<id>.html` 200 dönmeli ve başlığı içermeli; canlı `haber/icerik.json` yeni kaydı içermeli.
7. **Arama motorlarına bildir** (yeni yazı varsa):
   ```bash
   curl -s -H 'Content-Type: application/json' -d '{"host":"www.cukurovadefteri.com","key":"304ac7f3048b8f8f89041ce19ff2ebf9","keyLocation":"https://www.cukurovadefteri.com/304ac7f3048b8f8f89041ce19ff2ebf9.txt","urlList":["https://www.cukurovadefteri.com/yazi/<id>.html","https://www.cukurovadefteri.com/"]}' https://api.indexnow.org/indexnow
   ```
   Aynısı `https://yandex.com/indexnow` için. 200/202 başarıdır.

Bir adım iki-üç denemede olmazsa dur ve bildir; yarım ya da bozuk JSON asla yayımlama.

## Kısa başlık kuralı
`<title>` en fazla 60 karakterdir. Üreteç kısaltır; yazının H1 başlığı ve `icerik.json` içindeki `baslik` olduğu gibi kalır. İstersen yazıya `seoBaslik` ekleyerek arama başlığını sen seç (bu alan da 60 karakteri aşarsa kelime sınırında kesilir). Site adı sığarsa sonda kalır.
